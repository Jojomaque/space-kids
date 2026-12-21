type ScreenHeaderProps = { title: string; caption: string };

export const ScreenHeader = ({ title, caption }: ScreenHeaderProps) => (
  <header className="mb-2.5 text-center">
    <h1 className="mb-1.5 text-[clamp(1.35rem,3vw,2rem)] font-bold text-[#ffdf5d]">{title}</h1>
    <p className="mx-auto max-w-[820px] rounded-[18px] border-2 border-white/25 bg-white/12 px-4 py-2.5 text-[1.08rem] leading-[1.4]">
      {caption}
    </p>
  </header>
);
