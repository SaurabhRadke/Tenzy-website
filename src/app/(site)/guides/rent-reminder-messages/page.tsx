import type { Metadata } from "next";
import Link from "next/link";

import { Article } from "@/components/article";
import { GUIDES } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const page = GUIDES[4];

export const metadata: Metadata = pageMetadata({
  path: page.href,
  title: "Rent reminder messages for WhatsApp: 6 ready templates",
  description: page.description,
  type: "article",
  publishedTime: page.updated,
  ownImage: true,
});

const TOC = [
  { id: "when", label: "When to send a reminder" },
  { id: "rules", label: "What a good reminder contains" },
  { id: "templates", label: "Six message templates" },
  { id: "avoid", label: "What to avoid" },
  { id: "tenzy", label: "Sending it in the tenant's language" },
];

const QUICK_ANSWER =
  "A good WhatsApp rent reminder is short, private and specific: it names the tenant, the month, the amount and the due date, says how to pay, and is sent about three days before the due date and again on the day. For overdue rent, send a polite follow-up the next day and a firmer one a week later, without threats.";

const FAQS = [
  { q: "How many days before rent is due should I send a reminder?", a: "Send the first reminder a few days before the due date, usually about three, and a second one on the due date. That gives the tenant time to arrange payment without feeling chased. For overdue rent, follow up the next day and again a week later, always politely." },
  { q: "Should I send rent reminders in the PG group or privately?", a: "Send them privately. A reminder in a group embarrasses the tenant and invites arguments, while a private message keeps the tone respectful and usually gets a faster reply. Use the group only for notices that apply to everyone, such as house rules, water timings or a maintenance visit." },
  { q: "Can I charge a late fee on overdue rent?", a: "Only if the rent agreement or the house rules the tenant accepted at move-in mention it. Write the amount or rate down in advance. Adding a late fee later without agreement tends to cause disputes, so state it clearly at the start and mention it in the reminder only if it applies." },
  { q: "Can rent reminders be sent in the tenant's own language?", a: "Yes, and a message in the tenant's own language is read faster and feels more respectful. Tenzy writes the reminder in the language you pick for each tenant, such as Hindi, Marathi or Tamil, and opens WhatsApp with the message ready so you send it yourself." },
];

function Template({ title, children }: { title: string; children: string }) {
  return (
    <>
      <h3>{title}</h3>
      <blockquote>{children}</blockquote>
    </>
  );
}

export default function RentReminderGuide() {
  return (
    <Article page={page} toc={TOC} quickAnswer={QUICK_ANSWER} faqs={FAQS}>
      <p>
        Most rent arrives late for a simple reason: the tenant forgot, not that they refused. A clear, polite message at
        the right time fixes most of it and keeps the relationship good. This guide gives you six WhatsApp messages you
        can copy, and the habits that make them work.
      </p>

      <h2 id="when">When to send a rent reminder</h2>
      <ul>
        <li><strong>A few days before the due date</strong> (about three): a friendly heads-up with the amount.</li>
        <li><strong>On the due date</strong>: a short message with how to pay.</li>
        <li><strong>The day after</strong>, if unpaid: a polite check that nothing is wrong.</li>
        <li><strong>A week after</strong>, if still unpaid: a firmer message that refers to the agreement and asks for a date.</li>
      </ul>

      <h2 id="rules">What a good reminder contains</h2>
      <p>
        A reminder works when the tenant can act on it without replying with a question. Include the tenant&apos;s name, the
        month, the exact amount (including any part payment already received), the due date and how to pay: UPI ID,
        bank account or cash. Send it privately, at a sensible hour, and keep it to one request.
      </p>

      <h2 id="templates">Six message templates</h2>
      <p>Replace the words in capitals with your own details, and keep the tone friendly.</p>

      <Template title="1. A few days before the due date">
        {"Hi NAME, a small reminder that rent of ₹AMOUNT for MONTH is due on DATE. You can pay by UPI to ID or in cash to me. Thank you!"}
      </Template>
      <Template title="2. On the due date">
        {"Good morning NAME, today is the due date for MONTH rent, ₹AMOUNT. Please pay when you can today and send me a screenshot if you pay by UPI. Thank you."}
      </Template>
      <Template title="3. Payment received">
        {"Thank you NAME, I have received ₹AMOUNT for MONTH rent on DATE. I will send your receipt. Have a good month!"}
      </Template>
      <Template title="4. Part payment received">
        {"Hi NAME, I have received ₹PAID of ₹AMOUNT for MONTH rent. The balance of ₹BALANCE is pending. Please let me know when you will pay it."}
      </Template>
      <Template title="5. Overdue, first follow-up (the day after)">
        {"Hi NAME, I have not received MONTH rent of ₹AMOUNT yet, which was due on DATE. Please let me know if there is any problem, and when I can expect it. Thank you."}
      </Template>
      <Template title="6. Overdue, second follow-up (a week later)">
        {"Hi NAME, MONTH rent of ₹AMOUNT is still pending, a week after the due date. As per our rent agreement, rent is due on DATE every month. Please pay by DATE or tell me a date you will pay, so we can keep things in order."}
      </Template>

      <h3>Hindi version of the due-date message</h3>
      <blockquote>
        {"नमस्ते NAME जी, आज MONTH के किराये ₹AMOUNT की अंतिम तारीख है। कृपया आज UPI से ID पर भुगतान कर दें और स्क्रीनशॉट भेज दें। धन्यवाद!"}
      </blockquote>

      <h2 id="avoid">What to avoid</h2>
      <ul>
        <li>Shaming a tenant in the PG or hostel group. Send reminders privately.</li>
        <li>Threats, or messages late at night. They damage trust and rarely speed up payment.</li>
        <li>A late fee that is not in the agreement or the house rules you both accepted at move-in.</li>
        <li>Reminders without an amount. A reminder with no number invites a reply instead of a payment.</li>
        <li>Skipping the record. Note each reminder and each payment, so you can answer &quot;I already paid&quot; with a date.</li>
      </ul>

      <h2 id="tenzy">Sending it in the tenant&apos;s language</h2>
      <p>
        A tenant reads a message in their own language faster, and a Marathi-speaking student reads Marathi faster than
        English. Tenzy prepares the reminder in the language you choose for each tenant, fills in the name, amount and
        due date, and opens WhatsApp with the message ready, so you send it with one tap from your own number. After
        payment it lets you mark the rent received, including part payments, and give a receipt. See how it works on
        the <Link href="/">Tenzy home page</Link>, read our{" "}
        <Link href="/guides/pg-management">guide to running a PG</Link>, or make a receipt with the free{" "}
        <Link href="/tools/rent-receipt">rent receipt generator</Link>.
      </p>
    </Article>
  );
}
