import {
  Droplets, Home, Brush, Heart, Shield,
  Footprints, Wind, Sparkles, Package,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Shop Care Boxes", href: "#care-boxes" },
  { label: "Monthly Plans", href: "#plans" },
  { label: "Annual Plans", href: "#plans" },
  { label: "VIP Care Club", href: "#vip" },
  { label: "Find Your Dog\u2019s Routine", href: "#routine" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#footer" },
];

export const BENEFITS = [
  {
    icon: Sparkles,
    title: "Gentle Daily Routines",
    desc: "Simple, repeatable care steps that fit naturally into everyday life with your dog.",
  },
  {
    icon: Footprints,
    title: "Clean Paws",
    desc: "Wipe away mud and mess after every walk for tidy paws and cleaner floors.",
  },
  {
    icon: Wind,
    title: "Fresh Homes",
    desc: "Thoughtful products that help keep fabrics, floors and rooms smelling fresh.",
  },
  {
    icon: Package,
    title: "Thoughtfully Prepared Boxes",
    desc: "Each box is curated and packed with care, ready for a calm care routine.",
  },
];

export const CARE_BOXES = [
  {
    icon: Footprints,
    name: "Clean Paws Box",
    desc: "For muddy walks, daily paw cleaning, and cleaner floors.",
    bestFor: "Active dogs, rainy days, daily walks.",
    inside: ["Paw wipes", "Gentle foam", "Care card"],
    accent: "sage",
  },
  {
    icon: Home,
    name: "Fresh Home Box",
    desc: "For pet odors, fabrics, floors, and a fresher home routine.",
    bestFor: "Pet owners who want a cleaner-smelling home.",
    inside: ["Deodorizing spray", "Wipes", "Hair remover"],
    accent: "gold",
  },
  {
    icon: Brush,
    name: "Gentle Grooming Box",
    desc: "For between-bath cleaning, coat freshness, and simple grooming.",
    bestFor: "Dogs who need regular care without full baths.",
    inside: ["Waterless shampoo", "Grooming brush", "Wipes"],
    accent: "sage",
  },
  {
    icon: Heart,
    name: "Sensitive Care Box",
    desc: "A softer daily care routine for dogs that need gentle products.",
    bestFor: "Dogs with delicate care needs.",
    inside: ["Hypoallergenic wipes", "Gentle foam", "Balm"],
    accent: "gold",
  },
  {
    icon: Shield,
    name: "Senior Comfort Box",
    desc: "Easy, calm care for older dogs and simple daily routines.",
    bestFor: "Senior dogs and low-stress grooming.",
    inside: ["Soft wipes", "Balm", "Gentle care essentials"],
    accent: "sage",
  },
];

export const STEPS = [
  { num: "01", title: "Choose your box", desc: "Pick the care routine that matches your dog\u2019s lifestyle." },
  { num: "02", title: "Pick your plan", desc: "Buy once, or choose a monthly or annual routine." },
  { num: "03", title: "We prepare your routine", desc: "Your box is curated and packed with care." },
  { num: "04", title: "Delivered to your door", desc: "Fresh care essentials arrive, ready to use." },
];

export const FAQS = [
  {
    q: "What is inside each care box?",
    a: "Each box is curated around a single routine \u2014 such as clean paws or gentle grooming \u2014 and includes a thoughtful set of everyday care essentials plus a simple care card to guide your routine.",
  },
  {
    q: "Can I buy once?",
    a: "Yes. Every care box is available as a one-time purchase. You can always add a monthly or annual plan later if you\u2019d like a consistent routine.",
  },
  {
    q: "How do monthly and annual plans work?",
    a: "After choosing your box, you can select a monthly plan for regular deliveries or an annual plan for a full year of gentle care with better long-term value.",
  },
  {
    q: "How does the VIP Care Club work?",
    a: "Buy 4 eligible paid boxes and receive your 5th Starter Box free. Just use the same email at checkout so we can track your VIP progress.",
  },
];

export const FOOTER_LINKS = {
  Brand: ["About Paws & Miles", "Shop Care Boxes", "VIP Care Club", "Find Your Dog\u2019s Routine"],
  Plans: ["Monthly Plans", "Annual Plans", "FAQ", "Contact"],
  Support: ["Shipping Policy", "Returns & Refunds", "Track Your Order"],
};
