import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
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

/* ─── Data ─────────────────────────────────────────────── */
const SERVICES = [
  {
    id: 1,
    title: "Full Body Massage",
    description:
      "A deeply restorative session combining Swedish and deep-tissue techniques. Tension melts away as skilled hands work from crown to heel.",
    duration: "60 / 90 min",
    price: "₹1,500 onwards",
    image: "/assets/generated/spa-massage.dim_600x400.jpg",
    tag: "Most Popular",
  },
  {
    id: 2,
    title: "Luxury Facial",
    description:
      "A bespoke facial ritual that cleanses, tones, and illuminates. Formulated with botanical actives for a visibly radiant complexion.",
    duration: "45 / 60 min",
    price: "₹1,200 onwards",
    image: "/assets/generated/spa-facial.dim_600x400.jpg",
    tag: "Signature",
  },
  {
    id: 3,
    title: "Aromatherapy Ritual",
    description:
      "Immerse in the therapeutic power of pure essential oils. Calms the nervous system and brings deep psychological restoration.",
    duration: "75 min",
    price: "₹2,000 onwards",
    image: "/assets/generated/spa-aromatherapy.dim_600x400.jpg",
    tag: "Relaxing",
  },
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Priya S.",
    location: "Vijay Nagar, Indore",
    rating: 5,
    text: "Absolutely divine experience. The therapist was professional and the oils they used were so calming. I fell asleep halfway through — that's the highest compliment I can give!",
  },
  {
    id: 2,
    name: "Ankita R.",
    location: "Palasia, Indore",
    rating: 5,
    text: "Ruhi's team came to my home on time and the ambiance they created was incredible. The full body massage truly melted away a month's worth of stress. Highly recommended.",
  },
  {
    id: 3,
    name: "Neha M.",
    location: "Scheme No. 54, Indore",
    rating: 5,
    text: "The facial left my skin glowing for a week. Very hygienic, very professional. I've already booked my next appointment!",
  },
];

const NAV_LINKS = ["Services", "About", "Testimonials", "Contact"];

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
        <Star key={pos} className="w-3.5 h-3.5 fill-gold text-gold" />
      ))}
    </div>
  );
}

/* ─── App ──────────────────────────────────────────────── */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Update page title and description
    document.title =
      "Ruhi Out Call Spa Indore — Luxury Wellness at Your Doorstep";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute(
        "content",
        "Premium out-call spa services in Indore. Full body massage, luxury facials, and aromatherapy rituals delivered to your home or hotel. Book now.",
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content =
        "Premium out-call spa services in Indore. Full body massage, luxury facials, and aromatherapy rituals delivered to your home or hotel. Book now.";
      document.head.appendChild(meta);
    }

    const handleScroll = () => setScrolled(window.scrollY > 50);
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
            ? "bg-background/95 backdrop-blur-md border-b border-border shadow-xl"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            type="button"
            data-ocid="nav.link"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-display text-xl font-semibold text-gold tracking-wide"
          >
            Ruhi Spa
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link}
                data-ocid={`nav.${link.toLowerCase()}.link`}
                onClick={() => scrollTo(link.toLowerCase())}
                className="font-body text-sm text-muted-foreground hover:text-gold transition-colors duration-200 tracking-wide"
              >
                {link}
              </button>
            ))}
          </nav>

          <Button
            data-ocid="nav.book.primary_button"
            onClick={() => scrollTo("contact")}
            className="hidden md:flex bg-gold text-background hover:bg-gold-light font-body text-sm px-5 h-9 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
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
              <div className="px-6 py-4 flex flex-col gap-4">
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
            src="/assets/generated/spa-hero.dim_1200x700.jpg"
            alt="Luxury spa ambiance"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-background/75" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/90" />
        </div>

        {/* Decorative text watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span className="font-display text-[18vw] font-black text-gold/5 leading-none whitespace-nowrap">
            WELLNESS
          </span>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p
              variants={fadeUp}
              className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4"
            >
              Indore's Premium Out-Call Spa
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold text-foreground leading-[1.05] mb-6"
            >
              Serenity, <span className="text-gold italic">delivered</span>
              <br />
              to your door
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="font-body text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed"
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
                className="bg-gold text-background hover:bg-gold-light font-body text-base px-8 h-12 rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-gold/30"
              >
                Book a Session
              </Button>
              <Button
                data-ocid="hero.services.secondary_button"
                onClick={() => scrollTo("services")}
                variant="outline"
                size="lg"
                className="border-border text-foreground hover:bg-secondary hover:border-gold font-body text-base px-8 h-12 rounded-full transition-all duration-300"
              >
                Explore Services
              </Button>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
            onClick={() => scrollTo("services")}
          >
            <span className="font-body text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
              Discover
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            >
              <ChevronDown className="w-4 h-4 text-gold" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Services ───────────────────────────────────── */}
      <section id="services" className="py-24 px-6">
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
              className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-3"
            >
              What We Offer
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-4xl md:text-5xl font-semibold text-foreground"
            >
              Our Signature Treatments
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
            className="grid md:grid-cols-3 gap-6"
          >
            {SERVICES.map((service) => (
              <motion.article
                key={service.id}
                variants={fadeUp}
                data-ocid={`services.item.${service.id}`}
                className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-gold/40 transition-all duration-500 hover:shadow-2xl hover:shadow-gold/10"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  <Badge className="absolute top-3 right-3 bg-gold/90 text-background font-body text-[10px] tracking-wider border-0">
                    {service.tag}
                  </Badge>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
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
                    <span className="font-body text-sm font-semibold text-gold">
                      {service.price}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── About ──────────────────────────────────────── */}
      <section id="about" className="py-24 px-6 bg-card/50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={fadeUp}>
              <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-3">
                Our Story
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground leading-tight mb-6">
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
              <p className="font-body text-sm text-muted-foreground leading-loose mb-8">
                Our certified therapists carry professional-grade equipment,
                premium oils, and a commitment to your privacy and comfort.
                Every session is tailored to you.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { num: "500+", label: "Happy Clients" },
                  { num: "5★", label: "Average Rating" },
                  { num: "3+", label: "Years of Service" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-display text-3xl font-semibold text-gold">
                      {stat.num}
                    </p>
                    <p className="font-body text-xs text-muted-foreground mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="relative">
              <div className="relative rounded-2xl overflow-hidden border border-border">
                <img
                  src="/assets/generated/spa-hero.dim_1200x700.jpg"
                  alt="Our spa experience"
                  className="w-full h-80 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-gold text-background rounded-xl p-4 shadow-xl">
                <p className="font-display text-2xl font-bold leading-none">
                  100%
                </p>
                <p className="font-body text-[10px] tracking-wide mt-0.5">
                  Certified Therapists
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────── */}
      <section id="testimonials" className="py-24 px-6">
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
              className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-3"
            >
              What Clients Say
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-4xl md:text-5xl font-semibold text-foreground"
            >
              Stories of Serenity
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
            className="grid md:grid-cols-3 gap-6"
          >
            {TESTIMONIALS.map((t) => (
              <motion.div
                key={t.id}
                variants={fadeUp}
                data-ocid={`testimonials.item.${t.id}`}
                className="bg-card border border-border rounded-2xl p-6 hover:border-gold/30 transition-all duration-300 hover:shadow-lg hover:shadow-gold/5"
              >
                <StarRating count={t.rating} />
                <p className="font-body text-sm text-muted-foreground leading-relaxed mt-4 mb-6 italic">
                  "{t.text}"
                </p>
                <div className="gold-divider mb-4" />
                <div>
                  <p className="font-body text-sm font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="font-body text-xs text-muted-foreground mt-0.5">
                    {t.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Contact / Booking ──────────────────────────── */}
      <section id="contact" className="py-24 px-6 bg-card/50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-3">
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
                  className="bg-card border border-border rounded-2xl p-6 text-center hover:border-gold/40 transition-all duration-300 hover:shadow-lg hover:shadow-gold/5"
                >
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <p className="font-body text-xs text-muted-foreground mb-1">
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
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="tel:+919993329767"
                data-ocid="contact.call.primary_button"
              >
                <Button
                  size="lg"
                  className="bg-gold text-background hover:bg-gold-light font-body text-base px-10 h-12 rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-gold/30 inline-flex items-center gap-2"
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
                  className="bg-[#25D366] text-white hover:bg-[#20bd5a] font-body text-base px-10 h-12 rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/30 inline-flex items-center gap-2"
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
      <footer className="py-10 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-display text-lg text-gold tracking-wide">
              Ruhi Out Call Spa
            </p>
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
            <div className="flex items-center gap-1 font-body text-xs text-muted-foreground">
              <MapPin className="w-3 h-3 text-gold" />
              <span>Indore, Madhya Pradesh</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
