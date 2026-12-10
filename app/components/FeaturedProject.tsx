"use client";

import type { MouseEvent, ReactNode, SVGProps } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  type Variants,
} from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  CreditCard,
  Dumbbell,
  Globe,
  Lock,
  MonitorSmartphone,
  Timer,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

const ACCENT = "163,230,53"; // lime-400

const STACK = ["Next.js", "React Native (Expo)", "TypeScript", "Supabase", "Stripe"];

const LINKS = {
  web: "https://viclift.app",
  googlePlay:
    "https://play.google.com/store/apps/details?id=com.viclift.app&pcampaignid=web_share",
  appStore: "https://apps.apple.com/us/app/viclift/id6838941046",
  instagram: "https://www.instagram.com/viclift.app/",
} as const;

const HIGHLIGHT_ICONS: LucideIcon[] = [MonitorSmartphone, Timer, Activity, CreditCard];

const EASE = [0.22, 1, 0.36, 1] as const;

const reveal: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

// Brand glyphs: lucide-react no longer ships brand icons, so these are drawn
// here, sized and stroked to sit next to lucide icons.
function AppleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden {...props}>
      <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282" />
    </svg>
  );
}

function GooglePlayIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden
      {...props}
    >
      <path d="M4.5 3.2v17.6a.7.7 0 0 0 1.05.6l15-8.8a.7.7 0 0 0 0-1.2l-15-8.8a.7.7 0 0 0-1.05.6Z" />
      <path d="M4.9 2.8 15.2 13.1M4.9 21.2 15.2 10.9" />
    </svg>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function ExternalButton({
  href,
  label,
  newTab,
  variant = "ghost",
  className,
  children,
}: {
  href: string;
  label: string;
  newTab: string;
  variant?: "primary" | "store" | "ghost";
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (${newTab})`}
      className={cn(
        "group/btn inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
        variant === "primary" &&
          "bg-lime-300 text-slate-950 shadow-[0_0_30px_-8px_rgba(163,230,53,0.7)] hover:bg-lime-200 hover:shadow-[0_0_40px_-6px_rgba(163,230,53,0.85)]",
        variant === "store" &&
          "border border-white/15 bg-black/60 text-slate-100 hover:border-white/30 hover:bg-black/80",
        variant === "ghost" &&
          "border border-white/10 bg-white/[0.03] text-slate-200 hover:border-pink-300/40 hover:bg-white/[0.06] hover:text-pink-100",
        className,
      )}
    >
      {children}
    </a>
  );
}

function StoreLabel({ caption, name }: { caption: string; name: string }) {
  return (
    <span className="flex flex-col items-start text-left leading-none">
      <span className="text-[10px] font-medium text-slate-400">{caption}</span>
      <span className="mt-1 text-[15px] font-semibold tracking-tight">{name}</span>
    </span>
  );
}

/** Decorative product visual: the web dashboard with the mobile app in front. */
function DeviceMockup() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[520px] pb-14 pr-6 sm:pb-10 sm:pr-10">
      <div
        className="absolute left-1/2 top-1/2 -z-10 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: `radial-gradient(closest-side, rgba(${ACCENT},0.28), transparent)` }}
      />

      {/* Browser: viclift.app coach dashboard */}
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#070a10] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-1.5 border-b border-white/[0.06] bg-black/40 px-3 py-2">
          <span className="size-2 rounded-full bg-rose-400/60" />
          <span className="size-2 rounded-full bg-amber-300/60" />
          <span className="size-2 rounded-full bg-emerald-400/60" />
          <span className="ml-3 flex items-center gap-1.5 rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-slate-400">
            <Lock className="size-2.5" />
            viclift.app
          </span>
        </div>
        <div className="grid grid-cols-[44px_minmax(0,1fr)] sm:grid-cols-[56px_minmax(0,1fr)]">
          <div className="space-y-2.5 border-r border-white/[0.05] p-3">
            <span className="block size-5 rounded-md bg-lime-300/80" />
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={cn(
                  "block h-1.5 rounded-full",
                  i === 0 ? "w-full bg-lime-300/40" : "w-3/4 bg-white/[0.08]",
                )}
              />
            ))}
          </div>
          <div className="space-y-3 p-3 sm:p-4">
            <div className="grid grid-cols-2 gap-2">
              {[
                ["Readiness", "86"],
                ["Sleep", "7.4h"],
              ].map(([k, v]) => (
                <div key={k} className="min-w-0 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
                  <span className="block truncate font-mono text-[8px] uppercase tracking-wider text-slate-500">
                    {k}
                  </span>
                  <span className="mt-1 block truncate text-sm font-semibold text-slate-100">{v}</span>
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
              <span className="block font-mono text-[8px] uppercase tracking-wider text-slate-500">
                Weekly volume
              </span>
              <div className="mt-2 flex h-14 items-end gap-1.5 sm:h-16">
                {[38, 52, 45, 70, 62, 84, 76].map((h, i) => (
                  <span
                    key={i}
                    className={cn(
                      "flex-1 rounded-sm",
                      i === 5 ? "bg-lime-300/80" : "bg-lime-300/25",
                    )}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Phone: live workout timer */}
      <div className="absolute bottom-0 right-0 w-[34%] min-w-[104px] sm:min-w-[118px] rounded-[1.4rem] border border-white/15 bg-[#05070b] p-1.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95)]">
        <div className="rounded-[1.05rem] border border-white/[0.06] bg-gradient-to-b from-slate-900 to-black px-2.5 pb-3 pt-2">
          <span className="mx-auto block h-1 w-8 rounded-full bg-white/15" />
          <span className="mt-2 flex items-center gap-1 font-mono text-[7px] uppercase tracking-wider text-lime-300/80">
            <Dumbbell className="size-2.5" /> Set 3 / 4
          </span>
          <div className="relative mx-auto mt-2 grid aspect-square w-[78%] place-items-center">
            <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" />
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                stroke={`rgb(${ACCENT})`}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="97.4"
                strokeDashoffset="34"
              />
            </svg>
            <span className="font-mono text-sm font-semibold text-slate-100">01:30</span>
          </div>
          <span className="mt-2.5 block h-1 w-full rounded-full bg-white/[0.08]" />
          <span className="mt-1.5 block h-1 w-2/3 rounded-full bg-white/[0.08]" />
          <span className="mt-2.5 block rounded-md bg-lime-300/85 py-1 text-center text-[7px] font-bold uppercase tracking-wider text-slate-950">
            Rest
          </span>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProject({ reduced }: { reduced: boolean }) {
  const { t } = useLanguage();
  const p = t.projects;
  const copy = p.items.viclift;
  const l = copy.links;

  const mx = useMotionValue(-600);
  const my = useMotionValue(-600);
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${mx}px ${my}px, rgba(${ACCENT},0.08), transparent 60%)`;
  const borderGlow = useMotionTemplate`radial-gradient(460px circle at ${mx}px ${my}px, rgba(${ACCENT},0.75), transparent 55%)`;

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };
  const onLeave = () => {
    mx.set(-600);
    my.set(-600);
  };

  return (
    <motion.article
      variants={reveal}
      initial={reduced ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      aria-labelledby="featured-viclift-title"
      className="group relative mb-6 overflow-hidden rounded-3xl border border-lime-300/15 bg-gradient-to-br from-lime-300/[0.06] via-white/[0.025] to-white/[0.02] p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_40px_100px_-40px_rgba(163,230,53,0.25)] backdrop-blur-xl sm:p-8 lg:p-10"
    >
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-3xl p-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: borderGlow,
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage: "radial-gradient(ellipse 60% 70% at 85% 40%, black 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 70% at 85% 40%, black 20%, transparent 100%)",
        }}
      />

      <div className="relative grid items-center gap-8 sm:gap-10 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="order-last lg:order-first">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500">
              01
            </span>
            <span className="rounded-full border border-lime-300/30 bg-lime-300/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-lime-200">
              {p.featured}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
              </span>
              {copy.status}
            </span>
          </div>

          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300/70">
            {copy.category}
          </p>
          <h3
            id="featured-viclift-title"
            className="mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
          >
            {copy.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
            {copy.tagline}
          </p>
          <p className="mt-3 leading-relaxed text-slate-400">{copy.description}</p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {copy.highlights.map((h, i) => {
              const Icon = HIGHLIGHT_ICONS[i] ?? Activity;
              return (
                <li
                  key={h.title}
                  className="flex gap-3 rounded-xl border border-white/[0.07] bg-black/25 p-3"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-lime-300/20 bg-lime-300/10 text-lime-300">
                    <Icon className="size-4" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-slate-100">{h.title}</span>
                    <span className="mt-0.5 block text-[13px] leading-snug text-slate-400">
                      {h.text}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-2">
            {STACK.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-white/10 bg-black/30 px-2.5 py-1 font-mono text-[11px] text-slate-300"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
            <ExternalButton
              href={LINKS.web}
              label={`${copy.title}: ${l.web}`}
              newTab={l.newTab}
              variant="primary"
              className="col-span-2"
            >
              <Globe className="size-4" aria-hidden />
              {l.web}
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                aria-hidden
              />
            </ExternalButton>
            <ExternalButton
              href={LINKS.appStore}
              label={`${copy.title}: App Store`}
              newTab={l.newTab}
              variant="store"
            >
              <AppleIcon className="size-5" />
              <StoreLabel caption={l.storeCaptionApple} name="App Store" />
            </ExternalButton>
            <ExternalButton
              href={LINKS.googlePlay}
              label={`${copy.title}: Google Play`}
              newTab={l.newTab}
              variant="store"
            >
              <GooglePlayIcon className="size-5" />
              <StoreLabel caption={l.storeCaptionGoogle} name="Google Play" />
            </ExternalButton>
            <ExternalButton
              href={LINKS.instagram}
              label={`${copy.title}: ${l.instagram} (${l.instagramCaption})`}
              newTab={l.newTab}
              className="col-span-2"
            >
              <InstagramIcon className="size-5" />
              <StoreLabel caption={l.instagramCaption} name={l.instagram} />
            </ExternalButton>
          </div>
        </div>

        <div className="order-first lg:order-last">
          <DeviceMockup />
        </div>
      </div>
    </motion.article>
  );
}
