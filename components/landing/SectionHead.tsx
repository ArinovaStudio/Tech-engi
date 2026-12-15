type Props = {
  tag: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  dark?: boolean;
  className?: string;
};

// Shared section heading: mono tag, bold title, optional lead line.
export default function SectionHead({ tag, title, sub, dark, className = "" }: Props) {
  return (
    <div className={`flex max-w-3xl flex-col gap-2 ${className}`}>
      <span className={`font-mono text-xs sm:text-[0.8rem] ${dark ? "text-gold" : "text-gold-ink"}`}>{tag}</span>
      <h2 className={`text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.4rem] ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      {sub ? <p className={`text-base sm:text-[1.05rem] ${dark ? "text-[#B9BFE0]" : "text-ink-mute"}`}>{sub}</p> : null}
    </div>
  );
}
