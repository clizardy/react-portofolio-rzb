import { useState, useEffect, useCallback, lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import { AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import ReactGA from "react-ga4";
import React from "react";
import { Analytics } from "@vercel/analytics/react";
import { MusicProvider } from "./components/MusicContext";

// IMPORT KOMPONEN INTI (LANGSUNG DIMUAT DI AWAL)
import CustomCursor from "./components/CustomCursor";
import BackToTop from "./components/BackToTop";
import ScrollProgress from "./components/ScrollProgress";
import Preloader from "./components/LoadingScreen";
import SidebarMenu from "./components/SidebarMenu";
import WelcomeScreen from "./components/WelcomeScreen";
import ParticleBackground from "./components/ParticleBackground";
import Navbar from "./components/Navbar";
import CommandPalette from "./components/CommandPalette";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import MagicCard from "./components/MagicCard";
import Terminal from "./components/Terminal";
import SecretManager from "./components/SecretManager";
import TimeThemeNotification from "./components/TimeThemeNotification";
import ThemeBuilder from "./components/ThemeBuilder";
import BottomDock from "./components/BottomDock";
import TheBeminorToast from "./components/TheBeminorToast";
import SajivaPromoWidget from "./components/SajivaPromoWidget";

// IMPORT LAZY (BARU DIUNDUH SAAT DIBUTUHKAN)
const Footer = lazy(() => import("./components/Footer"));
const GiscusComments = lazy(() => import("./components/GiscusComments"));
const SpotifyCard = lazy(() => import("./components/SpotifyCard"));
const YouTubeCard = lazy(() => import("./components/YouTubeCard"));
const AiArtCard = lazy(() => import("./components/AiArtCard"));
const TikTokLiveBadge = lazy(() => import("./components/TikTokLiveBadge"));

const About = lazy(() => import("./components/About"));
const Skills = lazy(() => import("./components/Skills"));
const Education = lazy(() => import("./components/Education"));
const Projects = lazy(() => import("./components/projects/Projects"));
const Services = lazy(() => import("./components/Services"));
const Organization = lazy(() => import("./components/projects/Organization"));
const Dedication = lazy(() => import("./components/Dedication"));
const Testimonials = lazy(() => import("./components/projects/Testimonials"));
const Contact = lazy(() => import("./components/Contact"));
const Portfolio = lazy(() => import("./components/ServiceShowcase"));
const Certificates = lazy(() => import("./components/Certificates"));
const Workflow = lazy(() => import("./components/Workflow"));
const Stats = lazy(() => import("./components/Stats"));
const Gear = lazy(() => import("./components/Gear"));
const Pricing = lazy(() => import("./components/Pricing"));
const FaqSidebar = lazy(() => import("./components/FaqSidebar"));
const BookingModal = lazy(() => import("./components/BookingModal"));
const ProjectInquiryForm = lazy(() => import("./components/ProjectInquiryForm"));
const JobNotesModal = lazy(() => import("./components/JobNotesModal"));
const ProjectCalculator = lazy(() => import("./components/ProjectCalculator"));
const ShareModal = lazy(() => import("./components/ShareModal"));
const DroneGame = lazy(() => import("./components/DroneGame"));
const GlimpseOfMe = lazy(() => import("./components/GlimpseOfMe"));
const MusicPlayerWidget = lazy(() => import("./components/MusicPlayerWidget"));
const LifeArchivePipeline = lazy(() => import("./components/LifeArchivePipeline"));
const PersonalDataVault = lazy(() => import("./components/PersonalDataVault"));
const CameraOverlay = lazy(() => import("./components/CameraOverlay"));
const TimelineGallery = lazy(() => import("./components/TimelineGallery"));
const StopMotionScene = lazy(() => import("./components/StopMotionScene"));

// IMPORT LAZY HALAMAN ROUTE SEKUNDER
const Invoice = lazy(() => import("./components/Invoice"));
const NotFound = lazy(() => import("./components/NotFound"));
const ProjectTracker = lazy(() => import("./components/ProjectTracker"));
const Quotation = lazy(() => import("./components/Quotation"));
const SimpleContract = lazy(() => import("./components/SimpleContract"));
const Receipt = lazy(() => import("./components/Receipt"));
const ClientDelivery = lazy(() => import("./components/ClientDelivery"));
const TestimonialForm = lazy(() => import("./components/TestimonialForm"));

// Sesuai dengan nama file: memories (1).webp sampai memories (100).webp
const stopMotionImages = Array.from({ length: 100 }, (_, index) => ({
  url: `/assets/timeline/memories (${index + 1}).webp`,
}));

// --- KOMPONEN HALAMAN UTAMA (PORTFOLIO) ---
const PortfolioContent = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [isWorkflowOpen, setIsWorkflowOpen] = useState(false);
  const [isGearOpen, setIsGearOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  const [isFaqOpen, setIsFaqOpen] = useState(false);
  const [isLifeArchiveOpen, setIsLifeArchiveOpen] = useState(false);
  const [isPersonalDataVaultOpen, setIsPersonalDataVaultOpen] = useState(false);
  const [isJobNotesOpen, setIsJobNotesOpen] = useState(false);
  const [isSidebarMenuOpen, setIsSidebarMenuOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [isProjectCalculatorOpen, setIsProjectCalculatorOpen] = useState(false);
  const [showTheBeminorToast, setShowTheBeminorToast] = useState(false);
  const [isLandModalOpen, setIsLandModalOpen] = useState(false);

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [lang, setLang] = useState("en");
  const [isLoading, setIsLoading] = useState(true);
  const [isCameraActive, setIsCameraActive] = useState(false);

  useEffect(() => {
    const shouldLockScroll =
      isSidebarMenuOpen ||
      isBookingOpen ||
      isInquiryOpen ||
      isPricingOpen ||
      isFaqOpen ||
      isJobNotesOpen ||
      isGearOpen ||
      isWorkflowOpen ||
      isPersonalDataVaultOpen;

    if (shouldLockScroll) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      if (window.lenis) window.lenis.start();
    };
  }, [
    isSidebarMenuOpen,
    isBookingOpen,
    isInquiryOpen,
    isPricingOpen,
    isFaqOpen,
    isJobNotesOpen,
    isGearOpen,
    isWorkflowOpen,
    isPersonalDataVaultOpen,
  ]);

  const GA_MEASUREMENT_ID = "G-N4E8H7CL0G";

  useEffect(() => {
    if (showWelcome) {
      document.body.style.overflow = "hidden";
      if (window.lenis) window.lenis.stop();
    } else {
      document.body.style.overflow = "";
      if (window.lenis) window.lenis.start();
    }

    return () => {
      document.body.style.overflow = "";
      if (window.lenis) window.lenis.start();
    };
  }, [showWelcome]);

  // Timer TheBeminorToast baru mulai setelah user keluar dari WelcomeScreen
  useEffect(() => {
    if (showWelcome) return;

    const timer = setTimeout(() => {
      setShowTheBeminorToast(true);
    }, 3500);

    const autoClose = setTimeout(() => {
      setShowTheBeminorToast(false);
    }, 25000);

    return () => {
      clearTimeout(timer);
      clearTimeout(autoClose);
    };
  }, [showWelcome]);

  useEffect(() => {
    let isScrolling;
    const handleScroll = () => {
      document.body.classList.add("is-scrolling");
      window.clearTimeout(isScrolling);
      isScrolling = setTimeout(() => {
        document.body.classList.remove("is-scrolling");
      }, 150);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (GA_MEASUREMENT_ID !== "G-N4E8H7CL0G") {
        ReactGA.initialize(GA_MEASUREMENT_ID);
        ReactGA.send({ hitType: "pageview", page: window.location.pathname });
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    const metaThemeColor = document.querySelector("meta[name='theme-color']");

    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);

    if (metaThemeColor) {
      const color = theme === "dark" ? "#06b6d4" : "#fafafa";
      metaThemeColor.setAttribute("content", color);
    }
  }, [theme]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      touchMultiplier: 2,
    });

    window.lenis = lenis;

    if (isLoading) lenis.stop();
    else lenis.start();

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      delete window.lenis;
    };
  }, [isLoading]);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";

    toast.success(
      newTheme === "dark" ? "Dark Mode Activated" : "Light Mode Activated",
      {
        icon: newTheme === "dark" ? "🌙" : "☀️",
        id: "theme-toast",
      }
    );

    if (!document.startViewTransition) {
      setTheme(newTheme);
      return;
    }
    document.startViewTransition(() => {
      setTheme(newTheme);
      const root = window.document.documentElement;
      if (newTheme === "dark") {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    });
  };

  const toggleLanguage = () => {
    setLang((prevLang) => {
      const newLang = prevLang === "en" ? "id" : "en";

      toast.success(
        newLang === "id" ? "Bahasa Indonesia" : "English Language",
        {
          icon: "🌐",
          id: "lang-toast",
        }
      );

      return newLang;
    });
  };

    const handleLoadComplete = useCallback(() => {
    setIsLoading(false);
    }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style>{`
        .text-accent, .text-cyan-400, .text-blue-500 { color: rgb(var(--accent-color)) !important; }
        .bg-cyan-500, .bg-cyan-600 { background-color: rgb(var(--accent-color)) !important; }
        .border-cyan-500 { border-color: rgb(var(--accent-color)) !important; }
        
        .group:hover .magic-card-border {
          border-color: rgba(var(--accent-color), 0.5) !important;
        }
        ::view-transition-old(root),
        ::view-transition-new(root) {
          animation-duration: 1.2s;
          animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
          mix-blend-mode: normal;
        }
        ::view-transition-old(root) {
          z-index: 1;
          animation-name: slowBlurOut;
        }
        ::view-transition-new(root) {
          z-index: 2;
          animation-name: cinematicSlash;
        }
        @keyframes cinematicSlash {
          0% {
            clip-path: polygon(-50% 0%, -10% 0%, -30% 100%, -70% 100%, 40% 0%, 40% 0%, 20% 100%, 20% 100%, 110% 0%, 150% 0%, 130% 100%, 90% 100%);
            filter: blur(15px) brightness(1.2);
            transform: scale(1.05);
          }
          50% { filter: blur(5px) brightness(1.1); }
          100% {
            clip-path: polygon(-20% 0%, 70% 0%, 50% 100%, -40% 100%, 30% 0%, 110% 0%, 90% 100%, 10% 100%, 80% 0%, 150% 0%, 130% 100%, 60% 100%);
            filter: blur(0px) brightness(1);
            transform: scale(1);
          }
        }
        @keyframes slowBlurOut {
          0% { opacity: 1; filter: blur(0px); }
          100% { opacity: 0; filter: blur(20px); transform: scale(0.95); }
        }
      `}</style>

      <div>
        <Analytics />
      </div>

      <ThemeBuilder />

      <AnimatePresence mode="wait">
        {isLoading ? (
            <Preloader key="preloader" onComplete={handleLoadComplete} />
        ) : (
            showWelcome && (
            <WelcomeScreen
                key="welcome-screen"
                onEnter={() => setShowWelcome(false)}
                lang={lang}
            />
            )
        )}
        </AnimatePresence>

      <CommandPalette
        theme={theme}
        toggleTheme={toggleTheme}
        lang={lang}
        toggleLanguage={toggleLanguage}
      />

      {/* CONTAINER UTAMA */}
      <div
        className={`antialiased transition-colors duration-300 min-h-screen bg-black 
        ${
          theme === "dark"
            ? "text-neutral-100 selection:bg-cyan-500 selection:text-white"
            : "text-neutral-900 selection:bg-amber-500 selection:text-white"
        }`}
      >
        {/* 1. LOBBY / WELCOME SCREEN */}
        <AnimatePresence mode="wait">
          {showWelcome && (
            <WelcomeScreen
              key="welcome-screen"
              onEnter={() => setShowWelcome(false)}
              lang={lang}
            />
          )}
        </AnimatePresence>

        {/* 2. HALAMAN UTAMA (BARU DI-RENDER SETELAH KLIK ENTER SITE) */}
        {!showWelcome && (
          <>
            {showTheBeminorToast && (
              <TheBeminorToast
                isReady={!showWelcome}
                lang={lang}
                onClose={() => setShowTheBeminorToast(false)}
              />
            )}

            <Terminal />
            <TimeThemeNotification theme={theme} />
            <ScrollProgress />
            <CustomCursor theme={theme} />
            <SidebarMenu
              lang={lang}
              isOpen={isSidebarMenuOpen}
              onClose={() => setIsSidebarMenuOpen(false)}
              onOpenFaq={() => setIsFaqOpen(true)}
              onOpenBooking={() => setIsBookingOpen(true)}
              onOpenInquiry={() => setIsInquiryOpen(true)}
              onOpenJobNotes={() => setIsJobNotesOpen(true)}
              onOpenLifeArchive={() => setIsLifeArchiveOpen(true)}
              onOpenPersonalDataVault={() => setIsPersonalDataVaultOpen(true)}
            />

            {/* HERO SECTION WRAPPER */}
            <div className="relative z-0 bg-neutral-100 dark:bg-sky-950 shadow-2xl overflow-hidden pb-28 md:pb-40 transition-colors duration-500">
              {/* 1. BACKGROUND GRADIENTS (Layer Paling Bawah) */}
              <div className="absolute inset-0 -z-10 h-full w-full pointer-events-none transition-opacity duration-500">
                <div className="absolute inset-0 h-full w-full hidden dark:block bg-slate-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.2),rgba(255,255,255,0))]"></div>
                <div className="absolute inset-0 h-full w-full block dark:hidden bg-indigo-100 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,255,255,0.8),rgba(255,255,255,0))]"></div>
              </div>

              <ParticleBackground theme={theme} />

              <div className="relative z-10">
                <div id="hero" className="container mx-auto px-4 md:px-8">
                  <Navbar
                    toggleTheme={toggleTheme}
                    theme={theme}
                    toggleLanguage={toggleLanguage}
                    lang={lang}
                    onOpenCamera={() => setIsCameraActive(true)}
                  />

                  <Hero lang={lang} isReady={!showWelcome} />

                  {/* FLOATING STICKY WIDGET */}
                  <div className="fixed bottom-6 left-6 z-[9999]">
                    <SajivaPromoWidget
                      lang={lang}
                      theme={theme}
                      onOpenDetails={() => setIsLandModalOpen(true)}
                    />
                  </div>

                  {/* MODAL DETAIL */}
                  <Suspense fallback={null}>
                    <PersonalDataVault
                      isOpen={isLandModalOpen}
                      onClose={() => setIsLandModalOpen(false)}
                    />
                  </Suspense>
                  <SecretManager />
                </div>

                {/* MARQUEE */}
                <div className="w-full">
                  <Marquee />
                </div>

                <Suspense
                  fallback={
                    <div
                      className="min-h-[140px] md:min-h-[180px]"
                      aria-hidden="true"
                    />
                  }
                >
                  <Stats />
                </Suspense>

                <div className="w-full">
                  <Suspense
                    fallback={
                      <div className="min-h-[520px] flex items-center justify-center text-neutral-500 text-sm">
                        Loading About...
                      </div>
                    }
                  >
                    <div id="about" className="render-lazy">
                      <About lang={lang} />
                    </div>
                  </Suspense>
                </div>

                <div className="container mx-auto px-4 md:px-8 pb-8 relative">
                  <Suspense
                    fallback={
                      <div className="min-h-[420px] flex items-center justify-center text-neutral-500 text-sm">
                        Loading Skills...
                      </div>
                    }
                  >
                    <div id="skills">
                      <Skills lang={lang} />
                    </div>
                  </Suspense>
                </div>

                <div className="w-full">
                  <Suspense
                    fallback={
                      <div className="min-h-[450px] flex items-center justify-center text-neutral-500 text-sm">
                        Loading Education...
                      </div>
                    }
                  >
                    <div id="education" className="render-lazy">
                      <Education lang={lang} />
                    </div>
                  </Suspense>
                </div>

                <Suspense
                  fallback={
                    <div className="min-h-[450px] flex items-center justify-center text-neutral-500 text-sm">
                      Loading Certificates...
                    </div>
                  }
                >
                  <div id="certificates" className="render-lazy">
                    <Certificates lang={lang} />
                  </div>
                </Suspense>

                <div className="container mx-auto px-4 md:px-8 pb-6 relative">
                  <Suspense
                    fallback={
                      <div className="min-h-[700px] flex items-center justify-center text-neutral-500 text-sm">
                        Loading Projects...
                      </div>
                    }
                  >
                    <div id="projects">
                      <Projects lang={lang} />
                    </div>
                  </Suspense>
                </div>

                <div className="w-full">
                  <Suspense
                    fallback={
                      <div className="min-h-[550px] flex items-center justify-center text-neutral-500 text-sm">
                        Loading Services...
                      </div>
                    }
                  >
                    <div id="services" className="render-lazy">
                      <Services
                        lang={lang}
                        onOpenPricing={() => setIsPricingOpen(true)}
                        onOpenGear={() => setIsGearOpen(true)}
                        onOpenWorkflow={() => setIsWorkflowOpen(true)}
                        onOpenProjectCalculator={() =>
                          setIsProjectCalculatorOpen(true)
                        }
                        onOpenInquiry={() => setIsInquiryOpen(true)}
                        onOpenBooking={() => setIsBookingOpen(true)}
                      />
                    </div>
                  </Suspense>
                </div>

                <div className="container mx-auto px-4 md:px-8 pb-6 relative">
                  <Suspense
                    fallback={
                      <div className="min-h-[500px] flex items-center justify-center text-neutral-500 text-sm">
                        Loading Organization...
                      </div>
                    }
                  >
                    <div id="organization">
                      <Organization lang={lang} />
                    </div>
                  </Suspense>
                </div>

                <div className="container mx-auto px-4 md:px-8 relative">
                  <Suspense
                    fallback={
                      <div className="min-h-[400px] flex items-center justify-center text-neutral-500 text-sm">
                        Loading Testimonials...
                      </div>
                    }
                  >
                    <div id="testimonials" className="render-lazy">
                      <Testimonials lang={lang} />
                    </div>
                  </Suspense>
                </div>

                <Suspense
                  fallback={
                    <div className="min-h-[550px] flex items-center justify-center text-neutral-500 text-sm">
                      Loading Portfolio...
                    </div>
                  }
                >
                  <div
                    id="portfolio"
                    className="render-lazy w-full overflow-hidden"
                  >
                    <Portfolio
                      lang={lang}
                      onBook={() => setIsInquiryOpen(true)}
                    />
                  </div>
                </Suspense>

                <div className="container mx-auto px-4 md:px-8 relative">
                  <Suspense
                    fallback={
                      <div className="min-h-[500px] flex items-center justify-center text-neutral-500 text-sm">
                        Loading Gallery...
                      </div>
                    }
                  >
                    <div id="timeline" className="render-lazy">
                      <TimelineGallery lang={lang} />
                    </div>
                  </Suspense>

                  {/* BAGIAN STOP MOTION */}
                  <Suspense
                    fallback={
                      <div className="h-[400px] bg-neutral-900/50 animate-pulse rounded-2xl flex items-center justify-center text-white/20">
                        Preparing Scene...
                      </div>
                    }
                  >
                    {stopMotionImages.length > 0 ? (
                      <StopMotionScene
                        lang={lang}
                        images={stopMotionImages}
                        overlayText={lang === "id" ? "Kenangan" : "Memories"}
                      />
                    ) : (
                      <div className="h-20 flex items-center justify-center text-white/20 italic">
                        No images found in gallery folder.
                      </div>
                    )}
                  </Suspense>
                </div>

                <div className="w-full">
                  <Suspense
                    fallback={
                      <div className="min-h-[350px] flex items-center justify-center text-neutral-500 text-sm">
                        Loading Dedication...
                      </div>
                    }
                  >
                    <div id="dedication">
                      <Dedication lang={lang} />
                    </div>
                  </Suspense>
                </div>

                <div className="w-full">
                  <Suspense
                    fallback={
                      <div className="min-h-[350px] flex items-center justify-center text-neutral-500 text-sm">
                        Loading Glimpse of Me...
                      </div>
                    }
                  >
                    <div id="glimpse">
                      <GlimpseOfMe lang={lang} />
                    </div>
                  </Suspense>
                </div>
              </div>
            </div>

            {/* 4. FOOTER SECTION */}
            <div className="relative z-10 w-full bg-black/80 flex flex-col items-center justify-center bg-[linear-gradient(to_right,#ffffff10_1px,transparent_2px),linear-gradient(to_bottom,#ffffff10_1px,transparent_2px)] bg-[size:24px_24px]">
              <div
                id="contact"
                className="absolute top-[-80px] left-0 w-full h-10 pointer-events-none"
              ></div>

              <div className="w-full md:pt-8 pt-0 px-4 md:px-0 z-10 container mx-auto mb-10">
                <Suspense
                  fallback={
                    <div className="min-h-[350px] flex items-center justify-center text-neutral-500 text-sm">
                      Loading Contact...
                    </div>
                  }
                >
                  <MagicCard>
                    <Contact lang={lang} />
                  </MagicCard>
                </Suspense>
              </div>

              <div className="w-full container mx-auto px-4 md:px-8 z-10 mb-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 flex flex-col">
                    <div className="p-6 md:p-8 rounded-3xl bg-white/5 border border-white/30 backdrop-blur-sm h-full shadow-lg">
                      <h3 className="text-xl font-bold mb-6 text-neutral-200 flex items-center gap-2">
                        <span className="text-accent">#</span>
                        {lang === "id" ? "Diskusi & Komentar" : "Discussion"}
                      </h3>
                      <div className="min-h-[300px]">
                        <Suspense
                          fallback={
                            <div className="min-h-[300px] flex items-center justify-center text-neutral-500 text-sm">
                              Loading Comments...
                            </div>
                          }
                        >
                          <MagicCard>
                            <GiscusComments theme={theme} />
                          </MagicCard>
                        </Suspense>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col gap-6">
                    <div className="w-full">
                      <Suspense
                        fallback={
                          <div className="min-h-[200px] flex items-center justify-center text-neutral-500 text-sm">
                            Loading AI Art...
                          </div>
                        }
                      >
                        <MagicCard>
                          <AiArtCard />
                        </MagicCard>
                      </Suspense>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="h-full min-h-[160px]">
                        <Suspense
                          fallback={
                            <div className="min-h-[160px] flex items-center justify-center text-neutral-500 text-sm">
                              Loading Spotify...
                            </div>
                          }
                        >
                          <MagicCard>
                            <SpotifyCard />
                          </MagicCard>
                        </Suspense>
                      </div>
                      <div className="h-full min-h-[160px]">
                        <Suspense
                          fallback={
                            <div className="min-h-[160px] flex items-center justify-center text-neutral-500 text-sm">
                              Loading YouTube...
                            </div>
                          }
                        >
                          <MagicCard>
                            <YouTubeCard />
                          </MagicCard>
                        </Suspense>
                      </div>
                      <div className="h-full min-h-[160px] flex flex-col gap-4 sm:col-span-2">
                        <Suspense
                          fallback={
                            <div className="min-h-[160px] flex items-center justify-center text-neutral-500 text-sm">
                              Loading TikTok...
                            </div>
                          }
                        >
                          <MagicCard>
                            <TikTokLiveBadge />
                          </MagicCard>
                        </Suspense>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full z-0">
                <Suspense
                  fallback={
                    <div className="min-h-[200px] flex items-center justify-center text-neutral-500 text-sm">
                      Loading Footer...
                    </div>
                  }
                >
                  <Footer lang={lang} />
                </Suspense>
              </div>
            </div>

            {/* MODALS & OVERLAYS */}
            <AnimatePresence>
              {isInquiryOpen && (
                <Suspense fallback={null}>
                  <ProjectInquiryForm
                    lang={lang}
                    isOpen={isInquiryOpen}
                    onClose={() => setIsInquiryOpen(false)}
                  />
                </Suspense>
              )}
            </AnimatePresence>

            <div className="relative z-[100]">
              <Suspense fallback={null}>
                <Pricing
                  lang={lang}
                  isOpen={isPricingOpen}
                  onClose={() => setIsPricingOpen(false)}
                />
              </Suspense>
              <Suspense fallback={null}>
                <JobNotesModal
                  lang={lang}
                  isOpen={isJobNotesOpen}
                  onClose={() => setIsJobNotesOpen(false)}
                />
              </Suspense>
              <Suspense fallback={null}>
                <Gear
                  lang={lang}
                  isOpen={isGearOpen}
                  onClose={() => setIsGearOpen(false)}
                />
              </Suspense>
              <Suspense fallback={null}>
                <Workflow
                  lang={lang}
                  isOpen={isWorkflowOpen}
                  onClose={() => setIsWorkflowOpen(false)}
                />
              </Suspense>
              <Suspense fallback={null}>
                <FaqSidebar
                  lang={lang}
                  isOpen={isFaqOpen}
                  onClose={() => setIsFaqOpen(false)}
                />
              </Suspense>
              <Suspense fallback={null}>
                <BookingModal
                  lang={lang}
                  isOpen={isBookingOpen}
                  onClose={() => setIsBookingOpen(false)}
                />
              </Suspense>
              <Suspense fallback={null}>
                <LifeArchivePipeline
                  lang={lang}
                  isOpen={isLifeArchiveOpen}
                  onClose={() => setIsLifeArchiveOpen(false)}
                />
              </Suspense>
              <Suspense fallback={null}>
                <PersonalDataVault
                  lang={lang}
                  isOpen={isPersonalDataVaultOpen}
                  onClose={() => setIsPersonalDataVaultOpen(false)}
                />
              </Suspense>

              <AnimatePresence>
                {isProjectCalculatorOpen && (
                  <Suspense fallback={null}>
                    <ProjectCalculator
                      lang={lang}
                      onClose={() => setIsProjectCalculatorOpen(false)}
                      onOpenInquiry={() => setIsInquiryOpen(true)}
                      onOpenBooking={() => setIsBookingOpen(true)}
                    />
                  </Suspense>
                )}
              </AnimatePresence>
            </div>

            <div className="relative z-50">
              <Suspense fallback={null}>
                <CameraOverlay
                  isActive={isCameraActive}
                  onClose={() => setIsCameraActive(false)}
                />
              </Suspense>

              <BackToTop theme={theme} />

              <Suspense fallback={null}>
                <ShareModal
                  isOpen={isShareOpen}
                  onClose={() => setIsShareOpen(false)}
                />
              </Suspense>

              <AnimatePresence>
                {showPlayer && (
                  <Suspense fallback={null}>
                    <MusicPlayerWidget
                      onClose={() => setShowPlayer(false)}
                      theme={theme}
                    />
                  </Suspense>
                )}
              </AnimatePresence>

              <BottomDock
                onMenuClick={() => setIsSidebarMenuOpen(true)}
                isPlaying={isPlayerOpen}
                onMusicClick={() => {
                  setIsSidebarMenuOpen(false);
                  setShowPlayer(true);
                  setIsPlayerOpen(true);
                }}
              />
            </div>
          </>
        )}
      </div>
    </>
  );
};

// --- APP UTAMA DENGAN ROUTING ---
const App = () => {
  return (
    <MusicProvider>
      <Suspense fallback={null}>
        <DroneGame />
      </Suspense>
      <Toaster
        position="bottom-right"
        reverseOrder={false}
        toastOptions={{
          duration: 4000,
          style: {
            background: "transparent",
            boxShadow: "none",
            border: "none",
            padding: 0,
          },
          className: `!bg-white/70 dark:!bg-neutral-900/60 !backdrop-blur-md md:!backdrop-blur-xl !border !border-white/20 dark:!border-white/10 !text-neutral-800 dark:!text-white !rounded-full !px-6 !py-3 !shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] dark:!shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] !font-medium !text-sm !tracking-wide`,
          success: { iconTheme: { primary: "#14b8a6", secondary: "white" } },
        }}
      />
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <Routes>
          <Route path="/" element={<PortfolioContent />} />
          <Route
            path="/camera"
            element={
              <CameraOverlay
                isActive={true}
                onClose={() => window.history.back()}
              />
            }
          />
          <Route path="/invoice" element={<Invoice />} />
          <Route path="/quotation" element={<Quotation />} />
          <Route path="/tracker" element={<ProjectTracker />} />
          <Route path="/contract" element={<SimpleContract />} />
          <Route path="/receipt" element={<Receipt />} />
          <Route path="/delivery" element={<ClientDelivery />} />
          <Route path="/review" element={<TestimonialForm />} />
          <Route path="/calculator" element={<ProjectCalculator />} />
          <Route path="/work-os" element={<JobNotesModal />} />
          <Route path="/PersonalDataVault" element={<PersonalDataVault />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </MusicProvider>
  );
};

export default App;