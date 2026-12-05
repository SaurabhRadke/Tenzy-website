import type { Metadata } from "next";
import { LuBan, LuCalendarClock, LuCircleCheck, LuMail, LuReceiptIndianRupee, LuRotateCcw } from "react-icons/lu";

import { LegalDoc, PageHero, type LegalItem } from "@/components/page-parts";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ownImage: true,
  path: "/refund-policy",
  title: "Refund and cancellation policy",
  description: `How ${site.name} Cloud billing, cancellation and refunds work.`,
});

const sections: LegalItem[] = [
  {
    id: "what",
    title: "What you pay for",
    icon: LuReceiptIndianRupee,
    body: (
      <p>
        {site.name} Cloud costs ₹{site.cloud.priceRupees} a month, charged in advance through Razorpay (UPI Autopay or card)
        on {site.url.replace("https://", "")}. The free plan costs nothing and is never charged.
      </p>
    ),
  },
  {
    id: "cancel",
    title: "Cancelling",
    icon: LuBan,
    body: (
      <ul>
        <li>Cancel any time from your account page. No phone call, no form.</li>
        <li>Cloud stays on until the end of the month you already paid for. You are not charged again.</li>
        <li>Nothing on your phone is locked or deleted when Cloud ends.</li>
      </ul>
    ),
  },
  {
    id: "refunds",
    title: "Refunds",
    icon: LuRotateCcw,
    highlight: true,
    body: (
      <ul>
        <li>We don&apos;t refund part months after a renewal.</li>
        <li>
          Charged by mistake, charged twice, or charged after cancelling? Write to {site.billingEmail} within 7 days and we
          refund the full amount.
        </li>
        <li>Approved refunds go back to the original payment method within 5–7 working days (Razorpay and bank timelines).</li>
      </ul>
    ),
  },
  {
    id: "failed",
    title: "Failed payments",
    icon: LuCalendarClock,
    body: (
      <p>
        If a renewal fails, Razorpay retries it. Cloud stays on for a {site.cloud.graceDays}-day grace period. After that,
        Cloud pauses until you pay again. Cloud copies are kept for 90 days after Cloud ends, and we warn you 7 days before
        they are deleted.
      </p>
    ),
  },
  {
    id: "founding",
    title: "Founding members and free Cloud",
    icon: LuCircleCheck,
    body: <p>Free Cloud given by the {site.name} team has no charge, so there is nothing to refund. It ends on the date shown in your account.</p>,
  },
  {
    id: "contact",
    title: "Contact",
    icon: LuMail,
    body: (
      <p>
        Billing questions: <a href={`mailto:${site.billingEmail}`}>{site.billingEmail}</a>. {site.legalEntity}.
      </p>
    ),
  },
];

export default function RefundPolicyPage() {
  return (
    <>
      <PageHero
        icon={LuRotateCcw}
        title={
          <>
            Refunds and <span className="soft-text">cancellation.</span>
          </>
        }
        lede="Short version: cancel any time, keep Cloud until the end of the paid month, and mistakes are always refunded."
      />
      <LegalDoc items={sections} />
    </>
  );
}
