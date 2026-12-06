import type { IconType } from "react-icons";
import { LuBedDouble, LuBuilding2, LuHouse, LuHousePlus, LuStore, LuTreePine, LuWarehouse } from "react-icons/lu";

import { Tx, TxWords } from "@/components/i18n/tx";
import { site } from "@/lib/site";

const TYPES: { icon: IconType; title: string; unit: string; text: string }[] = [
  { icon: LuBedDouble, title: "Hostels and PGs", unit: "Rooms → beds", text: "Rent by the bed, several people per room, guardians on file." },
  { icon: LuBuilding2, title: "Apartment buildings", unit: "Floors → flats", text: "Every flat across every floor, with its own lease and meter." },
  { icon: LuHouse, title: "Independent houses", unit: "Whole or by room", text: "Let the whole house, or rent it out room by room." },
  { icon: LuHousePlus, title: "Row houses and villas", unit: "Colony → homes", text: "A colony of homes, each with its own family and rent day." },
  { icon: LuStore, title: "Shops and offices", unit: "Complex → units", text: "Market complexes and office floors, rent per unit." },
  { icon: LuWarehouse, title: "Godowns and plots", unit: "Units", text: "Warehouses and open land, tracked the same way." },
  { icon: LuTreePine, title: "Farmhouses and villas", unit: "Nights → bookings", text: "Rent by the night or week: calendar, advances, deposits and profit." },
];

// A pinned row that slides sideways while the page scrolls down (wide screens); a swipeable row on phones.
export function PropertyTypes() {
  return (
    <section className="hs" data-hscroll aria-labelledby="who-title">
      <div className="hs-sticky">
        <div className="container hs-head" data-reveal="words">
          <span className="eyebrow">
            <span className="dot" /> <Tx s="Made for" />
          </span>
          <h2 id="who-title">
            <TxWords s="Whatever you rent out, it fits." />
          </h2>
          <p>
            <Tx s={`Pick your property type and ${site.name} speaks its language: beds for PGs, flats for buildings, units for shops.`} />
          </p>
        </div>
        <ul className="hs-track" data-hscroll-track>
          {TYPES.map((t, i) => (
            <li key={t.title} className="hs-card">
              <span className="hs-index" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <t.icon className="hs-icon" aria-hidden />
              <div>
                <span className="hs-unit"><Tx s={t.unit} /></span>
                <h3><Tx s={t.title} /></h3>
                <p><Tx s={t.text} /></p>
              </div>
            </li>
          ))}
        </ul>
        <div className="hs-bar" aria-hidden>
          <span />
        </div>
      </div>
    </section>
  );
}
