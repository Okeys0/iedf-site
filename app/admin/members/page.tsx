"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type MemberPayload = {
  interest?: string;
  name?: string;
  phone?: string;
  birthPlace?: string;
  residenceCity?: string;
  leadSource?: string;
};

type MemberRow = {
  id: number;
  email: string;
  status?: string;
  created_at?: string;
  payload?: MemberPayload;
};

const interestLabel: Record<string, string> = {
  member: "Membership",
  volunteer: "Volunteer",
  both: "Member and volunteer",
  "giving-intent": "Giving interest",
};

export default function MembersPage() {
  const [rows, setRows] = useState<MemberRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/records?type=member_signup")
      .then(async (res) => {
        const body = await res.json();
        if (!res.ok) throw new Error(body.error || "Could not load members.");
        setRows(body.records);
      })
      .catch((err: Error) => setError(err.message));
  }, []);

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-display text-4xl italic">Members</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
        Open an application to read the full form. Reply from that page and the email goes to the applicant.
        A new application is marked read when you open it, and replied after you send a message.
      </p>
      {error && <p className="mt-6 text-sm text-gold-pale">{error}</p>}
      <div className="mt-8 space-y-3">
        {rows?.length === 0 && <p className="text-sm text-ink-muted">No applications yet.</p>}
        {rows?.map((row) => {
          const person = row.payload || {};
          const interest = interestLabel[person.interest || ""] || person.interest || "Application";
          return (
            <Link
              key={row.id}
              href={`/admin/members/${row.id}`}
              className="glass block rounded-2xl p-5 transition hover:border-gold/40"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium text-ink">{person.name || row.email}</p>
                <time className="font-data text-[11px] text-ink-faint">
                  {new Date(row.created_at || Date.now()).toLocaleString()}
                </time>
              </div>
              <p className="mt-1 text-sm text-ink-muted">
                {interest}
                {person.birthPlace ? ` · ${person.birthPlace}` : ""}
                {person.residenceCity ? ` · lives in ${person.residenceCity}` : ""}
              </p>
              <p className="mt-1 text-sm text-ink-faint">
                {row.email}
                {person.phone ? ` · ${person.phone}` : ""}
                {person.leadSource ? ` · via ${person.leadSource}` : ""}
              </p>
              <p className="mt-3 font-data text-[10px] uppercase tracking-[0.18em] text-gold-bright">
                {row.status || "new"}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
