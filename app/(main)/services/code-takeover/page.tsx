import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Software Project Stuck? Code Takeover & Project Rescue in India · Tech Engi",
  description: "Developer left mid-project? Verified engineers audit your codebase, write a completion plan and finish stalled or half-built apps milestone by milestone. 0% client fee.",
  alternates: { canonical: "https://techengi.in/services/code-takeover" },
  openGraph: {
    type: "website",
    url: "https://techengi.in/services/code-takeover",
    siteName: "Tech Engi",
    title: "Software Project Stuck? Code Takeover & Project Rescue in India · Tech Engi",
    description: "Developer left mid-project? Verified engineers audit your codebase, write a completion plan and finish stalled or half-built apps milestone by milestone. 0% client fee.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Project Stuck? Code Takeover & Project Rescue in India · Tech Engi",
    description: "Developer left mid-project? Verified engineers audit your codebase, write a completion plan and finish stalled or half-built apps milestone by milestone. 0% client fee.",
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
      "@id": "https://techengi.in/services/code-takeover#webpage",
      "url": "https://techengi.in/services/code-takeover",
      "name": "Software Project Stuck? Code Takeover & Project Rescue in India · Tech Engi",
      "description": "Developer left mid-project? Verified engineers audit your codebase, write a completion plan and finish stalled or half-built apps milestone by milestone. 0% client fee.",
      "breadcrumb": {
        "@id": "https://techengi.in/services/code-takeover#breadcrumb"
      },
      "about": {
        "@id": "https://techengi.in/services/code-takeover#service"
      }
    },
    {
      "@type": "Service",
      "@id": "https://techengi.in/services/code-takeover#service",
      "name": "Code takeover & project rescue",
      "serviceType": "Code takeover & project rescue",
      "description": "Developer left mid-project? Verified engineers audit your codebase, write a completion plan and finish stalled or half-built apps milestone by milestone. 0% client fee.",
      "url": "https://techengi.in/services/code-takeover",
      "provider": {
        "@id": "https://techengi.in/#organization"
      },
      "areaServed": {
        "@type": "Country",
        "name": "India"
      },
      "availableChannel": {
        "@type": "ServiceChannel",
        "serviceUrl": "https://techengi.in/start"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://techengi.in/services/code-takeover#breadcrumb",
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Code takeover & project rescue",
          "item": "https://techengi.in/services/code-takeover"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://techengi.in/services/code-takeover#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What if the code is a mess?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The audit says so honestly and the completion plan prices the clean-up, before you commit to more."
          }
        },
        {
          "@type": "Question",
          "name": "Can the same engineer stay on after?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. You can continue with the same engineer on new milestones."
          }
        },
        {
          "@type": "Question",
          "name": "Who owns the code?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You do. 100% IP transfers to you once each milestone is paid."
          }
        }
      ]
    }
  ]
};

export default function CodeTakeoverPage() {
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
<a href="#pricing" style={{ color: "#D5D9EA", textDecoration: "none" }}>Pricing</a>
<Link href="/blog" style={{ color: "#D5D9EA", textDecoration: "none" }}>Blog</Link>
</nav>
<Link href="/login" style={{ color: "#fff", textDecoration: "none", fontSize: "15px", padding: "12px 4px" }}>Log in</Link>
<Link href="/start" style={{ background: "#F0B31E", color: "#050A30", textDecoration: "none", fontWeight: "700", fontSize: "15px", padding: "12px 18px", borderRadius: "10px" }}>Post a project, free</Link>
</div>
</header>
<section style={{ background: "#050A30", color: "#fff", padding: "56px 24px 72px" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }}>
<nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#B3B9D9" }}><Link href="/services" style={{ color: "#B3B9D9" }}>Services</Link> <span aria-hidden="true">/</span> <span style={{ color: "#fff" }}>Code takeover &amp; project rescue</span></nav>
<div style={{ display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "center" }}>
<div style={{ flex: "1 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "12px" }}><div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "#F0B31E", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#050A30" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="4"></circle><path d="M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"></path></svg></div><span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "1.5px", color: "#F0B31E" }}>CODE TAKEOVER &amp; PROJECT RESCUE</span></div>
<h1 style={{ margin: "0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "54px", lineHeight: "1.05", letterSpacing: "-1.5px" }}>Your developer left. <span style={{ color: "#F0B31E" }}>We finish it.</span></h1>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#C4C9DE", maxWidth: "560px" }}>Half-built product, no documentation, no idea what works. An engineer audits the codebase, gives you a completion plan, then delivers it milestone by milestone.</p>
<div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
<Link href="/start" style={{ background: "#F0B31E", color: "#050A30", textDecoration: "none", fontWeight: "700", fontSize: "17px", padding: "16px 24px", borderRadius: "12px" }}>Post this project, free →</Link>
<a href="https://calendar.app.google/j4jLK7Uuim1cLygV9" style={{ border: "1px solid #3A4590", color: "#fff", textDecoration: "none", fontWeight: "600", fontSize: "17px", padding: "16px 22px", borderRadius: "12px" }}>Book a free consult</a>
</div>
</div>
<div style={{ flex: "1 1 400px", minWidth: "0", background: "#0E1648", border: "1px solid #222C66", borderRadius: "22px", padding: "28px", display: "flex", flexDirection: "column", gap: "22px", position: "relative" }}>
<div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "1.5px", color: "#B3B9D9" }}>HOW THIS SERVICE RUNS</div>
<div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "22px" }}>
<div style={{ position: "absolute", left: "25px", top: "26px", bottom: "26px", borderLeft: "3px dashed #3A4590" }}></div>
<div style={{ display: "flex", gap: "16px", alignItems: "center", position: "relative" }}>
<div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "50%", background: "#1A2560", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: "1" }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><path d="M14 3v6h6"></path></svg></div>
<div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px" }}>Audit</div><div style={{ fontSize: "14px", color: "#B3B9D9" }}>what works, what doesn&#x27;t</div></div>
</div><div style={{ display: "flex", gap: "16px", alignItems: "center", position: "relative" }}>
<div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "50%", background: "#1A2560", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: "1" }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"></path></svg></div>
<div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px" }}>Completion plan</div><div style={{ fontSize: "14px", color: "#B3B9D9" }}>scope + SOW</div></div>
</div><div style={{ display: "flex", gap: "16px", alignItems: "center", position: "relative" }}>
<div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "50%", background: "#1A2560", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: "1" }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"></path></svg></div>
<div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px" }}>Build</div><div style={{ fontSize: "14px", color: "#B3B9D9" }}>milestone by milestone</div></div>
</div><div style={{ display: "flex", gap: "16px", alignItems: "center", position: "relative" }}>
<div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "50%", background: "#F0B31E", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: "1" }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#050A30" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg></div>
<div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px" }}>Handover</div><div style={{ fontSize: "14px", color: "#B3B9D9" }}>docs + deploy</div></div>
</div>
</div>
</div>
</div>
</div>
</section>
<section style={{ padding: "0 24px" }}>
<div style={{ maxWidth: "1200px", margin: "-36px auto 0", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "18px", display: "flex", flexWrap: "wrap", overflow: "hidden", boxShadow: "0 14px 34px rgba(5,10,48,.1)", position: "relative" }}><div style={{ flex: "1 1 200px", minWidth: "0", padding: "22px 24px", borderRight: "1px solid #E1E4F0" }}><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "36px", color: "#050A30" }}>~2 hrs</div><div style={{ fontSize: "14px", color: "#4A5270", marginTop: "2px" }}>to a matched engineer</div></div><div style={{ flex: "1 1 200px", minWidth: "0", padding: "22px 24px", borderRight: "1px solid #E1E4F0" }}><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "36px", color: "#050A30" }}>25%</div><div style={{ fontSize: "14px", color: "#4A5270", marginTop: "2px" }}>to start, in escrow</div></div><div style={{ flex: "1 1 200px", minWidth: "0", padding: "22px 24px", borderRight: "1px solid #E1E4F0" }}><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "36px", color: "#050A30" }}>0%</div><div style={{ fontSize: "14px", color: "#4A5270", marginTop: "2px" }}>client fee</div></div></div>
</section>
<section style={{ padding: "80px 24px" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "26px" }}>
<div><div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "1.5px", color: "#7A5200" }}>WHAT YOU GET</div><h2 style={{ margin: "8px 0 0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "40px", lineHeight: "1.1" }}>Delivered, not just discussed</h2></div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}><div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "19px" }}>Codebase audit</div></div><div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"></path></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "19px" }}>Completion plan + SOW</div></div><div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"></path></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "19px" }}>Milestone delivery</div></div><div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><path d="M14 3v6h6"></path></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "19px" }}>Documentation</div></div><div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1 0 8z"></path></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "19px" }}>Deployment</div></div><div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="4"></circle><path d="M2 21c0-4 3-7 7-7s7 3 7 7"></path><path d="M16 4a4 4 0 0 1 0 8M22 21c0-3-1.5-5.5-4-6.5"></path></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "19px" }}>Knowledge transfer</div></div></div>
</div>
</section>
<section style={{ padding: "80px 24px", background: "#050A30", color: "#fff" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "26px" }}>
<h2 style={{ margin: "0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "40px", lineHeight: "1.1" }}>Built for</h2>
<div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}><div style={{ flex: "1 1 300px", minWidth: "0", background: "#0E1648", border: "1px solid #222C66", borderRadius: "18px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}><div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#F0B31E", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#050A30" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 15c-1 2-1 4-1 4s2 0 4-1"></path><path d="M9 15l-3-3c2-5 6-9 13-9 0 7-4 11-9 13z"></path><circle cx="15" cy="9" r="1.5"></circle></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "21px" }}>Founders</div><div style={{ fontSize: "15px", color: "#C4C9DE", lineHeight: "1.5" }}>Your build stalled halfway and money is burning.</div></div><div style={{ flex: "1 1 300px", minWidth: "0", background: "#0E1648", border: "1px solid #222C66", borderRadius: "18px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}><div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#F0B31E", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#050A30" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"></path><path d="M3 13l9 5 9-5"></path></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "21px" }}>Agencies</div><div style={{ fontSize: "15px", color: "#C4C9DE", lineHeight: "1.5" }}>Overflow projects you can&#x27;t staff.</div></div><div style={{ flex: "1 1 300px", minWidth: "0", background: "#0E1648", border: "1px solid #222C66", borderRadius: "18px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}><div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#F0B31E", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#050A30" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="1"></rect><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"></path></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "21px" }}>Company teams</div><div style={{ fontSize: "15px", color: "#C4C9DE", lineHeight: "1.5" }}>A key developer quit mid-project.</div></div></div>
</div>
</section>
<section style={{ padding: "80px 24px", background: "#fff" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "34px" }}>
<h2 style={{ margin: "0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "40px", lineHeight: "1.1" }}>Post now. Work starts in about 2 hours.</h2>
<div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}><div style={{ flex: "1 1 220px", minWidth: "0", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", textAlign: "center" }}><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "26px", color: "#050A30" }}>0:00</div><div style={{ width: "84px", height: "84px", borderRadius: "50%", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg></div><div style={{ fontWeight: "700", fontSize: "17px" }}>Post the problem</div><div style={{ fontSize: "14px", color: "#4A5270", marginTop: "-6px" }}>free, 2 minutes</div></div><div style={{ flex: "1 1 220px", minWidth: "0", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", textAlign: "center" }}><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "26px", color: "#050A30" }}>0:05</div><div style={{ width: "84px", height: "84px", borderRadius: "50%", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg></div><div style={{ fontWeight: "700", fontSize: "17px" }}>Fund 25%</div><div style={{ fontSize: "14px", color: "#4A5270", marginTop: "-6px" }}>held in escrow</div></div><div style={{ flex: "1 1 220px", minWidth: "0", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", textAlign: "center" }}><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "26px", color: "#050A30" }}>0:40</div><div style={{ width: "84px", height: "84px", borderRadius: "50%", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="4"></circle><path d="M2 21c0-4 3-7 7-7s7 3 7 7"></path><path d="M16 4a4 4 0 0 1 0 8M22 21c0-3-1.5-5.5-4-6.5"></path></svg></div><div style={{ fontWeight: "700", fontSize: "17px" }}>See your shortlist</div><div style={{ fontSize: "14px", color: "#4A5270", marginTop: "-6px" }}>ranked by Nashedi</div></div><div style={{ flex: "1 1 220px", minWidth: "0", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", textAlign: "center" }}><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "26px", color: "#7A5200" }}>2:00</div><div style={{ width: "84px", height: "84px", borderRadius: "50%", background: "#F0B31E", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#050A30" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 15c-1 2-1 4-1 4s2 0 4-1"></path><path d="M9 15l-3-3c2-5 6-9 13-9 0 7-4 11-9 13z"></path><circle cx="15" cy="9" r="1.5"></circle></svg></div><div style={{ fontWeight: "700", fontSize: "17px" }}>Work starts</div><div style={{ fontSize: "14px", color: "#4A5270", marginTop: "-6px" }}>NDA signed</div></div></div>
</div>
</section>
<section id="pricing" style={{ padding: "80px 24px", background: "#050A30", color: "#fff" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "26px" }}>
<h2 style={{ margin: "0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "40px", lineHeight: "1.1" }}>Your budget is the price. <span style={{ color: "#F0B31E" }}>Not a rupee more.</span></h2>
<div style={{ background: "#0E1648", border: "1px solid #222C66", borderRadius: "20px", padding: "26px" }}>
<div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", fontSize: "15px", marginBottom: "14px" }}><span style={{ fontWeight: "700" }}>You set the budget</span><span style={{ color: "#B3B9D9" }}>0% client fee · ₹0 to post · no subscription</span></div>
<div style={{ display: "flex", height: "84px", borderRadius: "14px", overflow: "hidden", fontWeight: "700" }}>
<div style={{ width: "25%", background: "#F0B31E", color: "#050A30", display: "flex", alignItems: "center", gap: "12px", padding: "0 16px", boxSizing: "border-box" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#050A30" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg><div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "22px" }}>25%</div><div style={{ fontSize: "12px" }}>to start, in escrow</div></div></div>
<div style={{ flex: "1", display: "flex" }}>
<div style={{ flex: "1", background: "#1A2560", borderLeft: "3px solid #050A30", display: "flex", alignItems: "center", gap: "10px", padding: "0 16px" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3DDC97" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg><span style={{ fontSize: "15px" }}>M1</span></div>
<div style={{ flex: "1", background: "#1A2560", borderLeft: "3px solid #050A30", display: "flex", alignItems: "center", gap: "10px", padding: "0 16px" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3DDC97" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg><span style={{ fontSize: "15px" }}>M2</span></div>
<div style={{ flex: "1", background: "#1A2560", borderLeft: "3px solid #050A30", display: "flex", alignItems: "center", gap: "10px", padding: "0 16px" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3DDC97" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg><span style={{ fontSize: "15px" }}>M3</span></div>
</div>
</div>
<div style={{ display: "flex", fontSize: "14px", fontWeight: "700", marginTop: "10px" }}><div style={{ width: "25%", color: "#F0B31E" }}>Matching starts</div><div style={{ flex: "1", textAlign: "center", color: "#fff" }}>75% released only when you approve each milestone</div></div>
</div>
</div>
</section>
<section style={{ padding: "80px 24px" }}>
<div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "14px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "40px" }}>
<h2 style={{ margin: "0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "32px", lineHeight: "1.15" }}>Software project stuck? Code takeover and project rescue</h2>
<p style={{ margin: "0", fontSize: "16px", color: "#4A5270", lineHeight: "1.65" }}>When a developer leaves mid-project, Tech Engi helps you take over the codebase and finish the app. A verified engineer runs a code audit, writes a completion plan and SOW, then rescues the stalled project milestone by milestone, including half-built and vibe-coded apps.</p>
<p style={{ margin: "0", fontSize: "16px", color: "#4A5270", lineHeight: "1.65" }}>Post your project free, set your own budget and get a matched engineer in about 2 hours. No bidding, 0% client fee, NDA before code access and 100% IP transferred to you.</p>
</div>
<h2 style={{ margin: "0 0 10px", fontFamily: "'Space Grotesk',sans-serif", fontSize: "40px", lineHeight: "1.1" }}>Questions</h2>
<details style={{ background: "#fff", border: "1px solid #E1E4F0", borderRadius: "14px", padding: "18px 22px" }}><summary style={{ cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px", listStylePosition: "outside" }}>What if the code is a mess?</summary><p style={{ margin: "12px 0 0", fontSize: "15px", color: "#4A5270", lineHeight: "1.55" }}>The audit says so honestly and the completion plan prices the clean-up, before you commit to more.</p></details><details style={{ background: "#fff", border: "1px solid #E1E4F0", borderRadius: "14px", padding: "18px 22px" }}><summary style={{ cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px", listStylePosition: "outside" }}>Can the same engineer stay on after?</summary><p style={{ margin: "12px 0 0", fontSize: "15px", color: "#4A5270", lineHeight: "1.55" }}>Yes. You can continue with the same engineer on new milestones.</p></details><details style={{ background: "#fff", border: "1px solid #E1E4F0", borderRadius: "14px", padding: "18px 22px" }}><summary style={{ cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px", listStylePosition: "outside" }}>Who owns the code?</summary><p style={{ margin: "12px 0 0", fontSize: "15px", color: "#4A5270", lineHeight: "1.55" }}>You do. 100% IP transfers to you once each milestone is paid.</p></details>
</div>
</section>
<section style={{ padding: "0 24px 80px" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "20px" }}>
<h2 style={{ margin: "0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "28px" }}>Related services</h2>
<div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}><Link href="/services/bug-fixing" style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px", textDecoration: "none", color: "#050A30" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="7" y="7" width="10" height="13" rx="5"></rect><path d="M12 7V4M4 13h3M17 13h3M5 8l2 2M19 8l-2 2M5 19l2-2M19 19l-2-2"></path></svg></div><div style={{ flex: "1", fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px" }}>AI &amp; code bug fixing</div><span aria-hidden="true" style={{ fontWeight: "700" }}>→</span></Link><Link href="/services/mvp-development" style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px", textDecoration: "none", color: "#050A30" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 15c-1 2-1 4-1 4s2 0 4-1"></path><path d="M9 15l-3-3c2-5 6-9 13-9 0 7-4 11-9 13z"></path><circle cx="15" cy="9" r="1.5"></circle></svg></div><div style={{ flex: "1", fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px" }}>MVP &amp; product development</div><span aria-hidden="true" style={{ fontWeight: "700" }}>→</span></Link><Link href="/services/backend-engineering" style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px", textDecoration: "none", color: "#050A30" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"></path><path d="M3 13l9 5 9-5"></path></svg></div><div style={{ flex: "1", fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px" }}>Backend engineering</div><span aria-hidden="true" style={{ fontWeight: "700" }}>→</span></Link></div>
<Link href="/services" style={{ fontWeight: "700", fontSize: "15px" }}>← All 8 services</Link>
</div>
</section>
<section style={{ padding: "64px 24px", background: "#F0B31E", textAlign: "center" }}>
<div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "16px", alignItems: "center" }}>
<h2 style={{ margin: "0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "40px", lineHeight: "1.1" }}>Start with 25%. Pay the rest on approval.</h2>
<Link href="/start" style={{ background: "#050A30", color: "#fff", textDecoration: "none", fontWeight: "700", fontSize: "17px", padding: "16px 26px", borderRadius: "12px" }}>Post this project, free →</Link>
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
