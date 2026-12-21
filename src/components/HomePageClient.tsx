"use client";

import Image from "next/image";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePreOrderStore } from "@/store/preorder-store";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { CustomizeItemModal } from "./CustomizeItemModal";

import { MENU_ITEMS, type MenuItem } from "@/data/menu";
import { CAFE_INFO } from "@/data/cafe";
import { formatINR } from "@/lib/whatsapp";

const filters = [
  { label: "Hot drinks", items: MENU_ITEMS.filter(i => i.category === "hot-coffee").slice(0, 4) },
  { label: "Cold drinks", items: MENU_ITEMS.filter(i => i.category === "cold-coffee").slice(0, 4) },
  { label: "Kitchen", items: MENU_ITEMS.filter(i => i.category === "after-101-pm").slice(0, 4) },
];
const photos = ["/images/coffee-drinks/iced-espresso-layered.jpg", "/images/coffee-drinks/espresso-extraction.jpg", "/images/food-desserts/neapolitan-pizza-lounge.jpg", "/images/food-desserts/dark-chocolate-cheesecake.jpg"];

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 20, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: reduce ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
function MoodSection() {
  const reduce = useReducedMotion();
  const last = useRef({x: -1000, y: -1000, id: 0});
  const [trail, setTrail] = useState<{x:number; y:number; id:number}[]>([]);
  function showPhoto(event: PointerEvent<HTMLElement>) {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left, y = event.clientY - rect.top;
    if (event.pointerType !== "touch" && Math.hypot(x - last.current.x, y - last.current.y) < 70) return;
    const point = {x, y, id: last.current.id + 1};
    last.current = point;
    setTrail(old => [...old.slice(-4), point]);
  }
  return <section className="mood" onPointerMove={event => { if (event.pointerType !== "touch") showPhoto(event); }} onPointerDown={event => { if (event.pointerType === "touch") showPhoto(event); }}>
    {trail.map(p => <div key={p.id} className="trail-photo" aria-hidden="true" style={{left:p.x, top:p.y}} onAnimationEnd={() => setTrail(old => old.filter(i => i.id !== p.id))}><Image src={photos[p.id % photos.length]} alt="" fill sizes="230px" /></div>)}
    <Reveal className="mood-content"><span className="pointer-hint"><span className="mouse-hint">Move your cursor!</span><span className="touch-hint">Tap to explore</span></span>
      <h2>What are you in the mood for?</h2><div className="brew-actions"><a className="brew-dark" href="#menu">See the menu</a><Link href="/visit">Find us</Link></div>
    </Reveal>
  </section>;
}

export function HomePageClient() {
  const [filter, setFilter] = useState("All");
  const [item, setItem] = useState<MenuItem | null>(null);
  const hero = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const {scrollYProgress} = useScroll({target:hero, offset:["start end","end start"]});
  const drift = useTransform(scrollYProgress,[0,1],[40,-40]);
  const reverse = useTransform(scrollYProgress,[0,1],[-35,35]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  const overlayOpen = usePreOrderStore(s => s.isBagOpen || s.isSearchOpen || s.isOrdersOpen);
  useEffect(() => {
    if (reduce || item || overlayOpen) return;
    const scrolling = new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 });
    return () => scrolling.destroy();
  }, [reduce, item, overlayOpen]);
  const visible = filters.filter(f => filter === "All" || f.label === filter).flatMap(f => f.items);
  return <div className="brew-home">
    <section className="brew-wrap brew-intro">
      <h1>Stories Cafe</h1>
      <div className="brew-lead"><p>Handcrafted espresso, sourdough toast and hand-stretched pizzas in our Piplod bungalow. Settle into the moon lounge, or pick up your favourite on the way.</p>
        <div className="brew-actions"><Link className="brew-dark" href="/menu">Order now</Link><a href="#menu">View menu</a></div>
      </div>
      <div className="brew-scene" ref={hero}>
        <motion.div className="scene-photo" style={{scale: reduce ? 1 : photoScale}}><Image src="/images/exterior/exterior-day-sign.jpg" alt="The Stories Café bungalow in Piplod" fill priority sizes="(max-width:1152px) 96vw, 1104px" /></motion.div>
        {[{name:"Americano",id:"cold-americano",photo:photos[0]}, {name:"Latte",id:"hot-latte",photo:"/images/coffee-drinks/hot-coffee-cup.jpg"}].map((c,i)=><motion.button key={c.id} className={'brew-float float-'+i} style={{y:reduce ? 0 : i ? reverse : drift}} onClick={()=>setItem(MENU_ITEMS.find(m=>m.id===c.id) ?? null)}><Image src={c.photo} alt="" fill sizes="190px"/><span>{c.name}</span></motion.button>)}
      </div>
    </section>
    <MoodSection />
    <section id="menu" className="brew-wrap brew-section">
      <Reveal><small>What we serve</small><h2>Explore what’s on our menu</h2><p>From the espresso bar to the Neapolitan kitchen, find your favourite at Stories.</p></Reveal>
      <Reveal><div className="brew-filters" aria-label="Menu categories">{["All",...filters.map(f=>f.label)].map(label=><button key={label} aria-pressed={label===filter} onClick={()=>setFilter(label)}>{label}</button>)}</div></Reveal>
      <div className="brew-grid">{visible.map((m,i)=><motion.button key={m.id} initial={{opacity:0,y:reduce?0:22}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.4,delay:(i%4)*.055}} onClick={()=>setItem(m)}><div><Image src={m.image} alt="" fill sizes="(max-width:700px) 44vw, 22vw" /></div><h3>{m.name}</h3><span>{formatINR(m.price)}</span></motion.button>)}</div>
      <div className="brew-actions"><Link href="/menu" className="brew-dark">Full menu</Link></div>
    </section>
    <section className="brew-wrap brew-section">
      <Reveal><small>Beyond the cup</small><h2>Inside the Piplod bungalow</h2><p>A quiet table, a courtyard and a kitchen to come back to.</p></Reveal>
      <div className="brew-features">
        {[
          { title: "Moon lounge", text: "Take a seat by the glowing moon wall.", photo: "/images/interior/interior-moon-lounge.jpg", href: "/our-story" },
          { title: "Sourdough kitchen", text: "Share a hand-stretched pizza from our afternoon kitchen.", photo: "/images/food-desserts/neapolitan-pizza-lounge.jpg", href: "/menu?category=after-101-pm" },
        ].map(feature => (
          <Reveal key={feature.title}>
            <Link className="feature-card" href={feature.href}>
              <div className="feature-photo"><Image src={feature.photo} alt="" fill sizes="(max-width:767px) 90vw, 545px" /></div>
              <div className="feature-caption"><h3>{feature.title}</h3><p>{feature.text}</p></div>
            </Link>
          </Reveal>
        ))}
        <Reveal className="brew-feature">
          <div><h3>Find us</h3><p>{CAFE_INFO.shortAddress}. Beside Surat Gymkhana, behind Iscon Mall.</p><div className="brew-actions"><Link href="/visit" className="brew-dark">Visit Stories</Link></div></div>
          <div className="feature-photo"><Image src="/images/interior/interior-patio-glass.jpg" alt="The café patio" fill sizes="(max-width:767px) 90vw, 545px" /></div>
        </Reveal>
      </div>
    </section>
    <Reveal className="brew-wrap brew-contact"><div><small>Get in touch</small><h2>Speak with our café team</h2></div><div className="contact-actions">{[{label:"WhatsApp",Icon:MessageCircle,href:"https://wa.me/"+CAFE_INFO.whatsappNumber},{label:"Email",Icon:Mail,href:"mailto:"+CAFE_INFO.email},{label:"Call",Icon:Phone,href:"tel:"+CAFE_INFO.phoneRaw}].map(({label,Icon,href})=><a key={label} href={href}><i><Icon /></i>{label}</a>)}</div></Reveal>
    <CustomizeItemModal item={item} onClose={()=>setItem(null)} />
  </div>;
}
