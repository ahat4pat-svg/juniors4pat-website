"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Bot, Check, Code2, FileText, Languages, MessageCircle, Sparkles, Wand2, Workflow, X, Zap } from "lucide-react";
import { services } from "@/lib/services";

const iconMap: Record<string, any> = {
  "quick-translation": Languages,
  "document-summary": FileText,
  "resume-pro": FileText,
  "article-writing-seo-ready": Wand2,
  "cold-email-sequence": Workflow,
  "csv-cleanup": Sparkles,
  "ai-email-auto-sorter": Code2
};

const why = [
  "You own the code",
  "No SaaS lock-in",
  "Human oversight",
  "Fast practical delivery",
  "Built for freelancers & small businesses",
  "Premium feel without enterprise pricing"
];

function GlowButton({ children, variant = "primary" }: { children: React.ReactNode; variant?: "primary" | "secondary" }) {
  const base = "group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300";
  const styles = variant === "primary"
    ? "bg-gold text-black shadow-[0_0_35px_rgba(247,183,51,0.35)] hover:shadow-[0_0_55px_rgba(247,183,51,0.55)]"
    : "border border-white/15 bg-white/5 text-white hover:border-gold/60 hover:bg-gold/10";
  return <span className={`${base} ${styles}`}>{children}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>;
}

function Navbar() {
  return (
    <nav className="fixed left-1/2 top-4 z-50 flex w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 items-center justify-between rounded-full border border-white/10 bg-black/45 px-4 py-3 text-sm text-white/72 backdrop-blur-xl">
      <a href="#home" className="font-serif text-lg font-bold text-gold">Juniors4Pat</a>
      <div className="hidden items-center gap-6 md:flex">
        <a href="#services" className="hover:text-gold">Services</a>
        <a href="#why" className="hover:text-gold">Why</a>
        <a href="#process" className="hover:text-gold">Process</a>
        <a href="#about" className="hover:text-gold">About</a>
      </div>
      <a href="mailto:ahat4pat@gmail.com" className="rounded-full bg-white/10 px-4 py-2 text-white hover:bg-gold hover:text-black">Contact</a>
    </nav>
  );
}

function Hero() {
  const [opened, setOpened] = useState(false);
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-5 text-white">
      <div className="absolute inset-0">
        <img src="/images/juniors4pat-hero-workshop.png" alt="Juniors4Pat cinematic creative workshop" className="h-full w-full object-cover object-center opacity-95" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/10 to-black/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,transparent_0%,transparent_28%,rgba(0,0,0,0.45)_70%,rgba(0,0,0,0.92)_100%)]" />
      </div>

      <motion.div animate={{ opacity: [0.18, 0.28, 0.18], scale: [1, 1.06, 1] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} className="absolute left-1/2 top-[42%] h-[55vmin] w-[55vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/12 blur-3xl" />

      <motion.div animate={{ opacity: opened ? 0.5 : 0.18, scale: opened ? 1.18 : 1 }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }} className="absolute top-[42%] h-[60vmin] w-[60vmin] rounded-full border border-gold/20 shadow-[inset_0_0_70px_rgba(247,183,51,0.08),0_0_90px_rgba(247,183,51,0.08)]">
        <div className="absolute inset-8 rounded-full border border-white/10" />
        <div className="absolute inset-16 rounded-full border border-gold/10" />
        <motion.div animate={{ rotate: opened ? 32 : 0, x: opened ? -44 : 0 }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }} className="absolute left-1/2 top-0 h-full w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent" />
        <motion.div animate={{ rotate: opened ? -32 : 0, x: opened ? 44 : 0 }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }} className="absolute left-1/2 top-0 h-full w-px bg-gradient-to-b from-transparent via-white/18 to-transparent" />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="relative z-10 mx-auto mt-[42vh] max-w-4xl text-center md:mt-[48vh]">
        <div className="inline-flex rounded-full border border-gold/25 bg-black/45 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-gold backdrop-blur-md">Fast human intelligence</div>
        <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight text-white drop-shadow-[0_4px_35px_rgba(0,0,0,0.8)] sm:text-6xl md:text-7xl">Remove operational friction.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-balance text-sm leading-7 text-white/68 sm:text-base">Practical automation, translation, Python scripts and workflow help — crafted fast, priced accessibly, and built with human judgement.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button onClick={() => setOpened(true)}><GlowButton>Enter the Workshop</GlowButton></button>
          <a href="#services"><GlowButton variant="secondary">See Services</GlowButton></a>
        </div>
      </motion.div>
    </section>
  );
}

function Services() {
  const [active, setActive] = useState("All");
  const categories = ["All", "Micro AI", "Automation"];
  const filtered = active === "All" ? services : services.filter((service) => service.category === active);
  return (
    <section id="services" className="relative bg-[#080808] px-5 py-28 text-white">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="mb-3 text-sm font-semibold uppercase tracking-[0.32em] text-gold">Services</p><h2 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">Small systems that make boring work disappear.</h2></div>
          <p className="max-w-md text-sm leading-7 text-white/55">Rich feel. Accessible price. Useful deliverables. Most offers stay under $100.</p>
        </div>
        <div className="mb-8 flex flex-wrap gap-2">{categories.map((category) => <button key={category} onClick={() => setActive(category)} className={`rounded-full border px-4 py-2 text-sm transition ${active === category ? "border-gold bg-gold text-black" : "border-white/10 bg-white/[0.035] text-white/60 hover:border-gold/40 hover:text-white"}`}>{category}</button>)}</div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s, i) => {
            const Icon = iconMap[s.slug] || Sparkles;
            return <motion.article key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="group rounded-3xl border border-white/10 bg-white/[0.035] p-6 shadow-2xl backdrop-blur hover:border-gold/35 hover:bg-gold/[0.055]">
              <div className="mb-8 flex items-center justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-gold"><Icon className="h-5 w-5" /></div><div className="text-right"><div className="font-mono text-lg font-bold text-gold">{s.price}</div><div className="text-xs text-white/40">{s.delivery}</div></div></div>
              <div className="mb-2 inline-flex rounded-full border border-white/10 px-3 py-1 text-xs text-white/45">{s.category}</div>
              <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 min-h-14 text-sm leading-6 text-white/55">{s.description}</p>
              <div className="mt-6 flex gap-2"><a href={s.stripe} target="_blank" rel="noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold px-4 py-3 text-sm font-semibold text-black hover:shadow-[0_0_35px_rgba(247,183,51,0.35)]">Buy now <ArrowRight className="h-4 w-4" /></a><a href={`#${s.slug}`} className="rounded-full border border-white/10 px-4 py-3 text-sm text-white/65 hover:border-gold/50 hover:text-white">Details</a></div>
            </motion.article>;
          })}
        </div>
      </div>
    </section>
  );
}

function Why() {
  return <section id="why" className="bg-black px-5 py-28 text-white"><div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center"><div><p className="mb-3 text-sm font-semibold uppercase tracking-[0.32em] text-gold">Why Juniors4Pat</p><h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Rich feel. Practical price. Real ownership.</h2><p className="mt-5 text-base leading-8 text-white/58">The point is not to look cheap. The point is to make quality accessible: human taste, AI speed, and systems you can actually keep.</p></div><div className="grid gap-3 sm:grid-cols-2">{why.map((item) => <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4"><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-black"><Check className="h-4 w-4" /></div><span className="text-sm text-white/78">{item}</span></div>)}</div></div></section>;
}

function Process() {
  const steps = ["Brief", "Build", "Review", "Deliver"];
  return <section id="process" className="bg-[#090909] px-5 py-28 text-white"><div className="mx-auto max-w-6xl text-center"><p className="mb-3 text-sm font-semibold uppercase tracking-[0.32em] text-gold">Process</p><h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Fast, but not careless.</h2><div className="mt-14 grid gap-4 md:grid-cols-4">{steps.map((step, i) => <div key={step} className="relative rounded-3xl border border-white/10 bg-black/40 p-7 text-left"><div className="mb-8 font-mono text-xs text-gold">0{i + 1}</div><h3 className="text-2xl font-semibold">{step}</h3><p className="mt-3 text-sm leading-6 text-white/52">{i === 0 && "You send the problem, file, task or workflow."}{i === 1 && "The Junior builds the useful version fast."}{i === 2 && "Human judgement checks the result before delivery."}{i === 3 && "You receive the deliverable, file, script or system."}</p></div>)}</div></div></section>;
}

function CatalogueCTA() {
  return <section className="relative overflow-hidden bg-[#070707] px-5 py-28 text-white"><div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" /><div className="relative mx-auto max-w-5xl rounded-[2rem] border border-gold/20 bg-[radial-gradient(circle_at_50%_0%,rgba(247,183,51,0.17),rgba(255,255,255,0.035)_42%,transparent)] p-8 text-center shadow-[0_0_80px_rgba(247,183,51,0.08)] md:p-14"><div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold text-black"><Zap className="h-7 w-7" /></div><h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Need the boring thing handled?</h2><p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/60">Pick a Junior, pay securely, answer one intake email, and get the deliverable back fast.</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><a href="#services"><GlowButton>Browse Services</GlowButton></a><button onClick={() => window.dispatchEvent(new Event("openJuniorChat"))}><GlowButton variant="secondary">Ask a Junior</GlowButton></button></div></div></section>;
}

function About() {
  return <section id="about" className="bg-black px-5 py-28 text-white"><div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center"><div className="rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_50%_20%,rgba(247,183,51,0.22),transparent_35%),rgba(255,255,255,0.035)] p-10 shadow-2xl"><div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-gold/30 bg-black text-gold shadow-[0_0_50px_rgba(247,183,51,0.18)]"><Sparkles className="h-8 w-8" /></div><h2 className="text-4xl font-bold tracking-tight">Built by a human. Accelerated by systems.</h2><p className="mt-5 text-base leading-8 text-white/58">Juniors4Pat comes from a musician, teacher and builder mindset: make useful things, make them clear, make them feel good, and deliver fast.</p></div><div className="space-y-4">{["Aesthetic should never be boring.", "Automation should stay understandable.", "Cheap does not mean careless.", "Fast does not mean generic."].map((line) => <div key={line} className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 text-xl font-semibold text-white/82">{line}</div>)}</div></div></section>;
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [reply, setReply] = useState("Tell me what boring task you want gone. I’ll point you to the right Junior.");
  React.useEffect(() => {
    const openChat = () => setOpen(true);
    window.addEventListener("openJuniorChat", openChat);
    return () => window.removeEventListener("openJuniorChat", openChat);
  }, []);
  const suggestions = [
    { label: "I need translation", answer: "Start with Quick Translation. It is $19, up to 1000 words, usually delivered in 1 hour." },
    { label: "I need a summary", answer: "Use Document Summary. It turns messy documents into a clean structured summary for $19." },
    { label: "I want automation", answer: "If the task repeats often, start with AI Email Auto-Sorter or request a custom workflow. You own the code." },
    { label: "I run a small business", answer: "Start with an automation or workflow system. The goal is to remove repetitive operational friction without SaaS lock-in." }
  ];
  return <><button onClick={() => setOpen(true)} className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-gold/35 bg-black/80 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_35px_rgba(247,183,51,0.25)] backdrop-blur hover:bg-gold/10"><MessageCircle className="h-4 w-4 text-gold" />Ask a Junior</button><AnimatePresence>{open && <motion.div initial={{ opacity: 0, y: 18, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: 0.96 }} className="fixed bottom-20 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-[#090909]/95 text-white shadow-2xl backdrop-blur-xl"><div className="flex items-center justify-between border-b border-white/10 p-4"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gold text-black"><Bot className="h-5 w-5" /></div><div><div className="font-semibold">Ask a Junior</div><div className="text-xs text-white/45">Service finder</div></div></div><button onClick={() => setOpen(false)} className="rounded-full p-2 text-white/55 hover:bg-white/10 hover:text-white"><X className="h-4 w-4" /></button></div><div className="space-y-4 p-4"><div className="rounded-2xl bg-white/[0.055] p-4 text-sm leading-6 text-white/72">{reply}</div><div className="grid gap-2">{suggestions.map((s) => <button key={s.label} onClick={() => setReply(s.answer)} className="rounded-2xl border border-white/10 px-4 py-3 text-left text-sm text-white/75 hover:border-gold/40 hover:bg-gold/10">{s.label}</button>)}</div><div className="rounded-2xl border border-white/10 bg-black/50 p-3 text-xs text-white/45">V1: guided service finder. V2: grounded AI assistant connected to the live catalogue.</div></div></motion.div>}</AnimatePresence></>;
}

export default function Juniors4PatSite() {
  return <main className="min-h-screen bg-black font-sans text-white selection:bg-gold selection:text-black"><Navbar /><Hero /><Services /><Why /><Process /><CatalogueCTA /><About /><footer className="border-t border-white/10 bg-[#050505] px-5 py-10 text-white/45"><div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 text-sm md:flex-row"><span>© {new Date().getFullYear()} Juniors4Pat</span><span>Powered by AHat4Pat · Built in Trois-Rivières, QC</span></div></footer><Chatbot /></main>;
}
