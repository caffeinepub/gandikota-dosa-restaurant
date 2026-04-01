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
  Phone,
  Star,
  Truck,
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
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const DOSA_FEATURES = [
  {
    name: "Masala Dosa",
    image: "/assets/generated/masala-dosa.dim_600x400.jpg",
    description:
      "Our signature crispy dosa stuffed with perfectly spiced potato filling, served with coconut chutney & sambar.",
    price: "\u20B980",
  },
  {
    name: "Plain Dosa",
    image: "/assets/generated/plain-dosa.dim_600x400.jpg",
    description:
      "The classic thin, golden crispy dosa with a delicate fermented flavour. Simple perfection on a plate.",
    price: "\u20B960",
  },
  {
    name: "Onion Dosa",
    image: "/assets/generated/onion-dosa.dim_600x400.jpg",
    description:
      "Crispy dosa topped with caramelised onions and green chillies, bursting with flavour in every bite.",
    price: "\u20B970",
  },
];

const MENU_ITEMS = [
  {
    name: "Masala Dosa",
    image: "/assets/generated/masala-dosa.dim_600x400.jpg",
    description:
      "Crispy dosa filled with spiced potato masala, served with coconut chutney and sambar.",
    price: "\u20B980",
    tag: "Bestseller",
  },
  {
    name: "Plain Dosa",
    image: "/assets/generated/plain-dosa.dim_600x400.jpg",
    description:
      "Classic thin crispy dosa with a golden lacy edge. Perfect with our homemade chutneys.",
    price: "\u20B960",
    tag: "Classic",
  },
  {
    name: "Onion Dosa",
    image: "/assets/generated/onion-dosa.dim_600x400.jpg",
    description:
      "Crispy dosa generously topped with caramelised onions and green chillies.",
    price: "\u20B970",
    tag: "Popular",
  },
  {
    name: "Rava Dosa",
    image: "/assets/rava-dosa-019d474d-cbf8-707e-9159-9cd525625379.jpg",
    description:
      "Thin, crispy semolina dosa with a net-like texture and a delightful crunch.",
    price: "\u20B975",
    tag: "Special",
  },
  {
    name: "Set Dosa",
    image: "/assets/set_dosa-019d474d-c9b3-74fd-9f0b-08c0548d81f8.jpeg",
    description:
      "Soft fluffy mini dosas served in a set of three with sagu and coconut chutney.",
    price: "\u20B965",
    tag: "Combo",
  },
  {
    name: "Ghee Roast Dosa",
    image: "/assets/download_5-019d474d-c95f-757f-bf97-ad94cf726c50.jpeg",
    description:
      "Rich buttery dosa roasted in generous ghee for an indulgent golden finish.",
    price: "\u20B990",
    tag: "Premium",
  },
  {
    name: "Idli Vada",
    image: "/assets/idli_vada-019d474d-c9a6-73de-a478-8e8c76be670e.jpeg",
    description:
      "Soft steamed rice cakes and crispy fried vada, served with three chutneys.",
    price: "\u20B955",
    tag: "Breakfast",
  },
  {
    name: "Filter Coffee",
    image: "/assets/filter_coffee-019d474d-c960-7039-9d83-47dd98828a0c.jpeg",
    description:
      "Traditional South Indian decoction coffee with milk, served hot in a traditional tumbler.",
    price: "\u20B930",
    tag: "Beverage",
  },
];

const SERVICES = [
  {
    Icon: UtensilsCrossed,
    emoji: "\uD83C\uDF7D\uFE0F",
    title: "Dine-In",
    description:
      "Savour authentic South Indian flavours in our warm, traditional dining space. Comfortable seating for families and groups.",
  },
  {
    Icon: Truck,
    emoji: "\uD83D\uDEF5",
    title: "Takeaway",
    description:
      "Enjoy our freshly prepared dosas at home. Securely packed to keep every bite crispy and delicious.",
  },
  {
    Icon: Users,
    emoji: "\uD83C\uDF8A",
    title: "Catering",
    description:
      "Bring authentic Gandikota flavours to your events, weddings, and corporate gatherings with our catering services.",
  },
];

const SAMPLE_RATINGS = [
  {
    id: BigInt(1),
    name: "Venkata Rao",
    comment:
      "Best masala dosa I've ever had! The potato filling is perfectly spiced and the dosa is crispy to perfection. Feels just like home.",
    stars: BigInt(5),
  },
  {
    id: BigInt(2),
    name: "Lakshmi Devi",
    comment:
      "Wonderful taste and service! The filter coffee paired with plain dosa is an absolutely divine breakfast experience.",
    stars: BigInt(5),
  },
  {
    id: BigInt(3),
    name: "Suresh Kumar",
    comment:
      "Authentic Andhra-style dosas that take me straight back to Gandikota. The ghee roast dosa is outstanding!",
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
            i <= count
              ? "text-gd-turmeric fill-gd-turmeric"
              : "text-gd-muted/40"
          }
        />
      ))}
    </div>
  );
}

function StarPicker({
  value,
  onChange,
}: { value: number; onChange: (v: number) => void }) {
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
            size={30}
            className={`transition-colors ${i <= (hover || value) ? "text-gd-turmeric fill-gd-turmeric" : "text-gd-muted/40"}`}
          />
        </button>
      ))}
    </div>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const submitMessage = useSubmitMessage();
  const [ratingName, setRatingName] = useState("");
  const [ratingComment, setRatingComment] = useState("");
  const [ratingStars, setRatingStars] = useState(0);
  const submitRating = useSubmitRating();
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
        message: `${contactEmail ? `Email: ${contactEmail}\n` : ""}${contactMessage}`,
      });
      toast.success("Message sent! We'll get back to you soon.");
      setContactName("");
      setContactEmail("");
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
    <div className="min-h-screen bg-gd-cream font-body">
      <Toaster position="top-right" />

      {/* NAVBAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-gd-darkbrown/97 backdrop-blur-sm shadow-warm" : "bg-gd-darkbrown"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <button
              type="button"
              onClick={() => scrollTo("#home")}
              className="flex items-center gap-3 bg-transparent border-0 p-0 cursor-pointer"
              data-ocid="nav.home.link"
            >
              <div className="w-11 h-11 rounded-full bg-gd-saffron flex items-center justify-center shadow-glow">
                <span className="text-white text-xl font-bold font-display">
                  G
                </span>
              </div>
              <div className="text-left">
                <p className="font-display text-gd-turmeric font-bold text-lg leading-none tracking-wide">
                  GANDIKOTA
                </p>
                <p className="text-gd-sand text-[10px] tracking-[0.2em] uppercase leading-none mt-0.5">
                  DOSA RESTAURANT
                </p>
              </div>
            </button>
            <nav
              className="hidden lg:flex items-center gap-8"
              data-ocid="nav.section"
            >
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  data-ocid={`nav.${link.label.toLowerCase()}.link`}
                  className="text-gd-sand hover:text-gd-turmeric text-sm font-semibold tracking-widest transition-colors duration-200 uppercase"
                >
                  {link.label}
                </button>
              ))}
              <Button
                type="button"
                onClick={() => scrollTo("#contact")}
                data-ocid="nav.order.button"
                className="bg-gd-saffron hover:bg-gd-orange text-white font-bold tracking-wider text-xs px-5 py-2.5 rounded-none uppercase transition-colors"
              >
                Order Now
              </Button>
            </nav>
            <button
              type="button"
              className="lg:hidden p-2 text-gd-offwhite"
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
              className="lg:hidden bg-gd-dark border-t border-white/10 overflow-hidden"
              data-ocid="nav.mobile_menu.panel"
            >
              <div className="px-6 py-5 flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <button
                    type="button"
                    key={link.label}
                    onClick={() => scrollTo(link.href)}
                    className="text-gd-sand hover:text-gd-turmeric text-sm font-semibold tracking-widest text-left uppercase py-1 transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
                <Button
                  type="button"
                  onClick={() => scrollTo("#contact")}
                  className="bg-gd-saffron text-white font-bold tracking-wider text-xs rounded-none uppercase mt-2"
                >
                  Order Now
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative min-h-screen flex items-center overflow-hidden"
        data-ocid="home.section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/generated/gandikota-hero.dim_1200x600.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gd-dark/92 via-gd-dark/65 to-gd-dark/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-28 pb-56">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="inline-block border border-gd-turmeric/70 text-gd-turmeric text-xs font-semibold tracking-[0.3em] uppercase px-4 py-2 mb-6"
            >
              ✦ Authentic South Indian Flavours ✦
            </motion.span>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-gd-offwhite leading-tight mb-1 tracking-wide">
              GANDIKOTA
            </h1>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gd-turmeric italic leading-tight mb-5">
              Dosa Restaurant
            </h2>
            <p className="text-gd-sand/80 text-lg leading-relaxed mb-10 max-w-lg">
              From the heart of Andhra Pradesh — crispy, golden dosas crafted
              with tradition, served fresh with love since 2005.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                type="button"
                onClick={() => scrollTo("#menu")}
                data-ocid="hero.view_menu.button"
                className="bg-gd-saffron hover:bg-gd-orange text-white font-bold tracking-widest text-sm px-8 py-3 rounded-none uppercase transition-all shadow-glow"
              >
                View Menu
              </Button>
              <Button
                type="button"
                onClick={() => scrollTo("#contact")}
                data-ocid="hero.contact.button"
                className="bg-transparent border-2 border-gd-sand/70 text-gd-offwhite hover:bg-gd-sand hover:text-gd-dark font-bold tracking-widest text-sm px-8 py-3 rounded-none uppercase transition-all"
              >
                Find Us
              </Button>
            </div>
          </motion.div>
        </div>
        {/* Dosa cards row at bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-3 max-w-3xl gap-0">
              {DOSA_FEATURES.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.15, duration: 0.6 }}
                  className="relative overflow-hidden group cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gd-dark/60 group-hover:bg-gd-dark/40 transition-colors" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-gd-turmeric font-bold text-sm tracking-wide">
                      {item.name}
                    </p>
                    <p className="text-gd-sand text-xs font-semibold">
                      {item.price}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => scrollTo("#about")}
          className="absolute bottom-44 right-10 text-gd-sand/50 hover:text-gd-turmeric flex flex-col items-center gap-1.5 transition-colors"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={20} className="animate-bounce" />
        </button>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="py-24 bg-gd-warmcream"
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
                src="/assets/generated/restaurant-interior.dim_800x500.jpg"
                alt="GANDIKOTA DOSA Restaurant Interior"
                className="w-full h-[420px] object-cover shadow-warm"
              />
              <div className="absolute -bottom-5 -right-5 bg-gd-saffron text-white text-center px-7 py-5 shadow-warm">
                <p className="font-display text-4xl font-bold">20+</p>
                <p className="text-xs tracking-widest uppercase mt-1">
                  Years of Tradition
                </p>
              </div>
              <div className="absolute -top-4 -left-4 bg-gd-darkbrown text-gd-turmeric border-2 border-gd-turmeric/40 px-4 py-2">
                <p className="text-xs font-bold tracking-[0.2em] uppercase">
                  GANDIKOTA
                </p>
                <p className="text-[10px] tracking-widest text-gd-sand uppercase">
                  DOSA RESTAURANT
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-gd-saffron text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">
                Our Story
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-gd-deepbrown mb-4 leading-tight">
                Welcome to
                <span className="block text-gd-saffron italic font-normal">
                  GANDIKOTA DOSA
                </span>
              </h2>
              <div className="w-16 h-1 bg-gd-saffron mb-8" />
              <p className="text-gd-deepbrown/70 leading-relaxed mb-5 text-[15px]">
                Nestled in the heart of Andhra Pradesh, GANDIKOTA DOSA
                Restaurant is a celebration of authentic South Indian cuisine.
                Named after the magnificent Gandikota gorge — the Grand Canyon
                of India — our restaurant embodies the rich heritage and bold
                flavours of the region.
              </p>
              <p className="text-gd-deepbrown/70 leading-relaxed mb-8 text-[15px]">
                Our master chefs craft every dosa with hand-picked ingredients,
                naturally fermented batter, and traditional techniques passed
                down through generations. From a perfectly crispy masala dosa to
                a rich ghee roast, every dish is a tribute to the culinary
                traditions of Andhra Pradesh.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { num: "500+", label: "Happy Customers Daily" },
                  { num: "15+", label: "Dosa Varieties" },
                  { num: "100%", label: "Fresh Batter Daily" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-display text-3xl font-bold text-gd-saffron">
                      {stat.num}
                    </p>
                    <p className="text-gd-deepbrown/60 text-xs mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="py-24 bg-gd-cream" data-ocid="menu.section">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="text-center mb-16">
            <span className="text-gd-saffron text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">
              Crafted Fresh Every Day
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-gd-deepbrown tracking-wide">
              Our Dosa Menu
            </h2>
            <div className="w-20 h-1 bg-gd-saffron mx-auto mt-5" />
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
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gd-saffron/20 to-gd-orange/30 flex items-center justify-center">
                      <span className="text-5xl">&#x1F953;</span>
                    </div>
                  )}
                  <span className="absolute top-3 left-3 bg-gd-saffron text-white text-[10px] font-bold px-2.5 py-1 tracking-wider uppercase">
                    {item.tag}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-display text-lg font-bold text-gd-deepbrown leading-tight">
                      {item.name}
                    </h3>
                    <span className="text-gd-saffron font-bold text-base ml-2 shrink-0">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-gd-deepbrown/60 text-xs leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-gd-muted text-sm mb-4">
              All dosas served with coconut chutney and hot sambar.
            </p>
            <Button
              type="button"
              onClick={() => scrollTo("#contact")}
              data-ocid="menu.order.button"
              className="bg-gd-saffron hover:bg-gd-orange text-white font-bold tracking-widest text-sm px-10 py-3 rounded-none uppercase transition-all"
            >
              Order Now
            </Button>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="py-24 bg-gd-darkbrown"
        data-ocid="services.section"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="text-center mb-16">
            <span className="text-gd-turmeric text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">
              How We Serve You
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-gd-offwhite tracking-wide">
              Our Services
            </h2>
            <div className="w-20 h-1 bg-gd-turmeric mx-auto mt-5" />
          </div>
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-8"
            data-ocid="services.list"
          >
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                data-ocid={`services.item.${i + 1}`}
                className="text-center p-10 bg-white/5 hover:bg-white/10 transition-colors duration-300 border border-white/10"
              >
                <div className="text-5xl mb-5">{service.emoji}</div>
                <h3 className="font-display text-2xl font-bold text-gd-turmeric mb-3 tracking-wide">
                  {service.title}
                </h3>
                <p className="text-gd-sand/70 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16"
          >
            <img
              src="/assets/generated/dosa-trio-banner.dim_1200x400.jpg"
              alt="Masala Dosa, Plain Dosa and Onion Dosa at GANDIKOTA DOSA Restaurant"
              className="w-full h-56 object-cover opacity-75"
            />
          </motion.div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-24 bg-gd-dark"
        data-ocid="contact.section"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="text-center mb-16">
            <span className="text-gd-turmeric text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">
              Visit &amp; Connect
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-gd-offwhite tracking-wide">
              Find Us
            </h2>
            <div className="w-20 h-1 bg-gd-saffron mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-gd-darkbrown p-6 shadow-warm mb-6">
                <h3 className="font-display text-xl font-bold text-gd-turmeric mb-5 tracking-wide">
                  GANDIKOTA DOSA Restaurant
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={18}
                      className="text-gd-saffron shrink-0 mt-0.5"
                    />
                    <div>
                      <p className="text-gd-offwhite font-semibold text-sm">
                        Address
                      </p>
                      <p className="text-gd-muted text-sm mt-0.5">
                        Near Gandikota Fort, Jammalamadugu Road,
                        <br />
                        Gandikota Village, Kadapa District,
                        <br />
                        Andhra Pradesh — 516 104
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone
                      size={18}
                      className="text-gd-saffron shrink-0 mt-0.5"
                    />
                    <div>
                      <p className="text-gd-offwhite font-semibold text-sm">
                        Phone
                      </p>
                      <a
                        href="tel:+919876543210"
                        className="text-gd-muted text-sm hover:text-gd-turmeric transition-colors"
                      >
                        +91 98765 43210
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock
                      size={18}
                      className="text-gd-saffron shrink-0 mt-0.5"
                    />
                    <div>
                      <p className="text-gd-offwhite font-semibold text-sm">
                        Hours
                      </p>
                      <p className="text-gd-muted text-sm">
                        Daily: 7:00 AM &ndash; 10:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="overflow-hidden shadow-warm"
                style={{ height: 280 }}
              >
                <iframe
                  src="https://maps.google.com/maps?q=Gandikota,+Andhra+Pradesh&output=embed"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="GANDIKOTA DOSA Restaurant Location"
                />
              </div>
              <a
                href="https://maps.app.goo.gl/3ndVSTzzp4LUgRfB7"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.maps.link"
                className="mt-3 flex items-center justify-center gap-2 w-full bg-gd-saffron/20 hover:bg-gd-saffron/40 text-gd-turmeric text-sm font-semibold py-3 tracking-wider uppercase transition-colors"
              >
                <MapPin size={14} /> View on Google Maps
              </a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-gd-darkbrown p-8 shadow-warm">
                <h3 className="font-display text-2xl font-bold text-gd-turmeric mb-2 tracking-wide">
                  Send Us a Message
                </h3>
                <p className="text-gd-muted text-sm mb-7">
                  Have a question or want to place a bulk order? We&apos;d love
                  to hear from you!
                </p>
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-gd-muted text-xs font-semibold tracking-widest uppercase mb-2"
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
                      className="bg-gd-dark border-white/20 text-gd-offwhite placeholder:text-gd-muted/50 focus:border-gd-saffron rounded-none h-11"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-gd-muted text-xs font-semibold tracking-widest uppercase mb-2"
                    >
                      Email Address
                    </label>
                    <Input
                      id="contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="your@email.com"
                      data-ocid="contact.email.input"
                      className="bg-gd-dark border-white/20 text-gd-offwhite placeholder:text-gd-muted/50 focus:border-gd-saffron rounded-none h-11"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-gd-muted text-xs font-semibold tracking-widest uppercase mb-2"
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
                      className="bg-gd-dark border-white/20 text-gd-offwhite placeholder:text-gd-muted/50 focus:border-gd-saffron rounded-none resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={submitMessage.isPending}
                    data-ocid="contact.send.submit_button"
                    className="w-full bg-gd-saffron hover:bg-gd-orange text-white font-bold tracking-widest text-sm rounded-none uppercase py-3 transition-colors"
                  >
                    {submitMessage.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                  {submitMessage.isSuccess && (
                    <p
                      className="text-green-400 text-sm text-center"
                      data-ocid="contact.success_state"
                    >
                      Message sent! We&apos;ll respond shortly.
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

      {/* RATINGS */}
      <section
        id="ratings"
        className="py-24 bg-gd-darkbrown"
        data-ocid="ratings.section"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="text-center mb-16">
            <span className="text-gd-turmeric text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">
              Guest Reviews
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-gd-offwhite tracking-wide mb-5">
              What Our Guests Say
            </h2>
            <div className="flex items-center justify-center gap-3">
              <StarDisplay count={Math.round(displayAvg)} size={22} />
              <span className="text-gd-turmeric font-bold text-2xl">
                {displayAvg.toFixed(1)}
              </span>
              <span className="text-gd-muted text-sm">Average Rating</span>
            </div>
          </div>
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
                className="bg-gd-dark p-6 shadow-card"
              >
                <StarDisplay count={Number(r.stars)} />
                <p className="text-gd-muted text-sm leading-relaxed mt-4 mb-5 italic">
                  &ldquo;{r.comment}&rdquo;
                </p>
                <p className="text-gd-turmeric font-semibold text-sm tracking-wide">
                  &mdash; {r.name}
                </p>
              </motion.div>
            ))}
          </div>
          <div className="max-w-xl mx-auto bg-gd-dark p-8 shadow-warm">
            <h3 className="font-display text-2xl font-bold text-gd-turmeric mb-2 tracking-wide text-center">
              Leave a Review
            </h3>
            <p className="text-gd-muted text-sm text-center mb-7">
              Share your dining experience
            </p>
            <form onSubmit={handleRatingSubmit} className="space-y-4">
              <div>
                <p className="block text-gd-muted text-xs font-semibold tracking-widest uppercase mb-2">
                  Your Rating
                </p>
                <StarPicker value={ratingStars} onChange={setRatingStars} />
              </div>
              <div>
                <label
                  htmlFor="rating-name"
                  className="block text-gd-muted text-xs font-semibold tracking-widest uppercase mb-2"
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
                  className="bg-gd-darkbrown border-white/20 text-gd-offwhite placeholder:text-gd-muted/50 focus:border-gd-saffron rounded-none h-11"
                />
              </div>
              <div>
                <label
                  htmlFor="rating-comment"
                  className="block text-gd-muted text-xs font-semibold tracking-widest uppercase mb-2"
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
                  className="bg-gd-darkbrown border-white/20 text-gd-offwhite placeholder:text-gd-muted/50 focus:border-gd-saffron rounded-none resize-none"
                />
              </div>
              <Button
                type="submit"
                disabled={submitRating.isPending}
                data-ocid="ratings.submit.submit_button"
                className="w-full bg-gd-saffron hover:bg-gd-orange text-white font-bold tracking-widest text-sm rounded-none uppercase py-3 transition-colors"
              >
                {submitRating.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Review"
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

      {/* FOOTER */}
      <footer
        className="bg-gd-dark text-gd-offwhite py-16"
        data-ocid="footer.section"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gd-saffron flex items-center justify-center">
                  <span className="text-white text-2xl font-bold font-display">
                    G
                  </span>
                </div>
                <div>
                  <p className="font-display text-gd-turmeric font-bold text-xl tracking-wide">
                    GANDIKOTA
                  </p>
                  <p className="text-gd-muted text-[11px] tracking-[0.2em] uppercase">
                    DOSA RESTAURANT
                  </p>
                </div>
              </div>
              <p className="text-gd-muted text-sm leading-relaxed mb-5">
                Authentic South Indian dosas made with tradition, love and
                freshly fermented batter every single day.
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
                    className="w-9 h-9 bg-white/10 hover:bg-gd-saffron flex items-center justify-center transition-colors"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-display font-bold text-lg mb-5 tracking-wide text-gd-turmeric">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link.href)}
                      className="text-gd-muted hover:text-gd-turmeric text-sm transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold text-lg mb-5 tracking-wide text-gd-turmeric">
                Visit Us
              </h4>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    size={15}
                    className="text-gd-saffron shrink-0 mt-0.5"
                  />
                  <div>
                    <p className="text-gd-offwhite font-semibold">
                      GANDIKOTA DOSA Restaurant
                    </p>
                    <p className="text-gd-muted mt-0.5">
                      Gandikota Village, Kadapa District, AP
                    </p>
                    <a
                      href="https://maps.app.goo.gl/3ndVSTzzp4LUgRfB7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gd-saffron hover:text-gd-turmeric text-xs transition-colors"
                    >
                      View on Google Maps &rarr;
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={15} className="text-gd-saffron shrink-0" />
                  <a
                    href="tel:+919876543210"
                    className="text-gd-muted hover:text-gd-turmeric transition-colors"
                  >
                    +91 98765 43210
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={15} className="text-gd-saffron shrink-0" />
                  <span className="text-gd-muted">
                    Daily: 7:00 AM &ndash; 10:00 PM
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-gd-muted text-xs">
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
                className="hover:text-gd-turmeric transition-colors"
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
