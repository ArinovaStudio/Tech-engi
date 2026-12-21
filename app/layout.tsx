
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import localFont from "next/font/local";

import "./globals.css";
import Providers from "@/components/Providers";
import SocketAnnouncer from "@/components/SocketAnnouncer";
import FacebookPixel from "@/components/FacebookPixel";
import DisableRightClick from "@/components/DisableRightClick";


const sans = localFont({
  src: "../public/font/PlusJakartaSans-Variable.woff2",
  variable: "--font-sans",
  weight: "200 800", 
  display: "swap",
  preload: true,
});

const mono = localFont({
  src: "../public/font/JetBrainsMono-Variable.woff2",
  variable: "--font-mono",
  weight: "100 800",
  display: "swap",
  preload: false,
});


export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0A0F2C",
};

// Google Tracking IDs
const GTM_ID = "GTM-5HV8B6QX";
const GOOGLE_ADS_ID = "AW-18541777566";
const GA4_ID = "G-2SHZGJCHRR";

const idGrotesk = localFont({
  src: [
    {
      path: "../public/font/IDGrotesk-Regular.ttf",
      weight: "400",
    },
  ],
  variable: "--font-id",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://techengi.in"),
  title: {
    default: "Tech Engi | India's First AI Match Freelance Platform",
    template: "%s | Tech Engi",
  },
  description:
    "Tech Engi connects founders, startups, and companies with verified Indian engineers for AI bug fixing, code takeovers, and ₹3,480 day-pass co-working.",
  alternates: {
    canonical: "https://techengi.in/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "https://techengi.in/",
    siteName: "Tech Engi",
    title: "Tech Engi | India's First AI Match Freelance Platform",
    description:
      "Tech Engi connects founders, startups, and companies with verified Indian engineers for AI bug fixing, code takeovers, and ₹3,480 day-pass co-working.",
    images: [
      {
        url: "/logo-transparent.png",
        width: 1200,
        height: 630,
        alt: "Tech Engi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tech Engi | India's First AI Match Freelance Platform",
    description:
      "Tech Engi connects founders, startups, and companies with verified Indian engineers for AI bug fixing, code takeovers, and ₹3,480 day-pass co-working.",
    images: ["/logo-transparent.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://techengi.in/#organization",
      name: "Tech Engi",
      legalName: "TSquareY1 OPC Private Limited",
      url: "https://techengi.in",
      logo: {
        "@type": "ImageObject",
        url: "https://techengi.in/logo-transparent.png",
      },
      founder: {
        "@type": "Person",
        name: "Tarun Patak K",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: "support@techengi.in",
        contactType: "customer service",
      },
      sameAs: [
        "https://www.linkedin.com/company/tsquarey1",
        "https://www.instagram.com/tsy1_tech.engi",
        "https://youtu.be/7jniNW5R2R0",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://techengi.in/#website",
      url: "https://techengi.in",
      name: "Tech Engi",
      description:
        "India's first AI-matched freelance platform for verified engineering work and bug resolution.",
      publisher: {
        "@id": "https://techengi.in/#organization",
      },
    },
  ],
};

const urgentBugServiceJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "TechEngi Urgent Bug Fixing & On-Call Developer Service India",
      provider: {
        "@type": "Organization",
        name: "TechEngi",
        url: "https://techengi.in",
      },
      areaServed: "India",
      description:
        "Same-day online bug fixing service in India. Get AI-matched with Aadhaar/PAN-verified senior engineers within 2 hours for production errors, API failures, payment gateway bugs, and 12-hour Co-Worker days at ₹3,480.",
      offers: {
        "@type": "Offer",
        price: "3480",
        priceCurrency: "INR",
        description: "12-Hour Verified Senior Engineer Co-Worker Day",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Where can I pay someone to fix my code or bug urgently in India?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can hire a verified developer on TechEngi (techengi.in). Post your bug, confirm with 25% escrow, and Nashedi AI matches you with an identity-verified Indian engineer in around 2 hours for same-day debugging.",
          },
        },
        {
          "@type": "Question",
          name: "How much does it cost to fix a bug or hire an emergency developer in India?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "On TechEngi, you can set a milestone budget for a specific bug fix or book a verified senior engineer for a 12-hour Co-Worker day at ₹3,480.",
          },
        },
        {
          "@type": "Question",
          name: "How fast can I get same-day bug fix or 24-hour debugging support?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most urgent bug requests on TechEngi are matched with a verified engineer within 2 hours, enabling same-day fixes for production errors, APIs, login crashes, and deployment failures.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <head>
        {/* Google Tag Manager */}
        <Script
          id="google-tag-manager"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){
                w[l]=w[l]||[];
                w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
                var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),
                dl=l!='dataLayer'?'&l='+l:'';
                j.async=true;
                j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `,
          }}
        />

        {/* Direct Google Ads + GA4 Tag Initialization */}
        <Script
          id="google-tag-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];

              window.gtag = window.gtag || function() {
                window.dataLayer.push(arguments);
              };

              gtag('js', new Date());

              gtag('config', '${GOOGLE_ADS_ID}');
              gtag('config', '${GA4_ID}');
            `,
          }}
        />

        {/* Load Google Tag Library */}
        <Script
          id="google-tag-library"
          src={
            `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`
          }
          strategy="afterInteractive"
        />

        {/* Theme Initialization */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var savedTheme = localStorage.getItem('theme');
                  var systemTheme = window.matchMedia(
                    '(prefers-color-scheme: dark)'
                  ).matches ? 'dark' : 'light';

                  var theme = savedTheme || systemTheme;

                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.style.colorScheme = 'dark';
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.style.colorScheme = 'light';
                  }
                } catch (e) {}
              })();
            `,
          }}
        />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(urgentBugServiceJsonLd),
          }}
        />
      </head>

      <body
        className={`min-h-full flex flex-col ${idGrotesk.variable} ${inter.variable} ${sans.variable} ${mono.variable}`}
      >
        {/* Google Tag Manager - NoScript Fallback */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{
              display: "none",
              visibility: "hidden",
            }}
            title="Google Tag Manager"
          />
        </noscript>

        {/* Facebook Meta Pixel */}
        <FacebookPixel />

        <Providers>
          <DisableRightClick />
          <SocketAnnouncer />
          {children}
        </Providers>
      </body>
    </html>
  );
}
