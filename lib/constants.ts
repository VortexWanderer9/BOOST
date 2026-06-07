import type {
  Benefit,
  FAQItem,
  Feature,
  Flavor,
  LifestyleItem,
  NavLink,
  SocialLink,
  Stat,
  Testimonial,
} from "@/types";

export const SITE_NAME = "BOOST";
export const SITE_TAGLINE = "Fuel Your Peak Performance";
export const SITE_URL = "https://boostenergy.com";

export const NAV_LINKS: NavLink[] = [
  { label: "Features", href: "#features" },
  { label: "Flavors", href: "#flavors" },
  { label: "Benefits", href: "#benefits" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export const STATS: Stat[] = [
  { value: 0, suffix: "g", label: "Sugar", prefix: "" },
  { value: 200, suffix: "mg", label: "Natural Caffeine" },
  { value: 12, suffix: "", label: "Vitamins" },
  { value: 100, suffix: "%", label: "Focus" },
];

export const FEATURES: Feature[] = [
  {
    icon: "Zap",
    title: "Clean Energy",
    description:
      "Powered by natural caffeine and B-vitamins for sustained energy without artificial stimulants or fillers.",
  },
  {
    icon: "Target",
    title: "Laser Focus",
    description:
      "Enhanced with L-theanine and nootropics to sharpen mental clarity and keep you locked in for hours.",
  },
  {
    icon: "Shield",
    title: "Zero Crash",
    description:
      "Our balanced formula delivers smooth, consistent energy that fades naturally — no jitters, no crash.",
  },
  {
    icon: "Sparkles",
    title: "Premium Ingredients",
    description:
      "Only clinically-backed ingredients at effective doses. No proprietary blends, no hidden formulas.",
  },
];

export const FLAVORS: Flavor[] = [
  {
    id: "electric-lime",
    name: "Electric Lime",
    description:
      "Bold citrus burst with a crisp, refreshing finish. Our signature flavor that electrifies every sip.",
    color: "#00ff41",
    accentColor: "#39ff14",
    gradient: "from-green-500/20 via-emerald-500/10 to-transparent",
  },
  {
    id: "midnight-berry",
    name: "Midnight Berry",
    description:
      "Deep mixed berry blend with a smooth, sophisticated taste. Perfect for late-night sessions.",
    color: "#a855f7",
    accentColor: "#7c3aed",
    gradient: "from-purple-500/20 via-violet-500/10 to-transparent",
  },
  {
    id: "tropical-surge",
    name: "Tropical Surge",
    description:
      "Exotic mango and passion fruit fusion that transports you to peak island energy.",
    color: "#f97316",
    accentColor: "#fb923c",
    gradient: "from-orange-500/20 via-amber-500/10 to-transparent",
  },
];

export const BENEFITS: Benefit[] = [
  {
    title: "Increased Focus",
    description:
      "Stay dialed in during workouts, gaming marathons, or critical work sessions. BOOST's nootropic blend supports sustained concentration without the mental fog.",
    image: "focus",
  },
  {
    title: "Enhanced Performance",
    description:
      "Push past your limits with clean energy that fuels every rep, every sprint, every victory. Athletes trust BOOST for competition-day performance.",
    image: "performance",
  },
  {
    title: "Faster Recovery",
    description:
      "Essential electrolytes and B-vitamins support your body's natural recovery process, so you're ready to go again sooner.",
    image: "recovery",
  },
  {
    title: "All-Day Energy",
    description:
      "From your morning routine to your evening grind, BOOST delivers consistent energy that adapts to your pace — never overwhelming, never fading too soon.",
    image: "energy",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Marcus Chen",
    profession: "Professional CrossFit Athlete",
    avatar: "MC",
    rating: 5,
    review:
      "I've tried every energy drink on the market. BOOST is the only one that gives me clean power through entire competitions without the crash. It's become non-negotiable in my training bag.",
  },
  {
    id: "2",
    name: "Sarah Mitchell",
    profession: "Software Engineer & Esports Competitor",
    avatar: "SM",
    rating: 5,
    review:
      "During 12-hour coding sprints and tournament prep, BOOST keeps my focus razor-sharp. Zero sugar means no afternoon slump, and the Midnight Berry flavor is genuinely incredible.",
  },
  {
    id: "3",
    name: "James Okonkwo",
    profession: "Entrepreneur & Fitness Coach",
    avatar: "JO",
    rating: 5,
    review:
      "I recommend BOOST to every client. The ingredient transparency builds trust, and the performance speaks for itself. This is what a premium energy drink should be.",
  },
];

export const LIFESTYLE_ITEMS: LifestyleItem[] = [
  {
    title: "Gym",
    description: "Power through every set with explosive energy",
    icon: "Dumbbell",
    gradient: "from-green-500/30 to-emerald-900/50",
  },
  {
    title: "Gaming",
    description: "Stay locked in during marathon sessions",
    icon: "Gamepad2",
    gradient: "from-purple-500/30 to-violet-900/50",
  },
  {
    title: "Work",
    description: "Crush deadlines with laser-sharp focus",
    icon: "Briefcase",
    gradient: "from-blue-500/30 to-indigo-900/50",
  },
  {
    title: "Study",
    description: "Ace exams with sustained mental clarity",
    icon: "GraduationCap",
    gradient: "from-orange-500/30 to-amber-900/50",
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Is BOOST sugar-free?",
    answer:
      "Yes. BOOST contains zero grams of sugar. We use a carefully selected blend of natural sweeteners to deliver great taste without the blood sugar spike or crash associated with sugary energy drinks.",
  },
  {
    question: "How much caffeine does it contain?",
    answer:
      "Each 12oz can of BOOST contains 200mg of natural caffeine sourced from green coffee beans and green tea extract. This is equivalent to about two cups of coffee, optimized for peak performance without overstimulation.",
  },
  {
    question: "When should I drink BOOST?",
    answer:
      "BOOST is designed for pre-workout, mid-afternoon focus sessions, gaming marathons, or any time you need clean energy. We recommend consuming it 15–30 minutes before your activity for optimal results. Avoid drinking within 6 hours of bedtime.",
  },
  {
    question: "Is it suitable for athletes?",
    answer:
      "Absolutely. BOOST is formulated with athletes in mind. It's free from banned substances, contains electrolytes for hydration, and uses only transparent, clinically-studied ingredients at effective doses.",
  },
  {
    question: "Does it cause energy crashes?",
    answer:
      "No. BOOST is specifically engineered to eliminate the crash. Our balanced ratio of caffeine, L-theanine, and B-vitamins provides smooth, sustained energy that tapers naturally — no jitters, no sudden drops.",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com", icon: "Instagram" },
  { label: "Twitter", href: "https://twitter.com", icon: "Twitter" },
  { label: "YouTube", href: "https://youtube.com", icon: "Youtube" },
  { label: "TikTok", href: "https://tiktok.com", icon: "Music2" },
];

export const FOOTER_LINKS: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Contact", href: "/contact" },
];
