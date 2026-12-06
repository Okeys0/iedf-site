"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

type Reference = {
  name?: string;
  phone?: string;
  village?: string;
  relationship?: string;
};

type Payload = {
  interest?: string;
  name?: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  residenceCountry?: string;
  residenceState?: string;
  residenceCity?: string;
  residenceAddress?: string;
  birthPlace?: string;
  birthState?: string;
  birthCountry?: string;
  school?: string;
  qualification?: string;
  occupation?: string;
  reference1?: Reference;
  reference2?: Reference;
  leadSource?: string;
  leadCampaign?: string;
};

type Reply = {
  id: number;
  subject: string;
  body: string;
  sent_at: string;
};

type Application = {
  id: number;
  email: string;
  status: string;
  created_at: string;
  payload: Payload;
};

const interestLabel: Record<string, string> = {
  member: "Membership",
  volunteer: "Volunteer",
  both: "Member and volunteer",
  "giving-intent": "Giving interest",
};

function line(...parts: Array<string | undefined>) {
  const text = parts.filter(Boolean).join(", ");
  return text || "—";
}

function referenceLine(person?: Reference) {
  if (!person) return "—";
  return line(person.name, person.phone, person.village, person.relationship);
}

function Field({ label, value }: { label: string; value?: string }) {
  return (
    <div className="border-b border-white/[0.06] py-3 last:border-0">
      <dt className="font-data text-[10px] uppercase tracking-[0.18em] text-ink-faint">{label}</dt>
      <dd className="mt-1 text-sm leading-relaxed text-ink">{value || "—"}</dd>
    </div>
  );
}

export default function MemberApplicationPage() {
  const params = useParams<{ id: string }>();
  const [application, setApplication] = useState<Application | null>(null);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [subject, setSubject] = useState("Your IEDF membership application");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/admin/members/${params.id}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Could not open this application.");
        setApplication(data.application);
        setReplies(data.replies || []);
        const name = data.application?.payload?.name;
        if (name) setSubject(`Your IEDF membership application, ${name}`);
      })
      .catch((err: Error) => setError(err.message));
  }, [params.id]);

  async function send(e: FormEvent) {
    e.preventDefault();
    setSending(true);
    setNotice(null);
    setError(null);
    try {
      const res = await fetch(`/api/admin/inbox/${params.id}/reply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, body }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "The reply was not sent.");
      setReplies((current) => [...current, data.reply]);
      setApplication((current) => (current ? { ...current, status: "replied" } : current));
      setBody("");
      setNotice("Reply sent to the applicant.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "The reply was not sent.");
    } finally {
      setSending(false);
    }
  }

  const person = application?.payload;

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/admin/members" className="mb-6 inline-flex items-center gap-2 text-sm text-ink-muted hover:text-gold-pale">
        <ArrowLeft size={15} />
        All applications
      </Link>

      {error && <p className="mb-4 text-sm text-gold-pale">{error}</p>}

      {application && person && (
        <>
          <p className="font-data text-[10px] uppercase tracking-[0.22em] text-gold-bright">
            {interestLabel[person.interest || ""] || person.interest || "Application"} · {application.status}
          </p>
          <h1 className="mt-2 font-display text-4xl italic">{person.name || application.email}</h1>
          <p className="mt-2 text-sm text-ink-muted">
            {application.email}
            {person.phone ? ` · ${person.phone}` : ""} · {new Date(application.created_at).toLocaleString()}
          </p>

          <dl className="glass mt-6 rounded-3xl px-6 py-2">
            <Field label="Asking to" value={interestLabel[person.interest || ""] || person.interest} />
            <Field label="Ikeduru community" value={line(person.birthPlace, person.birthState, person.birthCountry)} />
            <Field
              label="Lives at"
              value={line(person.residenceAddress, person.residenceCity, person.residenceState, person.residenceCountry)}
            />
            <Field label="Phone" value={person.phone} />
            <Field label="WhatsApp" value={person.whatsapp} />
            <Field label="School" value={line(person.school, person.qualification)} />
            <Field label="Work / income" value={person.occupation} />
            <Field label="Reference 1" value={referenceLine(person.reference1)} />
            <Field label="Reference 2" value={referenceLine(person.reference2)} />
            <Field
              label="Came from"
              value={person.leadSource ? line(person.leadSource, person.leadCampaign) : "Direct"}
            />
          </dl>

          {replies.length > 0 && (
            <div className="mt-8 space-y-4">
              <h2 className="font-display text-2xl italic">Replies sent</h2>
              {replies.map((reply) => (
                <article key={reply.id} className="rounded-3xl border border-gold/20 bg-forest/25 p-5">
                  <p className="text-sm font-medium text-gold-pale">{reply.subject}</p>
                  <p className="mt-1 font-data text-[11px] text-ink-faint">
                    {new Date(reply.sent_at).toLocaleString()}
                  </p>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ink">{reply.body}</p>
                </article>
              ))}
            </div>
          )}

          <form onSubmit={send} className="mt-8 space-y-3">
            <h2 className="font-display text-2xl italic">Reply</h2>
            <p className="text-sm text-ink-muted">This email goes to {application.email}.</p>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
              className="w-full rounded-xl border border-gold/20 bg-forest/30 px-4 py-3 text-sm outline-none focus:border-gold/50"
            />
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
              rows={8}
              placeholder="Write the reply. It is emailed to the applicant."
              className="w-full rounded-xl border border-gold/20 bg-forest/30 px-4 py-3 text-sm outline-none focus:border-gold/50"
            />
            {notice && <p className="text-sm text-mint">{notice}</p>}
            <button
              type="submit"
              disabled={sending}
              className="rounded-full bg-[linear-gradient(115deg,#f6e7b2,#ecc76a_30%,#d4a734_100%)] px-6 py-3 text-sm font-bold text-night disabled:opacity-60"
            >
              {sending ? "Sending…" : "Send reply"}
            </button>
          </form>
        </>
      )}
    </div>
  );
}
