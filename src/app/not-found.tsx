import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: { absolute: "Страница не найдена" },
  description:
    "Такой страницы на сайте таксопарка «Армада» нет. Откройте главную, такси, доставку или статьи.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col justify-center px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <p className="text-sm font-medium uppercase tracking-wide text-accent">
        Ошибка 404
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-foreground sm:text-4xl">
        Страница не найдена
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        Адрес устарел или в нём опечатка. Можно вернуться на главную, открыть
        подключение к сервису такси или доставке, либо посмотреть статьи.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button asChild shine size="lg">
          <Link href="/">На главную</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/taxi/">Такси</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/delivery/">Доставка</Link>
        </Button>
        <Button asChild variant="secondary" size="lg">
          <Link href="/blog/">Статьи</Link>
        </Button>
      </div>
    </div>
  );
}
