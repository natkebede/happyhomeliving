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

const services = [
  { n: "01", title: "Private rooms", body: "Six bright, personal rooms. Your own pictures on the wall, your own light through the window." },
  { n: "02", title: "Nutritious meals", body: "Three home-cooked meals a day, plus snacks. Cooked in our kitchen, eaten around our table." },
  { n: "03", title: "Attentive care", body: "Trained caregivers on hand throughout the day. Help is never more than a soft call away." },
  { n: "04", title: "Engaging days", body: "Walks, music, gentle exercise, visits and conversation. Days with shape." },
  { n: "05", title: "Health coordination", body: "We work hand in hand with doctors, pharmacies and families to keep care seamless." },
  { n: "06", title: "Family feel", body: "Six residents is not a number. It's a household. We notice you. We remember." },
];

const reviews = [
  { body: "Happy Home Living is a top notch facility that provides loving care to their residents. The staff are friendly and accommodating.", who: "Teddy C.", when: "April 2026" },
  { body: "The facility is clean, well maintained, efficiently ran and the staff is so pleasant and takes time to know each resident personally.", who: "Ben M.", when: "February 2026" },
  { body: "Amazing service, great caregivers that treat the residents like their own family. The houses are very modern and comfy.", who: "Desalane A.", when: "January 2026" },
];

const rooms = [
  { src: roomBedroom, alt: "A private resident bedroom" },
  { src: roomKitchen, alt: "Full kitchen with stainless appliances" },
  { src: roomBath, alt: "Accessible walk-in shower bathroom" },
  { src: roomDining, alt: "Dining area where residents share meals" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <a href="#" className="flex items-center gap-2 font-display text-lg">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Happy Home Living
          </a>
          <nav className="hidden gap-8 text-sm md:flex">
            {["Home", "About", "Care", "Visit"].map((l) => (
              <a key={l} href="#" className="text-foreground/80 hover:text-foreground">{l}</a>
            ))}
          </nav>
          <a href="#visit" className="rounded-full border border-border bg-card/40 px-4 py-2 text-sm backdrop-blur hover:bg-card">
            (209) 573-0177
          </a>
        </div>
      </header>

      <section className="relative min-h-screen overflow-hidden">
        <img
          src={heroHome}
          alt="The Happy Home Living residence at golden hour"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pt-32 pb-20">
          <p className="text-xs uppercase tracking-[0.25em] text-foreground/70">
            Residential care · Modesto, California
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[0.95] sm:text-7xl md:text-8xl">
            A small home <br />
            <span className="font-display italic text-accent">for a full life.</span>
          </h1>
          <div className="mt-12 grid max-w-3xl gap-10 md:grid-cols-[1fr_auto] md:items-end">
            <p className="text-base text-foreground/85 sm:text-lg">
              Six private rooms. Home-cooked meals. Caregivers who learn your story. In a quiet Modesto
              neighborhood, a place that feels like home — because it is one.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#visit" className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90">
                Schedule a visit
              </a>
              <a href="#care" className="rounded-full border border-border bg-card/40 px-6 py-3 text-sm backdrop-blur hover:bg-card">
                Our care
              </a>
            </div>
          </div>
          <div className="mt-16 flex items-center justify-between text-xs text-foreground/60">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              State licensed residential care facility
            </span>
            <span>★ 5.0 / 3 reviews · Google</span>
          </div>
        </div>
      </section>

      <div className="border-y border-border bg-card/40 py-5 overflow-hidden">
        <div className="flex gap-10 whitespace-nowrap font-display text-xl text-foreground/70 animate-[scroll_40s_linear_infinite]">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="flex gap-10">
              {["Comfort", "Dignity", "Companionship", "Home-cooked", "Daily care", "Family"].map((w) => (
                <span key={w} className="flex items-center gap-10">
                  <span>{w}</span>
                  <span className="text-primary">·</span>
                </span>
              ))}
            </span>
          ))}
        </div>
        <style>{`@keyframes scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-28 md:py-40">
        <p className="text-xs uppercase tracking-[0.25em] text-primary">Our promise</p>
        <h2 className="mt-6 max-w-4xl font-display text-4xl leading-[1.05] sm:text-6xl">
          Care that <span className="italic text-accent">remembers</span> the person.
        </h2>
        <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-20">
          <div className="space-y-6 text-foreground/80">
            <p>
              Happy Home Living is a six-bed residential care home tucked into a peaceful Modesto neighborhood.
              It isn't a wing of a building or a floor of a facility — it's a house, with a kitchen that smells
              like dinner and a hallway that catches the afternoon sun.
            </p>
            <p>
              Our small size is the whole point. Six residents means our caregivers know everyone by name and by
              story: the songs you hum, the way you take your coffee, the photograph on your nightstand.
            </p>
            <div className="pt-6">
              <p className="font-script text-3xl text-accent">"Every day a happy day."</p>
              <p className="mt-2 text-sm text-muted-foreground">— our mission, in five words.</p>
            </div>
          </div>
          <div className="relative">
            <img
              src={careMoment}
              alt="A caregiver sharing a quiet moment with a senior resident"
              loading="lazy"
              width={1280}
              height={1600}
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card p-5 shadow-2xl sm:block">
              <p className="text-xs uppercase tracking-[0.2em] text-primary">A typical morning</p>
              <p className="mt-2 max-w-xs text-sm text-foreground/80">
                Soft morning light. A warm cup of coffee. A familiar voice asking how you slept.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="care" className="border-t border-border bg-card/30 py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs uppercase tracking-[0.25em] text-primary">What's included</p>
          <h2 className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] sm:text-5xl">
            Six rooms. <span className="italic text-accent">Six ways</span> we look after you.
          </h2>
          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-border md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.n} className="group bg-background p-8 transition hover:bg-card">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-2xl text-primary">{s.n}</span>
                  <span className="h-px w-12 bg-border transition group-hover:w-20 group-hover:bg-primary" />
                </div>
                <h3 className="mt-8 font-display text-2xl">{s.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-foreground/75">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28 md:py-40">
        <p className="text-xs uppercase tracking-[0.25em] text-primary">Inside the house</p>
        <h2 className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] sm:text-5xl">
          Rooms with light, <span className="italic text-accent">made for living.</span>
        </h2>
        <div className="mt-16 grid gap-4 md:grid-cols-12">
          {rooms.map((r, i) => (
            <div
              key={r.alt}
              className={
                "overflow-hidden rounded-2xl " +
                (i === 0 ? "md:col-span-7 md:row-span-2" : i === 1 ? "md:col-span-5" : i === 2 ? "md:col-span-5" : "md:col-span-7")
              }
            >
              <img
                src={r.src}
                alt={r.alt}
                loading="lazy"
                width={1280}
                height={960}
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-card/30 py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-primary">From families</p>
              <h2 className="mt-6 font-display text-4xl leading-[1.05] sm:text-5xl">
                In their <span className="italic text-accent">words.</span>
              </h2>
            </div>
            <div className="text-right">
              <p className="font-display text-5xl">5.0</p>
              <p className="mt-1 text-sm text-foreground/70">★★★★★ · 3 reviews</p>
            </div>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.who} className="flex h-full flex-col rounded-2xl border border-border bg-background p-8">
                <div className="text-primary">★★★★★</div>
                <blockquote className="mt-6 flex-1 text-foreground/85">"{r.body}"</blockquote>
                <figcaption className="mt-8 text-sm text-muted-foreground">
                  {r.who} · {r.when}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="mx-auto max-w-7xl px-6 py-28 md:py-40">
        <div className="rounded-3xl border border-border bg-card p-10 md:p-20">
          <p className="text-xs uppercase tracking-[0.25em] text-primary">Come visit</p>
          <h2 className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] sm:text-6xl">
            See if it <span className="italic text-accent">feels like home.</span>
          </h2>
          <p className="mt-8 max-w-2xl text-foreground/80">
            Tours are warm, unhurried, and free. Stop by, meet the team, and have a cup of tea.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="tel:+12095730177" className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">
              Call (209) 573-0177
            </a>
            <a href="#" className="rounded-full border border-border px-6 py-3 text-sm hover:bg-card">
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
