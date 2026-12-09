import { Suspense } from "react";
import { DonationThanks } from "@/components/DonationThanks";

export default async function DonateThanksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <Suspense fallback={null}>
      <DonationThanks locale={locale} />
    </Suspense>
  );
}
