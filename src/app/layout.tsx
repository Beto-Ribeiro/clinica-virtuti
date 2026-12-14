import type { Metadata, Viewport } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";
import { CLINIC_INFO, FAQ_ITEMS, SPECIALTIES } from "@/data/clinic";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://clinica-virtuti-demo.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Clínica Virtuti | Medicina e Cuidado Multidisciplinar em Taubaté",
    template: "%s | Clínica Virtuti",
  },
  description:
    "Clínica multidisciplinar no Jardim das Nações, Taubaté (SP). Neurologia, endocrinologia, pediatria, nefrologia pediátrica, psicologia, fisioterapia, dermatologia e odontologia estética, das 8h às 20h.",
  keywords: [
    "Clínica Virtuti",
    "Clínica médica em Taubaté",
    "Jardim das Nações Taubaté",
    "Neurologista Taubaté",
    "Endocrinologista Taubaté",
    "Pediatra Taubaté",
    "Nefrologia Pediátrica Taubaté",
    "Psicólogo Taubaté",
    "Fisioterapia Taubaté",
  ],
  authors: [{ name: "Clínica Virtuti" }],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Clínica Virtuti",
    title: "Clínica Virtuti | Medicina e Cuidado Multidisciplinar em Taubaté",
    description:
      "Atendimento multidisciplinar na Rua Venezuela, 21, Jardim das Nações, Taubaté. Segunda a sexta, das 8h às 20h.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Clínica Virtuti — Composição arquitetônica conceitual",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clínica Virtuti | Taubaté - SP",
    description:
      "Medicina, saúde mental e reabilitação no Jardim das Nações, Taubaté. Atendimento de segunda a sexta, das 8h às 20h.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F4" },
    { media: "(prefers-color-scheme: dark)", color: "#111412" },
  ],
};

const clinicJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalClinic",
      "@id": `${SITE_URL}/#clinic`,
      name: CLINIC_INFO.brandName,
      legalName: CLINIC_INFO.legalName,
      taxID: CLINIC_INFO.cnpj,
      foundingDate: "2015-06-29",
      url: SITE_URL,
      telephone: "+55-12-3413-1345",
      priceRange: "Particular",
      address: {
        "@type": "PostalAddress",
        streetAddress: CLINIC_INFO.addressStreet,
        addressLocality: CLINIC_INFO.addressCity,
        addressRegion: CLINIC_INFO.addressState,
        postalCode: CLINIC_INFO.addressZip,
        addressCountry: "BR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: CLINIC_INFO.coordinates.lat,
        longitude: CLINIC_INFO.coordinates.lng,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "20:00",
        },
      ],
      medicalSpecialty: SPECIALTIES.map((s) => s.name),
      amenityFeature: [
        {
          "@type": "LocationFeatureSpecification",
          name: "Estacionamento em frente",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Acessibilidade para cadeirantes",
          value: true,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('virtuti-theme');if(t==='dark'){document.documentElement.setAttribute('data-theme','dark');}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${newsreader.variable} ${plusJakartaSans.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-canvas text-ink font-sans antialiased">
        <a href="#conteudo-principal" className="skip-link">
          Pular para o conteúdo
        </a>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
