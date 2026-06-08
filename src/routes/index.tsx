import { createFileRoute } from "@tanstack/react-router";
import heroHome from "@/assets/hero-home.jpg";
import careMoment from "@/assets/care-moment.jpg";
import roomBedroom from "@/assets/room-bedroom.jpg";
import roomKitchen from "@/assets/room-kitchen.jpg";
import roomBath from "@/assets/room-bath.jpg";
import roomDining from "@/assets/room-dining.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Home Living — Residential Care in Modesto" },
      { name: "description", content: "A six-bed residential care home in Modesto, California. Private rooms, home-cooked meals, attentive caregivers." },
      { property: "og:title", content: "Happy Home Living — Residential Care in Modesto" },
      { property: "og:description", content: "Six private rooms. Home-cooked meals. Caregivers who learn your story." },
    ],
  }),
  component: Index,
});

type Chapter = {
  kicker: string;
  title: string;
  italic: string;
  body: string;
  img: string;
  alt: string;
  meta?: { label: string; value: string }[];
};

const chapters: Chapter[] = [
  {
    kicker: "Chapter 02 — The house",
    title: "Six rooms.",
    italic: "One household.",
    body: "Not a wing. Not a floor. A house, with a kitchen that smells like dinner and a hallway that catches the afternoon sun. Six residents means our caregivers know everyone — songs you hum, the way you take your coffee, the photograph on your nightstand.",
    img: careMoment,
    alt: "A caregiver sharing a quiet moment with a resident",
    meta: [
      { label: "Residents", value: "06" },
      { label: "Caregivers on shift", value: "24/7" },
      { label: "Years in Modesto", value: "12+" },
    ],
  },
  {
    kicker: "Chapter 03 — Private rooms",
    title: "Your own light,",
    italic: "your own window.",
    body: "Bright, personal bedrooms with room for your pictures, your blanket, your books. Mornings begin softly — sunlight through the blinds, a familiar voice asking how you slept.",
    img: roomBedroom,
    alt: "A private resident bedroom",
  },
  {
    kicker: "Chapter 04 — The kitchen",
    title: "Three meals,",
    italic: "cooked at home.",
    body: "Breakfast, lunch, dinner — plus snacks. Made in our kitchen, eaten around our table. The smell of garlic in the afternoon. A pot of coffee that's always on.",
    img: roomKitchen,
    alt: "Full kitchen with stainless appliances",
  },
  {
    kicker: "Chapter 05 — Daily comfort",
    title: "Accessible by design,",
    italic: "calm by nature.",
    body: "Walk-in showers, wide doorways, grab bars where you need them — quietly designed so the help is there before you have to ask.",
    img: roomBath,
    alt: "Accessible walk-in shower bathroom",
  },
  {
    kicker: "Chapter 06 — The table",
    title: "Meals shared,",
    italic: "stories swapped.",
    body: "The dining table is the heart of the house. Conversation, laughter, the occasional argument over the last roll. Days with shape, and people to share them with.",
    img: roomDining,
    alt: "Dining area where residents share meals",
  },
];

const reviews = [
  { body: "Happy Home Living is a top notch facility that provides loving care to their residents. The staff are friendly and accommodating.", who: "Teddy C.", when: "April 2026" },
  { body: "The facility is clean, well maintained, efficiently ran and the staff is so pleasant and takes time to know each resident personally.", who: "Ben M.", when: "February 2026" },
  { body: "Amazing service, great caregivers that treat the residents like their own family. The houses are very modern and comfy.", who: "Desalane A.", when: "January 2026" },
];

function Index() {
  return (
    <div className="bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#top" className="flex items-center gap-2 font-display text-lg">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Happy Home Living
          </a>
          <nav className="hidden gap-8 text-sm md:flex">
            {["The house", "Care", "Reviews", "Visit"].map((l) => (
              <a key={l} href="#" className="text-foreground/80 hover:text-foreground">{l}</a>
            ))}
          </nav>
          <a href="tel:+12095730177" className="rounded-full border border-border bg-card/40 px-4 py-2 text-sm backdrop-blur hover:bg-card">
            (209) 573-0177
          </a>
        </div>
      </header>

      {/* HERO — full bleed */}
      <section id="top" className="relative h-screen w-full overflow-hidden">
        <img
          src={heroHome}
          alt="The Happy Home Living residence"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/10 to-background" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-7xl px-6 pb-16 md:pb-24">
            <p className="text-[11px] uppercase tracking-[0.3em] text-foreground/80">
              Chapter 01 · Modesto, California
            </p>
            <h1 className="mt-6 font-display text-[14vw] leading-[0.85] md:text-[10vw]">
              A small home
            </h1>
            <h1 className="font-display italic text-accent text-[14vw] leading-[0.85] md:text-[10vw]">
              for a full life.
            </h1>
            <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
              <p className="max-w-md text-sm text-foreground/80 sm:text-base">
                Six private rooms. Home-cooked meals. Caregivers who learn your story.
              </p>
              <div className="flex gap-3">
                <a href="#visit" className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">
                  Schedule a visit
                </a>
                <a href="#story" className="rounded-full border border-foreground/40 px-6 py-3 text-sm backdrop-blur hover:bg-card/40">
                  Scroll the story ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="border-y border-border bg-card/40 py-6 overflow-hidden">
        <div className="flex gap-12 whitespace-nowrap font-display text-2xl text-foreground/70 animate-[scroll_40s_linear_infinite]">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="flex gap-12">
              {["Comfort", "Dignity", "Companionship", "Home-cooked", "Daily care", "Family"].map((w) => (
                <span key={w} className="flex items-center gap-12">
                  <span>{w}</span>
                  <span className="text-primary">·</span>
                </span>
              ))}
            </span>
          ))}
        </div>
        <style>{`@keyframes scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
      </div>

      {/* Story chapters — alternating full-bleed image / overlay text */}
      <div id="story">
        {chapters.map((c, idx) => (
          <section key={c.kicker} className="relative h-screen w-full overflow-hidden">
            <img
              src={c.img}
              alt={c.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className={
                "absolute inset-0 " +
                (idx % 2 === 0
                  ? "bg-gradient-to-r from-background via-background/70 to-transparent"
                  : "bg-gradient-to-l from-background via-background/70 to-transparent")
              }
            />
            <div className="relative mx-auto flex h-full max-w-7xl items-center px-6">
              <div className={"max-w-xl " + (idx % 2 === 0 ? "" : "ml-auto text-right")}>
                <p className="text-[11px] uppercase tracking-[0.3em] text-primary">{c.kicker}</p>
                <h2 className="mt-5 font-display text-5xl leading-[0.95] sm:text-7xl">
                  {c.title}
                  <br />
                  <span className="italic text-accent">{c.italic}</span>
                </h2>
                <p className="mt-8 text-base text-foreground/85 sm:text-lg">{c.body}</p>
                {c.meta && (
                  <dl className={"mt-10 flex gap-10 " + (idx % 2 === 0 ? "" : "justify-end")}>
                    {c.meta.map((m) => (
                      <div key={m.label}>
                        <dt className="text-[10px] uppercase tracking-[0.25em] text-foreground/60">{m.label}</dt>
                        <dd className="mt-2 font-display text-3xl">{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Pull quote */}
      <section className="relative bg-card py-32 md:py-48">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-primary">Our mission, in five words</p>
          <p className="mt-10 font-script text-6xl text-accent sm:text-8xl">
            Every day a happy day.
          </p>
        </div>
      </section>

      {/* Reviews — stacked, large */}
      <section className="border-t border-border py-28 md:py-40">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-primary">From families</p>
              <h2 className="mt-5 font-display text-5xl leading-[0.95] sm:text-7xl">
                In their <span className="italic text-accent">words.</span>
              </h2>
            </div>
            <div className="text-right">
              <p className="font-display text-6xl">5.0</p>
              <p className="mt-1 text-sm text-foreground/70">★★★★★ · 3 Google reviews</p>
            </div>
          </div>
          <div className="mt-16 divide-y divide-border border-y border-border">
            {reviews.map((r) => (
              <figure key={r.who} className="grid gap-6 py-10 md:grid-cols-[1fr_3fr] md:gap-12 md:py-14">
                <figcaption className="text-sm text-muted-foreground">
                  <div className="text-primary">★★★★★</div>
                  <div className="mt-3 font-display text-xl text-foreground">{r.who}</div>
                  <div className="mt-1">{r.when}</div>
                </figcaption>
                <blockquote className="font-display text-2xl leading-snug text-foreground/90 sm:text-3xl">
                  "{r.body}"
                </blockquote>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — full bleed */}
      <section id="visit" className="relative h-[80vh] w-full overflow-hidden">
        <img src={heroHome} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-background/70" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-6 text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-primary">Come visit</p>
          <h2 className="mt-6 font-display text-6xl leading-[0.9] sm:text-8xl">
            See if it <br />
            <span className="italic text-accent">feels like home.</span>
          </h2>
          <p className="mt-8 max-w-xl text-foreground/80">
            Tours are warm, unhurried, and free. Stop by, meet the team, and have a cup of tea.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="tel:+12095730177" className="rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">
              Call (209) 573-0177
            </a>
            <a href="#" className="rounded-full border border-foreground/40 px-7 py-3 text-sm hover:bg-card/40">
              Schedule a tour
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Happy Home Living · Modesto, CA</p>
          <p>State licensed residential care facility</p>
        </div>
      </footer>
    </div>
  );
}
