import type { Metadata } from "next";
import Link from "next/link";
import {
  LuCalendarDays,
  LuCamera,
  LuChartColumn,
  LuClock,
  LuDatabase,
  LuEye,
  LuFileText,
  LuGavel,
  LuHand,
  LuHardDrive,
  LuInfo,
  LuKeyRound,
  LuMail,
  LuMegaphone,
  LuRefreshCw,
  LuServer,
  LuShieldCheck,
  LuTarget,
  LuUserCheck,
  LuUsers,
} from "react-icons/lu";

import { LegalDoc, PageHero, type LegalItem } from "@/components/page-parts";
import { cloudEnabled } from "@/lib/features";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ownImage: true,
  path: "/privacy",
  title: "Privacy policy",
  description: `How ${site.name} handles your data: tenant details, photos and ID papers stay on your phone, and we only see counts you can turn off. Built for India's DPDP Act.`,
});

// Keep this page in step with supabase/schema.sql (what the server accepts), the app's telemetry code
// (src/lib/telemetry in the app repo, what it sends) and the store privacy forms (docs/store in the app repo).
// If what is collected changes, bump policyVersion here and POLICY_VERSION in the app.
const sections: LegalItem[] = [
  {
    id: "short-version",
    title: "The short version",
    icon: LuShieldCheck,
    highlight: true,
    body: (
      <>
        <p>
          {site.name} is built so that <strong>we cannot see your tenants</strong>. Everything you type or photograph about a tenant is saved only on your phone. We have no copy of it, and our servers have no place to receive it.
        </p>
        <p>
          The app shares <strong>numbers only</strong> about your properties: how many properties, rooms and beds you
          manage, how many are filled or vacant, and which features you use. It also shares your own name, mobile and
          email so we can support you. Both are on when you start, the setup screen says so, and you can turn either
          off at any time in Settings → Privacy and data.
        </p>
      </>
    ),
  },
  {
    id: "can-see",
    title: "What we can see, and what we never see",
    icon: LuEye,
    body: (
      <div className="compare">
        <div>
          <h3>We may see (you can turn this off)</h3>
          <p>Numbers and settings, never names.</p>
          <ul>
            <li>Number of properties, floors, rooms and beds</li>
            <li>Number of filled and vacant beds, and current and past tenant counts</li>
            <li>Property type (PG, hostel, flat, shop) and the city and state it is in</li>
            <li>Total monthly rent as a range, such as &quot;₹1L–2.5L&quot;, never the exact amount</li>
            <li>Which features you use, and crash reports with personal details removed</li>
            <li>Your own name, mobile and email (a separate switch)</li>
            <li>A notification address for your phone, with your app language and version (the &quot;Tips and updates&quot; switch)</li>
          </ul>
        </div>
        <div className="never">
          <h3>We never see</h3>
          <p>This stays on your phone. It is never sent to {site.name}.</p>
          <ul>
            <li>Tenant names, mobile numbers, addresses, age, job or family contacts</li>
            <li>Tenant photos, ID papers (Aadhaar, PAN, licence) and their numbers</li>
            <li>Property photos and meter photos</li>
            <li>Rent, deposit and payment amounts for any person</li>
            <li>Room numbers, property names, street addresses and map pins</li>
            <li>Notes, move-out reasons and electricity readings</li>
            <li>Your PIN, fingerprint or face data</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: "photos",
    title: "Photos, ID papers and documents",
    icon: LuCamera,
    body: (
      <>
        <p>
          When you add a tenant photo, an ID paper, a property photo or a meter photo, the app makes a smaller copy and
          saves it in its own private folder on your phone. Other apps cannot open that folder.
        </p>
        <ul>
          <li>
            Aadhaar: the app saves only the last 4 digits of the number. Add only a masked Aadhaar copy, with the first
            8 digits hidden. The app does not mask photos for you.
          </li>
          <li>Photos are never uploaded to {site.name}, to Supabase or to anyone else.</li>
          <li>The app only reads the photos you pick. It does not scan or upload your gallery.</li>
          <li>Usage stats may include a count such as &quot;12 photos&quot;. The count never includes the picture.</li>
          <li>If you uninstall the app or clear its data, the photos are deleted from the phone with it.</li>
        </ul>
      </>
    ),
  },
  {
    id: "permissions",
    title: "Phone permissions the app asks for",
    icon: LuKeyRound,
    body: (
      <>
        <p>The app asks for each permission only when you use the feature that needs it. You can say no and keep using the rest of the app.</p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Permission</th>
                <th>When it is used</th>
                <th>Where the result goes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Camera</td>
                <td data-label="When">When you take a photo of a property, tenant, ID paper or meter</td>
                <td data-label="Result">Saved on your phone only</td>
              </tr>
              <tr>
                <td>Photos</td>
                <td data-label="When">When you choose pictures from your gallery. On newer phones the system picker shares only the photos you choose.</td>
                <td data-label="Result">Saved on your phone only</td>
              </tr>
              <tr>
                <td>Location (while using the app)</td>
                <td data-label="When">Only when you tap &quot;Use my current location&quot; to pin a property. Never in the background.</td>
                <td data-label="Result">Saved on your phone only. See &quot;Services the app talks to&quot; for the address lookup and map preview.</td>
              </tr>
              <tr>
                <td>Fingerprint or Face ID</td>
                <td data-label="When">To unlock the app instead of typing your PIN</td>
                <td data-label="Result">Handled by your phone. The app only learns &quot;matched&quot; or &quot;not matched&quot;.</td>
              </tr>
              <tr>
                <td>Internet</td>
                <td data-label="When">For the map preview, and for usage stats if you allow them</td>
                <td data-label="Result">See below</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>The app does not ask for your contacts, call log, SMS, microphone, files or background location.</p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect, and how to turn it off",
    icon: LuChartColumn,
    body: (
      <>
        <p>
          Both choices are on when you start using the app, and the setup screen tells you so. You can turn either off
          at any time in Settings → Privacy and data. Turning them off stops all sharing, and the app works the same
          either way.
        </p>
        <h3>Choice 1: usage stats</h3>
        <ul>
          <li>
            <strong>App and device:</strong> a random install ID created by the app (not your phone&apos;s advertising
            ID), platform (Android or iOS), system version, phone model, app version, app language, theme, whether
            fingerprint unlock is on, and when the app was first and last opened.
          </li>
          <li>
            <strong>Daily summary, numbers only:</strong> properties by type, the cities and states your properties are
            in, number of floors and their layout style, rooms, beds, filled beds, current and past tenant counts, total
            monthly rent as a range, number of photos, meter readings in the last 30 days, items in trash, and the
            percentage of tenants with police verification done.
          </li>
          <li>
            <strong>Feature use:</strong> events such as &quot;property added (type: PG)&quot; or &quot;tenant added
            (has photo: yes)&quot;. Events contain flags, counts and short codes only, never names, numbers or anything
            you typed. Our server rejects anything else.
          </li>
          <li>
            <strong>Crash reports:</strong> the error message and technical trace. The app and our server both remove
            anything that looks like a phone number, ID number, email address or file location before it is stored.
          </li>
        </ul>
        <h3>Choice 2: your contact details</h3>
        <p>
          Your own name, mobile number and email from the app&apos;s setup, and the city and state where most of your
          properties are. This is about you, the owner, never about your tenants.
        </p>
        <h3>This website</h3>
        <p>
          This website does not use advertising or tracking cookies. If you use the{" "}
          <Link href="/delete-my-data">delete my data</Link> form, we store the mobile number or email you enter so we
          can process the request.
        </p>
      </>
    ),
  },
  ...(cloudEnabled
    ? [
  {
    id: "cloud",
    title: `${site.name} Cloud accounts (only if you sign up)`,
    icon: LuServer,
    highlight: true,
    body: (
      <>
        <p>
          The free plan has no account and sends us none of your records. If you choose {site.name} Cloud, we also keep:
        </p>
        <ul>
          <li>{site.name} Cloud backup is not available yet. This section describes how it will work.</li>
          <li>Your account: mobile number (verified by OTP), an optional name and your password (stored only as a hash).</li>
          <li>Your plan: subscription status, renewal dates and payment records from Razorpay (we never see your card or UPI PIN).</li>
          <li>Your phones: model, app version and when each last synced, so you can sign a phone out.</li>
          <li>
            Your backup: the records, photos and ID papers in your app, including tenant details. They are encrypted on
            your phone before upload and stored on Cloudflare. We cannot read them. Only your recovery code or a phone
            already signed in can unlock them, so if you lose both, the backup cannot be recovered.
          </li>
          <li>
            A summary of each property that we can read: property type, number of floors, rooms and beds, filled and
            vacant beds, and number of current tenants. It has no names, addresses, rent or tenant details.
          </li>
        </ul>
        <p>
          We use these only to run Cloud and bill for it. Backups are kept for 90 days after Cloud ends, then deleted. You
          can delete your account and backup at any time by writing to {site.supportEmail}.
        </p>
      </>
    ),
  },
      ]
    : []),
  {
    id: "why",
    title: "Why we use it",
    icon: LuTarget,
    body: (
      <ul>
        <li>Usage stats: to fix crashes, improve the app, and decide which features and languages to build next.</li>
        <li>Contact details: to help you when you ask for support, and to tell you about important changes to the app.</li>
        <li>We do not sell your data. We do not use it to show you ads or share it with advertisers.</li>
      </ul>
    ),
  },
  {
    id: "services",
    title: "Services the app talks to",
    icon: LuServer,
    body: (
      <ul>
        <li>
          <strong>Supabase</strong> (our data processor, Mumbai region): receives usage stats and contact details,
          unless you turned them off.
        </li>
        <li>
          <strong>Expo and Google (Firebase Cloud Messaging)</strong>: deliver our messages about new versions. They
          receive a notification address for your phone and the message, never anything about your tenants. Rent
          reminders do not use them: your phone makes those by itself. If you turn off &quot;Tips and updates&quot; in
          Settings, or do not allow notifications, we delete the address from our server.
        </li>
        <li>
          <strong>OpenStreetMap</strong>: when a property has a map pin, the app loads small map images for that area
          from tile.openstreetmap.org. Like any website, that server sees your internet address and which map squares
          were requested. It does not receive names or anything else from the app. See the{" "}
          <a href="https://osmfoundation.org/wiki/Privacy_Policy" rel="noopener noreferrer" target="_blank">
            OpenStreetMap privacy policy
          </a>
          .
        </li>
        <li>
          <strong>Your phone&apos;s address lookup</strong> (Google on Android, Apple on iPhone): when you tap
          &quot;Use my current location&quot;, the phone turns the location into an address using its own service.
        </li>
        <li>
          <strong>Apps you choose to open:</strong> Phone, WhatsApp, Google Maps or Apple Maps open only when you tap
          call, message or open in maps. What you do there is covered by those apps&apos; own policies.
        </li>
      </ul>
    ),
  },
  {
    id: "advertising",
    title: "Advertising and marketing",
    icon: LuMegaphone,
    body: (
      <ul>
        <li>The {site.name} app shows no ads and contains no advertising or ad-measurement code.</li>
        <li>The app does not read your phone&apos;s advertising ID and does not track you across other apps or websites.</li>
        <li>
          We may advertise {site.name} on platforms such as Google, YouTube, Facebook and Instagram. If you tap one of our
          ads, that platform handles the ad under its own privacy policy. We only receive totals from the platforms and
          stores, such as how many people installed the app from a campaign. We never receive your identity from them.
        </li>
        <li>
          We never use the data in the app, including the numbers you allow us to see, to target ads at you or your
          tenants.
        </li>
        <li>If we ever want to add ad measurement to the app, we will update this policy and ask for your consent first.</li>
      </ul>
    ),
  },
  {
    id: "legal-basis",
    title: "Legal basis",
    icon: LuGavel,
    body: (
      <p>
        We process your data on the basis of your consent under the Digital Personal Data Protection Act, 2023, given
        when you complete setup after being told what is shared. Each purpose has its own switch. You can withdraw
        consent at any time in the app; withdrawing is one tap, and the app keeps working the same way.
      </p>
    ),
  },
  {
    id: "storage",
    title: "Where it is stored and how it is protected",
    icon: LuDatabase,
    body: (
      <p>
        Shared data is stored with Supabase in its Mumbai (India) region. It is encrypted in transit (HTTPS) and at rest.
        The app can only send data through checked server functions that accept a fixed list of fields, and it cannot
        read anything back. Only a small {site.name} team can view the data, using accounts protected by passwords and
        two-step sign-in. Every view or export of contact details is logged.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    icon: LuClock,
    body: (
      <div className="retention">
        {[
          ["13 months", "Feature-use events"],
          ["90 days", "Crash reports"],
          ["About 13 months", "Daily summaries"],
          ["Until you withdraw", "Contact details. Removed immediately when you withdraw consent or ask for deletion."],
          ["18 months unused", "Installs not seen for 18 months: contact details and summaries are deleted"],
          ["3 years after deletion", "Records of your consent choices, kept as proof of consent"],
        ].map(([b, s]) => (
          <div key={s}>
            <b>{b}</b>
            <span>{s}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "your-phone",
    title: "Your records, your phone, your backups",
    icon: LuHardDrive,
    body: (
      <ul>
        <li>Your records are kept in the app&apos;s private storage and protected by your PIN or fingerprint lock.</li>
        <li>
          Your phone&apos;s own backup (Google backup on Android, iCloud on iPhone) may include the app&apos;s data. That
          backup goes to your own Google or Apple account under your settings. {site.name} cannot access it.
        </li>
        <li>
          If you uninstall the app, clear its data or lose the phone without a backup, we cannot recover your records,
          because we never had them.
        </li>
      </ul>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    icon: LuHand,
    body: (
      <ul>
        <li>
          <strong>See what was shared:</strong> Settings → Privacy and data → See what was sent shows the exact data last
          sent.
        </li>
        <li>
          <strong>Correct your contact details:</strong> edit your profile in the app. The change is shared the next time
          the app sends data.
        </li>
        <li>
          <strong>Withdraw consent:</strong> turn the switches off in the app.
        </li>
        <li>
          <strong>Delete your data:</strong> Settings → Privacy and data → Delete my data from {site.name} servers, or use
          the <Link href="/delete-my-data">web form</Link>. Contact details are removed at once and everything else
          within 30 days.
        </li>
        <li>
          <strong>Nominate someone:</strong> under the DPDP Act you may nominate a person to use these rights for you if
          you cannot. Write to the grievance officer.
        </li>
        <li>
          <strong>Grievances:</strong> write to {site.grievanceOfficer} at{" "}
          <a href={`mailto:${site.grievanceEmail}`}>{site.grievanceEmail}</a>. We reply within 30 days. If you are not
          satisfied, you may approach the Data Protection Board of India.
        </li>
      </ul>
    ),
  },
  {
    id: "tenants",
    title: "For owners: your tenants' information",
    icon: LuUsers,
    body: (
      <>
        <p>
          You store your tenants&apos; information on your own phone, so you are responsible for it. Collect only what you
          need, tell your tenants you are keeping it, keep your phone locked, and delete records you no longer need.
        </p>
        <p>
          If a tenant asks {site.name} about their data, we can only confirm that we do not hold it, and we will direct them to you.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    icon: LuUserCheck,
    body: <p>The app is for property owners and managers aged 18 or over. We do not knowingly collect data from children.</p>,
  },
  {
    id: "changes",
    title: "Changes to this policy",
    icon: LuRefreshCw,
    body: (
      <p>
        Each version has a number (this one is {site.policyVersion}). If we change what we collect, the app asks for your
        consent again before it shares anything new. Smaller wording changes are listed here with a new date.
      </p>
    ),
  },
  {
    id: "who-we-are",
    title: "Who we are and how to reach us",
    icon: LuInfo,
    body: (
      <p>
        {site.name} (&quot;we&quot;) makes the {site.name} app for property owners. Data fiduciary: {site.legalEntity}.
        Support: <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>. Grievance officer:{" "}
        {site.grievanceOfficer}, <a href={`mailto:${site.grievanceEmail}`}>{site.grievanceEmail}</a>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        icon={LuShieldCheck}
        title={
          <>
            Your tenants stay <span className="soft-text">on your phone.</span>
          </>
        }
        lede="We never receive tenant names, numbers, photos or ID papers. At most we see counts such as rooms and vacant beds, and you can switch that off."
        meta={[
          { icon: LuFileText, label: `Version ${site.policyVersion}` },
          { icon: LuCalendarDays, label: `Updated ${site.policyDate}` },
          { icon: LuMail, label: site.supportEmail },
        ]}
      />
      <LegalDoc items={sections} />
    </>
  );
}
