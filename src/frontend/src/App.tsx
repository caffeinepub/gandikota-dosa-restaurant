import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  ChevronDown,
  Clock,
  Facebook,
  Instagram,
  Loader2,
  MapPin,
  Menu,
  PartyPopper,
  ShoppingBag,
  Star,
  Twitter,
  Users,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  useGetAllRatings,
  useGetAverageRating,
  useSubmitMessage,
  useSubmitRating,
} from "./hooks/useQueries";

const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT US", href: "#about" },
  { label: "MENU", href: "#menu" },
  { label: "SERVICES", href: "#services" },
  { label: "CONTACT", href: "#contact" },
];

const MENU_ITEMS = [
  {
    name: "Samosa Chaat",
    image: "/assets/generated/samosas.dim_600x500.jpg",
    description:
      "Crispy golden samosas topped with tangy tamarind chutney, fresh yogurt, and aromatic spices",
    price: "$8.99",
    tag: "Starter",
  },
  {
    name: "Butter Chicken",
    image: "/assets/generated/butter-chicken.dim_600x500.jpg",
    description:
      "Tender chicken in our signature rich tomato cream sauce with aromatic spices",
    price: "$16.99",
    tag: "Chef's Special",
  },
  {
    name: "Chicken Biryani",
    image: "/assets/generated/biryani.dim_600x500.jpg",
    description:
      "Fragrant saffron-infused basmati rice layered with spiced chicken and caramelized onions",
    price: "$18.99",
    tag: "Popular",
  },
  {
    name: "Garlic Naan",
    image: "/assets/generated/naan.dim_600x500.jpg",
    description:
      "Fresh tandoor-baked naan brushed with garlic herb butter, crispy edges and soft center",
    price: "$4.99",
    tag: "Bread",
  },
  {
    name: "Dal Makhani",
    image: "/assets/generated/dal-makhani.dim_600x500.jpg",
    description:
      "Slow-cooked creamy black lentil curry simmered overnight for deep, rich flavors",
    price: "$13.99",
    tag: "Vegetarian",
  },
  {
    name: "Paneer Tikka",
    image: "/assets/generated/paneer-tikka.dim_600x500.jpg",
    description:
      "Marinated cottage cheese cubes grilled in a tandoor with bell peppers and onions",
    price: "$14.99",
    tag: "Vegetarian",
  },
  {
    name: "Mango Lassi",
    image: "/assets/generated/mango-lassi.dim_600x500.jpg",
    description:
      "Refreshing blend of fresh Alphonso mangoes and thick yogurt with a hint of cardamom",
    price: "$5.99",
    tag: "Drink",
  },
  {
    name: "Gulab Jamun",
    image: "/assets/generated/gulab-jamun.dim_600x500.jpg",
    description:
      "Soft milk-solid dumplings soaked in rose-cardamom syrup, garnished with pistachios",
    price: "$6.99",
    tag: "Dessert",
  },
];

const SERVICES = [
  {
    icon: UtensilsCrossed,
    title: "Dine-In",
    description:
      "Experience the warmth of authentic Indian hospitality in our beautifully decorated dining room with personalized service.",
  },
  {
    icon: ShoppingBag,
    title: "Takeaway",
    description:
      "Order your favorite Indian dishes to go. Freshly prepared and securely packed to keep every bite perfect.",
  },
  {
    icon: Users,
    title: "Catering",
    description:
      "Bring the authentic flavors of Indian Bawarchi to your events. We serve weddings, corporate events, and more.",
  },
  {
    icon: PartyPopper,
    title: "Private Events",
    description:
      "Host your special occasions in our private dining space. Customized menus and décor to make your event memorable.",
  },
];

const SAMPLE_RATINGS = [
  {
    id: BigInt(1),
    name: "Priya Sharma",
    comment:
      "Absolutely the best Indian food in town! The Butter Chicken is out of this world. The ambiance is warm and welcoming.",
    stars: BigInt(5),
  },
  {
    id: BigInt(2),
    name: "Rahul Mehta",
    comment:
      "Authentic flavors that remind me of home. The Biryani is fragrant and perfectly spiced. Will definitely come back!",
    stars: BigInt(5),
  },
  {
    id: BigInt(3),
    name: "Sarah Johnson",
    comment:
      "Incredible dining experience! The staff is so friendly and the Paneer Tikka was absolutely delicious. Highly recommended!",
    stars: BigInt(5),
  },
];

function StarDisplay({ count, size = 18 }: { count: number; size?: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= count ? "text-bw-gold fill-bw-gold" : "text-bw-muted/40"
          }
        />
      ))}
    </div>
  );
}

function StarPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1" data-ocid="ratings.star_picker">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          onClick={() => onChange(i)}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(0)}
          className="transition-transform hover:scale-110"
          aria-label={`Rate ${i} stars`}
        >
          <Star
            size={28}
            className={`transition-colors ${
              i <= (hover || value)
                ? "text-bw-gold fill-bw-gold"
                : "text-bw-muted/40"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Contact form
  const [contactName, setContactName] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const submitMessage = useSubmitMessage();

  // Rating form
  const [ratingName, setRatingName] = useState("");
  const [ratingComment, setRatingComment] = useState("");
  const [ratingStars, setRatingStars] = useState(0);
  const submitRating = useSubmitRating();

  // Backend data
  const { data: ratings } = useGetAllRatings();
  const { data: avgRating } = useGetAverageRating();

  const displayRatings =
    ratings && ratings.length > 0 ? ratings.slice(0, 6) : SAMPLE_RATINGS;
  const displayAvg = avgRating && avgRating > 0 ? avgRating : 5.0;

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

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactMessage.trim()) return;
    try {
      await submitMessage.mutateAsync({
        name: contactName,
        message: contactMessage,
      });
      toast.success("Message sent! We'll get back to you soon.");
      setContactName("");
      setContactMessage("");
    } catch {
      toast.error("Failed to send message. Please try again.");
    }
  };

  const handleRatingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ratingName.trim() || !ratingComment.trim() || ratingStars === 0) {
      toast.error("Please fill in all fields and select a star rating.");
      return;
    }
    try {
      await submitRating.mutateAsync({
        stars: BigInt(ratingStars),
        name: ratingName,
        comment: ratingComment,
      });
      toast.success("Thank you for your review!");
      setRatingName("");
      setRatingComment("");
      setRatingStars(0);
    } catch {
      toast.error("Failed to submit review. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-bw-sand font-body">
      <Toaster position="top-right" />

      {/* ── STICKY HEADER ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-bw-dark/98 backdrop-blur shadow-warm" : "bg-bw-dark"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              type="button"
              onClick={() => scrollTo("#home")}
              className="flex items-center gap-3 cursor-pointer bg-transparent border-0 p-0"
            >
              <img
                src="/assets/generated/bawarchi-logo-transparent.dim_400x200.png"
                alt="Indian Bawarchi Restaurant Logo"
                className="h-12 object-contain"
              />
            </button>

            {/* Desktop Nav */}
            <nav
              className="hidden lg:flex items-center gap-7"
              data-ocid="nav.section"
            >
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  data-ocid={`nav.${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
                  className="text-bw-muted hover:text-bw-gold text-xs font-semibold tracking-widest transition-colors duration-200 uppercase"
                >
                  {link.label}
                </button>
              ))}
              <Button
                type="button"
                onClick={() => scrollTo("#contact")}
                data-ocid="nav.reserve.button"
                className="bg-bw-cta hover:bg-bw-orange text-white font-bold tracking-wider text-xs px-5 py-2 rounded-none uppercase transition-colors duration-200"
              >
                RESERVE A TABLE
              </Button>
            </nav>

            {/* Mobile toggle */}
            <button
              type="button"
              className="lg:hidden p-2 text-bw-offwhite"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-ocid="nav.mobile_menu.toggle"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-bw-darker border-t border-white/10 overflow-hidden"
              data-ocid="nav.mobile_menu.panel"
            >
              <div className="px-6 py-5 flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <button
                    type="button"
                    key={link.label}
                    onClick={() => scrollTo(link.href)}
                    className="text-bw-muted hover:text-bw-gold text-sm font-semibold tracking-widest text-left uppercase py-1 transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
                <Button
                  type="button"
                  onClick={() => scrollTo("#contact")}
                  className="bg-bw-cta text-white font-bold tracking-wider text-xs rounded-none uppercase mt-2"
                >
                  RESERVE A TABLE
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── HERO ── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center overflow-hidden"
        data-ocid="home.section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/generated/indian-bawarchi-hero.dim_1400x700.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bw-dark/85 via-bw-dark/60 to-bw-dark/30" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-28 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <span className="inline-block border border-bw-gold/60 text-bw-gold text-xs font-semibold tracking-[0.25em] uppercase px-4 py-2 mb-6">
              AUTHENTIC INDIAN CUISINE
            </span>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-bw-offwhite leading-tight mb-6 tracking-wide">
              INDIAN
              <span className="block text-bw-gold italic">BAWARCHI</span>
              <span className="block text-3xl sm:text-4xl lg:text-5xl font-normal tracking-widest">
                RESTAURANT
              </span>
            </h1>
            <p className="text-bw-muted text-lg leading-relaxed mb-10 max-w-lg">
              A Taste of India — Where every dish tells a story of centuries-old
              traditions, handcrafted recipes, and the warmth of Indian
              hospitality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                type="button"
                onClick={() => scrollTo("#menu")}
                data-ocid="hero.explore_menu.button"
                className="bg-bw-cta hover:bg-bw-orange text-white font-bold tracking-widest text-sm px-8 py-3 rounded-none uppercase transition-all duration-200"
              >
                EXPLORE OUR MENU
              </Button>
              <Button
                type="button"
                onClick={() => scrollTo("#contact")}
                data-ocid="hero.reserve.button"
                className="bg-transparent border-2 border-white/70 text-white hover:bg-white hover:text-bw-dark font-bold tracking-widest text-sm px-8 py-3 rounded-none uppercase transition-all duration-200"
              >
                RESERVE A TABLE
              </Button>
            </div>
          </motion.div>
        </div>

        <button
          type="button"
          onClick={() => scrollTo("#about")}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 hover:text-bw-gold flex flex-col items-center gap-2 transition-colors"
        >
          <span className="text-xs tracking-widest uppercase">
            Discover More
          </span>
          <ChevronDown size={20} className="animate-bounce" />
        </button>
      </section>

      {/* ── ABOUT ── */}
      <section
        id="about"
        className="py-24 bg-bw-terra/10"
        style={{ backgroundColor: "#f5ebe0" }}
        data-ocid="about.section"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <img
                src="/assets/generated/bawarchi-interior.dim_800x600.jpg"
                alt="Indian Bawarchi Restaurant Interior"
                className="w-full h-[420px] object-cover shadow-warm"
              />
              <div className="absolute -bottom-5 -right-5 bg-bw-terra text-white text-center px-7 py-5 shadow-warm">
                <p className="font-display text-3xl font-bold">20+</p>
                <p className="text-xs tracking-widest uppercase mt-1">
                  Years of Tradition
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-bw-terra text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">
                OUR HERITAGE
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-bw-deepbrown mb-5 leading-tight tracking-wide">
                WELCOME TO
                <span className="block text-bw-terra italic font-normal">
                  Indian Bawarchi
                </span>
              </h2>
              <div className="w-16 h-1 bg-bw-terra mb-8" />
              <p className="text-bw-deepbrown/70 leading-relaxed mb-5 text-[15px]">
                Founded on a passion for authentic Indian culinary tradition,
                Indian Bawarchi Restaurant has been serving the finest flavors
                of the Indian subcontinent for over two decades. Our master
                chefs bring decades of expertise from across India's rich
                culinary regions.
              </p>
              <p className="text-bw-deepbrown/70 leading-relaxed mb-8 text-[15px]">
                Every dish is crafted with the finest ingredients, traditional
                spices sourced directly from India, and family recipes passed
                down through generations. From the smoky tandoor to the
                slow-simmered curries, every bite is an authentic journey
                through India.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { num: "800+", label: "Happy Guests Daily" },
                  { num: "50+", label: "Signature Dishes" },
                  { num: "100%", label: "Fresh Ingredients" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-display text-3xl font-bold text-bw-terra">
                      {stat.num}
                    </p>
                    <p className="text-bw-deepbrown/60 text-xs mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── MENU ── */}
      <section
        id="menu"
        className="py-24"
        style={{ backgroundColor: "#E8D2A7" }}
        data-ocid="menu.section"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="text-center mb-16">
            <span className="text-bw-terra text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">
              CRAFTED WITH TRADITION
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-bw-deepbrown tracking-wide">
              OUR SIGNATURE DISHES
            </h2>
            <div className="w-20 h-1 bg-bw-terra mx-auto mt-5" />
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            data-ocid="menu.list"
          >
            {MENU_ITEMS.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
                data-ocid={`menu.item.${i + 1}`}
                className="bg-white overflow-hidden shadow-card hover:shadow-warm transition-shadow duration-300 group"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-bw-terra text-white text-[10px] font-bold px-2.5 py-1 tracking-wider uppercase">
                    {item.tag}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-display text-lg font-bold text-bw-deepbrown leading-tight">
                      {item.name}
                    </h3>
                    <span className="text-bw-cta font-bold text-base ml-2 shrink-0">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-bw-deepbrown/60 text-xs leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              type="button"
              onClick={() => scrollTo("#contact")}
              data-ocid="menu.view_full.button"
              className="bg-transparent border-2 border-bw-terra text-bw-terra hover:bg-bw-terra hover:text-white font-bold tracking-widest text-sm px-10 py-3 rounded-none uppercase transition-all duration-200"
            >
              VIEW FULL MENU
            </Button>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section
        id="services"
        className="py-24"
        style={{ backgroundColor: "#9E4B26" }}
        data-ocid="services.section"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="text-center mb-16">
            <span className="text-white/60 text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">
              WHAT WE OFFER
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-wide">
              OUR SERVICES
            </h2>
            <div className="w-20 h-1 bg-white/40 mx-auto mt-5" />
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            data-ocid="services.list"
          >
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-ocid={`services.item.${i + 1}`}
                className="text-center p-8 bg-white/10 hover:bg-white/20 transition-colors duration-300 group"
              >
                <div className="w-16 h-16 mx-auto border-2 border-white/40 rounded-full flex items-center justify-center mb-5 group-hover:border-white/80 transition-colors">
                  <service.icon size={26} className="text-white" />
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-3 tracking-wide">
                  {service.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT / VISIT ── */}
      <section
        id="contact"
        className="py-24"
        style={{ backgroundColor: "#1F2528" }}
        data-ocid="contact.section"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="text-center mb-16">
            <span className="text-bw-gold text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">
              VISIT & CONNECT
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-bw-offwhite tracking-wide">
              FIND US
            </h2>
            <div className="w-20 h-1 bg-bw-terra mx-auto mt-5" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Map card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-bw-darker p-6 shadow-warm">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-bw-terra/20 flex items-center justify-center">
                    <MapPin size={20} className="text-bw-gold" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-bw-offwhite">
                      Indian Bawarchi Restaurant
                    </h3>
                    <p className="text-bw-muted text-sm">Our Location</p>
                  </div>
                </div>

                {/* Embedded map */}
                <div className="overflow-hidden mb-5" style={{ height: 260 }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15552.3!2d78.4867!3d17.3850!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0x185ce31d8ba68ffa!2sHyderabad%2C+Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="260"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Indian Bawarchi Restaurant Location"
                  />
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={15}
                      className="text-bw-gold shrink-0 mt-0.5"
                    />
                    <p className="text-bw-muted">
                      Indian Bawarchi Restaurant, Hyderabad, Telangana, India
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock size={15} className="text-bw-gold shrink-0" />
                    <p className="text-bw-muted">
                      Mon – Sun: 11:00 AM – 11:00 PM
                    </p>
                  </div>
                </div>

                <a
                  href="https://maps.app.goo.gl/6H2Zj3vnKMkNUzep7?g_st=aw"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="contact.maps.link"
                  className="mt-5 flex items-center justify-center gap-2 w-full bg-bw-terra/20 hover:bg-bw-terra/40 text-bw-gold text-sm font-semibold py-3 tracking-wider uppercase transition-colors"
                >
                  <MapPin size={14} />
                  View on Google Maps
                </a>
              </div>
            </motion.div>

            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-bw-darker p-8 shadow-warm">
                <h3 className="font-display text-2xl font-bold text-bw-offwhite mb-2 tracking-wide">
                  SEND US A MESSAGE
                </h3>
                <p className="text-bw-muted text-sm mb-7">
                  We'd love to hear from you. Fill out the form below and we'll
                  get back to you shortly.
                </p>

                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-bw-muted text-xs font-semibold tracking-widest uppercase mb-2"
                    >
                      Your Name
                    </label>
                    <Input
                      id="contact-name"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Enter your name"
                      data-ocid="contact.name.input"
                      required
                      className="bg-bw-dark border-white/20 text-bw-offwhite placeholder:text-bw-muted/50 focus:border-bw-gold rounded-none h-11"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-bw-muted text-xs font-semibold tracking-widest uppercase mb-2"
                    >
                      Your Message
                    </label>
                    <Textarea
                      id="contact-message"
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Write your message here..."
                      data-ocid="contact.message.textarea"
                      required
                      rows={5}
                      className="bg-bw-dark border-white/20 text-bw-offwhite placeholder:text-bw-muted/50 focus:border-bw-gold rounded-none resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={submitMessage.isPending}
                    data-ocid="contact.send.submit_button"
                    className="w-full bg-bw-cta hover:bg-bw-orange text-white font-bold tracking-widest text-sm rounded-none uppercase py-3 transition-colors duration-200"
                  >
                    {submitMessage.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        SENDING...
                      </>
                    ) : (
                      "SEND MESSAGE"
                    )}
                  </Button>
                  {submitMessage.isSuccess && (
                    <p
                      className="text-green-400 text-sm text-center"
                      data-ocid="contact.success_state"
                    >
                      Message sent successfully!
                    </p>
                  )}
                  {submitMessage.isError && (
                    <p
                      className="text-red-400 text-sm text-center"
                      data-ocid="contact.error_state"
                    >
                      Failed to send. Please try again.
                    </p>
                  )}
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── RATINGS / TESTIMONIALS ── */}
      <section
        id="ratings"
        className="py-24"
        style={{ backgroundColor: "#262C30" }}
        data-ocid="ratings.section"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="text-center mb-16">
            <span className="text-bw-gold text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">
              GUEST REVIEWS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-bw-offwhite tracking-wide mb-5">
              WHAT OUR GUESTS SAY
            </h2>
            <div className="flex items-center justify-center gap-3">
              <StarDisplay count={Math.round(displayAvg)} size={22} />
              <span className="text-bw-gold font-bold text-2xl">
                {displayAvg.toFixed(1)}
              </span>
              <span className="text-bw-muted text-sm">Average Rating</span>
            </div>
          </div>

          {/* Testimonial cards */}
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
            data-ocid="ratings.list"
          >
            {displayRatings.map((r, i) => (
              <motion.div
                key={Number(r.id)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-ocid={`ratings.item.${i + 1}`}
                className="bg-bw-dark p-6 shadow-card"
              >
                <StarDisplay count={Number(r.stars)} />
                <p className="text-bw-muted text-sm leading-relaxed mt-4 mb-5 italic">
                  &ldquo;{r.comment}&rdquo;
                </p>
                <p className="text-bw-gold font-semibold text-sm tracking-wide">
                  — {r.name}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Submit rating form */}
          <div className="max-w-xl mx-auto bg-bw-dark p-8 shadow-warm">
            <h3 className="font-display text-2xl font-bold text-bw-offwhite mb-2 tracking-wide text-center">
              LEAVE A REVIEW
            </h3>
            <p className="text-bw-muted text-sm text-center mb-7">
              Share your dining experience with us
            </p>

            <form onSubmit={handleRatingSubmit} className="space-y-4">
              <div>
                <p className="block text-bw-muted text-xs font-semibold tracking-widest uppercase mb-2">
                  Your Rating
                </p>
                <StarPicker value={ratingStars} onChange={setRatingStars} />
              </div>
              <div>
                <label
                  htmlFor="rating-name"
                  className="block text-bw-muted text-xs font-semibold tracking-widest uppercase mb-2"
                >
                  Your Name
                </label>
                <Input
                  id="rating-name"
                  value={ratingName}
                  onChange={(e) => setRatingName(e.target.value)}
                  placeholder="Enter your name"
                  data-ocid="ratings.name.input"
                  required
                  className="bg-bw-darker border-white/20 text-bw-offwhite placeholder:text-bw-muted/50 focus:border-bw-gold rounded-none h-11"
                />
              </div>
              <div>
                <label
                  htmlFor="rating-comment"
                  className="block text-bw-muted text-xs font-semibold tracking-widest uppercase mb-2"
                >
                  Your Comment
                </label>
                <Textarea
                  id="rating-comment"
                  value={ratingComment}
                  onChange={(e) => setRatingComment(e.target.value)}
                  placeholder="Tell us about your experience..."
                  data-ocid="ratings.comment.textarea"
                  required
                  rows={4}
                  className="bg-bw-darker border-white/20 text-bw-offwhite placeholder:text-bw-muted/50 focus:border-bw-gold rounded-none resize-none"
                />
              </div>
              <Button
                type="submit"
                disabled={submitRating.isPending}
                data-ocid="ratings.submit.submit_button"
                className="w-full bg-bw-cta hover:bg-bw-orange text-white font-bold tracking-widest text-sm rounded-none uppercase py-3 transition-colors duration-200"
              >
                {submitRating.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    SUBMITTING...
                  </>
                ) : (
                  "SUBMIT REVIEW"
                )}
              </Button>
              {submitRating.isSuccess && (
                <p
                  className="text-green-400 text-sm text-center"
                  data-ocid="ratings.success_state"
                >
                  Review submitted! Thank you.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="bg-bw-footer text-white py-16"
        data-ocid="footer.section"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <img
                src="/assets/generated/bawarchi-logo-transparent.dim_400x200.png"
                alt="Indian Bawarchi Restaurant"
                className="h-14 object-contain mb-4"
              />
              <p className="text-bw-muted text-sm leading-relaxed mb-5">
                Authentic Indian cuisine crafted with passion, tradition, and
                the finest ingredients sourced directly from India's heartland.
              </p>
              <div className="flex gap-3">
                {[
                  {
                    Icon: Instagram,
                    href: "https://instagram.com",
                    label: "Instagram",
                  },
                  {
                    Icon: Facebook,
                    href: "https://facebook.com",
                    label: "Facebook",
                  },
                  {
                    Icon: Twitter,
                    href: "https://twitter.com",
                    label: "Twitter",
                  },
                ].map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 bg-white/10 hover:bg-bw-terra flex items-center justify-center transition-colors"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display font-bold text-lg mb-5 tracking-wide">
                QUICK LINKS
              </h4>
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link.href)}
                      className="text-bw-muted hover:text-bw-gold text-sm transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visit */}
            <div>
              <h4 className="font-display font-bold text-lg mb-5 tracking-wide">
                VISIT US
              </h4>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin size={15} className="text-bw-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="text-bw-offwhite font-semibold">
                      Indian Bawarchi Restaurant
                    </p>
                    <a
                      href="https://maps.app.goo.gl/6H2Zj3vnKMkNUzep7?g_st=aw"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-bw-muted hover:text-bw-gold transition-colors"
                    >
                      View on Google Maps →
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={15} className="text-bw-gold shrink-0" />
                  <span className="text-bw-muted">
                    Mon – Sun: 11:00 AM – 11:00 PM
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-bw-muted text-xs">
            <p>
              &copy; {new Date().getFullYear()} Indian Bawarchi Restaurant. All
              Rights Reserved.
            </p>
            <p>
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-bw-gold transition-colors"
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
