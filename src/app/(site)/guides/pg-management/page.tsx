import type { Metadata } from "next";
import Link from "next/link";

import { Article } from "@/components/article";
import { GUIDES } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const page = GUIDES[0];

export const metadata: Metadata = pageMetadata({
  path: page.href,
  title: "How to run a PG or hostel: practical guide for owners",
  description: page.description,
  type: "article",
  publishedTime: page.updated,
  ownImage: true,
});

const TOC = [
  { id: "layout", label: "Plan rooms and beds" },
  { id: "pricing", label: "Set rent and deposits" },
  { id: "onboarding", label: "Moving a tenant in" },
  { id: "rent", label: "Collecting rent every month" },
  { id: "electricity", label: "Electricity and shared costs" },
  { id: "rules", label: "House rules" },
  { id: "moveout", label: "Move-out and deposit refunds" },
  { id: "records", label: "Keep records you can trust" },
];

const QUICK_ANSWER =
  "Running a PG or hostel well comes down to eight habits: give every room and bed a fixed number, put rent, due date and deposit in writing, record every payment the day it arrives, send rent reminders before the due date, read electricity sub-meters on the same date each month, share house rules at move-in, settle deposits in writing at move-out, and keep records in one backed-up place.";

const FAQS = [
  { q: "How do I collect PG rent on time?", a: "Fix one due date, for example the 5th of every month. Send a reminder a few days before and another on the day, in the tenant's own language where possible. Record every payment the same day with amount, date, mode and month. Part payments should be written down as part payments, with the balance clear." },
  { q: "How much security deposit should a PG take?", a: "Many PGs take one or two months' rent as deposit. Write the amount and the refund conditions down, record the payment, and on move-out refund the deposit with any deductions explained in writing. Rules and norms differ by city and state, so check what applies to your property." },
  { q: "How should electricity be shared in a PG?", a: "If rooms have sub-meters, read them on the same date every month and keep a photo of each meter. Units used is this month's reading minus last month's. When roommates share one meter, split the bill by days stayed so a tenant who moved in mid-month pays only their own part." },
  { q: "What details should I collect from a new PG tenant?", a: "Collect a photo ID, a recent photo, a phone number, a permanent address and an emergency contact, which is a parent or guardian for students. Do police verification where your city requires it. Record the move-in date, rent, deposit received and the meter reading if electricity is billed separately." },
];

export default function PgManagementGuide() {
  return (
    <Article page={page} toc={TOC} quickAnswer={QUICK_ANSWER} faqs={FAQS}>
      <p>
        A PG or hostel is a small business with a lot of moving parts: beds that fill and empty, rent that arrives on
        different days, deposits, electricity, and people. Owners who stay calm usually do the same few things well.
        This guide walks through them.
      </p>

      <h2 id="layout">1. Plan rooms and beds before anything else</h2>
      <p>
        Write down every floor, every room and how many beds each room has. Decide whether you rent by the bed (most
        PGs and hostels) or by the room. Note what each room has: AC, attached bathroom, balcony. These details decide
        the rent, so they should be in one place, not in your memory.
      </p>
      <ul>
        <li>Give every room a fixed number (101, 102…) and use it everywhere: in the register, on WhatsApp, on receipts.</li>
        <li>Know your vacant beds at any moment. An empty bed for a month costs more than most repairs.</li>
      </ul>

      <h2 id="pricing">2. Set rent and deposits clearly</h2>
      <p>
        Fix the rent per bed or per room, the due date (for example the 5th of every month), and the deposit. Many PGs
        take one or two months&apos; rent as deposit. Write down what is included: food, Wi-Fi, laundry, housekeeping,
        and whether electricity is extra.
      </p>
      <p>
        If you change rent, tell tenants in writing at least a month ahead, and note the new amount and the date it
        starts.
      </p>

      <h2 id="onboarding">3. Moving a tenant in</h2>
      <ul>
        <li>Collect a photo ID, a recent photo, a phone number, a permanent address and an emergency contact (parent or guardian for students).</li>
        <li>
          Do police verification where your city requires it. See our{" "}
          <Link href="/guides/tenant-police-verification">tenant police verification guide</Link>.
        </li>
        <li>Record the move-in date, rent, deposit received and the meter reading if electricity is billed separately.</li>
        <li>Share the house rules and get them acknowledged, even if only by a WhatsApp &quot;OK&quot;.</li>
      </ul>

      <h2 id="rent">4. Collecting rent every month</h2>
      <p>
        Most disputes start with &quot;I already paid&quot;. Avoid them by recording every payment the day it arrives:
        amount, date, mode (cash, UPI, bank) and for which month. Part payments should be recorded as part payments,
        with the balance clear.
      </p>
      <ul>
        <li>Send a polite reminder a few days before the due date, and one on the day. A message in the tenant&apos;s own language is read faster.</li>
        <li>
          Give receipts. Working tenants need them for HRA, so a monthly receipt saves both of you time. Our free{" "}
          <Link href="/tools/rent-receipt">rent receipt generator</Link> makes them in a minute.
        </li>
      </ul>

      <h2 id="electricity">5. Electricity and shared costs</h2>
      <p>
        If rooms have sub-meters, read them on the same date every month and keep a photo of the meter. Units used is
        this month&apos;s reading minus last month&apos;s. When roommates share a meter, split by days stayed so someone
        who moved in mid-month pays only their part. Our{" "}
        <Link href="/tools/electricity-bill-split">electricity bill split calculator</Link> does this for you.
      </p>

      <h2 id="rules">6. House rules that prevent problems</h2>
      <ul>
        <li>Entry timings and guest policy</li>
        <li>Notice period before leaving (commonly 30 days) and what happens to the deposit if it isn&apos;t given</li>
        <li>Damage, cleanliness and noise</li>
        <li>Use of kitchen, washing machine and common areas</li>
      </ul>

      <h2 id="moveout">7. Move-out and deposit refunds</h2>
      <p>
        On the last day, check the room together, take the final meter reading, settle any dues and refund the deposit
        with a written note of any deductions. Keep the tenant&apos;s history: good tenants come back, and you will
        want to remember who they were.
      </p>

      <h2 id="records">8. Keep records you can trust</h2>
      <p>
        A register works until it gets wet, lost, or you need to find something from last year. Whatever you use, keep
        it in one place, back it up, and keep tenants&apos; ID copies private: they are personal data, and you are
        responsible for keeping them safe.
      </p>
    </Article>
  );
}
