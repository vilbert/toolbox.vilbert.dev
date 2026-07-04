export function Hero() {
  return (
    <section
      id="top"
      className="bg-[var(--hero-bg)] border-b border-[var(--border)] px-6 md:px-7 py-6 md:py-14"
      style={{
        backgroundImage:
          "linear-gradient(var(--border-faint) 1px, transparent 1px), linear-gradient(90deg, var(--border-faint) 1px, transparent 1px)",
        backgroundSize: "30px 30px",
      }}
    >
      <div className="flex flex-col md:flex-row gap-6 md:gap-11 items-start">
        <div className="flex-1 min-w-0">
          <h1 className="text-[#211d16] font-semibold leading-[1.08] tracking-[-1.5px] text-[clamp(34px,5.5vw,54px)]">
            Personal Toolbox, For Everyone
          </h1>
          <p className="mt-4 max-w-[520px] text-[17px] leading-[1.55] text-[#5c5648]">
            Lightweight, privacy-first tools that run entirely in your browser.<br />
            No servers, no tracking — your data never leaves your device.
          </p>
        </div>
      </div>
    </section>
  );
}
