import type { Metadata } from "next";
import Link from "next/link";

import { Article } from "@/components/article";
import { GUIDES } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const page = GUIDES[3];

export const metadata: Metadata = pageMetadata({
  path: page.href,
  title: "Farmhouse and villa rental bookkeeping for owners",
  description: page.description,
  type: "article",
  publishedTime: page.updated,
  ownImage: true,
});

const TOC = [
  { id: "why", label: "Why nightly rentals need their own books" },
  { id: "bookings", label: "Keep one calendar" },
  { id: "rates", label: "Write your rates down" },
  { id: "advance", label: "Advances and balances" },
  { id: "deposit", label: "Security deposits are not income" },
  { id: "cancel", label: "Cancellations and no-shows" },
  { id: "expenses", label: "Track what the house costs" },
  { id: "month", label: "Close the month" },
  { id: "tax", label: "Tax and GST" },
];

const QUICK_ANSWER =
  "To run a farmhouse or villa rental profitably, keep one booking calendar, write your weekday, weekend and weekly rates down once, record every advance and balance by date and mode, keep refundable deposits apart from income, log every expense by category, and close each month by checking income received, expenses, profit and occupancy.";

const FAQS = [
  { q: "How much advance should I take for a farmhouse booking?", a: "Many owners ask for 30% to 50% as an advance, which turns an enquiry into a booking. Record each payment with its date, amount and mode, such as UPI, cash or bank, and always know the balance still to collect from every upcoming and recent stay." },
  { q: "Is a security deposit income for a farmhouse owner?", a: "No. A refundable deposit belongs to the guest until you decide otherwise. Record it when received and record the refund when the guest leaves. If you keep part of it for damage, record only that part as income, with a note explaining why." },
  { q: "How do I avoid double bookings at my farmhouse?", a: "Keep one calendar and enter every booking the moment it is confirmed, including dates you block for family use or repairs. A stay covers nights, so a guest who checks out on the 12th does not block a guest who checks in on the 12th." },
  { q: "Do I need to charge GST on farmhouse rentals?", a: "It depends on the property, the tariff and your turnover, and the rules change over time, so speak to a chartered accountant before deciding how to invoice. Good records of every booking, payment and expense make that conversation short." },
];

export default function FarmhouseBookkeepingGuide() {
  return (
    <Article page={page} toc={TOC} quickAnswer={QUICK_ANSWER} faqs={FAQS}>
      <p>
        Renting a farmhouse or villa for a night, a weekend or a week is nothing like collecting monthly rent. Guests
        come and go, money arrives in pieces before and after the stay, and the costs (cleaning, caretaker, electricity,
        repairs) arrive whether anyone stayed or not. Owners who know their numbers do a few things consistently.
      </p>

      <h2 id="why">1. Why nightly rentals need their own books</h2>
      <p>
        A monthly tenant has one rent date. A farmhouse has dozens of small bookings, each with an advance, a balance,
        sometimes a refundable deposit and sometimes a cancellation. Memory and WhatsApp scroll-back stop working
        quickly, and the question that matters, &quot;what did this place actually earn me this month?&quot;, becomes a
        guess.
      </p>

      <h2 id="bookings">2. Keep one calendar</h2>
      <p>
        Double bookings usually happen because dates live in several places: a notebook, calls, an agent&apos;s message.
        Keep a single calendar and put every booking in it the moment it is confirmed, including dates you block for
        family use or repairs.
      </p>
      <ul>
        <li>A stay covers nights. A guest who checks out on the 12th does not block a guest who checks in on the 12th.</li>
        <li>Record the guest name, phone number, number of people, check-in and check-out dates, and where the booking came from.</li>
        <li>Mark enquiries separately from confirmed bookings so an unpaid hold does not look like income.</li>
      </ul>

      <h2 id="rates">3. Write your rates down</h2>
      <p>
        Most owners charge a different price for weekdays and weekends, a discount for a full week, and sometimes a
        cleaning fee. Decide these once and keep them in one place, so a quote takes seconds and two guests are never
        quoted differently by accident. Note your check-in and check-out times and your house rules (music, pets, extra
        guests) so they can be sent with every confirmation.
      </p>

      <h2 id="advance">4. Advances and balances</h2>
      <p>
        An advance is what turns an enquiry into a booking. Many owners ask for 30% to 50%. Record each payment with its
        date, amount and mode (UPI, cash, bank), and always know the balance still to collect. A list of &quot;who still
        owes me&quot; across upcoming and recent stays is the most useful single view an owner can have.
      </p>

      <h2 id="deposit">5. Security deposits are not income</h2>
      <p>
        A refundable deposit belongs to the guest until you decide otherwise. Keep it apart from your earnings: record it
        when received, record the refund when the guest leaves, and if you keep part of it for damage, record only that
        part as income, with a note. Mixing deposits into income makes a month look better than it was and leads to
        arguments about refunds.
      </p>

      <h2 id="cancel">6. Cancellations and no-shows</h2>
      <p>
        Decide your cancellation rule before the first booking and tell guests when they book. A common pattern: a full
        refund if they cancel well ahead, a partial refund closer to the date, and no refund for a last-minute
        cancellation or a no-show. Whatever you choose, write down how much you kept and how much you returned, so the
        numbers still add up.
      </p>

      <h2 id="expenses">7. Track what the house costs</h2>
      <p>
        Profit is income minus costs, and the costs of a holiday property are scattered: cleaning after each stay,
        caretaker pay, electricity and water, fuel for the generator or pump, garden and pool upkeep, repairs,
        supplies, property tax and platform commission. Enter each as it happens, with a category. At the end of the
        year you will know where the money went, and you can see whether a high-priced weekend is really worth the
        cleaning it needs.
      </p>

      <h2 id="month">8. Close the month</h2>
      <p>Once a month, look at four numbers:</p>
      <ul>
        <li><strong>Income received</strong> in the month, not the bookings made.</li>
        <li><strong>Expenses</strong> by category.</li>
        <li><strong>Profit</strong>: income minus expenses.</li>
        <li><strong>Occupancy</strong>: nights booked out of nights available, and the average you earned per night.</li>
      </ul>
      <p>
        If the farmhouse is co-owned or managed by a family member, share a simple monthly statement. It prevents most
        disagreements before they start.
      </p>

      <h2 id="tax">9. Tax and GST</h2>
      <p>
        Rental income is taxable, and short-stay rentals can raise GST questions depending on the property, the
        tariff and your turnover. Rules differ and change; speak to a chartered accountant before you decide how to
        invoice. Good records of every payment, expense and booking make that conversation short.
      </p>
      <p>
        Looking for an app for this? See how <Link href="/farmhouse-rental-app">Tenzy handles farmhouse and villa rentals</Link>.
        If you also rent rooms monthly, read the <Link href="/guides/pg-management">PG and hostel guide</Link>.
      </p>
    </Article>
  );
}
