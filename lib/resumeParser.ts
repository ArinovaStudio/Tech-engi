import zlib from "zlib";

export interface ParsedResume {
  fileType: "pdf" | "docx";
  text: string;
  lines: string[];
  urls: string[];
  pageCount: number;
  wordCount: number;
  hasMultipleColumns: boolean;
  tableCount: number;
  imageCount: number;
  isScannedOrEmpty: boolean;
  garbageRatio: number;
}

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

// ---------------------------------------------------------------------------
// Shared XML / text helpers
// ---------------------------------------------------------------------------
function decodeXmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = Number(dec);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    });
}

function extractUrlsFromText(text: string): string[] {
  const matches = text.match(
    /(?:https?:\/\/|www\.)[^\s<>()[\]"']+|(?:github\.com|linkedin\.com|gitlab\.com|bitbucket\.org)\/[^\s<>()[\]"']+/gi
  );
  if (!matches) return [];
  const cleaned = matches.map((u) => u.replace(/[.,;:!?)]+$/, ""));
  return Array.from(new Set(cleaned));
}

function computeGarbageRatio(text: string): number {
  if (!text) return 1;
  let weird = 0;
  let total = 0;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code === 10 || code === 13 || code === 9 || code === 32) continue;
    total++;
    const isAsciiPrintable = code >= 33 && code <= 126;
    const isCommonPunct =
      code === 0x2013 ||
      code === 0x2014 ||
      code === 0x2018 ||
      code === 0x2019 ||
      code === 0x201c ||
      code === 0x201d ||
      code === 0x2022 ||
      code === 0x20b9 ||
      code === 0x25cf ||
      code === 0x25aa ||
      code === 0x2713 ||
      code === 0x00b7;
    if (!isAsciiPrintable && !isCommonPunct) {
      weird++;
    }
  }
  return total === 0 ? 1 : weird / total;
}

function normalizeLines(raw: string): string[] {
  return raw
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("\n")
    .map((l) => l.replace(/[ \t]+/g, " ").trim())
    .filter(Boolean);
}

// ---------------------------------------------------------------------------
// DOCX (ZIP) Parser using Node built-in zlib
// ---------------------------------------------------------------------------
function extractZipEntries(buf: Buffer): Map<string, Buffer> {
  const entries = new Map<string, Buffer>();

  // Locate End of Central Directory (EOCD) signature 0x06054b50 from end
  let eocdOffset = -1;
  const minOffset = Math.max(0, buf.length - 65557);
  for (let i = buf.length - 22; i >= minOffset; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error("Invalid DOCX archive: missing ZIP directory.");
  }

  const totalEntries = buf.readUInt16LE(eocdOffset + 10);
  const cdOffset = buf.readUInt32LE(eocdOffset + 16);

  let ptr = cdOffset;
  for (let i = 0; i < totalEntries && ptr + 46 <= buf.length; i++) {
    if (buf.readUInt32LE(ptr) !== 0x02014b50) break;

    const method = buf.readUInt16LE(ptr + 10);
    const compressedSize = buf.readUInt32LE(ptr + 20);
    const nameLen = buf.readUInt16LE(ptr + 28);
    const extraLen = buf.readUInt16LE(ptr + 30);
    const commentLen = buf.readUInt16LE(ptr + 32);
    const localHeaderOffset = buf.readUInt32LE(ptr + 42);

    const fileName = buf
      .subarray(ptr + 46, ptr + 46 + nameLen)
      .toString("utf8");
    ptr += 46 + nameLen + extraLen + commentLen;

    if (
      localHeaderOffset + 30 <= buf.length &&
      buf.readUInt32LE(localHeaderOffset) === 0x04034b50
    ) {
      const localNameLen = buf.readUInt16LE(localHeaderOffset + 26);
      const localExtraLen = buf.readUInt16LE(localHeaderOffset + 28);
      const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen;
      const dataEnd = Math.min(buf.length, dataStart + compressedSize);
      const compressedData = buf.subarray(dataStart, dataEnd);

      try {
        if (method === 0) {
          entries.set(fileName, compressedData);
        } else if (method === 8) {
          entries.set(fileName, zlib.inflateRawSync(compressedData));
        }
      } catch {
        // Ignore individual corrupt zip entries
      }
    }
  }

  return entries;
}

function extractTextFromWordXml(xml: string): string {
  const paragraphs: string[] = [];
  const pMatches = xml.match(/<w:p\b[\s\S]*?<\/w:p>/g) || [xml];

  for (const p of pMatches) {
    const withTabs = p
      .replace(/<w:tab\b[^>]*\/>/g, " ")
      .replace(/<w:br\b[^>]*\/>/g, "\n");
    const runs: string[] = [];
    const tRegex = /<w:t\b[^>]*>([\s\S]*?)<\/w:t>/g;
    let m: RegExpExecArray | null;
    while ((m = tRegex.exec(withTabs)) !== null) {
      runs.push(decodeXmlEntities(m[1]));
    }
    const line = runs.join("").trim();
    if (line) paragraphs.push(line);
  }

  return paragraphs.join("\n");
}

export function parseDocxBuffer(buf: Buffer): ParsedResume {
  if (buf.length > MAX_BYTES) {
    throw new Error("Resume file size exceeds 5 MB limit.");
  }

  const entries = extractZipEntries(buf);
  const docXmlBuf = entries.get("word/document.xml");
  if (!docXmlBuf) {
    throw new Error("Could not find document content inside the DOCX file.");
  }

  const xmlParts: string[] = [];
  const docXml = docXmlBuf.toString("utf8");
  xmlParts.push(extractTextFromWordXml(docXml));

  for (const [name, data] of entries.entries()) {
    if (/^word\/(header|footer)\d*\.xml$/i.test(name)) {
      const partText = extractTextFromWordXml(data.toString("utf8"));
      if (partText) xmlParts.push(partText);
    }
  }

  const text = xmlParts.join("\n");
  const lines = normalizeLines(text);

  // Embedded hyperlinks from relationships
  const urls = extractUrlsFromText(text);
  for (const [name, data] of entries.entries()) {
    if (/^word\/_rels\/.*\.rels$/i.test(name)) {
      const relsXml = data.toString("utf8");
      const targetRegex = /Target="(https?:\/\/[^"]+)"/gi;
      let m: RegExpExecArray | null;
      while ((m = targetRegex.exec(relsXml)) !== null) {
        const cleaned = decodeXmlEntities(m[1]).replace(/[.,;:!?)]+$/, "");
        if (!urls.includes(cleaned)) urls.push(cleaned);
      }
    }
  }

  // Table & column signals
  const tableMatches = docXml.match(/<w:tbl\b/g) || [];
  const tableCount = tableMatches.length;
  const colMatches = docXml.match(/<w:cols\b[^>]*w:num="([2-9]|\d{2,})"/g) || [];
  const hasMultipleColumns = tableCount >= 2 || colMatches.length > 0;

  // Image count
  let imageCount = 0;
  for (const name of entries.keys()) {
    if (name.startsWith("word/media/")) imageCount++;
  }

  // Page count from docProps/app.xml if present
  let pageCount = 0;
  const appXml = entries.get("docProps/app.xml")?.toString("utf8");
  if (appXml) {
    const pagesMatch = appXml.match(/<Pages>(\d+)<\/Pages>/i);
    if (pagesMatch) pageCount = Math.max(1, parseInt(pagesMatch[1], 10));
  }
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  if (!pageCount) {
    pageCount = Math.max(1, Math.ceil(wordCount / 480));
  }

  const garbageRatio = computeGarbageRatio(text);
  const isScannedOrEmpty = wordCount < 25;

  return {
    fileType: "docx",
    text,
    lines,
    urls: Array.from(new Set(urls)),
    pageCount,
    wordCount,
    hasMultipleColumns,
    tableCount,
    imageCount,
    isScannedOrEmpty,
    garbageRatio,
  };
}

// ---------------------------------------------------------------------------
// PDF Parser using Node built-in zlib (FlateDecode + ToUnicode + BT/ET + URI)
// ---------------------------------------------------------------------------
type CMap = Map<string, string>;

function parseToUnicodeCMap(content: string): CMap {
  const map: CMap = new Map();

  // beginbfchar ... endbfchar
  const bfCharBlocks = content.match(/beginbfchar[\s\S]*?endbfchar/g) || [];
  for (const block of bfCharBlocks) {
    const pairRegex = /<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>/g;
    let m: RegExpExecArray | null;
    while ((m = pairRegex.exec(block)) !== null) {
      const src = m[1].toUpperCase();
      const dst = hexToUnicode(m[2]);
      if (dst) map.set(src, dst);
    }
  }

  // beginbfrange ... endbfrange
  const bfRangeBlocks = content.match(/beginbfrange[\s\S]*?endbfrange/g) || [];
  for (const block of bfRangeBlocks) {
    const rangeLines = block.split(/\r?\n/);
    for (const line of rangeLines) {
      const simple = line.match(
        /<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>/
      );
      if (simple) {
        const start = parseInt(simple[1], 16);
        const end = parseInt(simple[2], 16);
        let dstStart = parseInt(simple[3], 16);
        const width = simple[1].length;
        if (end - start <= 512) {
          for (let code = start; code <= end; code++) {
            const key = code.toString(16).toUpperCase().padStart(width, "0");
            map.set(key, String.fromCodePoint(dstStart));
            dstStart++;
          }
        }
      }
      const arrMatch = line.match(
        /<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>\s*\[([^\]]+)\]/
      );
      if (arrMatch) {
        const start = parseInt(arrMatch[1], 16);
        const end = parseInt(arrMatch[2], 16);
        const width = arrMatch[1].length;
        const targets = arrMatch[3].match(/<([0-9a-fA-F]+)>/g) || [];
        for (let idx = 0; idx < targets.length && start + idx <= end; idx++) {
          const hex = targets[idx].replace(/[<>]/g, "");
          const key = (start + idx)
            .toString(16)
            .toUpperCase()
            .padStart(width, "0");
          const val = hexToUnicode(hex);
          if (val) map.set(key, val);
        }
      }
    }
  }

  return map;
}

function hexToUnicode(hex: string): string {
  const clean = hex.replace(/\s+/g, "");
  if (!clean) return "";
  if (clean.length % 4 === 0) {
    let out = "";
    for (let i = 0; i < clean.length; i += 4) {
      const cp = parseInt(clean.slice(i, i + 4), 16);
      if (cp >= 32 || cp === 10 || cp === 9) {
        out += String.fromCharCode(cp);
      }
    }
    if (out) return out;
  }
  let out = "";
  for (let i = 0; i < clean.length; i += 2) {
    const cp = parseInt(clean.slice(i, i + 2), 16);
    if (cp >= 32) out += String.fromCharCode(cp);
  }
  return out;
}

function decodePdfLiteralString(raw: string): string {
  let out = "";
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "\\" && i + 1 < raw.length) {
      const next = raw[i + 1];
      if (next === "n") {
        out += "\n";
        i++;
      } else if (next === "r") {
        out += "\n";
        i++;
      } else if (next === "t") {
        out += " ";
        i++;
      } else if (next === "b" || next === "f") {
        i++;
      } else if (next === "(" || next === ")" || next === "\\") {
        out += next;
        i++;
      } else if (next === "\r" || next === "\n") {
        // Line continuation
        if (next === "\r" && raw[i + 2] === "\n") i += 2;
        else i++;
      } else if (/[0-7]/.test(next)) {
        const oct = raw.slice(i + 1, i + 4).match(/^[0-7]{1,3}/)?.[0] || "";
        out += String.fromCharCode(parseInt(oct, 8));
        i += oct.length;
      } else {
        out += next;
        i++;
      }
    } else {
      out += ch;
    }
  }
  // Handle UTF-16BE BOM (\xfe\xff)
  if (out.length >= 2 && out.charCodeAt(0) === 0xfe && out.charCodeAt(1) === 0xff) {
    let utf16 = "";
    for (let i = 2; i + 1 < out.length; i += 2) {
      const code = (out.charCodeAt(i) << 8) | out.charCodeAt(i + 1);
      if (code >= 32 || code === 10) utf16 += String.fromCharCode(code);
    }
    return utf16;
  }
  return out;
}

function decodePdfHexString(hex: string, cmaps: CMap[]): string {
  const clean = hex.replace(/\s+/g, "").toUpperCase();
  if (!clean) return "";

  if (cmaps.length > 0) {
    // Try 4-hex-digit (2-byte) lookup across combined CMaps, then 2-hex-digit
    for (const step of [4, 2]) {
      if (clean.length % step !== 0) continue;
      let mapped = "";
      let hits = 0;
      const total = clean.length / step;
      for (let i = 0; i < clean.length; i += step) {
        const key = clean.slice(i, i + step);
        let found: string | undefined;
        for (const cmap of cmaps) {
          found = cmap.get(key);
          if (found !== undefined) break;
        }
        if (found !== undefined) {
          mapped += found;
          hits++;
        }
      }
      if (hits > 0 && hits >= total * 0.4) {
        return mapped;
      }
    }
  }

  return hexToUnicode(clean);
}

function tryInflate(streamBuf: Buffer): Buffer | null {
  try {
    return zlib.inflateSync(streamBuf);
  } catch {
    try {
      return zlib.inflateRawSync(streamBuf);
    } catch {
      return null;
    }
  }
}

interface TextPlacement {
  x: number;
  y: number;
  text: string;
}

function extractTextFromPdfContentStream(
  content: string,
  cmaps: CMap[]
): { text: string; placements: TextPlacement[] } {
  const placements: TextPlacement[] = [];
  const chunks: string[] = [];

  // Process BT ... ET blocks
  const btRegex = /BT\b([\s\S]*?)\bET\b/g;
  let btMatch: RegExpExecArray | null;

  while ((btMatch = btRegex.exec(content)) !== null) {
    const block = btMatch[1];
    let curX = 0;
    let curY = 0;
    let blockText = "";

    // Scan tokens line-by-line / operator-by-operator
    let idx = 0;
    const len = block.length;
    const numStack: number[] = [];

    const readLiteral = () => {
      idx++; // skip '('
      let depth = 1;
      let raw = "";
      while (idx < len && depth > 0) {
        const ch = block[idx];
        if (ch === "\\") {
          raw += ch + (block[idx + 1] ?? "");
          idx += 2;
          continue;
        }
        if (ch === "(") depth++;
        else if (ch === ")") {
          depth--;
          if (depth === 0) {
            idx++;
            break;
          }
        }
        raw += ch;
        idx++;
      }
      return decodePdfLiteralString(raw);
    };

    const readHex = () => {
      idx++; // skip '<'
      const end = block.indexOf(">", idx);
      if (end === -1) {
        idx = len;
        return "";
      }
      const hex = block.slice(idx, end);
      idx = end + 1;
      return decodePdfHexString(hex, cmaps);
    };

    let lastStr = "";
    let arrayStr = "";

    while (idx < len) {
      const ch = block[idx];
      if (/\s/.test(ch)) {
        idx++;
        continue;
      }
      if (ch === "%") {
        const nl = block.indexOf("\n", idx);
        idx = nl === -1 ? len : nl + 1;
        continue;
      }
      if (ch === "(") {
        lastStr = readLiteral();
        continue;
      }
      if (ch === "<" && block[idx + 1] !== "<") {
        lastStr = readHex();
        continue;
      }
      if (ch === "[") {
        idx++;
        let arrOut = "";
        while (idx < len && block[idx] !== "]") {
          if (block[idx] === "(") {
            arrOut += readLiteral();
          } else if (block[idx] === "<") {
            arrOut += readHex();
          } else if (block[idx] === "-" || /[0-9.]/.test(block[idx])) {
            const numMatch = block
              .slice(idx)
              .match(/^-?\d+(?:\.\d+)?/);
            if (numMatch) {
              const kern = parseFloat(numMatch[0]);
              if (kern < -120) arrOut += " ";
              idx += numMatch[0].length;
            } else {
              idx++;
            }
          } else {
            idx++;
          }
        }
        if (block[idx] === "]") idx++;
        arrayStr = arrOut;
        continue;
      }
      if (ch === "-" || ch === "+" || ch === "." || (ch >= "0" && ch <= "9")) {
        const m = block.slice(idx).match(/^[+-]?(?:\d+\.?\d*|\.\d+)/);
        if (m) {
          numStack.push(parseFloat(m[0]));
          if (numStack.length > 8) numStack.shift();
          idx += m[0].length;
          continue;
        }
      }
      // Operator word
      const opMatch = block.slice(idx).match(/^[^\s()<>[\]/%]+/);
      if (opMatch) {
        const op = opMatch[0];
        idx += op.length;

        if (op === "Tm" && numStack.length >= 6) {
          const e = numStack[numStack.length - 2];
          const f = numStack[numStack.length - 1];
          if (Math.abs(f - curY) > 4) blockText += "\n";
          else if (e - curX > 8 && blockText && !blockText.endsWith(" ")) {
            blockText += " ";
          }
          curX = e;
          curY = f;
          numStack.length = 0;
        } else if ((op === "Td" || op === "TD") && numStack.length >= 2) {
          const tx = numStack[numStack.length - 2];
          const ty = numStack[numStack.length - 1];
          if (Math.abs(ty) > 3) blockText += "\n";
          else if (tx > 6 && blockText && !blockText.endsWith(" ")) {
            blockText += " ";
          }
          curX += tx;
          curY += ty;
          numStack.length = 0;
        } else if (op === "T*") {
          blockText += "\n";
          numStack.length = 0;
        } else if (op === "Tj" || op === "'" || op === '"') {
          if (op === "'" || op === '"') blockText += "\n";
          if (lastStr) {
            blockText += lastStr;
            placements.push({ x: curX, y: curY, text: lastStr });
            lastStr = "";
          }
          numStack.length = 0;
        } else if (op === "TJ") {
          if (arrayStr) {
            blockText += arrayStr;
            placements.push({ x: curX, y: curY, text: arrayStr });
            arrayStr = "";
          }
          numStack.length = 0;
        } else {
          numStack.length = 0;
        }
        continue;
      }
      idx++;
    }

    if (blockText.trim()) {
      chunks.push(blockText.trim());
    }
  }

  return { text: chunks.join("\n"), placements };
}

function detectMultiColumnPlacements(placements: TextPlacement[]): boolean {
  const substantial = placements.filter(
    (p) => p.text.trim().length >= 4 && p.x > 0 && p.y > 0
  );
  if (substantial.length < 18) return false;

  // Group placements by approximate vertical row (bucket of 18pt)
  const rowMap = new Map<number, { left: boolean; right: boolean }>();
  for (const p of substantial) {
    const yBucket = Math.round(p.y / 18);
    const row = rowMap.get(yBucket) || { left: false, right: false };
    if (p.x < 220) row.left = true;
    if (p.x > 290) row.right = true;
    rowMap.set(yBucket, row);
  }

  let sideBySideRows = 0;
  for (const row of rowMap.values()) {
    if (row.left && row.right) sideBySideRows++;
  }

  // At least 6 vertical bands containing substantial text on both left and right
  return sideBySideRows >= 6;
}

export function parsePdfBuffer(buf: Buffer): ParsedResume {
  if (buf.length > MAX_BYTES) {
    throw new Error("Resume file size exceeds 5 MB limit.");
  }

  const latin = buf.toString("latin1");
  if (!latin.includes("%PDF")) {
    throw new Error("Invalid PDF file format.");
  }
  if (/\/Encrypt\b/.test(latin)) {
    throw new Error(
      "This PDF is password-protected or encrypted. Please export an unprotected PDF or DOCX."
    );
  }

  // Page count
  const pageMatches = latin.match(/\/Type\s*\/Page\b(?!s)/g) || [];
  let pageCount = pageMatches.length;
  if (pageCount === 0) {
    const countMatches = latin.match(/\/Count\s+(\d+)/g) || [];
    for (const cm of countMatches) {
      const n = parseInt(cm.replace(/\D+/g, ""), 10);
      if (n > pageCount && n < 50) pageCount = n;
    }
  }

  // Image / XObject signals
  const imageCount = (latin.match(/\/Subtype\s*\/Image\b/g) || []).length;

  // Extract /URI (...) links from PDF annotations
  const urls: string[] = [];
  const uriRegex = /\/URI\s*\(([^)]+)\)/g;
  let uriMatch: RegExpExecArray | null;
  while ((uriMatch = uriRegex.exec(latin)) !== null) {
    const decoded = decodePdfLiteralString(uriMatch[1]).trim();
    if (decoded && /^https?:\/\//i.test(decoded)) {
      urls.push(decoded.replace(/[.,;:!?)]+$/, ""));
    }
  }

  // Collect all streams (decompressed if FlateDecode)
  const decompressedStreams: { dict: string; body: string }[] = [];
  const cmaps: CMap[] = [];

  let pos = 0;
  while (pos < latin.length) {
    const streamIdx = latin.indexOf("stream", pos);
    if (streamIdx === -1) break;

    // Verify it is a standalone stream keyword (after >> or whitespace)
    const afterKeyword = latin[streamIdx + 6];
    let dataStart = -1;
    if (afterKeyword === "\r" && latin[streamIdx + 7] === "\n") {
      dataStart = streamIdx + 8;
    } else if (afterKeyword === "\n") {
      dataStart = streamIdx + 7;
    } else {
      pos = streamIdx + 6;
      continue;
    }

    const endStreamIdx = latin.indexOf("endstream", dataStart);
    if (endStreamIdx === -1) break;

    const dictStart = Math.max(0, latin.lastIndexOf("<<", streamIdx));
    const dict = latin.slice(dictStart, streamIdx);

    let dataEnd = endStreamIdx;
    if (latin[dataEnd - 1] === "\n") dataEnd--;
    if (latin[dataEnd - 1] === "\r") dataEnd--;

    const rawSlice = buf.subarray(dataStart, dataEnd);
    let textStream: string | null = null;

    if (/\/FlateDecode\b/.test(dict)) {
      const inflated = tryInflate(rawSlice);
      if (inflated) textStream = inflated.toString("latin1");
    } else if (!/\/Filter\b/.test(dict)) {
      textStream = rawSlice.toString("latin1");
    }

    if (textStream) {
      if (
        textStream.includes("beginbfchar") ||
        textStream.includes("beginbfrange")
      ) {
        const cmap = parseToUnicodeCMap(textStream);
        if (cmap.size > 0) cmaps.push(cmap);
      } else if (textStream.includes("BT") && textStream.includes("ET")) {
        decompressedStreams.push({ dict, body: textStream });
      }
    }

    pos = endStreamIdx + 9;
  }

  // Extract text and coordinates using all discovered CMaps
  const allTextParts: string[] = [];
  const allPlacements: TextPlacement[] = [];

  for (const s of decompressedStreams) {
    const { text, placements } = extractTextFromPdfContentStream(s.body, cmaps);
    if (text) allTextParts.push(text);
    if (placements.length > 0) allPlacements.push(...placements);
  }

  const text = allTextParts.join("\n");
  const lines = normalizeLines(text);
  const textUrls = extractUrlsFromText(text);
  for (const u of textUrls) {
    if (!urls.includes(u)) urls.push(u);
  }

  const wordCount = text.split(/\s+/).filter(Boolean).length;
  if (pageCount === 0) {
    pageCount = Math.max(1, Math.ceil(wordCount / 480));
  }

  const hasMultipleColumns = detectMultiColumnPlacements(allPlacements);
  const garbageRatio = computeGarbageRatio(text);
  const isScannedOrEmpty = wordCount < 25;

  return {
    fileType: "pdf",
    text,
    lines,
    urls: Array.from(new Set(urls)),
    pageCount,
    wordCount,
    hasMultipleColumns,
    tableCount: 0,
    imageCount,
    isScannedOrEmpty,
    garbageRatio,
  };
}

export function parseResumeFile(buffer: Buffer, fileName: string): ParsedResume {
  const lower = fileName.toLowerCase();
  if (lower.endsWith(".docx")) {
    return parseDocxBuffer(buffer);
  }
  if (lower.endsWith(".pdf")) {
    return parsePdfBuffer(buffer);
  }
  if (lower.endsWith(".doc")) {
    throw new Error(
      "Legacy .doc files are not supported. Please save as .docx or .pdf and upload again."
    );
  }
  throw new Error("Unsupported file format. Please upload a PDF or DOCX resume.");
}
