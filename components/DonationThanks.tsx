"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { AccentLine } from "@/lib/accent";
import { formatNaira } from "@/lib/payments/paystack";

export function DonationThanks({ locale }: { locale: string }) {
  const t = useTranslations("donate");
  const searchParams = useSearchParams();
  const reference = searchParams.get("reference") || searchParams.get("trxref") || "";
  const [state, setState] = useState<"loading" | "success" | "failed" | "missing">(
    reference ? "loading" : "missing"
  );
  const [amount, setAmount] = useState<number | null>(null);

  useEffect(() => {
    if (!reference) return;
    let cancelled = false;
    fetch("/api/donations/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference }),
    })
      .then(async (res) => {
        const body = await res.json().catch(() => null);
        if (cancelled) return;
        if (res.ok && body?.success) {
          setAmount(typeof body.data?.amount === "number" ? body.data.amount : null);
          setState("success");
          return;
        }
        setState("failed");
      })
      .catch(() => {
        if (!cancelled) setState("failed");
      });
    return () => {
      cancelled = true;
    };
  }, [reference]);

  const title =
    state === "success" ? (
      <AccentLine text={t("thanksTitle")} accent={t("thanksAccent")} />
    ) : (
      t("thanksTitle")
    );

  return (
    <>
      <PageHero eyebrow={t("thanksEyebrow")} title={title} subline="" />
      <div className="mx-auto max-w-2xl px-6 pb-28">
        <div className="glass rounded-[2rem] p-8 sm:p-10">
          {state === "loading" && <p className="text-ink-muted">{t("thanksPending")}</p>}
          {state === "missing" && <p className="text-ink-muted">{t("thanksMissing")}</p>}
          {state === "failed" && (
            <p className="text-ink-muted">{t("thanksFailed", { reference })}</p>
          )}
          {state === "success" && (
            <div className="flex items-start gap-4">
              <CheckCircle2 className="mt-1 shrink-0 text-mint" size={22} />
              <div>
                <p className="text-[17px] leading-relaxed text-ink">
                  {t("thanksText", {
                    amount: amount != null ? formatNaira(amount) : "",
                    reference,
                  })}
                </p>
              </div>
            </div>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`/${locale}`}>{t("thanksHome")}</Button>
            <Button href={`/${locale}/donate`} variant="secondary">
              {t("thanksAgain")}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
