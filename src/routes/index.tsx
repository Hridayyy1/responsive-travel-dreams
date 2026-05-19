import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero-elephants.jpg";
import dSerengeti from "@/assets/dest-serengeti.jpg";
import dMaasai from "@/assets/dest-maasai.jpg";
import dNgorongoro from "@/assets/dest-ngorongoro.jpg";
import dManyara from "@/assets/dest-manyara.jpg";
import dTarangire from "@/assets/dest-tarangire.jpg";
import dKili from "@/assets/dest-kilimanjaro.jpg";
import dRuaha from "@/assets/dest-ruaha.jpg";
import dMikumi from "@/assets/dest-mikumi.jpg";
import dKatavi from "@/assets/dest-katavi.jpg";
import introPlane from "@/assets/intro-plane.jpg";
import introLion from "@/assets/intro-lion.jpg";
import introTent from "@/assets/intro-tent.jpg";
import itinMigration from "@/assets/itin-migration.jpg";
import itinRhino from "@/assets/itin-rhino.jpg";
import itinZebra from "@/assets/itin-zebra.jpg";
import paperBg from "@/assets/paper-bg.jpg";
import galGiraffes from "@/assets/gal-giraffes.jpg";
import galFlamingos from "@/assets/gal-flamingos.jpg";
import galRoad from "@/assets/gal-road.jpg";
import galZebras from "@/assets/gal-zebras.jpg";
import galWalk from "@/assets/gal-walk.jpg";
import blogElephants from "@/assets/blog-elephants.jpg";
import blogAntelope from "@/assets/blog-antelope.jpg";
import blogBalloon from "@/assets/blog-balloon.jpg";
import flyingSafariBg from "@/assets/flying-safari.jpg";
import { Plane, ClipboardList, ClipboardCheck, Calendar, ChevronDown, RefreshCw, Ticket, Menu, Star, ArrowLeft, ArrowRight, PlaneTakeoff, User, Tag, Map as MapIcon, Car, Triangle, Lightbulb, Footprints, Tent, Instagram, Facebook, Linkedin, Sparkle } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flying Safari — Embark on Experiences, Not Just Destinations" },
      { name: "description", content: "Book unforgettable safari flights across East Africa's iconic national parks with Flying Safari." },
    ],
  }),
  component: Index,
});

const navLinks: { label: string; id: string }[] = [
  { label: "About", id: "about" },
  { label: "Destination", id: "destination" },
  { label: "Itineraries", id: "itineraries" },
  { label: "Gallery", id: "gallery" },
  { label: "Contact", id: "contact" },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

const destinations = [
  { name: "Serengeti National Park", img: dSerengeti, featured: true },
  { name: "Maasai Mara National Reserve", img: dMaasai, featured: true },
  { name: "Ngorongoro Crater", img: dNgorongoro },
  { name: "Lake Manyara National Park", img: dManyara },
  { name: "Tarangire National Park", img: dTarangire },
  { name: "Kilimanjaro National Park", img: dKili },
  { name: "Ruaha National Park", img: dRuaha },
  { name: "Mikumi National Park", img: dMikumi },
  { name: "Katavi National Park", img: dKatavi },
];

const itineraries = [
  { park: "Arusha National Park", nights: 3, locations: 4, title: "Arusha, Ngorongoro Crater & Serengeti: Migration Safari", img: itinMigration },
  { park: "Arusha National Park", nights: 8, locations: 4, title: "Arusha, Tarangire, Ngorongoro & Serengeti: SkySafari", img: itinRhino },
  { park: "Arusha National Park", nights: 7, locations: 4, title: "Arusha, Ngorongoro, Serengeti & Zanzibar: Bush to Beach Safari", img: itinZebra },
  { park: "Arusha National Park", nights: 5, locations: 3, title: "Tarangire, Manyara & Ngorongoro: Classic Northern Circuit", img: itinMigration },
  { park: "Arusha National Park", nights: 6, locations: 4, title: "Serengeti, Ngorongoro & Lake Manyara: Wildlife Discovery", img: itinRhino },
];

const features = [
  { icon: PlaneTakeoff, title: "Seamless Journeys", desc: "Effortlessly combine flight bookings with inspiring safari itineraries." },
  { icon: User, title: "Travel Experts", desc: "Rely on local knowledge and partners for safe, memorable safaris." },
  { icon: Tag, title: "Smart Fares", desc: "Enjoy exclusive savings and special offers on Tanzania flight bookings." },
  { icon: MapIcon, title: "Curated Itineraries", desc: "Hand-picked safari routes showcasing Tanzania's most iconic destinations." },
];

function Logo() {
  return (
    <div className="text-white font-serif leading-none select-none">
      <div className="flex items-center gap-1 text-[11px] tracking-[0.4em] uppercase">
        <Star className="w-3 h-3 fill-white stroke-none" />
        Flying
      </div>
      <div className="text-3xl md:text-4xl font-semibold tracking-[0.25em] mt-1">SAFARI</div>
    </div>
  );
}

function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle menu"
        className="bg-white/15 backdrop-blur-md border border-white/20 rounded p-2 text-white"
      >
        <Menu className="w-5 h-5" />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white/95 backdrop-blur-md rounded-md shadow-xl border border-border/40 overflow-hidden z-50">
          {navLinks.map((l) => (
            <button
              key={l.id}
              onClick={() => {
                setOpen(false);
                scrollToId(l.id);
              }}
              className="block w-full text-left px-4 py-3 text-sm text-foreground hover:bg-muted transition-colors"
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function BookingBox() {
  const [tab, setTab] = useState<"book" | "find" | "checkin">("book");
  const [trip, setTrip] = useState<"round" | "one">("round");
  return (
    <div className="bg-white rounded-md shadow-2xl overflow-hidden border border-border/40">
      {/* Tabs */}
      <div className="grid grid-cols-3 border-b border-border">
        {[
          { id: "book", label: "Book Flights", icon: Plane },
          { id: "find", label: "Find Reservation", icon: ClipboardList },
          { id: "checkin", label: "Check-In", icon: ClipboardCheck },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id as typeof tab)}
            className={`flex items-center justify-center gap-2 py-4 text-sm font-medium transition-colors ${
              tab === id ? "text-foreground" : "text-muted-foreground"
            } ${tab === id ? "border-b-2 border-primary -mb-px" : ""}`}
          >
            <Icon className="w-4 h-4" />
            <span className="hidden sm:inline">{label}</span>
            <span className="sm:hidden">{label.split(" ")[0]}</span>
          </button>
        ))}
      </div>

      <div className="p-5 md:p-6">
        {/* Round / One way */}
        <div className="inline-flex rounded overflow-hidden mb-5 bg-muted">
          <button
            onClick={() => setTrip("round")}
            className={`px-5 py-2 text-sm font-medium ${
              trip === "round" ? "bg-primary text-primary-foreground" : "text-foreground"
            }`}
          >
            Round Trip
          </button>
          <button
            onClick={() => setTrip("one")}
            className={`px-5 py-2 text-sm font-medium ${
              trip === "one" ? "bg-primary text-primary-foreground" : "text-foreground"
            }`}
          >
            One way
          </button>
        </div>

        {/* Fields */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_1fr_1.1fr] gap-3 items-stretch">
          <div className="relative flex">
            <div className="flex-1 bg-muted/60 px-4 py-3 rounded">
              <div className="text-[10px] tracking-widest text-muted-foreground uppercase">From</div>
            </div>
          </div>
          <div className="relative flex items-center">
            <div className="flex-1 bg-muted/60 px-4 py-3 rounded">
              <div className="text-[10px] tracking-widest text-muted-foreground uppercase">To</div>
            </div>
            <button
              aria-label="Swap"
              className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-border items-center justify-center shadow-sm"
            >
              <RefreshCw className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          </div>
          <div className="bg-muted/60 px-4 py-3 rounded flex items-center justify-between">
            <div className="text-[10px] tracking-widest text-muted-foreground uppercase">Depart Date</div>
            <Calendar className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="bg-muted/60 px-4 py-3 rounded flex items-center justify-between">
            <div className="text-[10px] tracking-widest text-muted-foreground uppercase">Return Date</div>
            <Calendar className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="bg-muted/60 px-4 py-3 rounded flex items-center justify-between">
            <div>
              <div className="text-[10px] tracking-widest text-muted-foreground uppercase">Passenger</div>
              <div className="text-xs text-foreground">1 Passenger</div>
            </div>
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <button className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <Ticket className="w-4 h-4" />
            Have a coupon code? <span className="text-foreground underline underline-offset-2">Enter it here</span>
          </button>
          <button className="bg-primary text-primary-foreground px-6 py-2.5 rounded text-sm font-medium hover:bg-primary/90 transition-colors">
            Search flights
          </button>
        </div>
      </div>
    </div>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-background font-sans text-foreground">
      {/* HERO */}
      <section className="relative">
        <div className="relative h-[640px] md:h-[680px] w-full overflow-hidden">
          <img
            src={hero}
            alt="Elephants at sunset on the African savanna"
            width={1920}
            height={1088}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />

          {/* Nav */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-8 flex items-center justify-between">
            <Logo />
            <nav className="hidden md:flex items-center gap-1 bg-white/15 backdrop-blur-md border border-white/20 rounded px-2 py-2">
              {navLinks.map((l) => (
                <button
                  key={l.id}
                  onClick={() => scrollToId(l.id)}
                  className="text-white text-sm px-4 py-1.5 rounded hover:bg-white/10 transition-colors"
                >
                  {l.label}
                </button>
              ))}
            </nav>
            <MobileNav />
          </div>

          {/* Headline */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 mt-20 md:mt-28">
            <h1 className="font-serif text-white text-4xl sm:text-5xl md:text-6xl leading-[1.15] max-w-3xl font-light">
              Embark on <span className="font-script text-5xl sm:text-6xl md:text-7xl italic align-middle">experiences</span> not
              just destinations with{" "}
              <span className="font-script text-5xl sm:text-6xl md:text-7xl italic align-middle">our trips</span>
            </h1>
          </div>

          {/* Next */}
          <div className="hidden md:flex absolute right-10 top-1/2 -translate-y-1/2 z-10 items-center gap-3 text-white">
            <span className="text-sm">Next</span>
            <div className="w-16 h-px bg-white/70" />
          </div>
        </div>

        {/* Booking box overlapping */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-10 -mt-24 md:-mt-20">
          <BookingBox />
        </div>
      </section>

      {/* DESTINATIONS */}
      <section id="destination" className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-16 items-start">
          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 order-2 lg:order-1">
            {destinations.map((d) => (
              <div
                key={d.name}
                className="relative aspect-square rounded-md overflow-hidden group cursor-pointer"
              >
                <img
                  src={d.img}
                  alt={d.name}
                  width={768}
                  height={768}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                {d.featured && (
                  <span className="absolute top-2 left-2 bg-primary/90 text-primary-foreground text-[10px] uppercase tracking-wider px-2 py-1 rounded-sm">
                    Featured
                  </span>
                )}
                <div className="absolute bottom-3 left-3 right-3 text-white text-xs md:text-sm font-semibold uppercase tracking-wide leading-tight">
                  {d.name}
                </div>
              </div>
            ))}
          </div>

          {/* Copy */}
          <div className="order-1 lg:order-2 lg:pt-10">
            <div className="text-accent text-xs tracking-[0.25em] uppercase font-medium mb-4">
              Popular Destination
            </div>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-8 text-foreground font-light">
              East Africa Iconic <br /> Safari Destinations
            </h2>
            <button className="bg-primary text-primary-foreground px-6 py-3 rounded text-sm font-medium hover:bg-primary/90 transition-colors">
              Explore Destinations
            </button>
          </div>
        </div>
      </section>

      <IntroSection />
      <ItinerariesSection />
      <FeaturesSection />
      <GallerySection />
      <BlogsSection />
      <FlyingSafariSection />
      <SiteFooter />
    </main>
  );
}

function IntroSection() {
  return (
    <section
      id="about"
      className="relative py-20 md:py-28 scroll-mt-20"
      style={{ backgroundImage: `url(${paperBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10 text-center">
        <p className="text-accent font-serif text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
          In Tanzania, the rhythm of the wild is untouched by time. From the roar of lions to the
          whispers of the savannah winds, the land invites you to wander beyond the ordinary and embrace.
        </p>
        <h2 className="font-script text-5xl md:text-7xl text-primary mt-6 mb-12 md:mb-16">Flying Safari</h2>

        <div className="relative flex flex-row items-center justify-center gap-0 -space-x-3 md:-space-x-6">
          {[
            { img: introPlane, rotate: "-rotate-6", alt: "Bush plane" },
            { img: introLion, rotate: "rotate-0 md:-translate-y-4 z-10", alt: "Lioness" },
            { img: introTent, rotate: "rotate-6", alt: "Tent at night" },
          ].map((p, i) => (
            <div
              key={i}
              className={`w-[28vw] max-w-[16rem] md:w-64 aspect-[3/4] bg-white p-1.5 md:p-2 shadow-2xl transform ${p.rotate} transition-transform duration-500 hover:rotate-0 hover:scale-105`}
            >
              <img src={p.img} alt={p.alt} loading="lazy" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>

        <button className="mt-10 md:mt-12 bg-primary text-primary-foreground px-7 py-2.5 rounded text-sm font-medium hover:bg-primary/90 transition-colors">
          About us
        </button>
      </div>
    </section>
  );
}

function SiteFooter() {
  const destinations = ["Arusha", "Serengeti", "Kilimanjaro", "Ngorongoro Crater", "Lake Manyara", "Tarangire", "Mahale Mountains"];
  const resources = ["About Us", "Itineraries", "Destination", "Gallery", "Blogs", "Contact Us"];
  return (
    <footer
      className="relative text-white"
      style={{
        background:
          "radial-gradient(ellipse at top right, #6b3a1f 0%, #3d1f10 40%, #2a1408 100%)",
      }}
    >
      <span id="contact" className="block -translate-y-20" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col leading-none">
              <span className="font-serif tracking-[0.35em] text-sm md:text-base text-white/90 flex items-center gap-1">
                <Sparkle className="w-3 h-3" /> FLYING
              </span>
              <span className="font-serif font-semibold tracking-[0.2em] text-2xl md:text-3xl mt-1">
                SAFARI
              </span>
            </div>
            <div className="flex items-center gap-3">
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
              <a href="#" className="w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-sm font-semibold">
                𝕏
              </a>
            </div>
          </div>

          {/* Destination */}
          <div>
            <h4 className="font-serif text-lg mb-5 text-white">Destination</h4>
            <ul className="space-y-3 text-sm text-white/75">
              {destinations.map((d) => (
                <li key={d}><a href="#" className="hover:text-white transition-colors">{d}</a></li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-serif text-lg mb-5 text-white">Resources</h4>
            <ul className="space-y-3 text-sm text-white/75">
              {resources.map((r) => (
                <li key={r}><a href="#" className="hover:text-white transition-colors">{r}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg mb-5 text-white">Contact us</h4>
            <ul className="space-y-3 text-sm text-white/75">
              <li>+255 58954 58945</li>
              <li><a href="mailto:info@flyingsafari.ae" className="hover:text-white transition-colors">info@flyingsafari.ae</a></li>
              <li><a href="mailto:contact@flyingsafari.ae" className="hover:text-white transition-colors">contact@flyingsafari.ae</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>© 2025 Flying Safari Limited. All rights reserved.</p>
          <p>
            Designed & Developed by{" "}
            <a href="#" className="text-white font-semibold hover:underline">DotSyndicate</a>
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

const galleryImages = [galGiraffes, galFlamingos, galRoad, galZebras, galWalk];

function GallerySection() {
  const [center, setCenter] = useState(2);
  const len = galleryImages.length;
  const next = () => setCenter((c) => (c + 1) % len);
  const prev = () => setCenter((c) => (c - 1 + len) % len);

  // Build the ordered visible slots: [-2, -1, 0, +1, +2] relative to center
  const slots = [-2, -1, 0, 1, 2].map((offset) => {
    const idx = (center + offset + len * 10) % len;
    return { idx, offset };
  });

  const touch = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => (touch.current = e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touch.current == null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
    touch.current = null;
  };

  return (
    <section id="gallery" className="bg-background py-16 md:py-24 overflow-hidden scroll-mt-20">
      <div className="text-center px-6">
        <p className="text-accent tracking-[0.3em] text-xs md:text-sm font-medium uppercase mb-4">
          Gallery
        </p>
        <h2 className="font-serif text-3xl md:text-5xl text-foreground leading-tight max-w-3xl mx-auto">
          A selection of Images of Our Beautiful Safari Experiences
        </h2>
      </div>

      <div
        className="mt-12 md:mt-16 relative"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="flex items-center justify-center gap-3 md:gap-6 px-2 md:px-10">
          {slots.map(({ idx, offset }) => {
            const isCenter = offset === 0;
            const isAdj = Math.abs(offset) === 1;
            const sizeClass = isCenter
              ? "w-[55vw] h-[55vw] md:w-[26rem] md:h-[26rem]"
              : isAdj
              ? "w-[26vw] h-[36vw] md:w-[14rem] md:h-[20rem]"
              : "w-[20vw] h-[28vw] md:w-[11rem] md:h-[16rem] hidden sm:block";
            return (
              <div
                key={`${idx}-${offset}`}
                className={`relative shrink-0 overflow-hidden shadow-xl transition-all duration-500 ease-out ${sizeClass}`}
              >
                <img
                  src={galleryImages[idx]}
                  alt="Safari gallery"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-10 mt-10">
          <button onClick={prev} aria-label="Previous" className="text-foreground/60 hover:text-foreground transition">
            <ArrowLeft className="w-10 h-10" strokeWidth={1.25} />
          </button>
          <button onClick={next} aria-label="Next" className="text-foreground/60 hover:text-foreground transition">
            <ArrowRight className="w-10 h-10" strokeWidth={1.25} />
          </button>
        </div>
      </div>
    </section>
  );
}

function useSwipeCarousel(length: number) {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const onStart = (x: number) => { startX.current = x; };
  const onEnd = (x: number) => {
    if (startX.current == null) return;
    const dx = x - startX.current;
    if (Math.abs(dx) > 40) {
      setIndex((i) => Math.min(length - 1, Math.max(0, i + (dx < 0 ? 1 : -1))));
    }
    startX.current = null;
  };
  const next = () => setIndex((i) => Math.min(length - 1, i + 1));
  const prev = () => setIndex((i) => Math.max(0, i - 1));
  return { index, next, prev, onStart, onEnd };
}

function ItinerariesSection() {
  const { index, next, prev, onStart, onEnd } = useSwipeCarousel(itineraries.length);
  const trackRef = useRef<HTMLDivElement>(null);
  const [perView, setPerView] = useState(1);

  useEffect(() => {
    const calc = () => setPerView(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const maxIndex = Math.max(0, itineraries.length - perView);
  const safeIndex = Math.min(index, maxIndex);
  const translate = (safeIndex * 100) / perView;

  return (
    <section id="itineraries" className="bg-[#3a1d0a] text-white py-20 md:py-28 overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between mb-10 md:mb-14 gap-6">
          <div>
            <div className="text-accent text-xs tracking-[0.25em] uppercase font-medium mb-4">
              Popular Itineraries
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-light leading-tight">
              Safari Itineraries<br />Curated just for you
            </h2>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <button onClick={prev} aria-label="Previous" className="text-white/60 hover:text-white transition-colors">
              <ArrowLeft className="w-8 h-8" strokeWidth={1.5} />
            </button>
            <button onClick={next} aria-label="Next" className="text-white hover:text-accent transition-colors">
              <ArrowRight className="w-8 h-8" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div
          className="overflow-hidden touch-pan-y select-none"
          onTouchStart={(e) => onStart(e.touches[0].clientX)}
          onTouchEnd={(e) => onEnd(e.changedTouches[0].clientX)}
          onMouseDown={(e) => onStart(e.clientX)}
          onMouseUp={(e) => onEnd(e.clientX)}
        >
          <div
            ref={trackRef}
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${translate}%)` }}
          >
            {itineraries.map((it, i) => (
              <div key={i} className="shrink-0 px-2" style={{ width: `${100 / perView}%` }}>
                <article className="bg-white text-foreground rounded-md overflow-hidden shadow-xl">
                  <div className="relative aspect-[4/3]">
                    <img src={it.img} alt={it.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 bg-white/95 text-foreground text-[11px] px-3 py-1 rounded-sm">
                      {it.park}
                    </span>
                  </div>
                  <div className="p-5 text-center">
                    <p className="text-xs text-muted-foreground mb-3">
                      {it.nights} Nights &nbsp;•&nbsp; {it.locations} Locations
                    </p>
                    <h3 className="font-serif text-lg md:text-xl leading-snug min-h-[3.5rem]">{it.title}</h3>
                    <div className="flex justify-center gap-3 text-accent my-5">
                      <Car className="w-4 h-4" />
                      <Triangle className="w-4 h-4" />
                      <Lightbulb className="w-4 h-4" />
                      <Footprints className="w-4 h-4" />
                      <Tent className="w-4 h-4" />
                    </div>
                    <button className="border border-border px-5 py-2 text-[11px] tracking-[0.2em] uppercase hover:bg-muted transition-colors">
                      View Itinerary
                    </button>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="md:hidden flex items-center justify-center gap-10 mt-10">
          <button onClick={prev} aria-label="Previous" className="text-white/70">
            <ArrowLeft className="w-10 h-10" strokeWidth={1.25} />
          </button>
          <button onClick={next} aria-label="Next" className="text-white">
            <ArrowRight className="w-10 h-10" strokeWidth={1.25} />
          </button>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section
      className="py-16 md:py-20"
      style={{ backgroundImage: `url(${paperBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 text-center">
        {features.map((f) => (
          <div key={f.title} className="flex flex-col items-center">
            <f.icon className="w-12 h-12 text-accent mb-5" strokeWidth={1.25} />
            <h3 className="font-serif text-xl md:text-2xl text-foreground mb-3 font-medium">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-[15rem]">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const blogPosts = [
  {
    img: blogElephants,
    date: { m: "AUG", d: "26" },
    tags: ["ANIMALS", "SAFARI", "TANZANIA"],
    title: "Dung Architects: The Unsung Engineers of the Serengeti (And why they matter to your safari)",
    variant: "dark" as const,
  },
  {
    img: blogAntelope,
    date: { m: "AUG", d: "26" },
    tags: ["ANIMALS", "TANZANIA"],
    title: "Dung Architects: The Unsung Engineers of the Serengeti (And why they matter to your safari)",
    variant: "light" as const,
  },
  {
    img: blogBalloon,
    date: { m: "AUG", d: "26" },
    tags: ["ANIMALS"],
    title: "Dung Architects: The Unsung Engineers of the Serengeti (And why they matter to your safari)",
    variant: "light" as const,
  },
  {
    img: blogElephants,
    date: { m: "SEP", d: "12" },
    tags: ["SAFARI", "TANZANIA"],
    title: "Migration Marvels: Following the Great Wildebeest Crossing Across the Mara River",
    variant: "light" as const,
  },
];

function BlogsSection() {
  const { index, next, prev, onStart, onEnd } = useSwipeCarousel(blogPosts.length);
  const [perView, setPerView] = useState(1);

  useEffect(() => {
    const calc = () => setPerView(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const maxIndex = Math.max(0, blogPosts.length - perView);
  const safeIndex = Math.min(index, maxIndex);
  const translate = (safeIndex * 100) / perView;

  return (
    <section className="bg-background py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <div>
            <div className="text-accent text-xs tracking-[0.25em] uppercase font-medium mb-4">
              Blogs &amp; Journals
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-light leading-tight text-foreground">
              Safari Stories &amp;<br />Travel Insights
            </h2>
          </div>
          <div className="flex items-center gap-6 self-end">
            <button onClick={prev} aria-label="Previous" className="text-foreground/40 hover:text-foreground transition-colors">
              <ArrowLeft className="w-8 h-8" strokeWidth={1.25} />
            </button>
            <button onClick={next} aria-label="Next" className="text-foreground/70 hover:text-foreground transition-colors">
              <ArrowRight className="w-8 h-8" strokeWidth={1.25} />
            </button>
          </div>
        </div>

        <div
          className="overflow-hidden touch-pan-y select-none"
          onTouchStart={(e) => onStart(e.touches[0].clientX)}
          onTouchEnd={(e) => onEnd(e.changedTouches[0].clientX)}
          onMouseDown={(e) => onStart(e.clientX)}
          onMouseUp={(e) => onEnd(e.clientX)}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${translate}%)` }}
          >
            {blogPosts.map((p, i) => (
              <div key={i} className="shrink-0 px-3" style={{ width: `${100 / perView}%` }}>
                <article className="relative">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img src={p.img} alt={p.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                    {/* Date badge */}
                    <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-center px-2 py-1.5 leading-tight">
                      <div className="text-[10px] tracking-widest font-medium">{p.date.m}</div>
                      <div className="text-base font-semibold">{p.date.d}</div>
                    </div>
                  </div>

                  {/* Caption */}
                  {p.variant === "dark" ? (
                    <div className="absolute left-0 right-0 bottom-0 bg-[#3a4a32]/95 text-white p-4">
                      <div className="text-[10px] tracking-[0.2em] mb-2 opacity-90">
                        {p.tags.join("  •  ")}
                      </div>
                      <p className="text-sm leading-snug">{p.title}</p>
                    </div>
                  ) : (
                    <div className="bg-[#efece4] text-foreground p-4">
                      <div className="text-[10px] tracking-[0.2em] text-muted-foreground mb-2">
                        {p.tags.join("  •  ")}
                      </div>
                      <p className="text-sm leading-snug">{p.title}</p>
                    </div>
                  )}
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FlyingSafariSection() {
  return (
    <section className="relative w-full overflow-hidden bg-background">
      <div
        className="relative w-full h-[60vh] md:h-[70vh] bg-cover bg-center"
        style={{ backgroundImage: `url(${flyingSafariBg})` }}
      >
        {/* Huge fading title at the top */}
        <h2
          className="absolute left-0 right-0 font-serif font-light text-white whitespace-nowrap text-center leading-[0.85] select-none pointer-events-none"
          style={{
            top: 0,
            fontSize: "14.5vw",
            letterSpacing: "0.01em",
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.15) 25%, rgba(0,0,0,1) 75%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.15) 25%, rgba(0,0,0,1) 75%)",
          }}
        >
          FLYING SAFARI
        </h2>

        {/* Subscribe block */}
        <div className="absolute inset-x-0 bottom-[18%] md:bottom-[22%] flex flex-col items-center px-6 text-center">
          <p className="text-white/90 font-serif italic text-sm md:text-base mb-4 drop-shadow">
            Subscribe for latest update & offers
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center bg-white/90 backdrop-blur-sm rounded-full p-1 w-full max-w-md shadow-lg"
          >
            <input
              type="email"
              placeholder="Your Email Address"
              className="flex-1 bg-transparent px-5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <button
              type="submit"
              className="bg-primary text-primary-foreground px-6 py-2 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
