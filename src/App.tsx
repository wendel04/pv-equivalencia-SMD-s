import React, { useState, useEffect } from "react";
import { Zap, Wrench, LayoutGrid, Monitor, Check, ShoppingCart, Mail, FileText, Search, X } from "lucide-react";

// Beautiful custom 3D-styled vector components for step blocks
const ShoppingCart3D = () => (
  <svg className="w-14 h-14 md:w-16 md:h-16 drop-shadow-[0_8px_16px_rgba(56,189,248,0.35)] select-none transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#0284c7" />
      </linearGradient>
      <linearGradient id="checkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#a3e635" />
        <stop offset="100%" stopColor="#65a30d" />
      </linearGradient>
      <linearGradient id="wheelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#94a3b8" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
      <filter id="shadow-cart">
        <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.3" />
      </filter>
    </defs>
    
    <path d="M15 25 H25 L35 70 H75 L85 35 H28" stroke="url(#wheelGrad)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15 25 L10 15 H5" stroke="url(#wheelGrad)" strokeWidth="5" strokeLinecap="round" />
    
    <rect x="29" y="30" width="50" height="32" rx="8" fill="url(#cartGrad)" filter="url(#shadow-cart)" />
    
    <path d="M39 30 V62 M49 30 V62 M59 30 V62 M69 30 V62" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="2" />
    <path d="M29 40 H79 M29 52 H79" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="2" />
    
    <circle cx="38" cy="78" r="9" fill="url(#wheelGrad)" />
    <circle cx="38" cy="78" r="4" fill="#38bdf8" />
    <circle cx="72" cy="78" r="9" fill="url(#wheelGrad)" />
    <circle cx="72" cy="78" r="4" fill="#38bdf8" />
    
    <circle cx="76" cy="28" r="14" fill="url(#checkGrad)" filter="url(#shadow-cart)" />
    <path d="M70 28 L74 32 L82 24" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const EnvelopeAccess3D = () => (
  <svg className="w-14 h-14 md:w-16 md:h-16 drop-shadow-[0_8px_16px_rgba(234,179,8,0.25)] select-none transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#d97706" />
      </linearGradient>
      <linearGradient id="envGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#1d4ed8" />
      </linearGradient>
      <filter id="shadow-env">
        <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.3" />
      </filter>
    </defs>
    
    <rect x="25" y="15" width="50" height="34" rx="6" fill="url(#cardGrad)" transform="rotate(-5, 50, 32)" filter="url(#shadow-env)" />
    <rect x="32" y="24" width="8" height="6" rx="1" fill="#fef08a" transform="rotate(-5, 50, 32)" />
    <line x1="45" y1="24" x2="65" y2="22" stroke="white" strokeWidth="3" strokeLinecap="round" transform="rotate(-5, 50, 32)" />
    <line x1="45" y1="30" x2="58" y2="29" stroke="white" strokeWidth="3" strokeLinecap="round" transform="rotate(-5, 50, 32)" />
    <circle cx="65" cy="36" r="4" fill="#fef08a" transform="rotate(-5, 50, 32)" />

    <path d="M15 42 L50 20 L85 42 V80 H15 Z" fill="#2563eb" filter="url(#shadow-env)" />
    
    <path d="M15 80 L48 50 C49.5 48.5 50.5 48.5 52 50 L85 80 Z" fill="#1e40af" />
    <path d="M15 42 L48 55 C49.5 56 50.5 56 52 55 L85 42" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const FolderPDF3D = () => (
  <svg className="w-14 h-14 md:w-16 md:h-16 drop-shadow-[0_8px_16px_rgba(249,115,22,0.35)] select-none transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="foldBack" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ea580c" />
        <stop offset="100%" stopColor="#c2410c" />
      </linearGradient>
      <linearGradient id="foldFront" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f97316" />
        <stop offset="100%" stopColor="#ea580c" />
      </linearGradient>
      <linearGradient id="arrowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#a3e635" />
        <stop offset="100%" stopColor="#22c55e" />
      </linearGradient>
      <filter id="shadow-fold">
        <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.3" />
      </filter>
    </defs>
    
    <path d="M12 25 C12 22 14 20 17 20 H38 L45 28 H83 C86 28 88 30 88 33 V77 C88 80 86 82 83 82 H17 C14 82 12 80 12 77 Z" fill="url(#foldBack)" />
    
    <rect x="22" y="24" width="56" height="40" rx="3" fill="white" filter="url(#shadow-fold)" transform="rotate(-3, 50, 44)" />
    <line x1="28" y1="32" x2="64" y2="30" stroke="#cbd5e1" strokeWidth="4" transform="rotate(-3, 50, 44)" />
    <line x1="28" y1="40" x2="52" y2="39" stroke="#94a3b8" strokeWidth="4" transform="rotate(-3, 50, 44)" />
    <line x1="28" y1="48" x2="72" y2="46" stroke="#22c55e" strokeWidth="4" transform="rotate(-3, 50, 44)" />

    <path d="M12 38 C12 35 14 33 17 33 H83 C86 33 88 35 88 38 V77 C88 80 86 82 83 82 H17 C14 82 12 80 12 77 Z" fill="url(#foldFront)" filter="url(#shadow-fold)" />
    
    <circle cx="22" cy="45" r="2.5" fill="#fef08a" />
    <circle cx="29" cy="45" r="2.5" fill="#38bdf8" />
    <circle cx="36" cy="45" r="2.5" fill="#a3e635" />

    <path d="M41 42 H59 V56 H70 L50 76 L30 56 H41 Z" fill="url(#arrowGrad)" filter="url(#shadow-fold)" />
  </svg>
);

const MagnifyingConsole3D = () => (
  <svg className="w-14 h-14 md:w-16 md:h-16 drop-shadow-[0_8px_16px_rgba(163,230,53,0.35)] select-none transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="chipGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1e293b" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
      <linearGradient id="lensGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#0284c7" stopOpacity="0.1" />
      </linearGradient>
      <linearGradient id="glassFrame" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#a3e635" />
        <stop offset="100%" stopColor="#22c55e" />
      </linearGradient>
      <filter id="shadow-lens">
        <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.3" />
      </filter>
    </defs>
    
    <rect x="20" y="24" width="46" height="46" rx="6" fill="url(#chipGrad)" stroke="#334155" strokeWidth="2" />
    
    <path d="M14 32 H20 M14 42 H20 M14 52 H20 M14 62 H20" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
    <path d="M66 32 H72 M66 42 H72 M66 52 H72 M66 62 H72" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
    <path d="M28 18 V24 M38 18 V24 M48 18 V24 M58 18 V24" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
    <path d="M28 70 V76 M38 70 V76 M48 70 V76 M58 70 V76" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
    
    <circle cx="43" cy="47" r="12" stroke="#e2e8f0" strokeOpacity="0.25" strokeWidth="2" fill="none" />
    <rect x="38" y="42" width="10" height="10" rx="2" fill="#a3e635" />

    <circle cx="56" cy="44" r="22" stroke="url(#glassFrame)" strokeWidth="5.5" fill="none" filter="url(#shadow-lens)" />
    
    <circle cx="56" cy="44" r="19.25" fill="url(#lensGrad)" />
    <path d="M43 38 C46 32 54 30 62 34" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.6" />

    <path d="M72 60 L87 75" stroke="url(#glassFrame)" strokeWidth="6.5" strokeLinecap="round" />
    <path d="M78 66 L84 72" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const LightningSpeed3D = () => (
  <svg className="w-14 h-14 md:w-16 md:h-16 drop-shadow-[0_8px_16px_rgba(163,230,53,0.35)] select-none transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="boltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#a3e635" />
        <stop offset="100%" stopColor="#22c55e" />
      </linearGradient>
      <linearGradient id="dialGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#0891b2" stopOpacity="0.05" />
      </linearGradient>
      <filter id="shadow-bolt">
        <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.3" />
      </filter>
    </defs>
    
    <circle cx="50" cy="50" r="38" fill="url(#dialGrad)" stroke="#1e293b" strokeWidth="4" />
    <circle cx="50" cy="50" r="32" stroke="#334155" strokeWidth="2" strokeDasharray="6 4" />
    
    <path d="M50 18 V22 M50 78 V82 M18 50 H22 M78 50 H82" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
    
    <path d="M50 50 L72 32" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
    <circle cx="50" cy="50" r="5" fill="#38bdf8" />
    
    <path d="M58 12 L30 52 H50 L42 88 L70 48 H50 Z" fill="url(#boltGrad)" filter="url(#shadow-bolt)" />
    
    <path d="M18 22 L20 28 M18 22 L24 20 M78 72 L80 78 M78 72 L84 70" stroke="#a3e635" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
  </svg>
);

const RepairsWrench3D = () => (
  <svg className="w-14 h-14 md:w-16 md:h-16 drop-shadow-[0_8px_16px_rgba(56,189,248,0.35)] select-none transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="wrenchMet" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#1d4ed8" />
      </linearGradient>
      <linearGradient id="boardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1e293b" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
      <filter id="shadow-wrench">
        <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.4" />
      </filter>
    </defs>
    
    <rect x="18" y="22" width="64" height="56" rx="8" fill="url(#boardGrad)" stroke="#334155" strokeWidth="2" />
    
    <path d="M26 30 H45 V55 M55 35 H74 V52 M26 70 H64" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
    <circle cx="45" cy="55" r="3" fill="#38bdf8" />
    <circle cx="55" cy="35" r="3" fill="#a3e635" />
    
    <circle cx="32" cy="42" r="2.5" fill="#a3e635" />
    <circle cx="68" cy="62" r="2.5" fill="#38bdf8" />

    <g filter="url(#shadow-wrench)">
      <path d="M25 75 L62 38" stroke="url(#wrenchMet)" strokeWidth="10" strokeLinecap="round" />
      
      <path d="M62 38 L54 30 C51 33 49 37 52 42 L62 38 Z" fill="url(#wrenchMet)" />
      <circle cx="68" cy="32" r="9" fill="url(#wrenchMet)" />
      <path d="M63 27 L73 37" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
      
      <circle cx="22" cy="78" r="7" fill="url(#wrenchMet)" />
      <circle cx="22" cy="78" r="3.5" fill="#0f172a" />
    </g>
    
    <path d="M54 24 C68 20 80 32 76 46" stroke="#a3e635" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="3 3" />
  </svg>
);

const OrganizedTable3D = () => (
  <svg className="w-14 h-14 md:w-16 md:h-16 drop-shadow-[0_8px_16px_rgba(163,230,53,0.35)] select-none transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="orgBase" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1e3a8a" />
        <stop offset="100%" stopColor="#0d1b3e" />
      </linearGradient>
      <linearGradient id="sheetRef" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#1d4ed8" />
      </linearGradient>
      <linearGradient id="greenTag" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#a3e635" />
        <stop offset="100%" stopColor="#22c55e" />
      </linearGradient>
      <filter id="shadow-block">
        <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.3" />
      </filter>
    </defs>

    <rect x="15" y="15" width="70" height="70" rx="14" fill="url(#orgBase)" stroke="#1d4ed8" strokeWidth="2" />
    
    <rect x="23" y="27" width="54" height="12" rx="4" fill="url(#sheetRef)" filter="url(#shadow-block)" />
    <line x1="28" y1="33" x2="48" y2="33" stroke="white" strokeWidth="3" strokeLinecap="round" />
    <line x1="65" y1="33" x2="72" y2="33" stroke="#a3e635" strokeWidth="3" strokeLinecap="round" />
    
    <rect x="23" y="44" width="54" height="12" rx="4" fill="#0f172a" fillOpacity="0.6" />
    <line x1="28" y1="50" x2="54" y2="50" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
    <line x1="65" y1="50" x2="72" y2="50" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
    
    <rect x="23" y="61" width="54" height="12" rx="4" fill="url(#sheetRef)" filter="url(#shadow-block)" />
    <line x1="28" y1="67" x2="42" y2="67" stroke="white" strokeWidth="3" strokeLinecap="round" />
    <line x1="65" y1="67" x2="72" y2="67" stroke="#a3e635" strokeWidth="3" strokeLinecap="round" />

    <circle cx="72" cy="22" r="11" fill="url(#greenTag)" filter="url(#shadow-block)" />
    <path d="M67 22 L70 25 L77 18" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const WorkbenchMonitor3D = () => (
  <svg className="w-14 h-14 md:w-16 md:h-16 drop-shadow-[0_8px_16px_rgba(56,189,248,0.35)] select-none transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="monBody" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#475569" />
        <stop offset="100%" stopColor="#1e293b" />
      </linearGradient>
      <linearGradient id="monScreen" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0284c7" />
        <stop offset="100%" stopColor="#0369a1" />
      </linearGradient>
      <linearGradient id="standGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#94a3b8" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
      <filter id="shadow-mon">
        <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.3" />
      </filter>
    </defs>

    <path d="M38 72 L42 85 H58 L62 72 Z" fill="url(#standGrad)" stroke="#1e293b" strokeWidth="1.5" />
    <rect x="30" y="84" width="40" height="4" rx="2" fill="url(#standGrad)" />

    <rect x="12" y="16" width="76" height="56" rx="8" fill="url(#monBody)" filter="url(#shadow-mon)" stroke="#334155" strokeWidth="2" />
    
    <rect x="17" y="21" width="66" height="46" rx="4" fill="url(#monScreen)" />
    
    <path d="M24 32 H40 L46 44 H58 L64 36 H76" stroke="#a3e635" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="40" cy="32" r="3.5" fill="#ffffff" />
    <circle cx="58" cy="44" r="3.5" fill="#ffffff" />
    
    <path d="M24 55 H34 M38 55 H52 M56 55 H76" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
    
    <path d="M17 21 L48 21 L28 67 H17 Z" fill="white" fillOpacity="0.08" />
  </svg>
);

interface Buyer {
  name: string;
  city: string;
  plan: string;
}

export default function App() {
  // Timer State (starting at 10 minutes = 600 seconds)
  const [timeLeft, setTimeLeft] = useState(60 * 10);
  
  // Custom interactive FAQ index tracker
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Fake sales notifications states
  const [showNotification, setShowNotification] = useState(false);
  const [currentBuyer, setCurrentBuyer] = useState<Buyer>({
    name: "Carlos Silva",
    city: "de SP",
    plan: "Pacote Completo"
  });
  const [buyerTime, setBuyerTime] = useState("Há 2 minutos");

  const buyers: Buyer[] = [
    { name: "Carlos S.", city: "SP", plan: "Pacote Completo" },
    { name: "Marcos V.", city: "MG", plan: "Pacote Básico" },
    { name: "Felipe A.", city: "PR", plan: "Pacote Completo" },
    { name: "João P.", city: "RJ", plan: "Pacote Completo" },
    { name: "Roberto M.", city: "BA", plan: "Pacote Básico" },
    { name: "Lucas F.", city: "RS", plan: "Pacote Completo" },
    { name: "André T.", city: "SC", plan: "Pacote Completo" },
    { name: "Thiago O.", city: "GO", plan: "Pacote Básico" },
    { name: "Ricardo N.", city: "PE", plan: "Pacote Completo" },
    { name: "Eduardo C.", city: "DF", plan: "Pacote Completo" }
  ];

  // Timer Effect
  useEffect(() => {
    if (timeLeft <= 0) {
      setTimeLeft(60 * 10); // auto reset exactly like the user's logic: timer = duration
      return;
    }
    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const formatMinutes = () => {
    const mins = Math.floor(timeLeft / 60);
    return mins < 10 ? "0" + mins : mins.toString();
  };

  const formatSeconds = () => {
    const secs = timeLeft % 60;
    return secs < 10 ? "0" + secs : secs.toString();
  };

  // Notification popup trigger loop
  useEffect(() => {
    // Show initial notification shortly after mount
    const initialTimeout = setTimeout(() => {
      triggerNotification();
    }, 1500);

    // Repetitive interval every 15 seconds
    const intervalId = setInterval(() => {
      triggerNotification();
    }, 15000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(intervalId);
    };
  }, []);

  const triggerNotification = () => {
    const randomBuyer = buyers[Math.floor(Math.random() * buyers.length)];
    const randomTime = Math.floor(Math.random() * 59) + 1;

    setCurrentBuyer({
      name: randomBuyer.name,
      city: "de " + randomBuyer.city,
      plan: randomBuyer.plan
    });
    setBuyerTime(Math.random() > 0.7 ? "Agora mesmo" : `Há ${randomTime} minutos`);
    
    setShowNotification(true);
    
    // Hide notification after 5 seconds
    setTimeout(() => {
      setShowNotification(false);
    }, 5000);
  };

  // FAQ helper toggle
  const toggleFaq = (index: number) => {
    if (openFaqIndex === index) {
      setOpenFaqIndex(null);
    } else {
      setOpenFaqIndex(index);
    }
  };

  // Smooth scroll handler helper
  const handleScrollToOferta = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("oferta");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="sales_app_root" className="antialiased min-h-screen bg-[#081a3e] text-white selection:bg-[#a3e635] selection:text-slate-950 overflow-x-hidden">
      
      {/* FAIXA DE AVISO NO TOPO */}
      <div id="top_warning_notice" className="bg-red-600 text-white text-center py-2 px-4 text-xs md:text-sm font-bold tracking-widest uppercase shadow-sm">
        DESCONTO DISPONÍVEL NESSA PÁGINA HOJE!
      </div>

      {/* 1️⃣ BLOCO — VENDA IMEDIATA */}
      <header id="headline_intro_block" className="bg-[#081a3e] pt-12 md:pt-20 pb-12 md:pb-16 text-white text-center relative">
        <div className="max-w-4xl mx-auto px-4 z-10 relative">
          
          {/* TAGS */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-5 md:mb-8">
            <span className="bg-sky-100 text-slate-900 font-bold px-3.5 py-1.5 md:px-5 md:py-2 rounded-full text-[10px] xs:text-xs md:text-sm border-2 border-sky-300 shadow-[0_0_15px_rgba(14,165,233,0.15)] flex items-center gap-1.5 md:gap-2 select-none">
              <Check className="w-4 h-4 md:w-5 md:h-5 text-emerald-600 stroke-[4] flex-shrink-0" />
              Acesso imediato
            </span>
            <span className="bg-sky-100 text-slate-900 font-bold px-3.5 py-1.5 md:px-5 md:py-2 rounded-full text-[10px] xs:text-xs md:text-sm border-2 border-sky-300 shadow-[0_0_15px_rgba(14,165,233,0.15)] flex items-center gap-1.5 md:gap-2 select-none">
              <Check className="w-4 h-4 md:w-5 md:h-5 text-emerald-600 stroke-[4] flex-shrink-0" />
              Mais de 250 Equivalências
            </span>
            <span className="bg-sky-100 text-slate-900 font-bold px-3.5 py-1.5 md:px-5 md:py-2 rounded-full text-[10px] xs:text-xs md:text-sm border-2 border-sky-300 shadow-[0_0_15px_rgba(14,165,233,0.15)] flex items-center gap-1.5 md:gap-2 select-none">
              <Check className="w-4 h-4 md:w-5 md:h-5 text-emerald-600 stroke-[4] flex-shrink-0" />
              Consoles de todas as marcas
            </span>
          </div>
          
          {/* HEADLINE */}
          <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-5 md:mb-6 max-w-4xl mx-auto px-1 font-display tracking-tight">
            Acesse a tabela com <span className="text-[#a3e635] drop-shadow-[0_2px_10px_rgba(163,230,53,0.2)]">+ de 250 componentes</span> de consoles organizados pela <span className="text-[#38bdf8] border-b-4 border-[#38bdf8] pb-1">equivalência correta!</span>
          </h1>
          
          {/* MOCKUP PRODUTO PRINCIPAL */}
          <div className="mb-8 w-full max-w-[325px] xs:max-w-[420px] sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto px-2 relative z-20">
            <img 
              src="https://i.imgur.com/9eevWtv.png" 
              referrerPolicy="no-referrer" 
              alt="Mockup do Produto Principal" 
              className="w-full h-auto drop-shadow-2xl select-none"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>

          {/* SUBHEADLINE */}
          <p className="text-base md:text-xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed relative z-10">
            Mais de 250 equivalências organizadas para facilitar seu trabalho na bancada e acelerar seus reparos.
          </p>

          {/* BOTAO CTA */}
          <a 
            href="#oferta" 
            onClick={handleScrollToOferta}
            className="cta-btn inline-block text-white font-bold uppercase py-3.5 px-8 md:py-4 md:px-10 rounded-lg text-base md:text-lg w-full max-w-md mx-auto text-center"
          >
            ACESSAR TABELA AGORA
          </a>

          {/* TEXTO ABAIXO DO BOTÃO */}
          <p className="text-xs md:text-sm text-blue-200 mt-4 select-none font-medium">
            🔒 Acesso imediato + Garantia de 20 dias ou seu dinheiro de volta.
          </p>
        </div>
      </header>

      {/* 2️⃣ BLOCO — DEMONSTRATIVO (PROVA VISUAL DO PRODUTO) */}
      <section id="demo_carousel_section" className="bg-[#f0f4f9] py-12 md:py-16 overflow-hidden border-y border-blue-100/60">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-905">
          <h2 className="text-2xl md:text-3xl font-bold text-[#081a3e] mb-3 max-w-4xl mx-auto font-display">
            VEJA COMO É A NOSSA TABELA DE COMPONENTES:
          </h2>
          


          {/* IMAGEM ESTÁTICA ADICIONADA */}
          <div className="mb-10 w-full max-w-[280px] xs:max-w-[345px] sm:max-w-md md:max-w-lg lg:max-w-2xl px-2 mx-auto relative z-20">
            <img 
              src="https://i.imgur.com/TMgPhTq.png" 
              referrerPolicy="no-referrer" 
              alt="Demonstração da Tabela Exclusiva" 
              className="w-full h-auto rounded-3xl drop-shadow-2xl border border-blue-100/80 bg-white p-2 select-none mx-auto"
              loading="lazy"
              decoding="async"
            />
          </div>
          
          <div className="relative w-full mx-auto overflow-hidden mb-6 md:mb-8">
            
            {/* LINHA 1 DO CARROSSEL (SCROLL INFINITO) */}
            <div className="flex overflow-hidden w-full pointer-events-none select-none mb-4">
              <div className="animate-infinite-scroll py-2">
                {/* Imagens Originais 1 a 4 */}
                <div className="w-[90vw] sm:w-[50vw] md:w-[33vw] lg:w-[25vw] flex-shrink-0 px-2 md:px-4">
                  <img src="https://i.imgur.com/dF5mM5e.png" referrerPolicy="no-referrer" alt="Tabela 1" className="w-full h-auto rounded-xl drop-shadow-xl border border-gray-200 bg-white" loading="lazy" decoding="async" />
                </div>
                <div className="w-[90vw] sm:w-[50vw] md:w-[33vw] lg:w-[25vw] flex-shrink-0 px-2 md:px-4">
                  <img src="https://i.imgur.com/lcCcPM4.png" referrerPolicy="no-referrer" alt="Tabela 2" className="w-full h-auto rounded-xl drop-shadow-xl border border-gray-200 bg-white" loading="lazy" decoding="async" />
                </div>
                <div className="w-[90vw] sm:w-[50vw] md:w-[33vw] lg:w-[25vw] flex-shrink-0 px-2 md:px-4">
                  <img src="https://i.imgur.com/qjDrTop.png" referrerPolicy="no-referrer" alt="Tabela 3" className="w-full h-auto rounded-xl drop-shadow-xl border border-gray-200 bg-white" loading="lazy" decoding="async" />
                </div>
                <div className="w-[90vw] sm:w-[50vw] md:w-[33vw] lg:w-[25vw] flex-shrink-0 px-2 md:px-4">
                  <img src="https://i.imgur.com/NQuvUVe.png" referrerPolicy="no-referrer" alt="Tabela 4" className="w-full h-auto rounded-xl drop-shadow-xl border border-gray-200 bg-white" loading="lazy" decoding="async" />
                </div>

                {/* GRUPO Duplicado para loop infinito */}
                <div className="w-[90vw] sm:w-[50vw] md:w-[33vw] lg:w-[25vw] flex-shrink-0 px-2 md:px-4">
                  <img src="https://i.imgur.com/dF5mM5e.png" referrerPolicy="no-referrer" alt="Tabela 1" className="w-full h-auto rounded-xl drop-shadow-xl border border-gray-200 bg-white" loading="lazy" decoding="async" />
                </div>
                <div className="w-[90vw] sm:w-[50vw] md:w-[33vw] lg:w-[25vw] flex-shrink-0 px-2 md:px-4">
                  <img src="https://i.imgur.com/lcCcPM4.png" referrerPolicy="no-referrer" alt="Tabela 2" className="w-full h-auto rounded-xl drop-shadow-xl border border-gray-200 bg-white" loading="lazy" decoding="async" />
                </div>
                <div className="w-[90vw] sm:w-[50vw] md:w-[33vw] lg:w-[25vw] flex-shrink-0 px-2 md:px-4">
                  <img src="https://i.imgur.com/qjDrTop.png" referrerPolicy="no-referrer" alt="Tabela 3" className="w-full h-auto rounded-xl drop-shadow-xl border border-gray-200 bg-white" loading="lazy" decoding="async" />
                </div>
                <div className="w-[90vw] sm:w-[50vw] md:w-[33vw] lg:w-[25vw] flex-shrink-0 px-2 md:px-4">
                  <img src="https://i.imgur.com/NQuvUVe.png" referrerPolicy="no-referrer" alt="Tabela 4" className="w-full h-auto rounded-xl drop-shadow-xl border border-gray-200 bg-white" loading="lazy" decoding="async" />
                </div>
              </div>
            </div>

            {/* LINHA 2 DO CARROSSEL (SCROLL SENTIDO CONTRÁRIO) */}
            <div className="flex overflow-hidden w-full pointer-events-none select-none">
              <div className="animate-infinite-scroll py-2" style={{ animationDirection: "reverse" }}>
                <div className="w-[90vw] sm:w-[50vw] md:w-[33vw] lg:w-[25vw] flex-shrink-0 px-2 md:px-4">
                  <img src="https://i.imgur.com/qj0Rzi7.png" referrerPolicy="no-referrer" alt="Tabela 5" className="w-full h-auto rounded-xl drop-shadow-xl border border-gray-200 bg-white" loading="lazy" decoding="async" />
                </div>
                <div className="w-[90vw] sm:w-[50vw] md:w-[33vw] lg:w-[25vw] flex-shrink-0 px-2 md:px-4">
                  <img src="https://i.imgur.com/gkYnYP8.png" referrerPolicy="no-referrer" alt="Tabela 6" className="w-full h-auto rounded-xl drop-shadow-xl border border-gray-200 bg-white" loading="lazy" decoding="async" />
                </div>
                <div className="w-[90vw] sm:w-[50vw] md:w-[33vw] lg:w-[25vw] flex-shrink-0 px-2 md:px-4">
                  <img src="https://i.imgur.com/lUaT2Fs.png" referrerPolicy="no-referrer" alt="Tabela 7" className="w-full h-auto rounded-xl drop-shadow-xl border border-gray-200 bg-white" loading="lazy" decoding="async" />
                </div>
                <div className="w-[90vw] sm:w-[50vw] md:w-[33vw] lg:w-[25vw] flex-shrink-0 px-2 md:px-4">
                  <img src="https://i.imgur.com/CASZ5cT.png" referrerPolicy="no-referrer" alt="Tabela 8" className="w-full h-auto rounded-xl drop-shadow-xl border border-gray-200 bg-white" loading="lazy" decoding="async" />
                </div>

                {/* GRUPO 2 Duplicado */}
                <div className="w-[90vw] sm:w-[50vw] md:w-[33vw] lg:w-[25vw] flex-shrink-0 px-2 md:px-4">
                  <img src="https://i.imgur.com/qj0Rzi7.png" referrerPolicy="no-referrer" alt="Tabela 5" className="w-full h-auto rounded-xl drop-shadow-xl border border-gray-200 bg-white" loading="lazy" decoding="async" />
                </div>
                <div className="w-[90vw] sm:w-[50vw] md:w-[33vw] lg:w-[25vw] flex-shrink-0 px-2 md:px-4">
                  <img src="https://i.imgur.com/gkYnYP8.png" referrerPolicy="no-referrer" alt="Tabela 6" className="w-full h-auto rounded-xl drop-shadow-xl border border-gray-200 bg-white" loading="lazy" decoding="async" />
                </div>
                <div className="w-[90vw] sm:w-[50vw] md:w-[33vw] lg:w-[25vw] flex-shrink-0 px-2 md:px-4">
                  <img src="https://i.imgur.com/lUaT2Fs.png" referrerPolicy="no-referrer" alt="Tabela 7" className="w-full h-auto rounded-xl drop-shadow-xl border border-gray-200 bg-white" loading="lazy" decoding="async" />
                </div>
                <div className="w-[90vw] sm:w-[50vw] md:w-[33vw] lg:w-[25vw] flex-shrink-0 px-2 md:px-4">
                  <img src="https://i.imgur.com/CASZ5cT.png" referrerPolicy="no-referrer" alt="Tabela 8" className="w-full h-auto rounded-xl drop-shadow-xl border border-gray-200 bg-white" loading="lazy" decoding="async" />
                </div>
              </div>
            </div>
          </div>

          {/* SEÇÃO DE TAGS MARCAS */}
          <div className="mt-8 md:mt-12 select-none">
            <h3 className="text-xs md:text-sm font-black tracking-widest text-slate-700 uppercase mb-5">COMPONENTES PARA LINHAS:</h3>
            <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10 max-w-4xl mx-auto px-4">
              <div className="flex items-center justify-center p-2 hover:scale-105 transition-transform duration-300">
                <img src="https://i.imgur.com/pNp0dUe.png" referrerPolicy="no-referrer" alt="Xbox" className="h-10 xs:h-12 sm:h-14 md:h-16 w-auto object-contain select-none" loading="lazy" decoding="async" />
              </div>
              <div className="flex items-center justify-center p-2 hover:scale-105 transition-transform duration-300">
                <img src="https://i.imgur.com/FCuwMnV.png" referrerPolicy="no-referrer" alt="PlayStation" className="h-10 xs:h-12 sm:h-14 md:h-16 w-auto object-contain select-none" loading="lazy" decoding="async" />
              </div>
              <div className="flex items-center justify-center p-2 hover:scale-105 transition-transform duration-300">
                <img src="https://i.imgur.com/SKYwbgd.png" referrerPolicy="no-referrer" alt="Nintendo" className="h-9 xs:h-11 sm:h-13 md:h-15 w-auto object-contain select-none" loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ BLOCO — BENEFÍCIOS DO PRODUTO (FUNDO AZUL) */}
      <section id="benefits_section" className="bg-[#081a3e] py-10 md:py-16 border-b border-blue-950/60 text-white animate-fade-in">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-6 md:mb-12 uppercase leading-tight font-display px-2">
            MENOS TEMPO PESQUISANDO E MAIS REPAROS NO DIA
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7 mb-8 md:mb-12 text-left">
            
            {/* Benefício 1 */}
            <div className="bg-[#06132d] border border-blue-900/60 rounded-3xl p-5 md:p-8 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 md:gap-6 shadow-xl hover:border-[#a3e635]/20 transition-all duration-300 group">
              <div className="flex-shrink-0 bg-blue-950/40 p-2 md:p-2.5 rounded-2xl border border-blue-900/30 select-none flex items-center justify-center">
                <LightningSpeed3D />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 font-display">Encontre equivalências em segundos</h3>
                <p className="text-sm md:text-base text-blue-105/90 leading-relaxed">
                  Pare de abrir vários sites, fóruns e vídeos para tentar encontrar uma substituição.
                </p>
              </div>
            </div>
            
            {/* Benefício 2 */}
            <div className="bg-[#06132d] border border-blue-900/60 rounded-3xl p-5 md:p-8 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 md:gap-6 shadow-xl hover:border-blue-500/20 transition-all duration-300 group">
              <div className="flex-shrink-0 bg-blue-950/40 p-2 md:p-2.5 rounded-2xl border border-blue-900/30 select-none flex items-center justify-center">
                <RepairsWrench3D />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 font-display">Faça mais reparos durante o dia</h3>
                <p className="text-sm md:text-base text-blue-105/90 leading-relaxed">
                  Quanto menos tempo você perde pesquisando, mais serviços consegue finalizar.
                </p>
              </div>
            </div>
            
            {/* Benefício 3 */}
            <div className="bg-[#06132d] border border-blue-900/60 rounded-3xl p-5 md:p-8 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 md:gap-6 shadow-xl hover:border-amber-500/20 transition-all duration-300 group">
              <div className="flex-shrink-0 bg-blue-950/40 p-2 md:p-2.5 rounded-2xl border border-blue-900/30 select-none flex items-center justify-center">
                <OrganizedTable3D />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 font-display">Tudo organizado em um único lugar</h3>
                <p className="text-sm md:text-base text-blue-105/90 leading-relaxed">
                  As equivalências mais utilizadas reunidas em uma única tabela.
                </p>
              </div>
            </div>
            
            {/* Benefício 4 */}
            <div className="bg-[#06132d] border border-blue-900/60 rounded-3xl p-5 md:p-8 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 md:gap-6 shadow-xl hover:border-green-500/20 transition-all duration-300 group">
              <div className="flex-shrink-0 bg-blue-950/40 p-2 md:p-2.5 rounded-2xl border border-blue-900/30 select-none flex items-center justify-center">
                <WorkbenchMonitor3D />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 font-display">Consulte direto da bancada</h3>
                <p className="text-sm md:text-base text-blue-105/90 leading-relaxed">
                  Use no computador, notebook, celular ou imprima para deixar sempre por perto.
                </p>
              </div>
            </div>
            
          </div>

          <div>
            <a 
              href="#oferta" 
              onClick={handleScrollToOferta}
              className="cta-btn inline-block text-white font-bold uppercase py-3.5 px-8 md:py-4 md:px-10 rounded-lg text-base md:text-lg w-full max-w-md mx-auto text-center"
            >
              ACESSAR TABELA AGORA
            </a>
          </div>
        </div>
      </section>

      {/* 4️⃣ BLOCO — COMPARATIVO DE VIDA (ANTES X DEPOIS) */}
      <section id="comparison_section" className="bg-[#f0f4f9] py-10 md:py-16 border-y border-blue-100/60 select-none">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-center text-[#081a3e] mb-6 md:mb-12 uppercase font-display px-2 tracking-tight">
            VOCÊ COM A TABELA x SEM A TABELA
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            
            {/* ANTES (SEM A TABELA) */}
            <div className="bg-white border border-red-100/80 shadow-md rounded-3xl p-5 md:p-8 border-t-4 border-t-red-500 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 relative overflow-hidden flex flex-col justify-start">
              
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-500 border border-red-100 flex-shrink-0 shadow-sm">
                  <X className="w-5 h-5 stroke-[3]" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-extrabold text-[#081a3e] tracking-tight">SEM A TABELA</h3>
                  <p className="text-xs text-slate-500 font-medium">O caminho demorado e incerto</p>
                </div>
              </div>

              <ul className="space-y-3.5 text-left">
                <li className="flex items-start gap-3.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-100/70 transition-colors duration-200 hover:bg-slate-100/50">
                  <div className="w-5 h-5 rounded-full bg-red-100 border border-red-200 flex items-center justify-center text-red-500 flex-shrink-0 mt-0.5">
                    <X className="w-3 h-3 stroke-[3.5]" />
                  </div>
                  <span className="text-slate-600 font-semibold text-sm md:text-[15px] leading-relaxed">Perde horas pesquisando no Google</span>
                </li>
                
                <li className="flex items-start gap-3.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-100/70 transition-colors duration-200 hover:bg-slate-100/50">
                  <div className="w-5 h-5 rounded-full bg-red-100 border border-red-200 flex items-center justify-center text-red-500 flex-shrink-0 mt-0.5">
                    <X className="w-3 h-3 stroke-[3.5]" />
                  </div>
                  <span className="text-slate-600 font-semibold text-sm md:text-[15px] leading-relaxed">Não sabe se é o componente correto</span>
                </li>

                <li className="flex items-start gap-3.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-100/70 transition-colors duration-200 hover:bg-slate-100/50">
                  <div className="w-5 h-5 rounded-full bg-red-100 border border-red-200 flex items-center justify-center text-red-500 flex-shrink-0 mt-0.5">
                    <X className="w-3 h-3 stroke-[3.5]" />
                  </div>
                  <span className="text-slate-600 font-semibold text-sm md:text-[15px] leading-relaxed">Gasta tempo procurando equivalências</span>
                </li>

                <li className="flex items-start gap-3.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-100/70 transition-colors duration-200 hover:bg-slate-100/50">
                  <div className="w-5 h-5 rounded-full bg-red-100 border border-red-200 flex items-center justify-center text-red-500 flex-shrink-0 mt-0.5">
                    <X className="w-3 h-3 stroke-[3.5]" />
                  </div>
                  <span className="text-slate-600 font-semibold text-sm md:text-[15px] leading-relaxed">Fica inseguro para colocar o novo componente</span>
                </li>

                <li className="flex items-start gap-3.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-100/70 transition-colors duration-200 hover:bg-slate-100/50">
                  <div className="w-5 h-5 rounded-full bg-red-100 border border-red-200 flex items-center justify-center text-red-500 flex-shrink-0 mt-0.5">
                    <X className="w-3 h-3 stroke-[3.5]" />
                  </div>
                  <span className="text-slate-600 font-semibold text-sm md:text-[15px] leading-relaxed">Fica horas em apenas 1 aparelho</span>
                </li>
              </ul>
            </div>
            
            {/* DEPOIS (COM A TABELA) */}
            <div className="bg-white border border-emerald-100 shadow-md rounded-3xl p-5 md:p-8 border-t-4 border-t-emerald-500 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 relative overflow-hidden flex flex-col justify-start">
              
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100 flex-shrink-0 shadow-sm">
                  <Check className="w-5 h-5 stroke-[3.5]" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-extrabold text-emerald-600 tracking-tight">COM A TABELA</h3>
                  <p className="text-xs text-slate-500 font-medium">O método mais rápido do mercado</p>
                </div>
              </div>

              <ul className="space-y-3.5 text-left">
                <li className="flex items-start gap-3.5 bg-emerald-50/50 p-3.5 rounded-2xl border border-emerald-100/40 transition-colors duration-200 hover:bg-emerald-50">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-600 flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[4]" />
                  </div>
                  <span className="text-slate-800 font-bold text-sm md:text-[15px] leading-relaxed">Consulta a tabela em segundos</span>
                </li>

                <li className="flex items-start gap-3.5 bg-emerald-50/50 p-3.5 rounded-2xl border border-emerald-100/40 transition-colors duration-200 hover:bg-emerald-50">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-600 flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[4]" />
                  </div>
                  <span className="text-slate-800 font-bold text-sm md:text-[15px] leading-relaxed">Sabe exatamente os componentes corretos</span>
                </li>

                <li className="flex items-start gap-3.5 bg-emerald-50/50 p-3.5 rounded-2xl border border-emerald-100/40 transition-colors duration-200 hover:bg-emerald-50">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-600 flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[4]" />
                  </div>
                  <span className="text-slate-800 font-bold text-sm md:text-[15px] leading-relaxed">Tem todas as equivalências num só lugar</span>
                </li>

                <li className="flex items-start gap-3.5 bg-emerald-50/50 p-3.5 rounded-2xl border border-emerald-100/40 transition-colors duration-200 hover:bg-emerald-50">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-600 flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[4]" />
                  </div>
                  <span className="text-slate-800 font-bold text-sm md:text-[15px] leading-relaxed">Sabe qual o componente equivalente certo</span>
                </li>

                <li className="flex items-start gap-3.5 bg-emerald-50/50 p-3.5 rounded-2xl border border-emerald-100/40 transition-colors duration-200 hover:bg-emerald-50">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-600 flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[4]" />
                  </div>
                  <span className="text-slate-800 font-bold text-sm md:text-[15px] leading-relaxed">Faz mais serviços durante o dia</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 5️⃣ BLOCO — HEADLINE DE URGÊNCIA + BOTÃO */}
      <section id="urgency_timer_section" className="bg-[#081a3e] py-10 md:py-16 border-b border-blue-950/60">
        <div className="max-w-4xl mx-auto px-4 text-center">
          
          <div className="mb-6 md:mb-12">
            <div className="inline-flex flex-col md:flex-row items-center justify-center bg-red-800 rounded-2xl md:rounded-full px-5 py-4.5 md:px-12 md:py-4 gap-3 md:gap-8 shadow-lg">
              <span className="text-white font-bold uppercase tracking-wider text-xs md:text-lg">
                Aproveite o preço promocional
              </span>
              
              <div className="flex items-start text-white font-bold font-mono select-none">
                <div className="flex flex-col items-center">
                  <span className="text-3xl md:text-5xl leading-none tracking-wider">{formatMinutes()}</span>
                  <span className="text-[9px] md:text-xs font-sans tracking-widest mt-1.5 md:mt-2 uppercase">Min</span>
                </div>
                <span className="text-3xl md:text-5xl leading-none mx-1.5 relative -top-0.5 md:-top-0">:</span>
                <div className="flex flex-col items-center">
                  <span className="text-3xl md:text-5xl leading-none tracking-wider">{formatSeconds()}</span>
                  <span className="text-[9px] md:text-xs font-sans tracking-widest mt-1.5 md:mt-2 uppercase">Seg</span>
                </div>
              </div>
            </div>
          </div>
 
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-5 md:mb-6 px-1 uppercase leading-snug font-display">
            Quantas horas você ainda vai perder procurando equivalências na internet?
          </h2>
          <p className="text-base md:text-xl text-red-100 mb-8 md:mb-10 max-w-2xl mx-auto leading-relaxed">
            Por menos que o valor da peça, acesse a tabela com mais de 250 equivalências organizadas para Playstation, Xbox e Nintendo.
          </p>

          <a 
            href="#oferta" 
            onClick={handleScrollToOferta}
            className="cta-btn inline-block text-white font-bold uppercase py-3.5 px-8 md:py-4 md:px-10 rounded-lg text-base md:text-lg w-full max-w-md mx-auto text-center border-2 border-white/20"
          >
            ACESSAR TABELA AGORA
          </a>
        </div>
      </section>

      {/* 6️⃣ BLOCO — IDEAL PARA VOCÊ QUE DESEJA (FUNDO AZUL) */}
      <section id="ideal_for_section" className="bg-[#f0f4f9] py-10 md:py-16 border-b border-blue-100 text-slate-950">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#081a3e] mb-6 md:mb-10 px-2 uppercase font-display">
            ESSA TABELA É PARA VOCÊ QUE DESEJA:
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 md:gap-6 max-w-4xl mx-auto">
            
            <div className="bg-white border border-blue-100/80 shadow-md rounded-2xl p-4 xs:p-5 md:p-6 flex items-center gap-4 md:gap-5 text-left transition-all duration-300 hover:shadow-lg group">
              <div className="w-11 h-11 md:w-13 md:h-13 rounded-full bg-[#bbf7d0] flex items-center justify-center flex-shrink-0 relative shadow-[0_4px_12px_rgba(34,197,94,0.2)] select-none group-hover:scale-110 transition-transform duration-300">
                <Check className="w-6 h-6 md:w-7 md:h-7 text-[#166534] stroke-[4.5]" />
              </div>
              <span className="text-sm xs:text-base md:text-lg font-bold text-slate-800 leading-snug">Ter todos os componentes num só lugar</span>
            </div>
            
            <div className="bg-white border border-blue-100/80 shadow-md rounded-2xl p-4 xs:p-5 md:p-6 flex items-center gap-4 md:gap-5 text-left transition-all duration-300 hover:shadow-lg group">
              <div className="w-11 h-11 md:w-13 md:h-13 rounded-full bg-[#bbf7d0] flex items-center justify-center flex-shrink-0 relative shadow-[0_4px_12px_rgba(34,197,94,0.2)] select-none group-hover:scale-110 transition-transform duration-300">
                <Check className="w-6 h-6 md:w-7 md:h-7 text-[#166534] stroke-[4.5]" />
              </div>
              <span className="text-sm xs:text-base md:text-lg font-bold text-slate-800 leading-snug">Ter todas as equivalências sem perder horas procurando</span>
            </div>
            
            <div className="bg-white border border-blue-100/80 shadow-md rounded-2xl p-4 xs:p-5 md:p-6 flex items-center gap-4 md:gap-5 text-left transition-all duration-300 hover:shadow-lg group">
              <div className="w-11 h-11 md:w-13 md:h-13 rounded-full bg-[#bbf7d0] flex items-center justify-center flex-shrink-0 relative shadow-[0_4px_12px_rgba(34,197,94,0.2)] select-none group-hover:scale-110 transition-transform duration-300">
                <Check className="w-6 h-6 md:w-7 md:h-7 text-[#166534] stroke-[4.5]" />
              </div>
              <span className="text-sm xs:text-base md:text-lg font-bold text-slate-800 leading-snug">Fazer mais reparos durante o dia</span>
            </div>
            
            <div className="bg-white border border-blue-100/80 shadow-md rounded-2xl p-4 xs:p-5 md:p-6 flex items-center gap-4 md:gap-5 text-left transition-all duration-300 hover:shadow-lg group">
              <div className="w-11 h-11 md:w-13 md:h-13 rounded-full bg-[#bbf7d0] flex items-center justify-center flex-shrink-0 relative shadow-[0_4px_12px_rgba(34,197,94,0.2)] select-none group-hover:scale-110 transition-transform duration-300">
                <Check className="w-6 h-6 md:w-7 md:h-7 text-[#166534] stroke-[4.5]" />
              </div>
              <span className="text-sm xs:text-base md:text-lg font-bold text-slate-800 leading-snug">Ter uma ferramenta prática para o dia a dia</span>
            </div>
            
            <div className="bg-white border border-blue-100/80 shadow-md rounded-2xl p-4 xs:p-5 md:p-6 flex items-center gap-4 md:gap-5 text-left md:col-span-2 md:w-1/2 md:mx-auto transition-all duration-300 hover:shadow-lg group">
              <div className="w-11 h-11 md:w-13 md:h-13 rounded-full bg-[#bbf7d0] flex items-center justify-center flex-shrink-0 relative shadow-[0_4px_12px_rgba(34,197,94,0.2)] select-none group-hover:scale-110 transition-transform duration-300">
                <Check className="w-6 h-6 md:w-7 md:h-7 text-[#166534] stroke-[4.5]" />
              </div>
              <span className="text-sm xs:text-base md:text-lg font-bold text-slate-800 leading-snug">Ter mais segurança ao trocar um componente</span>
            </div>
 
          </div>
        </div>
      </section>

      {/* 7️⃣ BLOCO — TUDO O QUE VOCÊ VAI RECEBER */}
      <section id="deliverables_section" className="bg-[#081a3e] py-10 md:py-16 border-y border-[#06132d]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4 md:mb-6 uppercase font-display px-2">
            VEJA TUDO QUE VOCÊ VAI TER NA TABELA
          </h2>
          
          <div className="mb-8 w-full max-w-[325px] xs:max-w-[420px] sm:max-w-xl md:max-w-2xl lg:max-w-3xl mx-auto relative z-20 px-2">
            <img 
              src="https://i.imgur.com/9eevWtv.png" 
              referrerPolicy="no-referrer" 
              alt="Mockup do Produto Principal" 
              className="w-full h-auto drop-shadow-2xl select-none"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-4.5 xs:p-6 md:p-10 inline-block text-left w-full max-w-2xl mb-8 md:mb-10 relative z-10 select-none text-gray-800">
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4 text-center">
              Acesso Completo à Tabela de Componentes
            </h3>

            <ul className="space-y-3 md:space-y-4 text-sm xs:text-base md:text-lg text-gray-800 font-semibold">
              <li className="flex items-start gap-3"><span>📘</span> <span>Tabela Mestre de Equivalência para Consoles</span></li>
              <li className="flex items-start gap-3"><span>📋</span> <span>Componentes Organizados por Categoria</span></li>
              <li className="flex items-start gap-3"><span>🔄</span> <span>Equivalências Prontas para Consulta</span></li>
              <li className="flex items-start gap-3"><span>🛠️</span> <span>Componentes Utilizados em Reparos Reais</span></li>
              <li className="flex items-start gap-3"><span>📱</span> <span>Planilha Digital Interativa</span></li>
              <li className="flex items-start gap-3"><span>📄</span> <span>Arquivo em PDF</span></li>
              <li className="flex items-start gap-3"><span>⚡</span> <span>Acesso Imediato</span></li>
            </ul>
            <div className="text-center text-blue-700 font-bold text-lg md:text-xl mt-6 md:mt-8 tracking-wider uppercase">E MUITO MAIS…</div>
          </div>

          <div>
            <a 
              href="#oferta" 
              onClick={handleScrollToOferta}
              className="cta-btn inline-block text-white font-bold uppercase py-3.5 px-8 md:py-4 md:px-10 rounded-lg text-base md:text-lg w-full max-w-md mx-auto text-center border-2 border-white/20"
            >
              ACESSAR TABELA AGORA
            </a>
          </div>
        </div>
      </section>

      {/* 8️⃣ BLOCO — BÔNUS (FUNDO AZUL ESCURO) */}
      <section id="bonuses_section" className="bg-[#f0f4f9] py-10 md:py-16 border-y border-blue-100/60 text-slate-900 select-none">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase text-center text-[#081a3e] mb-6 md:mb-12 font-display px-2 leading-snug">
            VOCÊ AINDA RECEBE GRÁTIS HOJE
          </h2>
 
          <div className="space-y-4 md:space-y-6 flex flex-col items-center">
            
            {/* BONUS 1 */}
            <div className="bg-white border border-blue-100/80 shadow-md rounded-3xl p-4.5 xs:p-5 md:p-8 flex flex-col md:flex-row items-center gap-5 md:gap-8 w-full max-w-3xl transition-all duration-300 hover:shadow-lg">
              <div className="w-full md:w-56 flex-shrink-0 flex items-center justify-center">
                <img src="https://i.imgur.com/Vccn9hr.png" referrerPolicy="no-referrer" alt="Bônus 1" className="w-44 xs:w-48 md:w-full h-auto drop-shadow-md select-none animate-bounce-subtle" loading="lazy" decoding="async" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-base xs:text-lg md:text-xl font-black text-blue-700 mb-2 md:mb-3">
                  🎁 BÔNUS #1 — Checklist de Diagnóstico Rápido
                </h3>
                <p className="text-xs xs:text-sm md:text-base text-slate-600 leading-relaxed font-semibold">
                  Um passo a passo simples para ajudar você a verificar components antes da substituição.
                </p>
                <div className="mt-4 flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3 md:gap-4">
                  <div className="bg-blue-50 text-slate-700 text-xs xs:text-sm font-bold py-1.5 px-4 rounded-md border border-blue-100">
                    Valor: <span className="line-through text-slate-400">R$ 27,00</span> <span className="text-emerald-600 font-bold ml-1">GRÁTIS HOJE</span>
                  </div>
                  <div className="text-red-700 text-xs xs:text-sm md:text-base font-black uppercase text-center sm:text-left bg-red-50 py-1.5 px-4.5 rounded-md border border-red-200 shadow-sm leading-snug">
                    BÔNUS INCLUSO APENAS NO<br />PACOTE COMPLETO
                  </div>
                </div>
              </div>
            </div>
 
            {/* BONUS 2 */}
            <div className="bg-white border border-blue-100/80 shadow-md rounded-3xl p-4.5 xs:p-5 md:p-8 flex flex-col md:flex-row items-center gap-5 md:gap-8 w-full max-w-3xl transition-all duration-300 hover:shadow-lg">
              <div className="w-full md:w-56 flex-shrink-0 flex items-center justify-center">
                <img src="https://i.imgur.com/75ExOin.png" referrerPolicy="no-referrer" alt="Bônus 2" className="w-44 xs:w-48 md:w-full h-auto drop-shadow-md select-none animate-bounce-subtle" loading="lazy" decoding="async" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-base xs:text-lg md:text-xl font-black text-blue-700 mb-2 md:mb-3">
                  🎁 BÔNUS #2 — Lista de Fornecedores Confiáveis
                </h3>
                <p className="text-xs xs:text-sm md:text-base text-slate-600 leading-relaxed font-semibold">
                  Receba uma lista com fornecedores para facilitar a compra de componentes e reposição de estoque.
                </p>
                <div className="mt-4 flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3 md:gap-4">
                  <div className="bg-blue-50 text-slate-700 text-xs xs:text-sm font-bold py-1.5 px-4 rounded-md border border-blue-100">
                    Valor: <span className="line-through text-slate-400">R$ 37,00</span> <span className="text-emerald-600 font-bold ml-1">GRÁTIS HOJE</span>
                  </div>
                  <div className="text-red-700 text-xs xs:text-sm md:text-base font-black uppercase text-center sm:text-left bg-red-50 py-1.5 px-4.5 rounded-md border border-red-200 shadow-sm leading-snug">
                    BÔNUS INCLUSO APENAS NO<br />PACOTE COMPLETO
                  </div>
                </div>
              </div>
            </div>
 
            {/* BONUS 3 */}
            <div className="bg-white border border-blue-100/80 shadow-md rounded-3xl p-4.5 xs:p-5 md:p-8 flex flex-col md:flex-row items-center gap-5 md:gap-8 w-full max-w-3xl transition-all duration-300 hover:shadow-lg">
              <div className="w-full md:w-56 flex-shrink-0 flex items-center justify-center">
                <img src="https://i.imgur.com/qgaRgys.png" referrerPolicy="no-referrer" alt="Bônus 3" className="w-44 xs:w-48 md:w-full h-auto drop-shadow-md select-none animate-bounce-subtle" loading="lazy" decoding="async" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-base xs:text-lg md:text-xl font-black text-blue-700 mb-2 md:mb-3">
                  🎁 BÔNUS #3 — Guia de Leitura de Códigos SMD
                </h3>
                <p className="text-xs xs:text-sm md:text-base text-slate-600 leading-relaxed font-semibold">
                  Aprenda a identificar códigos encontrados nos componentes das placas de forma simples e prática.
                </p>
                <div className="mt-4 flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3 md:gap-4">
                  <div className="bg-blue-50 text-slate-700 text-xs xs:text-sm font-bold py-1.5 px-4 rounded-md border border-blue-100">
                    Valor: <span className="line-through text-slate-400">R$ 47,00</span> <span className="text-emerald-600 font-bold ml-1">GRÁTIS HOJE</span>
                  </div>
                  <div className="text-red-700 text-xs xs:text-sm md:text-base font-black uppercase text-center sm:text-left bg-red-50 py-1.5 px-4.5 rounded-md border border-red-200 shadow-sm leading-snug">
                    BÔNUS INCLUSO APENAS NO<br />PACOTE COMPLETO
                  </div>
                </div>
              </div>
            </div>
 
            {/* BONUS 4 */}
            <div className="bg-white border border-blue-100/80 shadow-md rounded-3xl p-4.5 xs:p-5 md:p-8 flex flex-col md:flex-row items-center gap-5 md:gap-8 w-full max-w-3xl transition-all duration-300 hover:shadow-lg">
              <div className="w-full md:w-56 flex-shrink-0 flex items-center justify-center">
                <img src="https://i.imgur.com/PMa6EOi.png" referrerPolicy="no-referrer" alt="Bônus 4" className="w-44 xs:w-48 md:w-full h-auto drop-shadow-md select-none animate-bounce-subtle" loading="lazy" decoding="async" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-base xs:text-lg md:text-xl font-black text-blue-700 mb-2 md:mb-3">
                  🎁 BÔNUS #4 — Grupo Exclusivo de Técnicos no WhatsApp
                </h3>
                <p className="text-xs xs:text-sm md:text-base text-slate-600 leading-relaxed font-semibold">
                  Entre para uma comunidade de técnicos que enfrentam os mesmos desafios que você.
                </p>
                <div className="mt-4 flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3 md:gap-4">
                  <div className="bg-blue-50 text-slate-700 text-xs xs:text-sm font-bold py-1.5 px-4 rounded-md border border-blue-100">
                    Valor: <span className="line-through text-slate-400">R$ 19,90</span> <span className="text-emerald-600 font-bold ml-1">GRÁTIS HOJE</span>
                  </div>
                  <div className="text-red-700 text-xs xs:text-sm md:text-base font-black uppercase text-center sm:text-left bg-red-50 py-1.5 px-4.5 rounded-md border border-red-200 shadow-sm leading-snug">
                    BÔNUS INCLUSO APENAS NO<br />PACOTE COMPLETO
                  </div>
                </div>
              </div>
            </div>
 
          </div>
        </div>
      </section>

      {/* 9️⃣ BLOCO — OFERTA E VALORES (PLANOS) */}
      <section id="oferta" className="bg-[#081a3e] py-10 md:py-16 border-y border-[#06132d]">
        <div className="max-w-5xl mx-auto px-4">
          
          <div className="flex justify-center mb-6">
            <span className="bg-red-650 bg-red-600 text-white font-bold text-xs md:text-sm px-6 py-2 rounded-full uppercase tracking-widest shadow-md animate-pulse border border-red-500">
              OFERTA ACABA EM ALGUNS INSTANTES
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-white mb-6 md:mb-12 uppercase font-display px-2 leading-snug">
            ESCOLHA O MELHOR PACOTE
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-stretch">
            
            {/* PACOTE BÁSICO */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-4.5 xs:p-6 md:p-8 flex flex-col justify-between relative z-0 text-gray-800">
              <div>
                <h3 className="text-lg md:text-2xl font-bold text-center mb-4 md:mb-6 text-gray-900 relative z-10 select-none uppercase">
                  PACOTE BÁSICO
                </h3>
                <div className="w-[220px] xs:w-[260px] sm:w-[290px] md:w-[92%] mx-auto mb-6 md:mb-10 relative z-20">
                  <img src="https://i.imgur.com/aUz49FV.png" referrerPolicy="no-referrer" alt="Mockup Plano Básico" className="w-full h-auto drop-shadow-xl hover:scale-110 transition-transform duration-300 select-none" loading="lazy" decoding="async" />
                </div>
                <ul className="space-y-2.5 md:space-y-3 text-sm md:text-base text-gray-700 mb-6 md:mb-8 relative z-10 text-left font-semibold">
                  <li className="flex items-start gap-2"><span>📘</span> <span>Tabela Mestre de Equivalência para Consoles</span></li>
                  <li className="flex items-start gap-2"><span>📋</span> <span>Componentes Organizados por Categoria</span></li>
                  <li className="flex items-start gap-2"><span>🔄</span> <span>Equivalências Prontas para Consulta</span></li>
                  <li className="flex items-start gap-2"><span>🛠️</span> <span>Componentes Utilizados em Reparos Reais</span></li>
                </ul>
              </div>
              <div className="text-center mt-auto">
                <div className="line-through text-red-500 text-lg md:text-xl mb-1">De R$ 87,00</div>
                <div className="text-2xl md:text-3xl font-bold text-green-600 mb-4 md:mb-6">Por apenas R$ 17,90</div>
                
                <a 
                  href="https://pay.wiapy.com/E11fdkN95w" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="cta-btn inline-block text-white text-center font-bold uppercase py-3.5 px-6 rounded-lg text-base md:text-lg w-full"
                >
                  ADQUIRIR PACOTE BÁSICO
                </a>
                
                <div className="mt-4 md:mt-6 flex flex-col items-center justify-center">
                  <span className="text-sm xs:text-base md:text-lg font-black text-red-600 mb-2 md:mb-3 max-w-sm md:max-w-lg leading-relaxed">
                    Por apenas R$10,00 a mais, receba o plano completo com bônus e planilha digital!
                  </span>
                  <svg className="w-5 h-5 md:w-6 md:h-6 text-red-600 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
                </div>
              </div>
            </div>

            {/* PACOTE COMPLETO */}
            <div className="bg-white border border-gray-200 shadow-2xl rounded-2xl p-4.5 xs:p-6 md:p-8 flex flex-col justify-between featured-card relative md:scale-105 z-10 mt-6 md:mt-0 text-gray-800">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white font-bold py-1.5 px-3 md:px-5 rounded-full text-[10px] xs:text-xs md:text-sm uppercase tracking-wide whitespace-nowrap select-none">
                ⭐ PLANO COMPLETO (MAIS ESCOLHIDO)
              </div>
              <div>
                <h3 className="text-lg md:text-2xl font-bold text-center mb-4 md:mb-5 text-[#2563eb] relative z-10 mt-3 select-none uppercase">
                  PLANO COMPLETO
                </h3>
                <div className="w-[220px] xs:w-[260px] sm:w-[290px] md:w-[92%] mx-auto mb-5 md:mb-7 relative z-20">
                  <img src="https://i.imgur.com/9eevWtv.png" referrerPolicy="no-referrer" alt="Mockup Plano Completo" className="w-full h-auto drop-shadow-xl hover:scale-110 transition-transform duration-300 select-none" loading="lazy" decoding="async" />
                </div>
                <div className="flex justify-center mb-6 md:mb-8 relative z-10 select-none">
                  <span className="bg-green-100 text-green-600 font-bold px-4 py-1.5 rounded-full text-xs md:text-sm text-center border border-green-200">
                    + de 1.294 técnicos escolheram o completo
                  </span>
                </div>
                <ul className="space-y-2.5 md:space-y-3 text-sm md:text-base text-gray-900 font-bold relative z-10 text-left">
                  <li className="flex items-start gap-2"><span>📘</span> <span>Tabela Mestre de Equivalência para Consoles</span></li>
                  <li className="flex items-start gap-2"><span>📋</span> <span>Componentes Organizados por Categoria</span></li>
                  <li className="flex items-start gap-2"><span>🔄</span> <span>Equivalências Prontas para Consulta</span></li>
                  <li className="flex items-start gap-2"><span>🛠️</span> <span>Componentes Utilizados em Reparos Reais</span></li>
                  <li className="flex items-start gap-2"><span>📱</span> <span>Planilha Digital Interativa</span></li>
                  <li className="flex items-start gap-2"><span>📄</span> <span>Arquivo em PDF</span></li>
                  <li className="flex items-start gap-2"><span>⚡</span> <span>Acesso Imediato</span></li>
                </ul>
                <div className="border-t border-gray-200 pt-5 md:pt-6 mb-6 md:mb-8 text-left">
                  <p className="font-bold mb-3 text-sm md:text-base text-gray-900 select-none">🎁 BÔNUS GRATUITOS:</p>
                  <ul className="space-y-1.5 md:space-y-2 text-blue-600 font-bold text-xs md:text-sm">
                    <li>🎁 Checklist de Diagnóstico Rápido</li>
                    <li>🎁 Lista de Fornecedores Confiáveis</li>
                    <li>🎁 Guia de Leitura de Códigos SMD</li>
                    <li>🎁 Grupo Exclusivo de Técnicos no WhatsApp</li>
                  </ul>
                </div>
              </div>
              <div className="text-center mt-auto">
                <div className="bg-yellow-105 text-yellow-800 bg-[#fef9c3] font-bold text-xs md:text-sm py-2 px-4 rounded-lg mb-4 animate-pulse select-none">
                  💥 COMPRE COM VALOR PROMOCIONAL!
                </div>
                <div className="line-through text-red-500 text-lg md:text-xl mb-1">De R$ 157,00</div>
                <div className="text-2xl md:text-3xl font-bold text-green-600 mb-4 md:mb-6">Por apenas R$ 27,90</div>
                
                <a 
                  href="https://pay.wiapy.com/wfo5D8tZN" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-btn inline-block text-white text-center font-bold uppercase py-3.5 px-6 rounded-lg text-base md:text-lg w-full"
                >
                  ADQUIRIR PACOTE COMPLETO
                </a>
              </div>
            </div>

          </div>
          


        </div>
      </section>

      {/* 1️⃣0️⃣ BLOCO — GARANTIA */}
      <section id="guarantee_section" className="bg-[#f0f4f9] text-slate-950 py-10 md:py-20 border-b border-blue-100 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-lg xs:text-xl md:text-3xl font-black mb-3 text-[#081a3e] tracking-tight leading-snug font-display">
            TESTE POR 15 DIAS. SE NÃO GOSTAR, DEVOLVEMOS SEU DINHEIRO.
          </h2>


          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-16 text-left max-w-3xl mx-auto px-4">
            {/* LADO ESQUERDO: SELO DE GARANTIA EM IMAGEM */}
            <div className="flex-shrink-0 text-center">
              <img src="https://i.imgur.com/yj3AdDB.png" referrerPolicy="no-referrer" alt="Garantia" className="w-32 h-32 xs:w-40 xs:h-40 sm:w-44 sm:h-44 md:w-56 md:h-56 mx-auto object-contain select-none" loading="lazy" decoding="async" />
            </div>

            {/* LADO DIREITO: TEXTO DA GARANTIA */}
            <div className="flex-grow text-center md:text-left">
              <h3 className="text-sm xs:text-base md:text-xl font-black text-amber-700 tracking-wide uppercase mb-3.5 leading-tight select-none">
                SEU INVESTIMENTO É 100% GARANTIDO
              </h3>
              <p className="text-sm md:text-lg text-slate-750 leading-relaxed font-semibold">
                Oferecemos 15 dias de garantia total para você testar a nossa Tabela Mestre. Se decidir que ela não ajudou nos seus reparos ou que não serviu para a sua bancada, basta solicitar o reembolso. Devolveremos todo o valor pago sem complicações.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 1️⃣1️⃣ BLOCO — COMO É O ACESSO (PASSO A PASSO) */}
      <section id="access_steps_section" className="bg-[#081a3e] py-12 md:py-16 border-t border-[#06132d] text-white animate-fade-in select-none">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-8 md:mb-12 uppercase font-display px-2 leading-snug">
            VEJA COMO VOCÊ ACESSA
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7 text-left">
            
            {/* Card 1 */}
            <div className="bg-[#051126] border border-blue-900/50 hover:border-blue-500/55 hover:shadow-[0_15px_30px_rgba(56,189,248,0.12)] transition-all duration-300 rounded-3xl p-5.5 xs:p-6 md:p-8 flex flex-row items-start gap-4 md:gap-6 relative group select-none">
              <div className="flex-1">
                <span className="text-[10px] md:text-xs font-black tracking-widest text-[#a3e635] bg-[#a3e635]/10 border border-[#a3e635]/20 px-3 py-1 rounded-full uppercase select-none mb-3.5 inline-block">
                  PASSO 01
                </span>
                <h3 className="text-base md:text-lg lg:text-xl font-bold text-white mb-2 leading-tight">
                  Faça sua compra
                </h3>
                <p className="text-xs xs:text-sm md:text-base text-blue-100 leading-relaxed">
                  Escolha o plano que deseja e finalize o pagamento de forma segura.
                </p>
              </div>
              <div className="flex-shrink-0 self-center md:self-start bg-blue-950/40 p-2 md:p-2.5 rounded-2xl border border-blue-900/30">
                <ShoppingCart3D />
              </div>
            </div>
            
            {/* Card 2 */}
            <div className="bg-[#051126] border border-blue-900/50 hover:border-blue-400/55 hover:shadow-[0_15px_30px_rgba(245,158,11,0.12)] transition-all duration-300 rounded-3xl p-5.5 xs:p-6 md:p-8 flex flex-row items-start gap-4 md:gap-6 relative group select-none">
              <div className="flex-1">
                <span className="text-[10px] md:text-xs font-black tracking-widest text-amber-400 bg-amber-450/10 border border-amber-400/20 px-3 py-1 rounded-full uppercase select-none mb-3.5 inline-block">
                  PASSO 02
                </span>
                <h3 className="text-base md:text-lg lg:text-xl font-bold text-white mb-2 leading-tight">
                  Receba seu acesso
                </h3>
                <p className="text-xs xs:text-sm md:text-base text-blue-100 leading-relaxed">
                  Após a confirmação do pagamento, o acesso é liberado automaticamente.
                </p>
              </div>
              <div className="flex-shrink-0 self-center md:self-start bg-blue-950/40 p-2 md:p-2.5 rounded-2xl border border-blue-900/30">
                <EnvelopeAccess3D />
              </div>
            </div>
            
            {/* Card 3 */}
            <div className="bg-[#051126] border border-blue-900/50 hover:border-orange-500/55 hover:shadow-[0_15px_30px_rgba(249,115,22,0.12)] transition-all duration-300 rounded-3xl p-5.5 xs:p-6 md:p-8 flex flex-row items-start gap-4 md:gap-6 relative group select-none">
              <div className="flex-1">
                <span className="text-[10px] md:text-xs font-black tracking-widest text-orange-400 bg-orange-450/10 border border-orange-400/20 px-3 py-1 rounded-full uppercase select-none mb-3.5 inline-block">
                  PASSO 03
                </span>
                <h3 className="text-base md:text-lg lg:text-xl font-bold text-white mb-2 leading-tight">
                  Abra a Tabela Mestre
                </h3>
                <p className="text-xs xs:text-sm md:text-base text-blue-100 leading-relaxed">
                  Acesse o PDF e a Planilha Digital diretamente pelo seu celular ou computador.
                </p>
              </div>
              <div className="flex-shrink-0 self-center md:self-start bg-blue-950/40 p-2 md:p-2.5 rounded-2xl border border-blue-900/30">
                <FolderPDF3D />
              </div>
            </div>
            
            {/* Card 4 */}
            <div className="bg-[#051126] border border-blue-900/50 hover:border-green-500/55 hover:shadow-[0_15px_30px_rgba(163,230,53,0.12)] transition-all duration-300 rounded-3xl p-5.5 xs:p-6 md:p-8 flex flex-row items-start gap-4 md:gap-6 relative group select-none">
              <div className="flex-1">
                <span className="text-[10px] md:text-xs font-black tracking-widest text-[#a3e635] bg-[#a3e635]/10 border border-[#a3e635]/20 px-3 py-1 rounded-full uppercase select-none mb-3.5 inline-block">
                  PASSO 04
                </span>
                <h3 className="text-base md:text-lg lg:text-xl font-bold text-white mb-2 leading-tight">
                  Consulte sempre que precisar
                </h3>
                <p className="text-xs xs:text-sm md:text-base text-blue-100 leading-relaxed">
                  Procure o componente, encontre a equivalência e continue o reparo.
                </p>
              </div>
              <div className="flex-shrink-0 self-center md:self-start bg-blue-950/40 p-2 md:p-2.5 rounded-2xl border border-blue-900/30">
                <MagnifyingConsole3D />
              </div>
            </div>

          </div>

          <div className="mt-8 md:mt-10">
            <a 
              href="#oferta" 
              onClick={handleScrollToOferta}
              className="cta-btn inline-block text-white font-bold uppercase py-3.5 px-8 md:py-4 md:px-10 rounded-lg text-base md:text-lg w-full max-w-sm mx-auto text-center cursor-pointer"
            >
              ACESSAR TABELA AGORA
            </a>
          </div>
        </div>
      </section>

      {/* 1️⃣2️⃣ BLOCO — PERGUNTAS FREQUENTES (FAQ) */}
      <section id="faq_section" className="bg-[#f0f4f9] border-y border-blue-100 py-10 md:py-16 text-slate-900 text-left animate-fade-in select-none">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-[#081a3e] mb-6 md:mb-10 uppercase font-display px-2 leading-snug">
            FAQ
          </h2>
          
          <div className="space-y-3">
            
            {/* FAQ 1 */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden text-gray-800">
              <button 
                onClick={() => toggleFaq(0)}
                className="w-full text-left px-4 py-3.5 md:px-6 md:py-5 font-bold text-xs xs:text-sm md:text-base text-gray-900 flex justify-between items-center focus:outline-none cursor-pointer"
              >
                <span>❓ 1. Para quais consoles a tabela serve?</span>
                <span 
                  className="text-base md:text-xl text-[#2563eb] transition-transform duration-300"
                  style={{ transform: openFaqIndex === 0 ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  +
                </span>
              </button>
              {openFaqIndex === 0 && (
                <div className="px-4 md:px-6 pb-4 md:pb-5 text-xs xs:text-sm md:text-base text-gray-750 border-t border-gray-100 pt-3 leading-relaxed">
                  A tabela possui equivalências para consoles das principais marcas: Playstation, Xbox e Nintendo.
                </div>
              )}
            </div>

            {/* FAQ 2 */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden text-gray-800">
              <button 
                onClick={() => toggleFaq(1)}
                className="w-full text-left px-4 py-3.5 md:px-6 md:py-5 font-bold text-xs xs:text-sm md:text-base text-gray-900 flex justify-between items-center focus:outline-none cursor-pointer"
              >
                <span>❓ 2. Como vou receber o material?</span>
                <span 
                  className="text-base md:text-xl text-[#2563eb] transition-transform duration-300"
                  style={{ transform: openFaqIndex === 1 ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  +
                </span>
              </button>
              {openFaqIndex === 1 && (
                <div className="px-4 md:px-6 pb-4 md:pb-5 text-xs xs:text-sm md:text-base text-gray-755 border-t border-gray-100 pt-3 leading-relaxed">
                  Após a confirmação do pagamento, você recebe acesso imediato ao conteúdo digital no seu e-mail cadastrado.
                </div>
              )}
            </div>

            {/* FAQ 3 */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden text-gray-800">
              <button 
                onClick={() => toggleFaq(2)}
                className="w-full text-left px-4 py-3.5 md:px-6 md:py-5 font-bold text-xs xs:text-sm md:text-base text-gray-900 flex justify-between items-center focus:outline-none cursor-pointer"
              >
                <span>❓ 3. O material é em PDF?</span>
                <span 
                  className="text-base md:text-xl text-[#2563eb] transition-transform duration-300"
                  style={{ transform: openFaqIndex === 2 ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  +
                </span>
              </button>
              {openFaqIndex === 2 && (
                <div className="px-4 md:px-6 pb-4 md:pb-5 text-xs xs:text-sm md:text-base text-gray-755 border-t border-gray-100 pt-3 leading-relaxed">
                  Sim. Você recebe o material em PDF e também uma Planilha Digital para facilitar as consultas rápidas e ordenações.
                </div>
              )}
            </div>

            {/* FAQ 4 */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden text-gray-800">
              <button 
                onClick={() => toggleFaq(3)}
                className="w-full text-left px-4 py-3.5 md:px-6 md:py-5 font-bold text-xs xs:text-sm md:text-base text-gray-900 flex justify-between items-center focus:outline-none cursor-pointer"
              >
                <span>❓ 4. Posso acessar pelo celular?</span>
                <span 
                  className="text-base md:text-xl text-[#2563eb] transition-transform duration-300"
                  style={{ transform: openFaqIndex === 3 ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  +
                </span>
              </button>
              {openFaqIndex === 3 && (
                <div className="px-4 md:px-6 pb-4 md:pb-5 text-xs xs:text-sm md:text-base text-gray-755 border-t border-gray-100 pt-3 leading-relaxed">
                  Sim. Você pode acessar pelo celular, computador, notebook ou tablet.
                </div>
              )}
            </div>

            {/* FAQ 5 */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden text-gray-800">
              <button 
                onClick={() => toggleFaq(4)}
                className="w-full text-left px-4 py-3.5 md:px-6 md:py-5 font-bold text-xs xs:text-sm md:text-base text-gray-900 flex justify-between items-center focus:outline-none cursor-pointer"
              >
                <span>❓ 5. As equivalências são reais?</span>
                <span 
                  className="text-base md:text-xl text-[#2563eb] transition-transform duration-300"
                  style={{ transform: openFaqIndex === 4 ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  +
                </span>
              </button>
              {openFaqIndex === 4 && (
                <div className="px-4 md:px-6 pb-4 md:pb-5 text-xs xs:text-sm md:text-base text-gray-755 border-t border-gray-100 pt-3 leading-relaxed">
                  Sim. As equivalências foram cuidadosamente catalogadas e baseadas em componentes aprovados e testados em reparos reais de assistência.
                </div>
              )}
            </div>

            {/* FAQ 6 */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden text-gray-800">
              <button 
                onClick={() => toggleFaq(5)}
                className="w-full text-left px-4 py-3.5 md:px-6 md:py-5 font-bold text-xs xs:text-sm md:text-base text-gray-900 flex justify-between items-center focus:outline-none cursor-pointer"
              >
                <span>❓ 6. Preciso pagar mensalidade?</span>
                <span 
                  className="text-base md:text-xl text-[#2563eb] transition-transform duration-300"
                  style={{ transform: openFaqIndex === 5 ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  +
                </span>
              </button>
              {openFaqIndex === 5 && (
                <div className="px-4 md:px-6 pb-4 md:pb-5 text-xs xs:text-sm md:text-base text-gray-755 border-t border-gray-100 pt-3 leading-relaxed">
                  Não. O pagamento é único e o acesso à sua versão adquirida é vitalício.
                </div>
              )}
            </div>

            {/* FAQ 7 */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden text-gray-800">
              <button 
                onClick={() => toggleFaq(6)}
                className="w-full text-left px-4 py-3.5 md:px-6 md:py-5 font-bold text-xs xs:text-sm md:text-base text-gray-900 flex justify-between items-center focus:outline-none cursor-pointer"
              >
                <span>❓ 7. Sou iniciante. Posso usar a tabela?</span>
                <span 
                  className="text-base md:text-xl text-[#2563eb] transition-transform duration-300"
                  style={{ transform: openFaqIndex === 6 ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  +
                </span>
              </button>
              {openFaqIndex === 6 && (
                <div className="px-4 md:px-6 pb-4 md:pb-5 text-xs xs:text-sm md:text-base text-gray-755 border-t border-gray-100 pt-3 leading-relaxed">
                  Sim. A tabela foi estruturada de forma muito visual e organizada para facilitar a consulta tanto para iniciantes de manutenção quanto para técnicos experientes.
                </div>
              )}
            </div>

            {/* FAQ 8 */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden text-gray-800">
              <button 
                onClick={() => toggleFaq(7)}
                className="w-full text-left px-4 py-3.5 md:px-6 md:py-5 font-bold text-xs xs:text-sm md:text-base text-gray-900 flex justify-between items-center focus:outline-none cursor-pointer"
              >
                <span>❓ 8. E se eu não gostar do material?</span>
                <span 
                  className="text-base md:text-xl text-[#2563eb] transition-transform duration-300"
                  style={{ transform: openFaqIndex === 7 ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  +
                </span>
              </button>
              {openFaqIndex === 7 && (
                <div className="px-4 md:px-6 pb-4 md:pb-5 text-xs xs:text-sm md:text-base text-gray-755 border-t border-gray-100 pt-3 leading-relaxed">
                  Você tem 15 dias de garantia incondicional de reembolso completo. Se por qualquer motivo não ficar totalmente satisfeito, basta solicitar o estorno do valor pago.
                </div>
              )}
            </div>

            {/* FAQ 9 */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden text-gray-800">
              <button 
                onClick={() => toggleFaq(8)}
                className="w-full text-left px-4 py-3.5 md:px-6 md:py-5 font-bold text-xs xs:text-sm md:text-base text-gray-900 flex justify-between items-center focus:outline-none cursor-pointer"
              >
                <span>❓ 9. Quando recebo os bônus?</span>
                <span 
                  className="text-base md:text-xl text-[#2563eb] transition-transform duration-300"
                  style={{ transform: openFaqIndex === 8 ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  +
                </span>
              </button>
              {openFaqIndex === 8 && (
                <div className="px-4 md:px-6 pb-4 md:pb-5 text-xs xs:text-sm md:text-base text-gray-755 border-t border-gray-100 pt-3 leading-relaxed">
                  Os bônus são liberados automaticamente junto com seu acesso se você escolher o Plano Completo.
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* 1️⃣3️⃣ BLOCO — RODAPÉ */}
      <footer id="sales_footer" className="bg-gray-900 pt-12 pb-8 text-center text-gray-400">
        <div className="max-w-4xl mx-auto px-4 text-left md:text-center">
          <p className="text-sm md:text-base text-gray-350 mb-6 max-w-3xl mx-auto selection:bg-[#a3e635]">
            Material digital desenvolvido para auxiliar técnicos e profissionais que trabalham com manutenção de consoles. Dúvidas ou suporte? Entre em contato através dos canais informados após a compra.
          </p>
          <div className="text-xs text-gray-550 leading-relaxed max-w-3xl mx-auto border-t border-gray-800 pt-6 font-semibold">
            Todos os direitos sobre a obra "Tabela Mestre de Equivalência para Consoles" são reservados à Tabela Mestre de Equivalência para Consoles, nos termos da Lei nº 9.610/98 (Lei de Direitos Autorais).
            A reprodução não autorizada desta publicação, no todo ou em parte, por quaisquer meios, constitui violação dos direitos autorais (Art. 184 do Código Penal e Lei 9.610/98), sujeitando os infratores às sanções civis e criminais previstas na legislação aplicável.
            <br />
            <span className="block mt-4 text-center font-bold text-gray-500">© Todos os direitos reservados.</span>
          </div>
        </div>
      </footer>

      {/* NOTIFICAÇÃO DE VENDAS POPUP (SLIDE IN / OUT ANIMADO COM REACT STATE) */}
      <div 
        id="sales-notification text-left" 
        className="fixed top-20 left-4 md:top-6 md:left-6 z-50 transform transition-all duration-500 ease-in-out bg-white border-l-4 border-green-500 shadow-2xl rounded-r-xl rounded-l-sm p-3 md:p-4 flex items-center gap-3 md:gap-4 w-64 md:w-80 max-w-[calc(100vw-2rem)] pointer-events-none text-gray-800"
        style={{
          transform: showNotification ? "translateX(0)" : "translateX(-150%)",
          opacity: showNotification ? 1 : 0
        }}
      >
        <div className="flex-shrink-0 w-8 h-8 md:w-12 md:h-12 bg-green-100 rounded-full flex items-center justify-center select-none">
          <svg className="w-5 h-5 md:w-7 md:h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        
        <div className="flex-1 min-w-0 text-left">
          <p className="text-xs md:text-sm font-bold text-gray-900 truncate">
            <span>{currentBuyer.name}</span> 
            <span className="text-[10px] md:text-xs font-normal text-gray-500 ml-1">{currentBuyer.city}</span>
          </p>
          <p className="text-[11px] md:text-xs text-gray-700 truncate mt-0.5">
            comprou o <span className="font-bold text-[#2563eb]">{currentBuyer.plan}</span>
          </p>
          <p className="text-[9px] md:text-[10px] text-gray-400 mt-1 flex items-center gap-1 md:gap-1.5 font-bold tracking-wide select-none">
            <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span>{buyerTime}</span>
          </p>
        </div>
      </div>

    </div>
  );
}
