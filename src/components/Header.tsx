"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<
    "retreat" | "about" | "experiences" | "gallery" | "rooms"
  >("about");
  const pathname = usePathname();
  const router = useRouter();
  const isHomePage = pathname === "/";

  const navigationItems = useMemo(
    () => [
      { title: "Retreat", href: "/#retreat", sectionId: "retreat" as const },
      { title: "Our story", href: "/#about", sectionId: "about" as const },
      { title: "Stay", href: "/stay" },
      { title: "Gallery", href: "/#gallery", sectionId: "gallery" as const },
      {
        title: "Experiences",
        href: "/#experiences",
        sectionId: "experiences" as const,
      },
      { title: "Contact Us", href: "/contact" },
    ],
    [],
  );

  const desktopNavRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [underline, setUnderline] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const getActiveKey = useCallback(() => {
    for (const item of navigationItems) {
      if (isHomePage && item.sectionId) {
        if (activeSection === item.sectionId) return item.title;
      } else if (!isHomePage && !item.sectionId) {
        if (pathname === item.href) return item.title;
      }
    }
    return navigationItems[0]?.title ?? "";
  }, [navigationItems, isHomePage, activeSection, pathname]);

  const updateUnderline = useCallback(() => {
    const key = getActiveKey();
    const el = itemRefs.current[key];
    const container = desktopNavRef.current;
    if (!el || !container) return;

    const itemRect = el.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    const left = itemRect.left - containerRect.left;
    const width = itemRect.width;

    setUnderline((prev) => {
      if (
        Math.abs(prev.left - left) > 0.5 ||
        Math.abs(prev.width - width) > 0.5
      ) {
        return { left, width };
      }
      return prev;
    });
  }, [getActiveKey]);

  useEffect(() => {
    const handleScroll = () => {
      const sections: Array<typeof activeSection> = [
        "retreat",
        "about",
        "experiences",
        "gallery",
        "rooms",
      ];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    if (isHomePage) {
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, [isHomePage]);

  useEffect(() => {
    const raf = requestAnimationFrame(updateUnderline);
    return () => cancelAnimationFrame(raf);
  }, [updateUnderline]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-run the hash scroll on every route change
  useEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    if (!hash || hash.length < 2) return;

    const targetId = hash.slice(1);
    let attempts = 0;
    const maxAttempts = 30;

    const tryScroll = () => {
      const element = document.getElementById(targetId);
      if (element) {
        const headerEl = document.querySelector("header") as HTMLElement | null;
        const headerHeight = headerEl?.offsetHeight ?? 0;
        const y =
          window.pageYOffset +
          element.getBoundingClientRect().top -
          (headerHeight + 8);
        window.scrollTo({ top: Math.max(y, 0), behavior: "smooth" });
        return;
      }
      if (attempts < maxAttempts) {
        attempts += 1;
        requestAnimationFrame(tryScroll);
      }
    };

    requestAnimationFrame(tryScroll);
  }, [pathname]);

  useEffect(() => {
    const onResize = () => updateUnderline();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [updateUnderline]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerEl = document.querySelector("header") as HTMLElement | null;
      const headerHeight = headerEl?.offsetHeight ?? 0;
      const targetY =
        window.pageYOffset + element.getBoundingClientRect().top - headerHeight;
      window.scrollTo({
        top: Math.max(targetY, 0),
        behavior: "smooth",
      });
      setIsMobileMenuOpen(false);
    }
  };

  const isItemActive = (item: { href: string; sectionId?: string }) => {
    if (isHomePage && item.sectionId) return activeSection === item.sectionId;
    if (!isHomePage && !item.sectionId) return pathname === item.href;
    return false;
  };

  const renderDesktopLink = (item: {
    title: string;
    href: string;
    sectionId?: string;
  }) => {
    const active = isItemActive(item);

    return (
      <div
        key={item.title}
        ref={(el) => {
          itemRefs.current[item.title] = el;
        }}
        className="relative inline-flex items-center"
      >
        <Link
          href={item.href}
          aria-current={active ? "page" : undefined}
          onClick={(e) => {
            if (item.sectionId) {
              e.preventDefault();
              if (isHomePage) {
                scrollToSection(item.sectionId);
              } else {
                router.push(`/?scrollTo=${item.sectionId}`, { scroll: false });
              }
            }
          }}
          className={`relative px-0.5 font-medium text-gray-700 transition-colors duration-200 hover:text-gray-900 ${
            active ? "text-gray-900" : ""
          }`}
        >
          {item.title}
        </Link>
      </div>
    );
  };

  const renderMobileLink = (
    item: { title: string; href: string; sectionId?: string },
    index: number,
  ) => {
    const active = isItemActive(item);

    return (
      <motion.div
        key={item.title}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{
          duration: 0.4,
          delay: 0.4 + index * 0.08,
          ease: "easeOut",
        }}
        className="relative"
      >
        <Link
          href={item.href}
          aria-current={active ? "page" : undefined}
          onClick={(e) => {
            if (item.sectionId) {
              e.preventDefault();
              if (isHomePage) {
                scrollToSection(item.sectionId);
              } else {
                router.push(`/?scrollTo=${item.sectionId}`, { scroll: false });
              }
            }
            setIsMobileMenuOpen(false);
          }}
          className={`block transform rounded-lg px-4 py-3 font-medium text-gray-700 transition-all duration-300 hover:translate-x-2 hover:bg-gray-50 hover:text-gray-900 ${
            active ? "bg-gray-50 text-gray-900" : ""
          }`}
        >
          {item.title}
        </Link>
        {active && (
          <motion.div
            layoutId="mobile-active-indicator"
            className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-gradient-to-r from-yellow-50 to-yellow-400"
            initial={false}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />
        )}
      </motion.div>
    );
  };

  return (
    <header className="fixed top-0 z-50 w-full">
      <nav className="px-gutter relative z-10 flex w-full items-center justify-between rounded-b-4xl border border-white/30 bg-white shadow-lg">
        <Link href="/" className="pb-2">
          <Image
            src="/chivla-paradise-logo.png"
            alt="Chivla Paradise"
            height={40}
            width={100}
            priority
          />
        </Link>

        <div
          ref={desktopNavRef}
          className="relative hidden items-center space-x-8 lg:flex"
        >
          {navigationItems.map(renderDesktopLink)}

          <motion.div
            aria-hidden
            initial={false}
            animate={{ left: underline.left, width: underline.width }}
            transition={{
              type: "spring",
              stiffness: 500,
              damping: 40,
              mass: 0.6,
            }}
            className="absolute bottom-0 h-0.5 rounded-full bg-gradient-to-r from-yellow-50 to-yellow-400"
            style={{ left: underline.left, width: underline.width }}
          />
        </div>

        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((o) => !o)}
            className="cursor-pointer text-gray-700 transition-colors duration-200 hover:text-gray-900"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-6 w-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-6 w-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{
              duration: 0.4,
              ease: "easeOut",
            }}
            className="absolute top-0 right-0 left-0 rounded-b-4xl border-b border-gray-200 bg-white shadow-xl lg:hidden"
            style={{
              paddingTop: "5rem",
              marginTop: "-1rem",
            }}
          >
            <motion.div
              className="px-gutter space-y-2 py-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.3,
                delay: 0.2,
              }}
            >
              {navigationItems.map(renderMobileLink)}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
