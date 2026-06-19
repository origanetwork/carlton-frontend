"use client";

export function TextMarquee() {
  const words = ["Analyze", "Succeed", "Trade"];
  // Duplicate words to create an infinite scroll effect
  const repeatedWords = Array.from({ length: 12 }).flatMap(() => words);

  return (
    <section className="relative overflow-hidden py-0 md:py-16">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-linear-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-linear-to-l from-background to-transparent" />

      {/* Top Row: Outlined */}
      <div className="flex animate-marquee-reverse whitespace-nowrap [animation-duration:10s] md:[animation-duration:25s]">
        {repeatedWords.map((word, i) => (
          <span
            key={`top-${i}`}
            className="mx-4 md:mx-8 font-display text-6xl font-bold leading-none tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.3)] sm:text-7xl lg:text-[6rem] xl:text-[8.5rem]"
          >
            {word}
          </span>
        ))}
      </div>

      {/* Bottom Row: Solid */}
      <div className="mt-2 md:mt-4 flex animate-marquee whitespace-nowrap [animation-duration:10s] md:[animation-duration:25s]">
        {repeatedWords.map((word, i) => (
          <span
            key={`bottom-${i}`}
            className="mx-4 md:mx-8 font-display text-6xl font-bold leading-none tracking-tight text-foreground sm:text-7xl lg:text-[6rem] xl:text-[8.5rem]"
          >
            {word}
          </span>
        ))}
      </div>
    </section>
  );
}
