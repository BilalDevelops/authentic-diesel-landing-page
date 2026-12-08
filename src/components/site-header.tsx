"use client";

import Image from "next/image";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { business, images, navLinks } from "@/content/site";
import { BookButton, CallButton } from "@/components/ui";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white/95 backdrop-blur transition-[box-shadow,border-color] duration-300 supports-[backdrop-filter]:bg-white/85 ${
        scrolled || open ? "border-slate-200 shadow-[0_8px_24px_-16px_rgb(10_31_68/0.35)]" : "border-transparent"
      }`}
    >
      <div
        className={`container-page flex items-center justify-between gap-4 transition-[padding] duration-300 ${
          scrolled ? "py-2" : "py-3 lg:py-4"
        }`}
      >
        <a href="#top" className="flex items-center gap-3 rounded-lg" aria-label={`${business.name}, back to top`}>
          <Image
            src={images.logo.src}
            alt=""
            width={images.logo.width}
            height={images.logo.height}
            sizes="64px"
            className={`w-auto transition-[height] duration-300 ${scrolled ? "h-11" : "h-12 lg:h-14"}`}
            loading="eager"
          />
          <span className="font-display leading-none text-navy uppercase">
            <span className="block text-xl font-bold tracking-wide sm:text-2xl">Authentic Diesel</span>
            <span className="block text-xs font-semibold tracking-[0.32em] text-brand sm:text-sm">Services</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-lg px-3 py-2 font-display text-[1.05rem] font-semibold tracking-wide text-slate-700 uppercase transition hover:bg-mist hover:text-brand"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={business.phoneHref}
            className="hidden items-center gap-2 rounded-lg px-2 py-2 text-navy md:flex"
            aria-label={`Call ${business.name} at ${business.phone}`}
          >
            <span className="bg-signature inline-flex size-10 items-center justify-center rounded-full text-white">
              <Phone aria-hidden="true" className="size-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs font-medium text-slate-600">Call us today</span>
              <span className="block font-display text-xl font-bold tracking-wide">{business.phone}</span>
            </span>
          </a>
          <div className="hidden md:block">
            <BookButton />
          </div>

          <button
            type="button"
            className="inline-flex size-12 items-center justify-center rounded-xl border border-slate-200 text-navy lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-slate-200 bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="container-page py-4">
          <ul className="grid gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center rounded-lg px-3 font-display text-xl font-semibold tracking-wide text-navy uppercase hover:bg-mist"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-3 border-t border-slate-200 pt-4 sm:grid-cols-2">
            <CallButton size="lg">Call {business.phone}</CallButton>
            <BookButton size="lg" variant="outline" />
          </div>
        </nav>
      </div>
    </header>
  );
}
