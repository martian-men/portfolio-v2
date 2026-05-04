type SectionFrameProps = {
  id: string;
  title: string;
  description: string;
};

export default function SectionFrame({
  id,
  title,
  description,
}: SectionFrameProps) {
  return (
    <section
      id={id}
      className="flex min-h-[calc(100vh-80px)] scroll-mt-20 items-center px-6 py-12 sm:px-10 lg:px-14"
    >
      <div className="mx-auto w-full max-w-6xl rounded-[28px] border border-muted-violet-blue-100/35 bg-midnight-blue-100/30 p-8 shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-sm sm:p-10">
        <p className="mb-5 font-space-mono text-body-14 uppercase tracking-[0.22em] text-bright-cyan-glow-100">
          Section
        </p>
        <h2 className="font-title text-title-32 text-white sm:text-title-40">
          {title}
        </h2>
        <p className="mt-6 max-w-3xl font-space-mono text-body-20 leading-relaxed text-white/86">
          {description}
        </p>
      </div>
    </section>
  );
}
