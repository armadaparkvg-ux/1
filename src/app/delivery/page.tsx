import type { Metadata } from "next";
import { CourierLanding } from "@/components/courier-landing";
import { JsonLd } from "@/components/json-ld";
import { PageFaq } from "@/components/page-faq";
import { DELIVERY_FAQ } from "@/lib/page-faq";
import {
  breadcrumbJsonLd,
  graphJsonLd,
  serviceJsonLd,
  webpageJsonLd,
} from "@/lib/schema";
import { pageMetadata } from "@/lib/seo-meta";

const DELIVERY_KEYWORDS = [
  "курьер сервиса доставки",
  "сервис доставки курьер",
  "курьер такси",
  "автокурьер подключение",
  "курьер самозанятый",
  "вакансия курьер",
  "работа курьером",
];

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Курьер сервиса доставки — подключение и вакансии",
    description:
      "Вакансия курьера сервиса доставки через парк «Армада»: пеший, авто, мото и грузовой. Авторегистрация, официальный доход, поддержка 8:00–21:00 Мск.",
    path: "/delivery/",
    keywords: DELIVERY_KEYWORDS,
    images: [
      {
        url: "/images/delivery-hero-banner-og.jpg",
        width: 1200,
        height: 630,
        alt: "Армада — партнёр сервиса доставки",
      },
    ],
  }),
};

export default function DeliveryPage() {
  const jsonLd = graphJsonLd([
    webpageJsonLd({
      path: "/delivery/",
      name: "Курьер сервиса доставки — подключение и вакансии",
      description:
        "Пеший, авто, мото и грузовой курьер сервиса доставки через парк «Армада».",
    }),
    breadcrumbJsonLd([
      { name: "Главная", href: "/" },
      { name: "Доставка" },
    ]),
    serviceJsonLd({
      name: "Подключение курьеров к сервису доставки",
      serviceType: "Подключение курьеров к сервису доставки",
      description:
        "Пеший, авто, мото и грузовой курьер сервиса доставки через парк «Армада».",
      path: "/delivery/",
    }),
  ]);
  return (
    <>
      <JsonLd id="jsonld-page" data={jsonLd} />
      <CourierLanding />
      <PageFaq
        title="Частые вопросы про курьера сервиса доставки"
        items={DELIVERY_FAQ}
      />
    </>
  );
}
