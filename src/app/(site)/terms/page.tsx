import type { Metadata } from "next";
import Link from "next/link";
import {
  LuBadgeIndianRupee,
  LuBan,
  LuCalendarDays,
  LuCopyright,
  LuFileText,
  LuGavel,
  LuHandshake,
  LuHardDrive,
  LuInfo,
  LuLogOut,
  LuMail,
  LuMegaphone,
  LuRefreshCw,
  LuScale,
  LuShieldCheck,
  LuSmartphone,
  LuStore,
  LuTriangleAlert,
  LuUserCheck,
} from "react-icons/lu";

import { LegalDoc, PageHero, type LegalItem } from "@/components/page-parts";
import { cloudEnabled } from "@/lib/features";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ownImage: true,
  path: "/terms",
  title: "Terms of service",
  description: `The terms for using the ${site.name} rental manager app and website: your records belong to you, what we provide, payments and refunds, and how to reach us.`,
});

const sections: LegalItem[] = [
  {
    id: "short-version",
    title: "The short version",
    icon: LuShieldCheck,
    highlight: true,
    body: (
      <p>
        {site.name} helps you keep track of your properties, rooms, tenants and rent. Your records are yours and stay on
        your phone. You are responsible for the tenant information you store and for keeping your phone safe. The app is free today. Any paid feature will be optional and its price shown before you pay.
      </p>
    ),
  },
  {
    id: "agreement",
    title: "Agreeing to these terms",
    icon: LuHandshake,
    body: (
      <p>
        By installing or using the {site.name} app or this website you agree to these terms and to the{" "}
        <Link href="/privacy">privacy policy</Link>. If you do not agree, please do not use them. These terms are offered
        by {site.legalEntity} (&quot;{site.name}&quot;, &quot;we&quot;).
      </p>
    ),
  },
  {
    id: "what-it-is",
    title: `What ${site.name} is`,
    icon: LuInfo,
    body: (
      <p>
        {site.name} is a record-keeping tool for property owners and managers. It helps you record properties, rooms and
        beds, tenants, rent, deposits and electricity readings. It is not legal, tax or financial advice. It does not
        create, register or replace a rent agreement, and it does not do police verification for you.
      </p>
    ),
  },
  {
    id: "account",
    title: "Who can use it, and your device",
    icon: LuSmartphone,
    body: (
      <ul>
        <li>You must be 18 or older, and use the app for property you own or manage.</li>
        <li>
          The app needs no online account. Your records are stored on your device and protected by your PIN or
          fingerprint.
        </li>
        <li>Keep your phone, PIN and fingerprint access safe. Anyone who can unlock the app can see your records.</li>
      </ul>
    ),
  },
  {
    id: "records",
    title: "Your records and backups",
    icon: LuHardDrive,
    body: (
      <ul>
        <li>The records you create belong to you. We do not claim any rights over them and we do not receive them.</li>
        <li>
          Because we do not keep a copy, we cannot restore records if you uninstall the app, clear its data, or lose or
          reset your phone without a backup. Use your phone&apos;s own backup.
        </li>
      </ul>
    ),
  },
  {
    id: "responsibilities",
    title: "Your responsibilities",
    icon: LuUserCheck,
    body: (
      <ul>
        <li>
          You are responsible for the tenant information you store. Have a lawful reason to keep it, tell your tenants
          you are keeping it, collect no more than you need, and delete it when you no longer need it.
        </li>
        <li>
          Get your tenant&apos;s consent before you keep their details or ID papers, add only masked Aadhaar copies (first 8
          digits hidden), and delete a tenant&apos;s records when they ask and the law allows.
        </li>
        <li>Follow local laws, including rent control, tenant registration and police verification rules.</li>
        <li>Check important figures such as electricity bills, rent dues and deposits before you rely on them.</li>
      </ul>
    ),
  },
  {
    id: "acceptable-use",
    title: "Things you must not do",
    icon: LuBan,
    body: (
      <ul>
        <li>Use the app for anything unlawful, or to harass, threaten or discriminate against anyone.</li>
        <li>Store information about people without a lawful reason, or share tenants&apos; documents without their consent.</li>
        <li>Copy, resell or reverse engineer the app, or try to break, overload or get around the security of our servers.</li>
        <li>Send false data to our servers or interfere with other people&apos;s use of the service.</li>
      </ul>
    ),
  },
  ...(cloudEnabled
    ? [
  {
    id: "price",
    title: "Price, paid plans and refunds",
    icon: LuBadgeIndianRupee,
    body: (
      <ul>
        <li>
          The app is free to download and use, with every feature, for up to 2 properties. The free plan works offline
          and needs no account.
        </li>
        <li>
          {site.name} Cloud costs ₹149 a month and adds unlimited properties, backup, restore on a new phone and sync on
          up to 3 phones. It is sold only on {site.url.replace("https://", "")}, and paid through Razorpay (UPI Autopay or
          card). It renews every month until you cancel.
        </li>
        <li>
          You can cancel any time from your account page. Cloud then stays active until the end of the month you paid
          for. We do not refund part months; if you were charged by mistake, write to {site.billingEmail} within 7 days
          and we will refund it.
        </li>
        <li>
          If a renewal fails, Cloud stays on for a 7-day grace period while the payment is retried. If Cloud ends, nothing
          on your phone is deleted or locked; you just can&apos;t add a 3rd property. Data in the cloud is kept for 90 days
          after Cloud ends, and we warn you 7 days before it is deleted.
        </li>
        <li>Prices include or exclude GST as shown at the time of purchase.</li>
      </ul>
    ),
  },
      ]
    : [
  {
    id: "price",
    title: "Price",
    icon: LuBadgeIndianRupee,
    body: (
      <p>
        {site.name} is free to use, with every feature and no property limit. If we add a paid feature later, it will be
        optional and its price and terms shown before you pay.
      </p>
    ),
  },
      ]),
  {
    id: "promotions",
    title: "Promotions and offers",
    icon: LuMegaphone,
    body: (
      <p>
        We may run ads for {site.name} on other platforms, and we may run offers such as free trials, founder pricing or
        referral rewards. Each offer has its own conditions, shown with the offer. We may end an offer at any time, but we
        will honour what you already received.
      </p>
    ),
  },
  {
    id: "ip",
    title: "Intellectual property",
    icon: LuCopyright,
    body: (
      <p>
        The app, its design, the {site.name} name and logo belong to us. We give you a personal, non-exclusive,
        non-transferable licence to use the app on devices you own or control, for managing your own properties or
        properties you manage for others. Map images are © OpenStreetMap contributors.
      </p>
    ),
  },
  {
    id: "stores",
    title: "App Store and Google Play",
    icon: LuStore,
    body: (
      <>
        <p>
          If you downloaded the app from the Apple App Store, these terms are between you and us, not Apple. Apple is not
          responsible for the app, its content, maintenance or support, or for any claims about it. If the app fails to
          meet any applicable warranty, you may notify Apple, and Apple may refund the purchase price, if any; Apple has
          no other warranty obligation. Apple and its subsidiaries are third-party beneficiaries of these terms and may
          enforce them against you. You confirm you are not in a country under a U.S. Government embargo and are not on a
          U.S. Government list of prohibited or restricted parties.
        </p>
        <p>
          If you downloaded the app from Google Play, the Google Play Terms of Service also apply to your use of the
          store.
        </p>
      </>
    ),
  },
  {
    id: "warranty",
    title: "No warranty",
    icon: LuTriangleAlert,
    body: (
      <p>
        The app is provided &quot;as is&quot; and &quot;as available&quot;. We work hard to keep it correct and
        reliable, but we do not promise it will always work, be free of errors, or meet every need.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    icon: LuScale,
    body: (
      <p>
        To the extent the law allows, {site.name} is not liable for indirect or consequential losses, lost data, lost
        rent, or disputes between you and your tenants arising from use of the app. Our total liability for any claim is
        limited to the amount you paid us in the 12 months before the claim, or ₹1,000 if you paid nothing. Nothing in
        these terms limits rights you have under the Consumer Protection Act, 2019 that cannot be limited.
      </p>
    ),
  },
  {
    id: "indemnity",
    title: "Claims about tenant data",
    icon: LuShieldCheck,
    body: (
      <p>
        Because only you hold your tenants&apos; information, you agree to be responsible for, and to cover our
        reasonable costs from, any claim that arises from how you collected, stored or used that information.
      </p>
    ),
  },
  {
    id: "ending",
    title: "Ending use",
    icon: LuLogOut,
    body: (
      <p>
        You can stop using the app at any time by uninstalling it, and ask us to delete shared data on the{" "}
        <Link href="/delete-my-data">delete my data</Link> page. We may suspend access to our online services if these
        terms are seriously broken. The app on your phone and your records stay with you.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    icon: LuRefreshCw,
    body: (
      <p>
        We may update these terms when the app changes or the law requires it. We will show the new date here, and tell
        you in the app before an important change takes effect. If you keep using the app after that, the new terms
        apply.
      </p>
    ),
  },
  {
    id: "law",
    title: "Law and disputes",
    icon: LuGavel,
    body: (
      <p>
        These terms are governed by the laws of India. Please write to us first, and we will try to resolve the issue
        within 30 days. If we cannot, the courts at {site.jurisdiction} have jurisdiction.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact and grievances",
    icon: LuMail,
    body: (
      <p>
        Support: <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>. Grievance officer:{" "}
        {site.grievanceOfficer}, <a href={`mailto:${site.grievanceEmail}`}>{site.grievanceEmail}</a>. We reply within
        30 days.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        icon={LuScale}
        title={
          <>
            Terms of <span className="soft-text">service.</span>
          </>
        }
        lede={`Plain-language terms for using ${site.name}. Your records belong to you.`}
        meta={[
          { icon: LuCalendarDays, label: `Effective ${site.termsDate}` },
          { icon: LuFileText, label: `${sections.length} sections` },
        ]}
      />
      <LegalDoc items={sections} />
    </>
  );
}
