import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CheckCircle,
  ChevronDown,
  Clock,
  Heart,
  MapPin,
  Menu,
  Phone,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

/* ─── Google Verification ───────────────────────────────── */
function useGoogleVerification() {
  useEffect(() => {
    const tags = [
      "z_zON-p1E4-EJf78RkXLOHOj2u0nVPid5WNEZ_ToHyA",
      "KOthta30bhzrn_UzMaDdK4mF0PwrB14o0ZcqHddi2LE",
    ];
    for (const content of tags) {
      const existing = document.querySelector(
        `meta[name="google-site-verification"][content="${content}"]`,
      );
      if (!existing) {
        const meta = document.createElement("meta");
        meta.name = "google-site-verification";
        meta.content = content;
        document.head.appendChild(meta);
      }
    }
  }, []);
}

/* ─── Data ─────────────────────────────────────────────── */
const SERVICES = [
  {
    id: 1,
    title: "Full Body Massage",
    description:
      "A deeply restorative session combining Swedish and deep-tissue techniques. Tension melts away as skilled hands work from crown to heel.",
    duration: "60 / 90 min",
    price: "₹1,500 onwards",
    image: "/assets/generated/spa-massage-premium.dim_700x480.jpg",
    tag: "Most Popular",
  },
  {
    id: 2,
    title: "Luxury Facial",
    description:
      "A bespoke facial ritual that cleanses, tones, and illuminates. Formulated with botanical actives for a visibly radiant complexion.",
    duration: "45 / 60 min",
    price: "₹1,200 onwards",
    image: "/assets/generated/spa-facial-premium.dim_700x480.jpg",
    tag: "Signature",
  },
  {
    id: 3,
    title: "Aromatherapy Ritual",
    description:
      "Immerse in the therapeutic power of pure essential oils. Calms the nervous system and brings deep psychological restoration.",
    duration: "75 min",
    price: "₹2,000 onwards",
    image: "/assets/generated/spa-aromatherapy-premium.dim_700x480.jpg",
    tag: "Relaxing",
  },
  {
    id: 4,
    title: "Hot Stone Therapy",
    description:
      "Smooth heated basalt stones melt muscle tension from the deepest layers. A deeply warming and grounding experience.",
    duration: "90 min",
    price: "₹2,500 onwards",
    image: "/assets/generated/spa-hotstone.dim_700x480.jpg",
    tag: "Premium",
  },
];

const GALLERY_SMALL_IMAGES = [
  {
    src: "/assets/generated/spa-massage-premium.dim_700x480.jpg",
    alt: "Full body massage",
    ocid: "gallery.item.2",
  },
  {
    src: "/assets/generated/spa-facial-premium.dim_700x480.jpg",
    alt: "Luxury facial",
    ocid: "gallery.item.3",
  },
  {
    src: "/assets/generated/spa-aromatherapy-premium.dim_700x480.jpg",
    alt: "Aromatherapy ritual",
    ocid: "gallery.item.4",
  },
  {
    src: "/assets/generated/spa-hotstone.dim_700x480.jpg",
    alt: "Hot stone therapy",
    ocid: "gallery.item.5",
  },
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Priya S.",
    location: "Vijay Nagar, Indore",
    initials: "PS",
    rating: 5,
    text: "Absolutely divine experience. The therapist was professional and the oils they used were so calming. I fell asleep halfway through — that's the highest compliment I can give! Will definitely book again.",
  },
  {
    id: 2,
    name: "Ankita R.",
    location: "Palasia, Indore",
    initials: "AR",
    rating: 5,
    text: "Ruhi's team came to my home on time and the ambiance they created was incredible. The full body massage truly melted away a month's worth of stress. Highly recommended to everyone in Indore.",
  },
  {
    id: 3,
    name: "Neha M.",
    location: "Scheme No. 54, Indore",
    initials: "NM",
    rating: 5,
    text: "The facial left my skin glowing for a whole week. Very hygienic, very professional. I've already booked my third appointment — that says everything!",
  },
  {
    id: 4,
    name: "Sunita K.",
    location: "MG Road, Indore",
    initials: "SK",
    rating: 5,
    text: "I was skeptical about home spa services but Ruhi completely changed my mind. The hot stone massage was absolutely incredible. Therapist was gentle, thorough, and extremely professional.",
  },
  {
    id: 5,
    name: "Deepika V.",
    location: "AB Road, Indore",
    initials: "DV",
    rating: 5,
    text: "Perfect gift idea! I booked a session for my mother's birthday and she loved every minute of it. The aromatherapy oils were so soothing. The therapist explained everything before starting.",
  },
  {
    id: 6,
    name: "Ritu P.",
    location: "Bhawarkua, Indore",
    initials: "RP",
    rating: 5,
    text: "I travel frequently for work and staying in hotels can be exhausting. Ruhi Spa service at my hotel room was a game changer — professional setup, premium products, perfect massage. 10/10.",
  },
];

const NAV_LINKS = ["Services", "Gallery", "About", "Testimonials", "Contact"];

/* ─── Animation variants ───────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const STAR_POSITIONS = ["first", "second", "third", "fourth", "fifth"] as const;

/* ─── Components ───────────────────────────────────────── */
function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {STAR_POSITIONS.slice(0, count).map((pos) => (
        <Star key={pos} className="w-4 h-4 fill-gold text-gold" />
      ))}
    </div>
  );
}

/* ─── App ──────────────────────────────────────────────── */
export default function App() {
  useGoogleVerification();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.title =
      "Ruhi Out Call Spa Indore — Luxury Wellness at Your Doorstep";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute(
        "content",
        "Premium out-call spa services in Indore. Full body massage, luxury facials, aromatherapy and hot stone therapy delivered to your home or hotel. Book now.",
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content =
        "Premium out-call spa services in Indore. Full body massage, luxury facials, aromatherapy and hot stone therapy delivered to your home or hotel. Book now.";
      document.head.appendChild(meta);
    }

    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background noise-bg overflow-x-hidden">
      {/* ── Header ─────────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/96 backdrop-blur-md border-b border-border shadow-xl shadow-background/50 header-gold-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button
            type="button"
            data-ocid="nav.link"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex flex-col leading-none"
          >
            <span className="font-display text-xl font-semibold text-gold tracking-wide">
              Ruhi Spa
            </span>
            <span className="font-body text-[9px] tracking-[0.25em] uppercase text-muted-foreground mt-0.5">
              Out Call · Indore
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link}
                data-ocid={`nav.${link.toLowerCase()}.link`}
                onClick={() => scrollTo(link.toLowerCase())}
                className="font-body text-sm text-muted-foreground hover:text-gold transition-colors duration-200 tracking-wide relative group"
              >
                {link}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          <Button
            data-ocid="nav.book.primary_button"
            onClick={() => scrollTo("contact")}
            className="hidden md:flex bg-gold text-background hover:bg-gold-light font-body text-sm px-6 h-10 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-gold/25 tracking-wide"
          >
            Book Now
          </Button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            data-ocid="nav.menu.toggle"
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden text-foreground p-1"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-background/98 backdrop-blur-md border-t border-border"
              data-ocid="nav.dropdown_menu"
            >
              <div className="px-6 py-5 flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <button
                    type="button"
                    key={link}
                    data-ocid={`nav.mobile.${link.toLowerCase()}.link`}
                    onClick={() => scrollTo(link.toLowerCase())}
                    className="text-left font-body text-sm text-muted-foreground hover:text-gold transition-colors"
                  >
                    {link}
                  </button>
                ))}
                <Button
                  data-ocid="nav.mobile.book.primary_button"
                  onClick={() => scrollTo("contact")}
                  className="bg-gold text-background hover:bg-gold-light font-body text-sm rounded-full"
                >
                  Book Now
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Hero ───────────────────────────────────────── */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="/assets/generated/spa-hero-premium.dim_1400x800.jpg"
            alt="Luxury spa ambiance"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-background/72" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/95" />
        </div>

        {/* Decorative text watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span className="font-display text-[18vw] font-black text-gold/[0.04] leading-none whitespace-nowrap">
            SERENITY
          </span>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p
              variants={fadeUp}
              className="font-body text-xs tracking-[0.35em] uppercase text-gold mb-5"
            >
              Indore's Premium Out-Call Spa
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold text-foreground leading-[1.05] mb-7"
            >
              Serenity, <span className="shimmer-gold italic">delivered</span>
              <br />
              to your door
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="font-body text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-12 leading-relaxed"
            >
              Professional spa therapists who come to you — your home, your
              hotel, your sanctuary. Recharge without stepping outside.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                data-ocid="hero.book.primary_button"
                onClick={() => scrollTo("contact")}
                size="lg"
                className="bg-gold text-background hover:bg-gold-light font-body text-base px-10 h-13 rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-gold/30 tracking-wide"
              >
                Book a Session
              </Button>
              <Button
                data-ocid="hero.services.secondary_button"
                onClick={() => scrollTo("services")}
                variant="outline"
                size="lg"
                className="border-border/60 text-foreground hover:bg-secondary hover:border-gold font-body text-base px-10 h-13 rounded-full transition-all duration-300 tracking-wide"
              >
                Explore Services
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              variants={fadeUp}
              className="mt-12 flex flex-wrap justify-center gap-6"
            >
              {[
                "500+ Happy Clients",
                "Certified Therapists",
                "All Indore Areas",
              ].map((badge) => (
                <div
                  key={badge}
                  className="flex items-center gap-2 font-body text-xs text-muted-foreground"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                  {badge}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.8 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
            onClick={() => scrollTo("services")}
          >
            <span className="font-body text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
              Explore
            </span>
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY }}
            >
              <ChevronDown className="w-4 h-4 text-gold" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Section accent ──────────────────────────────── */}
      <div className="section-accent mx-auto max-w-4xl my-0" />

      {/* ── Services ───────────────────────────────────── */}
      <section id="services" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeUp}
              className="font-body text-xs tracking-[0.35em] uppercase text-gold mb-3"
            >
              What We Offer
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-4xl md:text-5xl font-semibold text-foreground"
            >
              Our Signature Treatments
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-body text-sm text-muted-foreground max-w-md mx-auto mt-4"
            >
              Each treatment is carefully curated and delivered by certified
              therapists at the comfort of your chosen space.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="gold-divider max-w-xs mx-auto mt-6"
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {SERVICES.map((service) => (
              <motion.article
                key={service.id}
                variants={fadeUp}
                data-ocid={`services.item.${service.id}`}
                className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-gold/50 transition-all duration-500 hover:shadow-2xl hover:shadow-gold/10 flex flex-col"
              >
                <div className="relative h-56 overflow-hidden flex-shrink-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                  <Badge className="absolute top-3 right-3 bg-gold/90 text-background font-body text-[10px] tracking-wider border-0 px-2.5 py-1">
                    {service.tag}
                  </Badge>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                    {service.description}
                  </p>
                  <div className="gold-divider mb-4" />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Clock className="w-3.5 h-3.5 text-gold" />
                      <span className="font-body text-xs">
                        {service.duration}
                      </span>
                    </div>
                    <span className="font-display text-base font-semibold text-gold">
                      {service.price}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Section accent ──────────────────────────────── */}
      <div className="section-accent mx-auto max-w-4xl" />

      {/* ── Gallery ────────────────────────────────────── */}
      <section id="gallery" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeUp}
              className="font-body text-xs tracking-[0.35em] uppercase text-gold mb-3"
            >
              Visual Journey
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-4xl md:text-5xl font-semibold text-foreground"
            >
              Our Spa Experience
            </motion.h2>
            <motion.div
              variants={fadeUp}
              className="gold-divider max-w-xs mx-auto mt-6"
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-3 h-auto md:h-[520px]"
          >
            {/* Large hero image */}
            <motion.div
              variants={fadeUp}
              data-ocid="gallery.item.1"
              className="gallery-item col-span-2 row-span-2 rounded-2xl overflow-hidden border border-border"
            >
              <img
                src="/assets/generated/spa-hero-premium.dim_1400x800.jpg"
                alt="Luxury spa ambiance"
                className="w-full h-64 md:h-full object-cover"
                loading="lazy"
              />
            </motion.div>
            {/* Smaller images */}
            {GALLERY_SMALL_IMAGES.map((item) => (
              <motion.div
                key={item.ocid}
                variants={fadeUp}
                data-ocid={item.ocid}
                className="gallery-item rounded-xl overflow-hidden border border-border"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-40 md:h-full object-cover"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Section accent ──────────────────────────────── */}
      <div className="section-accent mx-auto max-w-4xl" />

      {/* ── About ──────────────────────────────────────── */}
      <section id="about" className="py-28 px-6 bg-card/30">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="grid md:grid-cols-2 gap-14 items-center"
          >
            <motion.div variants={fadeUp}>
              <p className="font-body text-xs tracking-[0.35em] uppercase text-gold mb-4">
                Our Story
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground leading-tight mb-7">
                Wellness that
                <br />
                <span className="text-gold italic">comes to you</span>
              </h2>
              <p className="font-body text-sm text-muted-foreground leading-loose mb-4">
                Ruhi Out Call Spa was founded on one simple belief — you deserve
                deep rest without the hassle of travel. We bring Indore's finest
                spa experience directly to your home, hotel room, or preferred
                space.
              </p>
              <p className="font-body text-sm text-muted-foreground leading-loose mb-10">
                Our certified therapists carry professional-grade equipment,
                premium oils, and a commitment to your privacy and comfort.
                Every session is tailored to you.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { num: "500+", label: "Happy Clients" },
                  { num: "5★", label: "Average Rating" },
                  { num: "3+", label: "Years of Service" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-display text-3xl font-semibold text-gold">
                      {stat.num}
                    </p>
                    <p className="font-body text-xs text-muted-foreground mt-1 tracking-wide">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="relative">
              <div className="relative rounded-2xl overflow-hidden border border-border shadow-2xl shadow-background">
                <img
                  src="/assets/generated/spa-hero-premium.dim_1400x800.jpg"
                  alt="Our spa experience"
                  className="w-full h-96 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-5 -left-5 bg-gold text-background rounded-2xl p-5 shadow-2xl shadow-gold/20">
                <p className="font-display text-3xl font-bold leading-none">
                  100%
                </p>
                <p className="font-body text-[10px] tracking-[0.12em] mt-1 uppercase">
                  Certified Therapists
                </p>
              </div>
              {/* Decorative border accent */}
              <div className="absolute -top-3 -right-3 w-full h-full rounded-2xl border border-gold/20 pointer-events-none" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Section accent ──────────────────────────────── */}
      <div className="section-accent mx-auto max-w-4xl" />

      {/* ── Testimonials ───────────────────────────────── */}
      <section id="testimonials" className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeUp}
              className="font-body text-xs tracking-[0.35em] uppercase text-gold mb-3"
            >
              What Clients Say
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-4xl md:text-5xl font-semibold text-foreground"
            >
              Stories of Serenity
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-body text-sm text-muted-foreground max-w-sm mx-auto mt-4"
            >
              Real experiences from our clients across Indore
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="gold-divider max-w-xs mx-auto mt-6"
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="grid md:grid-cols-2 gap-6"
          >
            {TESTIMONIALS.map((t) => (
              <motion.div
                key={t.id}
                variants={fadeUp}
                data-ocid={`testimonials.item.${t.id}`}
                className="relative bg-card border border-border rounded-2xl p-8 hover:border-gold/40 transition-all duration-400 hover:shadow-xl hover:shadow-gold/5 overflow-hidden"
              >
                {/* Decorative quote mark */}
                <span className="review-quote" aria-hidden="true">
                  "
                </span>

                {/* Stars */}
                <div className="mb-4 relative z-10">
                  <StarRating count={t.rating} />
                </div>

                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-7 italic relative z-10">
                  "{t.text}"
                </p>

                <div className="gold-divider mb-5" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {/* Avatar with initials */}
                    <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center flex-shrink-0">
                      <span className="font-display text-sm font-bold text-background">
                        {t.initials}
                      </span>
                    </div>
                    <div>
                      <p className="font-body text-sm font-semibold text-foreground">
                        {t.name}
                      </p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-gold" />
                        <p className="font-body text-xs text-muted-foreground">
                          {t.location}
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* Verified badge */}
                  <div className="flex items-center gap-1 bg-gold/10 border border-gold/20 rounded-full px-2.5 py-1">
                    <CheckCircle className="w-3 h-3 text-gold" />
                    <span className="font-body text-[10px] text-gold tracking-wide">
                      Verified
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Section accent ──────────────────────────────── */}
      <div className="section-accent mx-auto max-w-4xl" />

      {/* ── Contact / Booking ──────────────────────────── */}
      <section id="contact" className="py-28 px-6 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <p className="font-body text-xs tracking-[0.35em] uppercase text-gold mb-3">
                Get in Touch
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4">
                Book Your Session
              </h2>
              <p className="font-body text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                Reach out via call or WhatsApp to schedule your home spa
                experience. We serve all areas of Indore.
              </p>
              <div className="gold-divider max-w-xs mx-auto mt-6" />
            </motion.div>

            <motion.div variants={fadeUp} className="grid sm:grid-cols-3 gap-4">
              {[
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+91 99933 29767",
                  href: null,
                  ocid: "contact.phone.card",
                },
                {
                  icon: MapPin,
                  label: "Service Area",
                  value: "All of Indore, MP",
                  href: null,
                  ocid: "contact.location.card",
                },
                {
                  icon: Clock,
                  label: "Operating Hours",
                  value: "9:00 AM – 9:00 PM",
                  href: null,
                  ocid: "contact.hours.card",
                },
              ].map(({ icon: Icon, label, value, href, ocid }) => (
                <div
                  key={label}
                  data-ocid={ocid}
                  className="bg-card border border-border rounded-2xl p-7 text-center hover:border-gold/40 transition-all duration-300 hover:shadow-xl hover:shadow-gold/5"
                >
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <p className="font-body text-xs text-muted-foreground mb-1.5 tracking-wide uppercase">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="font-body text-sm font-semibold text-foreground hover:text-gold transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="font-body text-sm font-semibold text-foreground">
                      {value}
                    </p>
                  )}
                </div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="tel:+919993329767"
                data-ocid="contact.call.primary_button"
              >
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-gold text-background hover:bg-gold-light font-body text-base px-12 h-13 rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-gold/30 inline-flex items-center gap-2 tracking-wide"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </Button>
              </a>
              <a
                href="https://wa.me/919993329767"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.whatsapp.primary_button"
              >
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-[#25D366] text-white hover:bg-[#20bd5a] font-body text-base px-12 h-13 rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/30 inline-flex items-center gap-2 tracking-wide"
                >
                  <svg
                    role="img"
                    aria-label="WhatsApp"
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <title>WhatsApp</title>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────── */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col items-start">
              <p className="font-display text-lg text-gold tracking-wide">
                Ruhi Out Call Spa
              </p>
              <p className="font-body text-xs text-muted-foreground mt-1 tracking-wide">
                Premium Wellness · Indore, MP
              </p>
            </div>
            <p className="font-body text-xs text-muted-foreground text-center">
              © {new Date().getFullYear()}. Built with{" "}
              <Heart className="inline w-3 h-3 text-gold fill-gold" /> using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  window.location.hostname,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                caffeine.ai
              </a>
            </p>
            <div className="flex items-center gap-1.5 font-body text-xs text-muted-foreground">
              <MapPin className="w-3 h-3 text-gold" />
              <span>Indore, Madhya Pradesh</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
