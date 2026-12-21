"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";
import { CustomizeItemModal } from "./CustomizeItemModal";
import { Reveal } from "./MotionPrimitives";
import { MENU_ITEMS, type MenuItem } from "@/data/menu";
import { CAFE_INFO } from "@/data/cafe";
import { formatINR } from "@/lib/whatsapp";

const filters = [
  { label: "Hot drinks", items: MENU_ITEMS.filter(i => i.category === "hot-coffee").slice(0, 4) },
  { label: "Cold drinks", items: MENU_ITEMS.filter(i => i.category === "cold-coffee").slice(0, 4) },
  { label: "Kitchen", items: MENU_ITEMS.filter(i => i.category === "after-101-pm").slice(0, 4) },
];
const photos = ["/images/coffee-drinks/iced-espresso-layered.jpg", "/images/coffee-drinks/espresso-extraction.jpg", "/images/food-desserts/neapolitan-pizza-lounge.jpg", "/images/food-desserts/dark-chocolate-cheesecake.jpg"];

function MoodSection() {
  const reduce = useReducedMotion();
  const last = useRef({x: -1000, y: -1000, id: 0});
  const [trail, setTrail] = useState<{x:number; y:number; id:number}[]>([]);
  function move(event: PointerEvent<HTMLElement>) {
    if (reduce || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left, y = event.clientY - rect.top;
    if (Math.hypot(x - last.current.x, y - last.current.y) < 70) return;
    const point = {x, y, id: last.current.id + 1};
    last.current = point;
    setTrail(old => [...old.slice(-4), point]);
  }
  return <section className="mood" onPointerMove={move}>
    {trail.map(p => <div key={p.id} className="trail-photo" aria-hidden="true" style={{left:p.x, top:p.y}} onAnimationEnd={() => setTrail(old => old.filter(i => i.id !== p.id))}><Image src={photos[p.id % photos.length]} alt="" fill sizes="230px" /></div>)}
    <Reveal className="mood-content"><span className="pointer-hint">Move your cursor!</span>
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
  const visible = filters.filter(f => filter === "All" || f.label === filter).flatMap(f => f.items);
  return <div className="brew-home">
    <section className="brew-wrap brew-intro">
      <h1>Stories Café</h1>
      <div className="brew-lead"><p>Handcrafted espresso, sourdough toast and hand-stretched pizzas in our Piplod bungalow. Settle into the moon lounge, or pick up your favourite on the way.</p>
        <div className="brew-actions"><Link className="brew-dark" href="/menu">Order now</Link><a href="#menu">View menu</a></div>
      </div>
      <div className="brew-scene" ref={hero}>
        <Image src="/images/exterior/exterior-day-sign.jpg" alt="The Stories Café bungalow in Piplod" fill priority sizes="90vw" />
        {[{name:"Americano",id:"cold-americano",photo:photos[0]}, {name:"Latte",id:"hot-latte",photo:"/images/coffee-drinks/hot-coffee-cup.jpg"}].map((c,i)=><motion.button key={c.id} className={'brew-float float-'+i} style={{y:reduce ? 0 : i ? reverse : drift}} onClick={()=>setItem(MENU_ITEMS.find(m=>m.id===c.id) ?? null)}><Image src={c.photo} alt="" fill sizes="190px"/><span>{c.name}</span></motion.button>)}
      </div>
    </section>
    <MoodSection />
    <section id="menu" className="brew-wrap brew-section">
      <Reveal><small>What we serve</small><h2>Explore what’s on our menu</h2><p>From the espresso bar to the Neapolitan kitchen, find your favourite at Stories.</p></Reveal>
      <div className="brew-filters" aria-label="Menu categories">{["All",...filters.map(f=>f.label)].map(label=><button key={label} aria-pressed={label===filter} onClick={()=>setFilter(label)}>{label}</button>)}</div>
      <div className="brew-grid">{visible.map((m,i)=><motion.button key={m.id} initial={{opacity:0,y:reduce?0:22}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.4,delay:(i%4)*.055}} onClick={()=>setItem(m)}><div><Image src={m.image} alt="" fill sizes="(max-width:700px) 44vw, 22vw" /></div><h3>{m.name}</h3><span>{formatINR(m.price)}</span></motion.button>)}</div>
      <div className="brew-actions"><Link href="/menu" className="brew-dark">Full menu</Link></div>
    </section>
    <section className="brew-wrap brew-section">
      <Reveal><small>Beyond the cup</small><h2>Inside the Piplod bungalow</h2><p>A quiet table, a courtyard and a kitchen to come back to.</p></Reveal>
      <Reveal className="brew-feature"><div>{[["Moon lounge","Take a seat by the glowing moon wall."],["Sourdough kitchen","Share a hand-stretched pizza from our afternoon kitchen."],["Find us","21, Dimple Row House, behind Iscon Mall, Surat."]].map(([title,desc])=><div key={title}><h3>{title}</h3><p>{desc}</p></div>)}<div className="brew-actions"><Link href="/visit" className="brew-dark">Visit Stories</Link></div></div><div className="feature-photo"><Image src="/images/interior/interior-moon-lounge.jpg" alt="Seating in the moon lounge" fill sizes="(max-width:700px) 90vw, 44vw"/></div></Reveal>
    </section>
    <Reveal className="brew-wrap brew-contact"><div><small>Get in touch</small><h2>Speak with our café team</h2></div><div className="contact-actions">{[{label:"WhatsApp",Icon:MessageCircle,href:"https://wa.me/"+CAFE_INFO.whatsappNumber},{label:"Email",Icon:Mail,href:"mailto:"+CAFE_INFO.email},{label:"Call",Icon:Phone,href:"tel:"+CAFE_INFO.phoneRaw}].map(({label,Icon,href})=><a key={label} href={href}><i><Icon /></i>{label}</a>)}</div></Reveal>
    <CustomizeItemModal item={item} onClose={()=>setItem(null)} />
  </div>;
}
