import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Hire Backend Developers in India | API, Database & Integration · Tech Engi",
  description: "Hire verified backend developers in India for REST and GraphQL APIs, database design, auth, payment gateway integration and cloud deployment. No bidding, 0% client fee.",
  alternates: { canonical: "https://techengi.in/services/backend-engineering" },
  openGraph: {
    type: "website",
    url: "https://techengi.in/services/backend-engineering",
    siteName: "Tech Engi",
    title: "Hire Backend Developers in India | API, Database & Integration · Tech Engi",
    description: "Hire verified backend developers in India for REST and GraphQL APIs, database design, auth, payment gateway integration and cloud deployment. No bidding, 0% client fee.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire Backend Developers in India | API, Database & Integration · Tech Engi",
    description: "Hire verified backend developers in India for REST and GraphQL APIs, database design, auth, payment gateway integration and cloud deployment. No bidding, 0% client fee.",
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
      "@id": "https://techengi.in/services/backend-engineering#webpage",
      "url": "https://techengi.in/services/backend-engineering",
      "name": "Hire Backend Developers in India | API, Database & Integration · Tech Engi",
      "description": "Hire verified backend developers in India for REST and GraphQL APIs, database design, auth, payment gateway integration and cloud deployment. No bidding, 0% client fee.",
      "breadcrumb": {
        "@id": "https://techengi.in/services/backend-engineering#breadcrumb"
      },
      "about": {
        "@id": "https://techengi.in/services/backend-engineering#service"
      }
    },
    {
      "@type": "Service",
      "@id": "https://techengi.in/services/backend-engineering#service",
      "name": "Backend engineering",
      "serviceType": "Backend engineering",
      "description": "Hire verified backend developers in India for REST and GraphQL APIs, database design, auth, payment gateway integration and cloud deployment. No bidding, 0% client fee.",
      "url": "https://techengi.in/services/backend-engineering",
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
      "@id": "https://techengi.in/services/backend-engineering#breadcrumb",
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
          "name": "Backend engineering",
          "item": "https://techengi.in/services/backend-engineering"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://techengi.in/services/backend-engineering#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which stacks?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Node.js, Python, Java, Go, PostgreSQL, MongoDB and major clouds. Nashedi matches by your stack."
          }
        },
        {
          "@type": "Question",
          "name": "Can you work with our existing team?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Engineers join your repo and workflow under NDA."
          }
        },
        {
          "@type": "Question",
          "name": "Do we get documentation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Every milestone ships with API docs and handover notes."
          }
        }
      ]
    }
  ]
};

export default function BackendEngineeringPage() {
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
<nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#B3B9D9" }}><Link href="/services" style={{ color: "#B3B9D9" }}>Services</Link> <span aria-hidden="true">/</span> <span style={{ color: "#fff" }}>Backend engineering</span></nav>
<div style={{ display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "center" }}>
<div style={{ flex: "1 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "12px" }}><div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "#F0B31E", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#050A30" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"></path><path d="M3 13l9 5 9-5"></path></svg></div><span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "1.5px", color: "#F0B31E" }}>BACKEND ENGINEERING</span></div>
<h1 style={{ margin: "0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "54px", lineHeight: "1.05", letterSpacing: "-1.5px" }}>Backend that holds up <span style={{ color: "#F0B31E" }}>when you grow.</span></h1>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#C4C9DE", maxWidth: "560px" }}>APIs, databases, auth, payments and integrations, built to production standard by verified backend engineers, with docs your team can actually use.</p>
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
<div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "50%", background: "#1A2560", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: "1" }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"></path></svg></div>
<div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px" }}>Scope</div><div style={{ fontSize: "14px", color: "#B3B9D9" }}>Nashedi + SOW</div></div>
</div><div style={{ display: "flex", gap: "16px", alignItems: "center", position: "relative" }}>
<div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "50%", background: "#1A2560", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: "1" }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"></path><path d="M3 13l9 5 9-5"></path></svg></div>
<div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px" }}>Architecture</div><div style={{ fontSize: "14px", color: "#B3B9D9" }}>data + services</div></div>
</div><div style={{ display: "flex", gap: "16px", alignItems: "center", position: "relative" }}>
<div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "50%", background: "#1A2560", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: "1" }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"></path></svg></div>
<div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px" }}>Build APIs</div><div style={{ fontSize: "14px", color: "#B3B9D9" }}>tested, documented</div></div>
</div><div style={{ display: "flex", gap: "16px", alignItems: "center", position: "relative" }}>
<div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "50%", background: "#F0B31E", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: "1" }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#050A30" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1 0 8z"></path></svg></div>
<div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px" }}>Deploy</div><div style={{ fontSize: "14px", color: "#B3B9D9" }}>monitoring on</div></div>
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
<div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}><div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0z"></path><path d="M12 18v4"></path></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "19px" }}>REST / GraphQL APIs</div></div><div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"></path><path d="M3 13l9 5 9-5"></path></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "19px" }}>Database design</div></div><div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "19px" }}>Auth &amp; payments</div></div><div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0z"></path><path d="M12 18v4"></path></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "19px" }}>Third-party integrations</div></div><div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1 0 8z"></path></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "19px" }}>Cloud deploy</div></div><div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"></path></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "19px" }}>Monitoring &amp; docs</div></div></div>
</div>
</section>
<section style={{ padding: "80px 24px", background: "#050A30", color: "#fff" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "26px" }}>
<h2 style={{ margin: "0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "40px", lineHeight: "1.1" }}>Built for</h2>
<div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}><div style={{ flex: "1 1 300px", minWidth: "0", background: "#0E1648", border: "1px solid #222C66", borderRadius: "18px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}><div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#F0B31E", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#050A30" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="1"></rect><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"></path></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "21px" }}>Growing software companies</div><div style={{ fontSize: "15px", color: "#C4C9DE", lineHeight: "1.5" }}>Backend backlog your team can&#x27;t clear.</div></div><div style={{ flex: "1 1 300px", minWidth: "0", background: "#0E1648", border: "1px solid #222C66", borderRadius: "18px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}><div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#F0B31E", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#050A30" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 15c-1 2-1 4-1 4s2 0 4-1"></path><path d="M9 15l-3-3c2-5 6-9 13-9 0 7-4 11-9 13z"></path><circle cx="15" cy="9" r="1.5"></circle></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "21px" }}>Startups</div><div style={{ fontSize: "15px", color: "#C4C9DE", lineHeight: "1.5" }}>Moving from prototype to real users.</div></div><div style={{ flex: "1 1 300px", minWidth: "0", background: "#0E1648", border: "1px solid #222C66", borderRadius: "18px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}><div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#F0B31E", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#050A30" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"></path><path d="M3 13l9 5 9-5"></path></svg></div><div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "21px" }}>Agencies</div><div style={{ fontSize: "15px", color: "#C4C9DE", lineHeight: "1.5" }}>White-label backend for your clients.</div></div></div>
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
<h2 style={{ margin: "0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "32px", lineHeight: "1.15" }}>Hire backend developers in India for APIs, databases and integrations</h2>
<p style={{ margin: "0", fontSize: "16px", color: "#4A5270", lineHeight: "1.65" }}>Need a backend developer for a REST or GraphQL API, database design, authentication, payment gateway integration or cloud deployment? Tech Engi matches you with verified Node.js, Python, Java and Go engineers who build production-ready backends with documentation.</p>
<p style={{ margin: "0", fontSize: "16px", color: "#4A5270", lineHeight: "1.65" }}>Post your backend project free, set your own budget and get a matched backend engineer in about 2 hours. No bidding, 0% client fee, NDA before access and escrow payments released per approved milestone.</p>
</div>
<h2 style={{ margin: "0 0 10px", fontFamily: "'Space Grotesk',sans-serif", fontSize: "40px", lineHeight: "1.1" }}>Questions</h2>
<details style={{ background: "#fff", border: "1px solid #E1E4F0", borderRadius: "14px", padding: "18px 22px" }}><summary style={{ cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px", listStylePosition: "outside" }}>Which stacks?</summary><p style={{ margin: "12px 0 0", fontSize: "15px", color: "#4A5270", lineHeight: "1.55" }}>Node.js, Python, Java, Go, PostgreSQL, MongoDB and major clouds. Nashedi matches by your stack.</p></details><details style={{ background: "#fff", border: "1px solid #E1E4F0", borderRadius: "14px", padding: "18px 22px" }}><summary style={{ cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px", listStylePosition: "outside" }}>Can you work with our existing team?</summary><p style={{ margin: "12px 0 0", fontSize: "15px", color: "#4A5270", lineHeight: "1.55" }}>Yes. Engineers join your repo and workflow under NDA.</p></details><details style={{ background: "#fff", border: "1px solid #E1E4F0", borderRadius: "14px", padding: "18px 22px" }}><summary style={{ cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px", listStylePosition: "outside" }}>Do we get documentation?</summary><p style={{ margin: "12px 0 0", fontSize: "15px", color: "#4A5270", lineHeight: "1.55" }}>Every milestone ships with API docs and handover notes.</p></details>
</div>
</section>
<section style={{ padding: "0 24px 80px" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "20px" }}>
<h2 style={{ margin: "0", fontFamily: "'Space Grotesk',sans-serif", fontSize: "28px" }}>Related services</h2>
<div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}><Link href="/services/code-takeover" style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px", textDecoration: "none", color: "#050A30" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="4"></circle><path d="M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"></path></svg></div><div style={{ flex: "1", fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px" }}>Code takeover &amp; project rescue</div><span aria-hidden="true" style={{ fontWeight: "700" }}>→</span></Link><Link href="/services/ai-development" style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px", textDecoration: "none", color: "#050A30" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"></path><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"></path></svg></div><div style={{ flex: "1", fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px" }}>AI development</div><span aria-hidden="true" style={{ fontWeight: "700" }}>→</span></Link><Link href="/services/custom-business-software" style={{ flex: "1 1 300px", minWidth: "0", display: "flex", alignItems: "center", gap: "16px", background: "#fff", border: "1px solid #E1E4F0", borderRadius: "16px", padding: "20px 22px", textDecoration: "none", color: "#050A30" }}><div style={{ width: "52px", height: "52px", flex: "0 0 52px", borderRadius: "14px", background: "#050A30", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F0B31E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9l2-5h14l2 5"></path><path d="M4 9v11h16V9"></path><path d="M9 20v-6h6v6"></path></svg></div><div style={{ flex: "1", fontFamily: "'Space Grotesk',sans-serif", fontWeight: "700", fontSize: "18px" }}>Custom business software</div><span aria-hidden="true" style={{ fontWeight: "700" }}>→</span></Link></div>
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
