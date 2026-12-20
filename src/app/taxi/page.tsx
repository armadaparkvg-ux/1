import type { Metadata } from "next";
import { TaxiLanding } from "@/components/taxi-landing";
import { JsonLd } from "@/components/json-ld";
import { PageFaq } from "@/components/page-faq";
import { RelatedGuides } from "@/components/related-guides";
import { TAXI_FAQ } from "@/lib/page-faq";
import {
  breadcrumbJsonLd,
  graphJsonLd,
  serviceJsonLd,
  webpageJsonLd,
} from "@/lib/schema";
import { pageMetadata } from "@/lib/seo-meta";

const TAXI_KEYWORDS = [
  "подключение к сервису такси",
  "подключить сервис такси",
  "как подключиться к сервису такси",
  "регистрация в сервисе такси водитель",
  "оформление в сервисе такси",
  "сервис такси подключение парк",
  "удалённое подключение сервис такси",
  "парковый самозанятый",
  "парковый самозанятый сервис такси",
  "самозанятый сервис такси парк",
  "парковый ИП сервис такси",
  "подключение ип к сервису такси",
  "моментальный вывод сервис такси",
  "трудовой договор сервис такси",
  "трудовой договор такси",
  "официальное трудоустройство такси",
  "таксопарк комиссия 1.9",
  "низкая комиссия таксопарк",
  "работа в сервисе такси на своем авто",
  "2ндфл такси",
];

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Подключение к сервису такси — комиссия от 1,9%",
    description:
      "Подключение к сервису такси через парк «Армада»: самозанятый и ИП от 1,9%, трудовой договор, классы Эконом–Элит. Удалённо по России, активация 10–15 минут.",
    path: "/taxi/",
    keywords: TAXI_KEYWORDS,
    images: [
      {
        url: "/images/taxi-premium-hero-og.jpg",
        width: 1200,
        height: 630,
        alt: "Автомобиль для работы в сервисе такси на вечерней городской улице",
      },
    ],
  }),
};

export default function TaxiPage() {
  const jsonLd = graphJsonLd([
    webpageJsonLd({
      path: "/taxi/",
      name: "Подключение к сервису такси — комиссия от 1,9%",
      description:
        "Подключение к сервису такси через парк «Армада»: самозанятый и ИП от 1,9%, трудовой договор.",
    }),
    breadcrumbJsonLd([
      { name: "Главная", href: "/" },
      { name: "Такси" },
    ]),
    serviceJsonLd({
      name: "Подключение к сервису такси",
      serviceType: "Подключение водителей к сервису такси",
      description:
        "Подключение к сервису такси через парк «Армада»: самозанятый и ИП от 1,9%, трудовой договор.",
      path: "/taxi/",
    }),
  ]);
  return (
    <>
      <JsonLd id="jsonld-page" data={jsonLd} />
      <TaxiLanding />
      <PageFaq title="Частые вопросы про подключение к такси" items={TAXI_FAQ} />
      <RelatedGuides
        topic="taxi"
        title="Гайды по подключению и комиссии"
        excludeHref="/taxi/"
      />
    </>
  );
}
