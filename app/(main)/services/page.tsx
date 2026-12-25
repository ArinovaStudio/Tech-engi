import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Hire Freelance Developers in India | Software Development Services · Tech Engi",
  description: "Hire verified freelance developers in India for bug fixing, code takeover, MVP, backend, ERP/CRM, AI and PCB projects. No bidding, 0% client fee, matched in about 2 hours.",
  alternates: { canonical: "https://techengi.in/services" },
  openGraph: {
    type: "website",
    url: "https://techengi.in/services",
    siteName: "Tech Engi",
    title: "Hire Freelance Developers in India | Software Development Services · Tech Engi",
    description: "Hire verified freelance developers in India for bug fixing, code takeover, MVP, backend, ERP/CRM, AI and PCB projects. No bidding, 0% client fee, matched in about 2 hours.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire Freelance Developers in India | Software Development Services · Tech Engi",
    description: "Hire verified freelance developers in India for bug fixing, code takeover, MVP, backend, ERP/CRM, AI and PCB projects. No bidding, 0% client fee, matched in about 2 hours.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://techengi.in/#organization",
      "name": "Tech Engi",
      "url": "https://techengi.in",
      "email": "support@techengi.in",
      "sameAs": [
        "https://www.linkedin.com/company/tech-engi"
      ]
    },
    {
      "@type": "WebPage",
      "@id": "https://techengi.in/services#webpage",
      "url": "https://techengi.in/services",
      "name": "Hire Freelance Developers in India | Software Development Services · Tech Engi",
      "description": "Hire verified freelance developers in India for bug fixing, code takeover, MVP, backend, ERP/CRM, AI and PCB projects. No bidding, 0% client fee, matched in about 2 hours.",
      "isPartOf": {
        "@id": "https://techengi.in/#website"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://techengi.in/#website",
      "url": "https://techengi.in",
      "name": "Tech Engi",
      "publisher": {
        "@id": "https://techengi.in/#organization"
      }
    },
    {
      "@type": "ItemList",
      "name": "Tech Engi services",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "url": "https://techengi.in/services/bug-fixing",
          "name": "AI & code bug fixing"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "url": "https://techengi.in/services/code-takeover",
          "name": "Code takeover & project rescue"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "url": "https://techengi.in/services/co-worker",
          "name": "Co-Worker · 12 hours"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "url": "https://techengi.in/services/backend-engineering",
          "name": "Backend engineering"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "url": "https://techengi.in/services/mvp-development",
          "name": "MVP & product development"
        },
        {
          "@type": "ListItem",
          "position": 6,
          "url": "https://techengi.in/services/custom-business-software",
          "name": "Custom business software"
        },
        {
          "@type": "ListItem",
          "position": 7,
          "url": "https://techengi.in/services/ai-development",
          "name": "AI development"
        },
        {
          "@type": "ListItem",
          "position": 8,
          "url": "https://techengi.in/services/hardware-pcb-embedded",
          "name": "Hardware, PCB & embedded"
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://techengi.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://techengi.in/services"
        }
      ]
    }
  ]
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
<div style={{ width: "100%", minHeight: "100vh", background: "#F6F7FB", color: "#050A30", fontFamily: "Inter,system-ui,sans-serif" }}>
<header style={{ background: "#050A30", color: "#fff", position: "sticky", top: "0", zIndex: "5" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "14px 24px", display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap" }}>
<Link href="/services" style={{ color: "#fff", textDecoration: "none", fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "21px" }}>{'{'} TECH<span style={{ color: "#F0B31E" }}>·</span>ENGI {'}'}</Link>
<nav aria-label="Main" style={{ display: "flex", gap: "22px", flexWrap: "wrap", flex: "1 1 auto", fontSize: "15px" }}>
<Link href="/services" style={{ color: "#F0B31E", textDecoration: "none", fontWeight: "600" }}>Services</Link>
<Link href="/services/co-worker" style={{ color: "#D5D9EA", textDecoration: "none" }}>Co-Worker</Link>
<Link href="/register" style={{ color: "#D5D9EA", textDecoration: "none" }}>For engineers</Link>
<Link href="/#pricing" style={{ color: "#D5D9EA", textDecoration: "none" }}>Pricing</Link>
<Link href="/blog" style={{ color: "#D5D9EA", textDecoration: "none" }}>Blog</Link>
</nav>
<Link href="/login" style={{ color: "#fff", textDecoration: "none", fontSize: "15px", padding: "12px 4px" }}>Log in</Link>
<Link href="/start" style={{ background: "#F0B31E", color: "#050A30", textDecoration: "none", fontWeight: "700", fontSize: "15px", padding: "12px 18px", borderRadius: "10px" }}>Post a project, free</Link>
</div>
</header>
<section style={{ background: "#050A30", color: "#fff", padding: "72px 24px 120px" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "1.5px", color: "#F0B31E" }}>SERVICES</div>
<h1 style={{ margin: "0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "56px", lineHeight: "1.05", letterSpacing: "-1.5px", maxWidth: "820px" }}>8 ways to get your product built. <span style={{ color: "#F0B31E" }}>Zero bidding.</span></h1>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.55", color: "#C4C9DE", maxWidth: "620px" }}>Pick a service, set your own budget, start with 25%. A verified engineer is usually matched in about 2 hours.</p>
<div style={{ display: "flex", gap: "10px", flexWrap: "wrap", fontSize: "14px", fontWeight: "600" }}>
<span style={{ border: "1px solid #2A3470", borderRadius: "999px", padding: "8px 14px", color: "#D5D9EA" }}>0% client fee</span>
<span style={{ border: "1px solid #2A3470", borderRadius: "999px", padding: "8px 14px", color: "#D5D9EA" }}>NDA before access</span>
<span style={{ border: "1px solid #2A3470", borderRadius: "999px", padding: "8px 14px", color: "#D5D9EA" }}>Escrow, milestone by milestone</span>
<span style={{ border: "1px solid #2A3470", borderRadius: "999px", padding: "8px 14px", color: "#D5D9EA" }}>100% IP yours</span>
</div>
</div>
</section>
{/* 8 service cards */}
<section style={{ padding: "0 24px 72px", marginTop: "-72px" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "16px" }}>
<Link href="/services/bug-fixing" style={{ flex: "1 1 260px", minWidth: "0", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "18px", padding: "24px", textDecoration: "none", color: "#050A30", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "0 12px 30px rgba(5,10,48,.08)" }}>
<div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="7" y="7" width="10" height="13" rx="5"></rect><path d="M12 7V4M4 13h3M17 13h3M5 8l2 2M19 8l-2 2M5 19l2-2M19 19l-2-2"></path></svg></div>
<div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "21px" }}>AI &amp; code bug fixing</div>
<div style={{ fontSize: "14px", color: "#4A5270", lineHeight: "1.5" }}>Broken build or AI-written mess, fixed by a human.</div>
<div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "6px" }}><span style={{ fontSize: "12px", fontWeight: "700", background: "#FFF4D6", color: "#7A5200", borderRadius: "6px", padding: "5px 8px" }}>Most requested</span><span style={{ fontWeight: "700", fontSize: "14px" }}>Explore →</span></div>
</Link>
<Link href="/services/code-takeover" style={{ flex: "1 1 260px", minWidth: "0", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "18px", padding: "24px", textDecoration: "none", color: "#050A30", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "0 12px 30px rgba(5,10,48,.08)" }}>
<div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="4"></circle><path d="M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"></path></svg></div>
<div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "21px" }}>Code takeover &amp; rescue</div>
<div style={{ fontSize: "14px", color: "#4A5270", lineHeight: "1.5" }}>Last developer left? We audit and finish it.</div>
<div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "6px" }}><span style={{ fontSize: "12px", fontWeight: "700", background: "#EEF0F8", color: "#2A3470", borderRadius: "6px", padding: "5px 8px" }}>Stalled projects</span><span style={{ fontWeight: "700", fontSize: "14px" }}>Explore →</span></div>
</Link>
<Link href="/services/co-worker" style={{ flex: "1 1 260px", minWidth: "0", background: "#F0B31E", border: "1px solid #D99D10", borderRadius: "18px", padding: "24px", textDecoration: "none", color: "#050A30", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "0 12px 30px rgba(5,10,48,.12)" }}>
<div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 3"></path></svg></div>
<div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "21px" }}>Co-Worker · 12 hours</div>
<div style={{ fontSize: "14px", color: "#3A2E00", lineHeight: "1.5" }}>One verified engineer on your work today.</div>
<div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "6px" }}><span style={{ fontSize: "12px", fontWeight: "700", background: "#050A30", color: "#F0B31E", borderRadius: "6px", padding: "5px 8px" }}>₹3,480 flat</span><span style={{ fontWeight: "700", fontSize: "14px" }}>Explore →</span></div>
</Link>
<Link href="/services/backend-engineering" style={{ flex: "1 1 260px", minWidth: "0", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "18px", padding: "24px", textDecoration: "none", color: "#050A30", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "0 12px 30px rgba(5,10,48,.08)" }}>
<div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"></path><path d="M3 13l9 5 9-5"></path></svg></div>
<div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "21px" }}>Backend engineering</div>
<div style={{ fontSize: "14px", color: "#4A5270", lineHeight: "1.5" }}>APIs, databases and integrations that scale.</div>
<div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "6px" }}><span style={{ fontSize: "12px", fontWeight: "700", background: "#EEF0F8", color: "#2A3470", borderRadius: "6px", padding: "5px 8px" }}>B2B favourite</span><span style={{ fontWeight: "700", fontSize: "14px" }}>Explore →</span></div>
</Link>
<Link href="/services/mvp-development" style={{ flex: "1 1 260px", minWidth: "0", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "18px", padding: "24px", textDecoration: "none", color: "#050A30", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "0 12px 30px rgba(5,10,48,.08)" }}>
<div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 15c-1 2-1 4-1 4s2 0 4-1"></path><path d="M9 15l-3-3c2-5 6-9 13-9 0 7-4 11-9 13z"></path><circle cx="15" cy="9" r="1.5"></circle></svg></div>
<div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "21px" }}>MVP &amp; product build</div>
<div style={{ fontSize: "14px", color: "#4A5270", lineHeight: "1.5" }}>Idea to live product, without a full team.</div>
<div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "6px" }}><span style={{ fontSize: "12px", fontWeight: "700", background: "#EEF0F8", color: "#2A3470", borderRadius: "6px", padding: "5px 8px" }}>Founders</span><span style={{ fontWeight: "700", fontSize: "14px" }}>Explore →</span></div>
</Link>
<Link href="/services/custom-business-software" style={{ flex: "1 1 260px", minWidth: "0", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "18px", padding: "24px", textDecoration: "none", color: "#050A30", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "0 12px 30px rgba(5,10,48,.08)" }}>
<div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9l2-5h14l2 5"></path><path d="M4 9v11h16V9"></path><path d="M9 20v-6h6v6"></path></svg></div>
<div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "21px" }}>Custom business software</div>
<div style={{ fontSize: "14px", color: "#4A5270", lineHeight: "1.5" }}>ERP, CRM, billing, e-commerce. You own it.</div>
<div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "6px" }}><span style={{ fontSize: "12px", fontWeight: "700", background: "#EEF0F8", color: "#2A3470", borderRadius: "6px", padding: "5px 8px" }}>No SaaS rent</span><span style={{ fontWeight: "700", fontSize: "14px" }}>Explore →</span></div>
</Link>
<Link href="/services/ai-development" style={{ flex: "1 1 260px", minWidth: "0", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "18px", padding: "24px", textDecoration: "none", color: "#050A30", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "0 12px 30px rgba(5,10,48,.08)" }}>
<div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"></path><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"></path></svg></div>
<div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "21px" }}>AI development</div>
<div style={{ fontSize: "14px", color: "#4A5270", lineHeight: "1.5" }}>Chatbots, RAG and automation that ship.</div>
<div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "6px" }}><span style={{ fontSize: "12px", fontWeight: "700", background: "#EEF0F8", color: "#2A3470", borderRadius: "6px", padding: "5px 8px" }}>n8n · Make · LLMs</span><span style={{ fontWeight: "700", fontSize: "14px" }}>Explore →</span></div>
</Link>
<Link href="/services/hardware-pcb-embedded" style={{ flex: "1 1 260px", minWidth: "0", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "18px", padding: "24px", textDecoration: "none", color: "#050A30", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "0 12px 30px rgba(5,10,48,.08)" }}>
<div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="1"></rect><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"></path></svg></div>
<div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "21px" }}>Hardware, PCB &amp; embedded</div>
<div style={{ fontSize: "14px", color: "#4A5270", lineHeight: "1.5" }}>Schematic to working device, one place.</div>
<div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "6px" }}><span style={{ fontSize: "12px", fontWeight: "700", background: "#EEF0F8", color: "#2A3470", borderRadius: "6px", padding: "5px 8px" }}>IoT · firmware</span><span style={{ fontWeight: "700", fontSize: "14px" }}>Explore →</span></div>
</Link>
</div>
</section>
{/* Quick chooser */}
<section style={{ padding: "72px 24px", background: "#fff" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "40px" }}>
<div style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
<div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "1.5px", color: "#7A5200" }}>QUICK CHOOSER</div>
<h2 style={{ margin: "0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "40px", lineHeight: "1.1" }}>Which one do I need?</h2>
<p style={{ margin: "0", fontSize: "16px", color: "#4A5270", lineHeight: "1.55" }}>Pick your situation. Still unsure? Nashedi AI will scope it for you.</p>
</div>
<div style={{ flex: "2 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
<Link href="/services/bug-fixing" style={{ display: "flex", alignItems: "center", gap: "14px", border: "1px solid #E1E4F0", borderRadius: "14px", padding: "16px 18px", textDecoration: "none", color: "#050A30" }}><span style={{ flex: "1", fontSize: "16px" }}>“My app is broken or crashing”</span><span style={{ fontWeight: "700" }}>Bug fixing →</span></Link>
<Link href="/services/code-takeover" style={{ display: "flex", alignItems: "center", gap: "14px", border: "1px solid #E1E4F0", borderRadius: "14px", padding: "16px 18px", textDecoration: "none", color: "#050A30" }}><span style={{ flex: "1", fontSize: "16px" }}>“It’s half-built and my developer left”</span><span style={{ fontWeight: "700" }}>Code takeover →</span></Link>
<Link href="/services/co-worker" style={{ display: "flex", alignItems: "center", gap: "14px", border: "1px solid #E1E4F0", borderRadius: "14px", padding: "16px 18px", textDecoration: "none", color: "#050A30" }}><span style={{ flex: "1", fontSize: "16px" }}>“I need an extra pair of hands today”</span><span style={{ fontWeight: "700" }}>Co-Worker →</span></Link>
<Link href="/services/mvp-development" style={{ display: "flex", alignItems: "center", gap: "14px", border: "1px solid #E1E4F0", borderRadius: "14px", padding: "16px 18px", textDecoration: "none", color: "#050A30" }}><span style={{ flex: "1", fontSize: "16px" }}>“I have an idea and need a product”</span><span style={{ fontWeight: "700" }}>MVP build →</span></Link>
<Link href="/services/custom-business-software" style={{ display: "flex", alignItems: "center", gap: "14px", border: "1px solid #E1E4F0", borderRadius: "14px", padding: "16px 18px", textDecoration: "none", color: "#050A30" }}><span style={{ flex: "1", fontSize: "16px" }}>“My business runs on Excel and WhatsApp”</span><span style={{ fontWeight: "700" }}>Business software →</span></Link>
</div>
</div>
</section>
{/* Ways to work */}
<section style={{ padding: "72px 24px", background: "#050A30", color: "#fff" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }}>
<h2 style={{ margin: "0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "40px", lineHeight: "1.1" }}>Three ways to work with us</h2>
<div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
<div style={{ flex: "1 1 300px", minWidth: "0", background: "#0E1648", border: "1px solid #222C66", borderRadius: "18px", padding: "26px", display: "flex", flexDirection: "column", gap: "10px" }}>
<div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "44px", fontWeight: "700", color: "#F0B31E" }}>1</div>
<div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "22px", fontWeight: "700" }}>Hire one engineer</div>
<div style={{ fontSize: "15px", color: "#C4C9DE", lineHeight: "1.5" }}>A verified expert for a scoped task. You manage, we protect payment.</div>
</div>
<div style={{ flex: "1 1 300px", minWidth: "0", background: "#0E1648", border: "1px solid #222C66", borderRadius: "18px", padding: "26px", display: "flex", flexDirection: "column", gap: "10px" }}>
<div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "44px", fontWeight: "700", color: "#F0B31E" }}>2</div>
<div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "22px", fontWeight: "700" }}>Get a managed team</div>
<div style={{ fontSize: "15px", color: "#C4C9DE", lineHeight: "1.5" }}>Frontend, backend, QA and DevOps, assembled and coordinated by Tech Engi.</div>
</div>
<div style={{ flex: "1 1 300px", minWidth: "0", background: "#F0B31E", color: "#050A30", borderRadius: "18px", padding: "26px", display: "flex", flexDirection: "column", gap: "10px" }}>
<div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "44px", fontWeight: "700" }}>3</div>
<div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "22px", fontWeight: "700" }}>We deliver the product</div>
<div style={{ fontSize: "15px", lineHeight: "1.5" }}>Tech Engi owns delivery, QA-tests the output, and you pay on passed milestones.</div>
</div>
</div>
</div>
</section>
<section style={{ padding: "72px 24px", background: "#fff" }}>
<div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "12px" }}>
<h2 style={{ margin: "0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "32px", lineHeight: "1.15" }}>Hire verified freelance developers in India, without bidding</h2>
<p style={{ margin: "0", fontSize: "16px", color: "#4A5270", lineHeight: "1.65" }}>Tech Engi is a freelance software development platform for startups, SMBs and enterprises. Hire developers for bug fixing, code takeover, MVP development, backend engineering, custom ERP and CRM software, AI development and PCB or embedded hardware, all in one place.</p>
<p style={{ margin: "0", fontSize: "16px", color: "#4A5270", lineHeight: "1.65" }}>Set your own budget, post your project free and get matched with a verified engineer in about 2 hours. You pay 0% client fee, start with 25% in escrow and own 100% of the code.</p>
</div>
</section>
{/* Nashedi band */}
<section style={{ padding: "72px 24px", background: "#F6F7FB" }}>
<div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "18px", alignItems: "center", textAlign: "center" }}>
<h2 style={{ margin: "0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "40px", lineHeight: "1.1" }}>Not sure? Just describe the problem.</h2>
<p style={{ margin: "0", fontSize: "17px", color: "#4A5270" }}>Nashedi AI turns it into a scope, budget and the right engineer.</p>
<div style={{ display: "flex", gap: "10px", width: "100%", flexWrap: "wrap" }}>
<label htmlFor="nashedi-box" style={{ position: "absolute", left: "-9999px" }}>Describe your problem</label>
<input id="nashedi-box" type="text" placeholder="e.g. My Shopify checkout fails for UPI payments" style={{ flex: "1 1 360px", minWidth: "0", fontSize: "17px", padding: "17px 18px", border: "1.5px solid #C9CDE0", borderRadius: "12px", fontFamily: "Inter,sans-serif", boxSizing: "border-box" }} />
<Link href="/start" style={{ background: "#050A30", color: "#fff", textDecoration: "none", fontWeight: "700", fontSize: "17px", padding: "17px 24px", borderRadius: "12px" }}>Ask Nashedi →</Link>
</div>
</div>
</section>
{/* CTA + footer */}
<section style={{ padding: "64px 24px", background: "#F0B31E", textAlign: "center" }}>
<div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "16px", alignItems: "center" }}>
<h2 style={{ margin: "0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "40px", lineHeight: "1.1" }}>Your budget is the price. Start with 25%.</h2>
<Link href="/start" style={{ background: "#050A30", color: "#fff", textDecoration: "none", fontWeight: "700", fontSize: "17px", padding: "16px 26px", borderRadius: "12px" }}>Post my project, free →</Link>
</div>
</section>
<footer style={{ background: "#050A30", color: "#C4C9DE", padding: "36px 24px", fontSize: "14px" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "space-between" }}>
<span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", color: "#fff" }}>{'{'} TECH<span style={{ color: "#F0B31E" }}>·</span>ENGI {'}'}</span>
<span>support@techengi.in · © 2026 Tech Engi</span>
</div>
</footer>
</div>
    </>
  );
}
