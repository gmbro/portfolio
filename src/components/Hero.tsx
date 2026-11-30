import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import CountUpValue from "@/components/CountUpValue";
import { portfolioExperienceLogos } from "@/data/heroLogos";
import { defaultHeroContent, type HeroContent } from "@/types/portfolio";

export const portfolioHeroBackground =
  `${import.meta.env.BASE_URL}media/portfolio/background.webp`;

interface HeroProps {
  content?: HeroContent;
  showExperienceLogos?: boolean;
  showKeywords?: boolean;
}

const highlightHeadline = (line: string, highlight?: string | string[]) => {
  const highlights = (Array.isArray(highlight) ? highlight : [highlight]).filter(
    (term): term is string => Boolean(term && line.includes(term)),
  );
  if (highlights.length === 0) return line;

  const escapedTerms = highlights.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const highlightPattern = new RegExp(`(${escapedTerms.join("|")})`, "g");

  return line.split(highlightPattern).map((part, index) =>
    highlights.includes(part) ? (
      <span
        key={`${part}-${index}`}
        className="text-[#ff6645] [overflow-wrap:normal] [word-break:keep-all]"
      >
        {part}
      </span>
    ) : (
      part
    ),
  );
};

const Hero = ({
  content = defaultHeroContent,
  showExperienceLogos = false,
  showKeywords = true,
}: HeroProps) => {
  const prefersReducedMotion = useReducedMotion();
  const headline = content.headline.replace(/\r\n?/g, "\n").replace(/[^\S\n]+/g, " ").trim();
  const stats = content.stats ?? [];
  const summaryLabels = ["Portfolio", content.roleLabel, content.careerLabel].filter(
    (label): label is string => Boolean(label),
  );

  return (
    <section id="hero" className="portfolio-hero relative flex overflow-hidden bg-[#070707] px-6 pb-20 pt-28 text-white md:px-12 md:pb-24 md:pt-32">
      <img
        className="portfolio-hero__media pointer-events-none absolute inset-0 h-full w-full"
        src={portfolioHeroBackground}
        alt=""
        width="1720"
        height="764"
        decoding="async"
        {...{ fetchpriority: "high" }}
      />
      <div className="portfolio-hero__scrim pointer-events-none absolute inset-0" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "linear-gradient(to bottom, black, transparent 78%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center">
        <motion.ul
          aria-label="포트폴리오 요약"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex max-w-full flex-wrap items-center gap-2"
        >
          {summaryLabels.map((label) => (
            <li
              key={label}
              className="max-w-full break-words rounded-full border border-[#ff6645]/35 bg-[#ff6645]/10 px-3.5 py-2 font-body text-[10px] font-bold tracking-[0.06em] text-[#ff8a70] sm:px-4 sm:text-xs sm:tracking-[0.1em] md:text-sm"
            >
              {label}
            </li>
          ))}
        </motion.ul>

        <h1
          aria-label={headline.replace(/\s+/g, " ")}
          className="mt-6 max-w-7xl whitespace-pre-line break-words text-pretty font-display text-[2.125rem] font-extrabold leading-[1.22] tracking-[-0.03em] text-white sm:text-[2.5rem] sm:leading-[1.2] md:mt-8 md:text-[2.75rem] md:leading-[1.18] lg:text-[3.25rem] lg:leading-[1.16] xl:text-[4rem]"
        >
          {highlightHeadline(headline, content.highlight)}
        </h1>

        {content.subcopy.length > 0 && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-5 max-w-3xl space-y-3 break-words text-pretty font-body text-[0.95rem] leading-7 text-white/85 md:mt-6 md:text-lg md:leading-8"
          >
            {content.subcopy.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </motion.div>
        )}

        {showKeywords && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-5 flex flex-wrap gap-2 md:mt-6"
            aria-label="핵심 역량"
          >
            {content.keywords.map((keyword) => (
              <span
                key={keyword}
                className="max-w-full break-words rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 font-body text-xs font-semibold text-white/80 md:text-sm"
              >
                {keyword}
              </span>
            ))}
          </motion.div>
        )}

        {stats.length > 0 && (
          <motion.dl
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={`mt-8 grid w-full gap-2 md:mt-12 md:gap-4 ${
              stats.length === 1
                ? "max-w-sm grid-cols-1"
                : stats.length === 2
                  ? "max-w-2xl grid-cols-2"
                  : "max-w-5xl grid-cols-3"
            }`}
          >
            {stats.map((stat) => (
              <div
                key={`${stat.value}-${stat.label}`}
                className="flex min-h-[7.5rem] min-w-0 flex-col rounded-2xl border border-white/10 bg-[#111111]/90 px-3 py-4 shadow-[0_16px_60px_rgba(0,0,0,.25)] [container-type:inline-size] md:min-h-[10rem] md:rounded-3xl md:px-6 md:py-6"
              >
                <dt className="min-h-8 break-keep font-body text-[10px] font-medium leading-4 text-white/55 [overflow-wrap:break-word] sm:text-xs md:min-h-5 md:text-sm md:leading-5">
                  {stat.label}
                </dt>
                <dd
                  data-stat-value={stat.value}
                  className="mt-1 flex min-h-0 flex-1 items-center whitespace-nowrap font-display text-[clamp(2rem,30cqi,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.05em] text-white [font-variant-numeric:tabular-nums] md:mt-2"
                >
                  <CountUpValue value={stat.value} />
                </dd>
              </div>
            ))}
          </motion.dl>
        )}

        {showExperienceLogos && (
          <motion.ul
            aria-label="수행 프로젝트 협업사 로고"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.5 }}
            className="mt-7 grid w-full max-w-5xl grid-cols-4 items-center gap-x-3 gap-y-5 sm:gap-x-5 md:mt-8 md:gap-x-8 md:gap-y-6"
          >
            {portfolioExperienceLogos.map((logo) => (
              <li key={logo.id} className="flex h-12 min-w-0 items-center justify-center sm:h-14 md:h-16">
                <img
                  data-hero-logo={logo.id}
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain brightness-0 invert opacity-80"
                />
              </li>
            ))}
          </motion.ul>
        )}
      </div>

      <div className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-white/55 md:flex">
        <span className="font-body text-[10px] font-semibold uppercase tracking-[0.24em]">About</span>
        <ChevronDown size={14} aria-hidden="true" />
      </div>
    </section>
  );
};

export default Hero;
