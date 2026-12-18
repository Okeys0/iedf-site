import { escapeHtml } from "@/lib/email/client";

type Interest = "member" | "volunteer" | "both";

function requestPhrase(interest: Interest, ig: boolean) {
  if (interest === "volunteer") {
    return ig ? "arịrịọ ọrụ afọ ofufo" : "volunteer request";
  }
  if (interest === "both") {
    return ig ? "arịrịọ otu na ọrụ afọ ofufo" : "membership and volunteer request";
  }
  return ig ? "arịrịọ otu" : "membership request";
}

/** Confirmation sent to the applicant as soon as a Join Us application is stored. */
export function membershipReceipt({
  name,
  interest,
  locale,
}: {
  name: string;
  interest: Interest;
  locale?: string;
}) {
  const ig = locale === "ig";
  const applicant = name.trim();
  const request = requestPhrase(interest, ig);
  const greeting = ig
    ? applicant
      ? `Ndewo ${applicant},`
      : "Ndewo,"
    : applicant
      ? `Dear ${applicant},`
      : "Dear applicant,";
  const paragraphs = ig
    ? [
        "Daalụ maka ịdebanye aha na Ikeduru Economic Development Forum.",
        `Anyị enwetala ${request} gị. A na-edozi ya, ị ga-enwetakwa ozi-e n'aka anyị gbasara ${request} gị.`,
      ]
    : [
        "Thank you for applying to the Ikeduru Economic Development Forum.",
        `Your ${request} has been received and is being processed. You will receive an email from us regarding your ${request}.`,
      ];
  const signoff = ig
    ? "N'ịhụnanya,\nIkeduru Economic Development Forum"
    : "With regards,\nIkeduru Economic Development Forum";
  const subject = ig
    ? `Anyị enwetala ${request} gị`
    : `Your IEDF ${request} has been received`;
  const text = [greeting, "", ...paragraphs.flatMap((paragraph) => [paragraph, ""]), signoff].join("\n");
  const html = `
    <div style="font-family:Georgia,serif;color:#143024;line-height:1.6">
      <p>${escapeHtml(greeting)}</p>
      ${paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
      <p style="color:#8a6a1f;margin-top:28px">${escapeHtml(signoff).replace(/\n/g, "<br>")}</p>
    </div>
  `;

  return { subject, text, html };
}
