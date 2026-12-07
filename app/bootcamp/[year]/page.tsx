import BootcampView from "@/components/bootcamp/BootcampView";
import {
  BOOTCAMP_DEFAULT_LOCALE,
  getBootcamp,
  getBootcampYears,
} from "@/config/bootcamps";
import { buildBootcampMetadata } from "@/lib/seoMetadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return getBootcampYears().map((year) => ({ year }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ year: string }>;
}): Promise<Metadata> {
  const { year } = await params;
  const bootcamp = getBootcamp(year, BOOTCAMP_DEFAULT_LOCALE);
  if (!bootcamp) return {};
  return buildBootcampMetadata(BOOTCAMP_DEFAULT_LOCALE, bootcamp);
}

export default async function BootcampPage({
  params,
}: {
  params: Promise<{ year: string }>;
}) {
  const { year } = await params;
  const bootcamp = getBootcamp(year, BOOTCAMP_DEFAULT_LOCALE);
  if (!bootcamp) notFound();

  return <BootcampView bootcamp={bootcamp} />;
}
