import { QuoteConfig } from "@/types/invitation";
import { Quote } from "lucide-react";
import ScrollReveal from "@/components/animation/ScrollReveal";

interface Props {
  quote: QuoteConfig;
}

export default function QuoteSection({ quote }: Props) {
  return (
    <section className="relative px-6 py-24 overflow-hidden"
      style={{ background: "rgb(var(--theme-bg-rgb))" }}
    >
      {/* Radial gold glow */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(var(--theme-accent-rgb), 0.06) 0%, transparent 70%)",
        }}
      />
      <div className="absolute inset-0 bg-noise-texture opacity-[0.015]" />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <ScrollReveal>
          <div className="ornament-line mb-8">
            <div className="deco-dot" />
          </div>

          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full mb-6"
            style={{ background: "rgba(var(--theme-accent-rgb), 0.08)" }}
          >
            <Quote className="h-6 w-6" style={{ color: "rgba(var(--theme-accent-rgb), 0.4)" }} />
          </div>

          <blockquote
            className="font-display text-xl md:text-2xl italic leading-relaxed"
            style={{ color: "rgb(var(--theme-primary-rgb))" }}
          >
            &ldquo;{quote.text}&rdquo;
          </blockquote>

          {quote.source && (
            <cite
              className="mt-6 block text-sm not-italic font-medium"
              style={{ color: "rgba(var(--theme-primary-rgb), 0.5)" }}
            >
              &mdash; {quote.source}
            </cite>
          )}

          <div className="ornament-line mt-8">
            <div className="deco-dot" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
