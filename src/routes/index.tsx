import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Heart,
  HandHeart,
  Salad,
  Sun,
  ShieldCheck,
  Users,
  Phone,
  MapPin,
  Clock,
  Sparkles,
  Flower2,
  Menu,
  X,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import heroHome from "@/assets/hero-home.jpg";
import heroVideo from "@/assets/home.mp4";
import careMoment from "@/assets/care-moment.jpg";
import roomBedroom from "@/assets/room-bedroom.jpg";
import roomKitchen from "@/assets/room-kitchen.jpg";
import roomBath from "@/assets/room-bath.jpg";
import roomDining from "@/assets/room-dining.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Home Living — Premium Assisted Living in Modesto, CA" },
      {
        name: "description",
        content:
          "A warm, beautiful assisted living home in Modesto, California. Private rooms, home-cooked meals, and compassionate, personalized care where your loved one is treated like family.",
      },
      { property: "og:title", content: "Happy Home Living — Premium Assisted Living in Modesto" },
      {
        property: "og:description",
        content: "Compassionate, personalized senior care in a beautiful home. Schedule a private tour.",
      },
    ],
  }),
  component: Index,
});

const nav = [
  { label: "Why us", href: "#why" },
  { label: "Care", href: "#care" },
  { label: "The home", href: "#home" },
  { label: "Daily life", href: "#life" },
  { label: "Families", href: "#testimonials" },
];

const values = [
  {
    icon: Heart,
    title: "Treated like family",
    body: "With just a handful of residents, our caregivers know each person's story, routines, and the little things that bring them joy.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & secure",
    body: "Around-the-clock attentive care, accessible design throughout, and a calm, watchful presence — day and night.",
  },
  {
    icon: Sun,
    title: "Dignity & independence",
    body: "We support, never hover. Residents keep their routines, preferences, and the freedom to live life their own way.",
  },
  {
    icon: HandHeart,
    title: "Genuine compassion",
    body: "Care here comes from the heart. Warm conversation, patience, and a hand to hold are part of every single day.",
  },
];

const services = [
  {
    icon: HandHeart,
    title: "Personal care assistance",
    body: "Gentle, respectful help with bathing, dressing, grooming, and mobility — always on each resident's terms.",
  },
  {
    icon: ShieldCheck,
    title: "Medication management",
    body: "Careful, on-schedule medication support and coordination with doctors and family members.",
  },
  {
    icon: Salad,
    title: "Home-cooked nutrition",
    body: "Three fresh meals a day plus snacks, prepared on-site and tailored to dietary needs and tastes.",
  },
  {
    icon: Users,
    title: "Companionship & social life",
    body: "Daily conversation, shared meals, and activities that keep residents connected and engaged.",
  },
  {
    icon: Sparkles,
    title: "Housekeeping & laundry",
    body: "A clean, comfortable home is cared for daily so residents never have to lift a finger.",
  },
  {
    icon: Heart,
    title: "Memory & wellness support",
    body: "Patient, specialized attention for residents living with memory loss, in a soothing environment.",
  },
];

const gallery = [
  { img: roomBedroom, alt: "A bright, private resident bedroom", label: "Private bedrooms" },
  { img: roomDining, alt: "Warm dining room where residents share meals", label: "Shared dining" },
  { img: roomKitchen, alt: "A full home kitchen", label: "Home kitchen" },
  { img: roomBath, alt: "An accessible walk-in bathroom", label: "Accessible bathrooms" },
];

const activities = [
  { icon: Flower2, title: "Garden mornings", body: "Time outdoors among the flowers and fresh air, with comfortable seating in the sun." },
  { icon: Users, title: "Shared meals", body: "Family-style breakfast, lunch, and dinner around one welcoming table." },
  { icon: Sparkles, title: "Music & memories", body: "Sing-alongs, old favorites, and gentle activities that spark joy and connection." },
  { icon: Heart, title: "Family visits", body: "Loved ones are always welcome — drop in, stay for a meal, and feel at home too." },
];

const testimonials = [
  {
    body: "Happy Home Living is a top-notch home that provides loving care to their residents. The staff are friendly, attentive, and treat everyone with real respect.",
    who: "Teddy C.",
    when: "Daughter of a resident",
  },
  {
    body: "Clean, beautifully maintained, and so well run. The staff take the time to know each resident personally. I finally stopped worrying about my mom.",
    who: "Ben M.",
    when: "Son of a resident",
  },
  {
    body: "Amazing caregivers who treat residents like their own family. The home is modern, warm, and comfortable. I can't recommend it enough.",
    who: "Desalane A.",
    when: "Family member",
  },
];

const faqs = [
  {
    q: "What types of care do you provide?",
    a: "We provide assisted living care including help with daily activities, medication management, home-cooked meals, housekeeping, companionship, and patient support for residents with memory loss — all in a small, home-like setting.",
  },
  {
    q: "How many residents do you care for?",
    a: "Happy Home Living is an intimate residential care home with just six private rooms. This small size is intentional — it lets our caregivers give each resident genuine, personalized attention.",
  },
  {
    q: "Can families visit anytime?",
    a: "Absolutely. Families are always welcome. You're invited to drop in, share a meal, or simply spend time with your loved one whenever you'd like.",
  },
  {
    q: "Are the rooms private?",
    a: "Yes. Every resident has their own bright, private bedroom with space for personal belongings and the comforts that make a room feel like home.",
  },
  {
    q: "How do I get started?",
    a: "The best first step is a private, complimentary tour. You'll meet our team, see the home, and we'll talk through your loved one's needs. Call us or schedule a tour and we'll take it from there.",
  },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Respect prefers-reduced-motion: hold the hero video on its poster frame (WCAG 2.2.2 / 2.3.3)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      const v = videoRef.current;
      if (!v) return;
      if (reduce.matches) v.pause();
      else void v.play().catch(() => {});
    };
    apply();
    reduce.addEventListener("change", apply);
    return () => reduce.removeEventListener("change", apply);
  }, []);

  return (
    <div className="bg-background text-foreground">
      {/* Skip link for keyboard / screen-reader users */}
      <a
        href="#main-content"
        className="sr-only rounded-full bg-primary px-5 py-3 font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
      >
        Skip to main content
      </a>

      {/* ---------- HEADER ---------- */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`mx-auto mt-3 max-w-6xl rounded-3xl border border-white/15 px-4 py-2 backdrop-blur-md md:mt-4 md:px-5 md:py-2.5 ${
            menuOpen ? "bg-foreground/80" : "bg-foreground/30 md:rounded-full"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <a href="#top" className="flex min-h-11 items-center gap-2 font-display text-lg font-medium text-white">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-primary-foreground">
                <Heart className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              Happy Home Living
            </a>

            {/* Desktop nav */}
            <nav aria-label="Primary" className="hidden gap-7 text-sm text-white/90 lg:flex">
              {nav.map((l) => (
                <a key={l.href} href={l.href} className="flex min-h-11 items-center transition-colors hover:text-white">
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="#visit"
                className="hidden min-h-11 items-center rounded-full bg-white px-5 text-sm font-medium text-foreground transition-transform hover:scale-[1.03] sm:flex"
              >
                Schedule a tour
              </a>
              {/* Mobile menu toggle */}
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="grid h-11 w-11 place-items-center rounded-full text-white transition-colors hover:bg-white/15 lg:hidden"
              >
                {menuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
              </button>
            </div>
          </div>

          {/* Mobile menu panel */}
          {menuOpen && (
            <nav id="mobile-menu" aria-label="Mobile" className="mt-2 flex flex-col gap-1 border-t border-white/15 pt-2 lg:hidden">
              {nav.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 items-center rounded-2xl px-3 text-base font-medium text-white transition-colors hover:bg-white/15"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#visit"
                onClick={() => setMenuOpen(false)}
                className="mt-1 flex min-h-12 items-center justify-center rounded-2xl bg-white px-3 text-base font-medium text-foreground"
              >
                Schedule a tour
              </a>
            </nav>
          )}
        </div>
      </header>

      <main id="main-content">
      {/* ---------- HERO ---------- */}
      <section id="top" aria-labelledby="hero-heading" className="relative flex min-h-[100svh] w-full items-end overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={heroHome}
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/45" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pt-28 pb-20 md:pt-32 md:pb-28">
          <p className="animate-rise text-sm font-medium uppercase tracking-[0.3em] text-white/90">
            Assisted Living · Modesto, California
          </p>
          <h1 id="hero-heading" className="animate-rise mt-6 max-w-4xl font-display text-4xl font-medium leading-[1.08] text-white sm:text-6xl md:text-7xl">
            A place where your parents
            <span className="italic"> feel truly at home.</span>
          </h1>
          <p className="animate-rise mt-7 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Compassionate, personalized senior care in a beautiful residential home — where dignity, comfort, and family come first.
          </p>
          <div className="animate-rise mt-9 flex flex-wrap gap-3">
            <a
              href="#visit"
              className="rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-lg shadow-black/20 transition-transform hover:scale-[1.03]"
            >
              Schedule a private tour
            </a>
            <a
              href="tel:+12095550123"
              className="flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              <Phone className="h-4 w-4" /> (209) 555-0123
            </a>
          </div>
        </div>
      </section>

      {/* ---------- WHY FAMILIES CHOOSE US ---------- */}
      <section id="why" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-primary">Why families choose us</p>
          <h2 className="mt-5 font-display text-4xl font-medium leading-tight sm:text-5xl">
            The care you'd want for <span className="italic text-primary">your own family.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Choosing care for someone you love is one of life's hardest decisions. We've built a home where that choice feels right — warm, safe, and full of dignity.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-border bg-card p-7 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent/30 text-primary">
                <v.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-medium">{v.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- PERSONALIZED CARE SERVICES ---------- */}
      <section id="care" className="bg-secondary/60 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-end gap-6 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-primary">Personalized care</p>
              <h2 className="mt-5 font-display text-4xl font-medium leading-tight sm:text-5xl">
                Care shaped around <span className="italic text-primary">each person.</span>
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-muted-foreground md:pb-2">
              No two residents are alike, so no two care plans are either. We tailor every detail to the person — their health, their habits, and their happiness.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="rounded-2xl bg-card p-7 shadow-sm">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-medium">{s.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- BEAUTIFUL HOME & AMENITIES ---------- */}
      <section id="home" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-primary">The home</p>
          <h2 className="mt-5 font-display text-4xl font-medium leading-tight sm:text-5xl">
            A beautiful home, <span className="italic text-primary">not a facility.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Bright bedrooms, a warm kitchen, comfortable common spaces, and accessible design throughout — every corner is made to feel like home.
          </p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {gallery.map((g, i) => (
            <figure
              key={g.label}
              className={
                "group relative overflow-hidden rounded-3xl " +
                (i === 0 ? "md:row-span-2 md:h-full" : "")
              }
            >
              <img
                src={g.img}
                alt={g.alt}
                loading="lazy"
                className={
                  "w-full object-cover transition-transform duration-700 group-hover:scale-105 " +
                  (i === 0 ? "h-72 md:h-full" : "h-72")
                }
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
              <figcaption className="absolute bottom-5 left-5 font-display text-xl font-medium text-white">
                {g.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- DAILY LIFE & ACTIVITIES ---------- */}
      <section id="life" className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-primary-foreground">Daily life</p>
            <h2 className="mt-5 font-display text-4xl font-medium leading-tight sm:text-5xl">
              Days full of warmth <span className="italic">and small joys.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed tracking-wide text-primary-foreground">
              Life here moves at a gentle, human pace — good food, good company, and the simple pleasures that make a day feel full.
            </p>
            <div className="mt-10 grid gap-7 sm:grid-cols-2">
              {activities.map((a) => (
                <div key={a.title}>
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/20 text-primary-foreground">
                    <a.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-medium tracking-wide">{a.title}</h3>
                  <p className="mt-2 text-base leading-relaxed tracking-wide text-primary-foreground">{a.body}</p>
                </div>
              ))}
            </div>
          </div>
          <figure className="overflow-hidden rounded-3xl">
            <img src={careMoment} alt="A caregiver sharing a warm moment with a resident" loading="lazy" className="h-full max-h-[560px] w-full object-cover" />
          </figure>
        </div>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section id="testimonials" className="bg-secondary/60 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-primary">From families</p>
              <h2 className="mt-5 font-display text-4xl font-medium leading-tight sm:text-5xl">
                Trusted by the people <span className="italic text-primary">who matter most.</span>
              </h2>
            </div>
            <div className="text-right">
              <p className="font-display text-5xl font-medium">5.0</p>
              <p className="mt-1 text-sm text-muted-foreground">
                <span aria-hidden="true">★★★★★</span>
                <span className="sr-only">Rated 5 out of 5 stars,</span> · Google reviews
              </p>
            </div>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.who} className="flex flex-col rounded-3xl bg-card p-8 shadow-sm">
                <div className="text-primary" role="img" aria-label="Rated 5 out of 5 stars">
                  <span aria-hidden="true">★★★★★</span>
                </div>
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-foreground/90">
                  “{t.body}”
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-5">
                  <div className="font-display text-lg font-medium">{t.who}</div>
                  <div className="text-sm text-muted-foreground">{t.when}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="mx-auto max-w-3xl px-6 py-24 md:py-32">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-primary">Questions</p>
          <h2 className="mt-5 font-display text-4xl font-medium leading-tight sm:text-5xl">
            Answers for <span className="italic text-primary">peace of mind.</span>
          </h2>
        </div>
        <Accordion type="single" collapsible className="mt-12">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="text-left font-display text-lg font-medium hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* ---------- SCHEDULE A TOUR CTA ---------- */}
      <section id="visit" className="relative overflow-hidden">
        <img src={heroHome} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-primary/85" />
        <div className="relative mx-auto max-w-3xl px-6 py-28 text-center text-primary-foreground md:py-36">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-primary-foreground">Come visit</p>
          <h2 className="mt-6 font-display text-4xl font-medium leading-tight sm:text-6xl">
            See if it feels like <span className="italic">home.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/85">
            Tours are private and complimentary. Come meet our team, walk the home, and picture your loved one here.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href="tel:+12095550123"
              className="flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-foreground transition-transform hover:scale-[1.03]"
            >
              <Phone className="h-4 w-4" /> Call (209) 555-0123
            </a>
          </div>
        </div>
      </section>

      {/* ---------- CONTACT + MAP ---------- */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-24 md:py-28">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-primary">Get in touch</p>
            <h2 className="mt-5 font-display text-4xl font-medium leading-tight sm:text-5xl">
              We're here to <span className="italic text-primary">help.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              Have a question or want to arrange a visit? Reach out any time — a real person will get back to you.
            </p>
            <ul className="mt-10 space-y-5 text-base">
              <li className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/30 text-primary" aria-hidden="true">
                  <Phone className="h-5 w-5" />
                </span>
                <a href="tel:+12095550123" className="inline-flex min-h-11 items-center font-medium hover:text-primary">(209) 555-0123</a>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/30 text-primary" aria-hidden="true">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="font-medium">Modesto, California</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/30 text-primary" aria-hidden="true">
                  <Clock className="h-5 w-5" />
                </span>
                <span className="font-medium">Tours daily · by appointment</span>
              </li>
            </ul>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border shadow-sm">
            <iframe
              title="Happy Home Living location in Modesto, California"
              src="https://www.google.com/maps?q=Modesto,California&output=embed"
              className="h-full min-h-[360px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
      </main>

      {/* ---------- FOOTER ---------- */}
      <footer className="border-t border-border bg-secondary/40 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground md:flex-row">
          <a href="#top" className="flex items-center gap-2 font-display text-base text-foreground">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-primary text-primary-foreground" aria-hidden="true">
              <Heart className="h-3 w-3" />
            </span>
            Happy Home Living
          </a>
          <p>© {new Date().getFullYear()} Happy Home Living · Modesto, CA</p>
          <p>State-licensed residential care facility</p>
        </div>
      </footer>
    </div>
  );
}
