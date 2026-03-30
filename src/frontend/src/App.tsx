import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  Clock,
  Facebook,
  Instagram,
  MapPin,
  Menu,
  Phone,
  ShoppingBag,
  Star,
  Twitter,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "MENU", href: "#menu" },
  { label: "OUR STORY", href: "#about" },
  { label: "SERVICES", href: "#services" },
  { label: "CONTACT", href: "#contact" },
];

const MENU_ITEMS = [
  {
    name: "Masala Dosa",
    image: "/assets/generated/masala-dosa.dim_600x400.jpg",
    description:
      "Crispy dosa filled with spiced potato masala, served with sambar & fresh coconut chutney",
    price: "\u20b980",
    tag: "Chef's Special",
  },
  {
    name: "Plain Dosa",
    image: "/assets/generated/plain-dosa.dim_600x400.jpg",
    description:
      "Thin, crispy golden dosa served with fresh coconut chutney & hot sambar",
    price: "\u20b950",
    tag: "Classic",
  },
  {
    name: "Onion Dosa",
    image: "/assets/generated/onion-dosa.dim_600x400.jpg",
    description:
      "Crispy dosa topped with caramelized golden onions & fragrant green chilies",
    price: "\u20b970",
    tag: "Popular",
  },
];

const SERVICES = [
  {
    icon: UtensilsCrossed,
    title: "Dine-In",
    description:
      "Enjoy a warm, authentic dining experience in our cozy restaurant with traditional South Indian ambiance and attentive service.",
  },
  {
    icon: ShoppingBag,
    title: "Takeaway",
    description:
      "Craving dosas at home? Order your favorites for takeaway, freshly prepared and packed to keep every bite crispy and hot.",
  },
  {
    icon: Star,
    title: "Catering",
    description:
      "We bring the authentic flavors of Gandikota to your special events. Perfect for weddings, parties, and corporate gatherings.",
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-restaurant-cream font-body">
      {/* ── NAVIGATION ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-restaurant-cream/95 backdrop-blur shadow-warm border-b border-restaurant-brown/10"
            : "bg-restaurant-cream"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              type="button"
              className="flex items-center gap-3 cursor-pointer bg-transparent border-0 p-0"
              onClick={() => scrollTo("#home")}
            >
              <img
                src="/assets/generated/restaurant-logo-transparent.dim_200x200.png"
                alt="GANDIKOTA DOSA Logo"
                className="h-12 w-12 object-contain"
              />
              <div className="text-left">
                <span className="font-display font-bold text-restaurant-brown text-lg leading-tight block">
                  GANDIKOTA DOSA
                </span>
                <span className="text-restaurant-muted text-xs tracking-widest uppercase">
                  Restaurant
                </span>
              </div>
            </button>

            {/* Desktop Nav */}
            <nav
              className="hidden lg:flex items-center gap-8"
              data-ocid="nav.section"
            >
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  data-ocid={`nav.${link.label.toLowerCase().replace(" ", "_")}.link`}
                  className="text-restaurant-muted hover:text-restaurant-accent text-sm font-semibold tracking-widest transition-colors duration-200 uppercase"
                >
                  {link.label}
                </button>
              ))}
              <Button
                type="button"
                onClick={() => scrollTo("#contact")}
                data-ocid="nav.book_table.button"
                className="bg-restaurant-accent hover:bg-restaurant-brown text-white font-semibold tracking-wider text-sm px-6 py-2 rounded-none uppercase transition-colors duration-200"
              >
                Book a Table
              </Button>
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className="lg:hidden p-2 text-restaurant-brown"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-ocid="nav.mobile_menu.toggle"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-restaurant-cream border-t border-restaurant-brown/10 overflow-hidden"
              data-ocid="nav.mobile_menu.panel"
            >
              <div className="px-6 py-4 flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <button
                    type="button"
                    key={link.label}
                    onClick={() => scrollTo(link.href)}
                    className="text-restaurant-muted hover:text-restaurant-accent text-sm font-semibold tracking-widest text-left uppercase py-1 transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
                <Button
                  type="button"
                  onClick={() => scrollTo("#contact")}
                  className="bg-restaurant-accent text-white font-semibold tracking-wider text-sm rounded-none uppercase mt-2"
                >
                  Book a Table
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── HERO SECTION ── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-start overflow-hidden"
        data-ocid="home.section"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-restaurant.dim_1200x600.jpg')",
          }}
        />
        {/* Gradient overlay - stronger on left */}
        <div className="absolute inset-0 bg-gradient-to-r from-restaurant-brown/85 via-restaurant-brown/60 to-restaurant-brown/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-32 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <span className="inline-block bg-restaurant-accent/90 text-white text-xs font-semibold tracking-[0.2em] uppercase px-4 py-2 mb-6">
              GANDIKOTA DOSA RESTAURANT
            </span>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-restaurant-light-cream leading-tight mb-6">
              Savor the Authentic Flavors of
              <em className="block text-amber-300"> South India</em>
            </h1>
            <p className="text-restaurant-light-cream/80 text-lg leading-relaxed mb-10 max-w-lg">
              Handcrafted dosas made from traditional recipes passed down
              through generations. Experience the taste of Andhra Pradesh, right
              here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                type="button"
                onClick={() => scrollTo("#menu")}
                data-ocid="hero.view_menu.button"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-restaurant-brown font-semibold tracking-widest text-sm px-8 py-3 rounded-none uppercase transition-all duration-200"
              >
                View Our Menu
              </Button>
              <Button
                type="button"
                onClick={() => scrollTo("#contact")}
                data-ocid="hero.book_table.button"
                className="bg-restaurant-accent hover:bg-amber-700 text-white font-semibold tracking-widest text-sm px-8 py-3 rounded-none uppercase transition-all duration-200"
              >
                Book a Table
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <button
          type="button"
          onClick={() => scrollTo("#menu")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white flex flex-col items-center gap-2 transition-colors"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={20} className="animate-bounce" />
        </button>
      </section>

      {/* ── SIGNATURE DOSAS ── */}
      <section
        id="menu"
        className="py-24 bg-restaurant-cream"
        data-ocid="menu.section"
      >
        {/* Band heading */}
        <div className="bg-restaurant-band py-5 mb-16">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-white/70 text-xs tracking-[0.3em] uppercase mb-1">
              CRAFTED WITH TRADITION
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Our Signature Dosas
            </h2>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            data-ocid="menu.list"
          >
            {MENU_ITEMS.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                data-ocid={`menu.item.${i + 1}`}
                className="bg-restaurant-card-bg rounded-xl overflow-hidden shadow-card hover:shadow-warm transition-shadow duration-300 group"
              >
                <div className="relative overflow-hidden h-56">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-restaurant-accent text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {item.tag}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-display text-xl font-bold text-restaurant-brown">
                      {item.name}
                    </h3>
                    <span className="text-restaurant-accent font-bold text-xl ml-2 shrink-0">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-restaurant-muted text-sm leading-relaxed">
                    {item.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollTo("#contact")}
                    data-ocid={`menu.order.button.${i + 1}`}
                    className="mt-5 w-full border border-restaurant-accent text-restaurant-accent hover:bg-restaurant-accent hover:text-white font-semibold text-sm py-2.5 transition-colors duration-200 uppercase tracking-wider"
                  >
                    Order Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR STORY ── */}
      <section
        id="about"
        className="py-24 bg-[#EDE4D7]"
        data-ocid="about.section"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <img
                src="/assets/generated/dosa-spread.dim_800x500.jpg"
                alt="Authentic South Indian food spread"
                className="w-full rounded-xl shadow-warm object-cover h-[420px]"
              />
              <div className="absolute -bottom-6 -right-6 bg-restaurant-accent text-white font-display text-center px-8 py-6 shadow-warm">
                <p className="text-3xl font-bold">25+</p>
                <p className="text-xs tracking-widest uppercase mt-1">
                  Years of Taste
                </p>
              </div>
            </motion.div>

            {/* Right text */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-restaurant-accent text-xs font-semibold tracking-[0.3em] uppercase mb-3">
                Since 1999
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-restaurant-brown mb-6 leading-tight">
                Our Story
              </h2>
              <div className="w-16 h-1 bg-restaurant-accent mb-8" />
              <p className="text-restaurant-muted leading-relaxed mb-5">
                Nestled in the heart of Gandikota, Andhra Pradesh, GANDIKOTA
                DOSA Restaurant was born from a passion for preserving the
                authentic flavors of South India. Our founder, inspired by
                generations of family recipes, opened our doors in 1999 with a
                simple promise: to serve every guest the finest, most authentic
                dosas crafted with love.
              </p>
              <p className="text-restaurant-muted leading-relaxed mb-8">
                Every dosa at GANDIKOTA is made from freshly ground batter,
                fermented to perfection overnight. We source the finest rice and
                lentils from local farms, and our chutneys are ground fresh
                every morning. When you dine with us, you experience not just
                food &#8212; you experience heritage.
              </p>
              <div className="flex flex-col sm:flex-row gap-8">
                <div className="text-center sm:text-left">
                  <p className="font-display text-3xl font-bold text-restaurant-accent">
                    500+
                  </p>
                  <p className="text-restaurant-muted text-sm mt-1">
                    Happy Customers Daily
                  </p>
                </div>
                <div className="text-center sm:text-left">
                  <p className="font-display text-3xl font-bold text-restaurant-accent">
                    15+
                  </p>
                  <p className="text-restaurant-muted text-sm mt-1">
                    Dosa Varieties
                  </p>
                </div>
                <div className="text-center sm:text-left">
                  <p className="font-display text-3xl font-bold text-restaurant-accent">
                    100%
                  </p>
                  <p className="text-restaurant-muted text-sm mt-1">
                    Fresh Ingredients
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section
        id="services"
        className="py-24 bg-restaurant-cream"
        data-ocid="services.section"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="text-center mb-16">
            <p className="text-restaurant-accent text-xs font-semibold tracking-[0.3em] uppercase mb-3">
              WHAT WE OFFER
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-restaurant-brown">
              Our Services
            </h2>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            data-ocid="services.list"
          >
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.15 }}
                data-ocid={`services.item.${i + 1}`}
                className="text-center p-10 border border-restaurant-brown/10 bg-restaurant-card-bg rounded-xl hover:shadow-warm transition-shadow duration-300 group"
              >
                <div className="w-16 h-16 mx-auto bg-restaurant-accent/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-restaurant-accent/20 transition-colors">
                  <service.icon size={28} className="text-restaurant-accent" />
                </div>
                <h3 className="font-display text-2xl font-bold text-restaurant-brown mb-4">
                  {service.title}
                </h3>
                <p className="text-restaurant-muted text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY STRIP ── */}
      <section className="py-0 overflow-hidden" data-ocid="gallery.section">
        <div className="grid grid-cols-3 h-56 sm:h-72">
          <div
            className="bg-cover bg-center hover:scale-105 transition-transform duration-500"
            style={{
              backgroundImage:
                "url('/assets/generated/masala-dosa.dim_600x400.jpg')",
            }}
            aria-label="Masala Dosa gallery image"
            role="img"
          />
          <div
            className="bg-cover bg-center hover:scale-105 transition-transform duration-500"
            style={{
              backgroundImage:
                "url('/assets/generated/dosa-spread.dim_800x500.jpg')",
            }}
            aria-label="Dosa spread gallery image"
            role="img"
          />
          <div
            className="bg-cover bg-center hover:scale-105 transition-transform duration-500"
            style={{
              backgroundImage:
                "url('/assets/generated/onion-dosa.dim_600x400.jpg')",
            }}
            aria-label="Onion Dosa gallery image"
            role="img"
          />
        </div>
      </section>

      {/* ── CONTACT / FIND US ── */}
      <section
        id="contact"
        className="py-24 bg-[#EDE4D7]"
        data-ocid="contact.section"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="text-center mb-16">
            <p className="text-restaurant-accent text-xs font-semibold tracking-[0.3em] uppercase mb-3">
              COME VISIT US
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-restaurant-brown">
              Find Us
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-xl overflow-hidden shadow-warm"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.234!2d78.2833!3d15.4200!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb5d1b03a75aba1%3A0x123!2sGandikota%2C+Andhra+Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="380"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="GANDIKOTA DOSA Restaurant Location"
              />
            </motion.div>

            {/* Contact details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h3 className="font-display text-2xl font-bold text-restaurant-brown mb-6">
                  Contact Details
                </h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-restaurant-accent/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin size={18} className="text-restaurant-accent" />
                    </div>
                    <div>
                      <p className="font-semibold text-restaurant-brown text-sm uppercase tracking-wider mb-1">
                        Address
                      </p>
                      <p className="text-restaurant-muted leading-relaxed">
                        Gandikota, Kadapa District,
                        <br />
                        Andhra Pradesh &#8212; 516 434, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-restaurant-accent/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <Phone size={18} className="text-restaurant-accent" />
                    </div>
                    <div>
                      <p className="font-semibold text-restaurant-brown text-sm uppercase tracking-wider mb-1">
                        Phone
                      </p>
                      <a
                        href="tel:+919876543210"
                        className="text-restaurant-muted hover:text-restaurant-accent transition-colors"
                      >
                        +91 98765 43210
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-restaurant-accent/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <Clock size={18} className="text-restaurant-accent" />
                    </div>
                    <div>
                      <p className="font-semibold text-restaurant-brown text-sm uppercase tracking-wider mb-1">
                        Opening Hours
                      </p>
                      <p className="text-restaurant-muted">
                        Monday &#8211; Sunday
                      </p>
                      <p className="text-restaurant-muted font-semibold">
                        7:00 AM &#8211; 10:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Book a table form */}
              <div className="bg-restaurant-card-bg rounded-xl p-6 shadow-card">
                <h4 className="font-display text-lg font-bold text-restaurant-brown mb-4">
                  Reserve Your Table
                </h4>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Your Name"
                    data-ocid="contact.name.input"
                    className="w-full border border-restaurant-brown/20 bg-white text-restaurant-brown placeholder-restaurant-muted/50 px-4 py-3 text-sm focus:outline-none focus:border-restaurant-accent transition-colors"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    data-ocid="contact.phone.input"
                    className="w-full border border-restaurant-brown/20 bg-white text-restaurant-brown placeholder-restaurant-muted/50 px-4 py-3 text-sm focus:outline-none focus:border-restaurant-accent transition-colors"
                  />
                  <input
                    type="datetime-local"
                    data-ocid="contact.date.input"
                    className="w-full border border-restaurant-brown/20 bg-white text-restaurant-brown px-4 py-3 text-sm focus:outline-none focus:border-restaurant-accent transition-colors"
                  />
                  <Button
                    type="button"
                    data-ocid="contact.reserve.submit_button"
                    className="w-full bg-restaurant-accent hover:bg-restaurant-brown text-white font-semibold tracking-widest text-sm rounded-none uppercase py-3 transition-colors duration-200"
                  >
                    Confirm Reservation
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="bg-restaurant-footer text-white"
        data-ocid="footer.section"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/assets/generated/restaurant-logo-transparent.dim_200x200.png"
                  alt="GANDIKOTA DOSA Logo"
                  className="h-12 w-12 object-contain brightness-200"
                />
                <span className="font-display font-bold text-xl">
                  GANDIKOTA DOSA
                </span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed">
                Authentic South Indian dosas crafted from traditional recipes
                passed down through generations. Experience the true taste of
                Andhra Pradesh.
              </p>
              <div className="flex gap-3 mt-6">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 bg-white/10 hover:bg-restaurant-accent rounded-full flex items-center justify-center transition-colors"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 bg-white/10 hover:bg-restaurant-accent rounded-full flex items-center justify-center transition-colors"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="w-9 h-9 bg-white/10 hover:bg-restaurant-accent rounded-full flex items-center justify-center transition-colors"
                >
                  <Twitter size={16} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display font-bold text-lg mb-5">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link.href)}
                      className="text-white/60 hover:text-restaurant-accent text-sm transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact mini */}
            <div>
              <h4 className="font-display font-bold text-lg mb-5">Visit Us</h4>
              <div className="space-y-4 text-sm text-white/60">
                <div className="flex items-start gap-2">
                  <MapPin
                    size={15}
                    className="text-restaurant-accent mt-0.5 shrink-0"
                  />
                  <span>
                    Gandikota, Kadapa District,
                    <br />
                    Andhra Pradesh, India
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone
                    size={15}
                    className="text-restaurant-accent shrink-0"
                  />
                  <a
                    href="tel:+919876543210"
                    className="hover:text-white transition-colors"
                  >
                    +91 98765 43210
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <Clock
                    size={15}
                    className="text-restaurant-accent mt-0.5 shrink-0"
                  />
                  <span>Mon &#8211; Sun: 7:00 AM &#8211; 10:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/40 text-xs">
            <p>
              &copy; {new Date().getFullYear()} GANDIKOTA DOSA Restaurant. All
              Rights Reserved.
            </p>
            <p>
              Built with &#10084;&#65039; using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
