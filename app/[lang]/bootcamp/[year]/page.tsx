import BootcampView from "@/components/bootcamp/BootcampView";
import {
  BOOTCAMP_DEFAULT_LOCALE,
  getBootcamp,
  getBootcampYears,
} from "@/config/bootcamps";
import { contentLocales, normalizeLocale } from "@/lib/i18n";
import { buildBootcampMetadata } from "@/lib/seoMetadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  // Albanian is served without a prefix by app/bootcamp/[year].
  const langs = contentLocales.filter(
    (lang) => lang !== BOOTCAMP_DEFAULT_LOCALE,
  );
  const years = getBootcampYears();
  return langs.flatMap((lang) => years.map((year) => ({ lang, year })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; year: string }>;
}): Promise<Metadata> {
  const { lang, year } = await params;
  const langName = normalizeLocale(lang);
  const bootcamp = getBootcamp(year, langName);
  if (!bootcamp) return {};
  return buildBootcampMetadata(langName, bootcamp);
}

export default async function LangBootcampPage({
  params,
}: {
  params: Promise<{ lang: string; year: string }>;
}) {
  const { lang, year } = await params;
  const langName = normalizeLocale(lang);

  if (!contentLocales.includes(langName as (typeof contentLocales)[number])) {
    notFound();
  }

  const bootcamp = getBootcamp(year, langName);
  if (!bootcamp) notFound();

  return <BootcampView bootcamp={bootcamp} />;
}
