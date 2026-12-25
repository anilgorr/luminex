// Unique local sections and FAQs for six city pages that read too alike (Digipuush fix list,
// Appendix B, 24 Dec 2026). Each section goes after the named existing section; the FAQs are
// added to the page's FAQ block and its FAQPage schema. Copy as supplied.
import type { LocationPage } from "./location-common";

type Local = { after: string; h2: string; body: string; faqs: { q: string; a: string }[] };

export const localSections: Record<string, Local> = {
  "/shillong": {
    after: "Windows for Shillong's rain and cold",
    h2: "Living with Shillong's rain: what to check on site",
    body: "Shillong sits on the Meghalaya plateau, in one of the wettest regions in India, where rain is often driven sideways by wind. Most leaks in Shillong homes don't come through the glass. They come through the joint between the frame and the wall. When Luminex measures a Shillong home, the team checks the condition of the openings, plans drainage so water runs outside the frame, and seals the frame-to-wall joint properly. For homes on exposed ridges or upper floors, casement windows with multi-point locks are the better choice because they press tightly against their gaskets in strong wind. Double glazing is worth it in bedrooms, where it also stops condensation on cold mornings.",
    faqs: [
      { q: "Do uPVC windows stop leaks during heavy Shillong rain?", a: "Yes, when they have double gaskets, drainage slots and a properly sealed frame-to-wall joint. Most leaks in Shillong come from poor installation, not from the window itself." },
      { q: "Are casement or sliding windows better for Shillong?", a: "Casement windows seal tighter against wind-driven rain, so they suit exposed walls and upper floors. Sliding windows work well for sheltered balconies and wide openings." },
      { q: "Can I replace old wooden windows in Shillong without major repairs?", a: "Usually, yes. Old frames are removed and new uPVC windows are fitted to the measured openings, with only minor finishing around the frame." },
    ],
  },
  "/gangtok": {
    after: "Windows for Gangtok's hill climate",
    h2: "Building on Gangtok's slopes: windows for steep sites",
    body: "Gangtok is built on steep ridges, so many homes have tall, multi-storey walls exposed to wind, rain and mist, and long monsoon months. On upper floors, wind load matters: Luminex systems are tested up to 2400 Pa wind load resistance and 600 Pa air tightness. Because access on narrow hill roads can be tight, every window is made to the measured size of its opening and delivered ready to install. For homestays and hotels with valley views, wide sliding windows and doors with double glazing keep rooms warm without losing the view.",
    faqs: [
      { q: "Are uPVC windows strong enough for windy upper floors in Gangtok?", a: "Yes. Luminex window systems are tested up to 2400 Pa wind load resistance and 600 Pa air tightness, which suits exposed upper floors." },
      { q: "Which windows suit homestays and hotels in Gangtok?", a: "Double-glazed sliding windows or doors for view rooms, and casement windows with acoustic glass for rooms facing busy roads." },
      { q: "Do you deliver windows to hill sites in Gangtok?", a: "Yes. Luminex delivers and installs in Gangtok from its Siliguri office within 30–60 days of order." },
    ],
  },
  "/darjeeling": {
    after: "Windows for Darjeeling's cold and damp",
    h2: "Heritage-style homes in Darjeeling: keeping the look, losing the draughts",
    body: "Many Darjeeling homes and hotels still have old timber windows with small panes, which let in cold air and mist for most of the year. Wood-finish uPVC lets owners keep a traditional appearance while getting tight seals and double glazing. It never needs repainting in the damp hill air. For hotels and homestays, consistent frames and finishes across every room keep the building's character intact. Luminex measures each opening individually, which matters in older buildings where window sizes are rarely standard.",
    faqs: [
      { q: "Can uPVC windows match the look of old Darjeeling timber windows?", a: "Yes. Wood-finish uPVC gives a timber appearance with modern seals and double glazing, and it never needs repainting." },
      { q: "Do double-glazed windows stop condensation in Darjeeling?", a: "They greatly reduce it. The inner pane stays warmer than single glass, so far less moisture forms on cold, misty mornings." },
      { q: "Are your windows made to fit non-standard old openings?", a: "Yes. Every window is made to the measured size of its opening, which suits older Darjeeling buildings." },
    ],
  },
  "/jalpaiguri": {
    after: "Windows for Jalpaiguri's humid plains climate",
    h2: "Jalpaiguri homes: heat, dust and the Teesta monsoon",
    body: "Jalpaiguri lies on the plains near the Teesta river, with hot summers, high humidity and heavy monsoon rain. The priorities here are keeping heat out, sealing against dust and rain, and choosing materials that won't swell or rust. Low-E glass cuts heat coming through large windows, and double gaskets keep out dust and wind-driven rain. Because Jalpaiguri is close to Luminex's Siliguri office, site visits for measurement and service are quick to arrange.",
    faqs: [
      { q: "Which glass is best for hot rooms in Jalpaiguri?", a: "Low-E glass reduces the heat that comes through the window, keeping rooms cooler and lowering air-conditioning use." },
      { q: "Is Jalpaiguri close to your office for service?", a: "Yes. Luminex serves Jalpaiguri from its nearby Siliguri office, so measurement visits and service calls are quick to arrange." },
      { q: "Will uPVC windows swell or rust in Jalpaiguri's humidity?", a: "No. uPVC does not absorb water or rust, so it stays stable through the monsoon." },
    ],
  },
  "/bhutan/paro": {
    after: "Windows for hotels and homes in Paro",
    h2: "Windows that respect traditional Bhutanese architecture in Paro",
    body: "Paro's valley is known for its traditional architecture, and new homes, farmhouse stays and hotels are usually designed to match it. Wood-finish uPVC frames suit traditional timber window detailing while giving modern double glazing and tight seals against cold valley winters. For hotel projects, using the same finish and glass across every room keeps the building consistent. Luminex supplied about 55,000 sq ft of wooden-finish uPVC windows for Bhutan's Gyalsung Academy project as Fenova's authorised channel partner, so it has experience supplying large traditional-style projects in Bhutan.",
    faqs: [
      { q: "Can modern windows match traditional Bhutanese architecture in Paro?", a: "Yes. Wood-finish uPVC frames give a traditional timber look with modern double glazing and seals." },
      { q: "Do you supply windows for farmhouse stays and hotels in Paro?", a: "Yes. Luminex supplies and installs windows and doors for homes, farmhouse stays and hotels in Paro, with consistent finishes across all rooms." },
      { q: "What glass do you recommend for Paro's winters?", a: "Double glazing for heated rooms, with low-E glass on large view windows to reduce heat loss." },
    ],
  },
  "/bhutan/phuentsholing": {
    after: "The best aluminium and uPVC windows for Phuentsholing",
    h2: "Shops and mixed-use buildings in Phuentsholing",
    body: "Phuentsholing is Bhutan's busiest border town, so many buildings combine shops on the ground floor with homes or offices above. Shopfronts need large, secure glazing: system aluminium with toughened glass is the usual choice. The floors above need windows that keep out heat, traffic noise and monsoon rain: uPVC with low-E or acoustic glass. Luminex can supply both systems for one building, with a single delivery and installation, and no import paperwork for the owner.",
    faqs: [
      { q: "Which windows suit shopfronts in Phuentsholing?", a: "System aluminium with toughened glass, which allows large, secure openings with slim frames." },
      { q: "Can you supply both shopfront and apartment windows for one building?", a: "Yes. Luminex supplies system aluminium for shopfronts and uPVC for upper floors, delivered and installed together." },
      { q: "Do I need to handle paperwork to bring windows from India to Phuentsholing?", a: "No. Luminex handles the paperwork and delivers to your site." },
    ],
  },
};

/** Adds a page's local section (after its anchor section) and FAQs. Throws if the anchor is missing. */
export function withLocal(l: LocationPage, path: string): LocationPage {
  const x = localSections[path];
  if (!x) return l;
  const i = l.sections.findIndex((s) => s.h2 === x.after);
  if (i < 0) throw new Error(`location-local: no section "${x.after}" on ${path}`);
  const sections = [...l.sections.slice(0, i + 1), { h2: x.h2, body: [x.body] }, ...l.sections.slice(i + 1)];
  return { ...l, sections, faqs: [...l.faqs, ...x.faqs] };
}
