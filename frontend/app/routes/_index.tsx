import type { Route } from "./+types/_index";
import Header from "../components/layout/Header";
import Hero from "../components/layout/Hero";
import TeachingPhilosophy from "../components/sections/TeachingPhilosophy";
import CourseIntroduction from "../components/sections/CourseIntroduction";
import FutureDevelopment from "../components/sections/FutureDevelopment";
import TeacherShowcase from "../components/sections/TeacherShowcase";
import VisitBooking from "../components/booking/VisitBooking";
import Footer from "../components/layout/Footer";

export function loader() {
  const canonical = "https://kingdergarten.vercel.app";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        name: "快樂陽光幼兒園",
        description: "快樂陽光幼兒園位於台北市，提供 2-6 歲幼兒多元課程，包含語言發展、數學邏輯、藝術創作、體能活動與音樂律動，以愛與關懷陪伴孩子快樂成長。",
        url: canonical,
        telephone: "(02) 1234-5678",
        email: "happysun@example.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "陽光路 88 號",
          addressLocality: "台北市",
          addressCountry: "TW",
        },
      },
      {
        "@type": "ChildCare",
        name: "快樂陽光幼兒園",
        address: {
          "@type": "PostalAddress",
          streetAddress: "陽光路 88 號",
          addressLocality: "台北市",
          addressCountry: "TW",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 25.033,
          longitude: 121.5654,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "18:00",
          },
        ],
      },
    ],
  };

  return {
    title: "快樂陽光幼兒園 — 讓每個孩子在陽光下快樂成長",
    description:
      "快樂陽光幼兒園位於台北市，提供 2-6 歲幼兒多元課程 — 語言發展、數學邏輯、藝術創作、體能活動、音樂律動。預約參觀體驗陽光般的教育環境。",
    "og:title": "快樂陽光幼兒園 — 讓每個孩子在陽光下快樂成長",
    "og:description":
      "台北市優質幼兒園，語言發展、數學邏輯、藝術創作、體能活動、音樂律動多元課程。",
    "og:image": `${canonical}/og-image.png`,
    "og:url": canonical,
    "og:type": "website",
    "twitter:card": "summary_large_image",
    "twitter:title": "快樂陽光幼兒園 — 讓每個孩子在陽光下快樂成長",
    "twitter:description":
      "台北市優質幼兒園，語言發展、數學邏輯、藝術創作、體能活動、音樂律動多元課程。",
    "twitter:image": `${canonical}/og-image.png`,
    canonical,
    jsonLd,
  };
}

export function meta({ data }: Route.MetaArgs) {
  if (!data) return [];

  const metaTags = [
    { title: data.title },
    { name: "description", content: data.description },
    { property: "og:title", content: data["og:title"] },
    { property: "og:description", content: data["og:description"] },
    { property: "og:image", content: data["og:image"] },
    { property: "og:url", content: data["og:url"] },
    { property: "og:type", content: data["og:type"] },
    { name: "twitter:card", content: data["twitter:card"] },
    { name: "twitter:title", content: data["twitter:title"] },
    { name: "twitter:description", content: data["twitter:description"] },
    { name: "twitter:image", content: data["twitter:image"] },
    { tagName: "link", rel: "canonical", href: data.canonical },
    {
      "script:ld+json": data.jsonLd,
    },
  ];

  return metaTags;
}

export default function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TeachingPhilosophy />
        <CourseIntroduction />
        <FutureDevelopment />
        <TeacherShowcase />
        <VisitBooking />
      </main>
      <Footer />
    </>
  );
}
