import { createImageUrlBuilder } from "@sanity/image-url";
import { dataset, projectId } from "../env";

const imageBuilder = createImageUrlBuilder({
  projectId: projectId || "placeholder",
  dataset: dataset || "production",
});

type SanityImageSource = Parameters<ReturnType<typeof createImageUrlBuilder>["image"]>[0];

type ImageLike = {
  _ref?: string;
  asset?: {
    _id?: string;
    _ref?: string;
    url?: string;
  } | null;
};

function hasBuildableAsset(source: unknown): source is SanityImageSource {
  if (!source || typeof source !== "object") return false;
  const obj = source as ImageLike;
  if (typeof obj._ref === "string" && obj._ref.trim().length > 0) return true;
  if (obj.asset && typeof obj.asset === "object") {
    const hasId = typeof obj.asset._id === "string" && obj.asset._id.trim().length > 0;
    const hasRef = typeof obj.asset._ref === "string" && obj.asset._ref.trim().length > 0;
    return hasId || hasRef;
  }
  return false;
}

export const urlForImage = (source: unknown) => {
  if (!hasBuildableAsset(source)) {
    return undefined;
  }
  try {
    return imageBuilder?.image(source).auto("format").fit("max");
  } catch {
    return undefined;
  }
};

export function getSanityImageUrl(
  source: unknown,
  options?: {
    width?: number;
    height?: number;
    fit?: "clip" | "crop" | "fill" | "fillmax" | "max" | "scale" | "min";
  }
): string | null {
  if (!source) return null;
  if (typeof source === "string") {
    return source.trim().length > 0 ? source.trim() : null;
  }
  if (typeof source !== "object") return null;

  const obj = source as ImageLike;

  try {
    let builder = urlForImage(source);
    if (builder) {
      if (options?.width) builder = builder.width(options.width);
      if (options?.height) builder = builder.height(options.height);
      if (options?.fit) builder = builder.fit(options.fit);
      const builtUrl = builder.url();
      if (builtUrl) return builtUrl;
    }
  } catch {
    // Fall back to direct asset URL if available
  }

  const directUrl = obj.asset?.url;
  return typeof directUrl === "string" && directUrl.trim().length > 0
    ? directUrl.trim()
    : null;
}
