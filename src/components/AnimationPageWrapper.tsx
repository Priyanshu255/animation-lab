import { MdArrowBackIosNew } from "react-icons/md";

export function AnimationPageWrapper({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0e100f] text-white">
      {/* Top Bar */}
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-4">
        <a
          href="/"
          className="text-sm text-white/60 hover:text-white flex items-center gap-2"
        >
          <MdArrowBackIosNew /> Back to Experiments
        </a>

        <span className="text-sm text-white/80">{title}</span>
      </header>

      {/* Animation Stage */}
      <main className="flex h-[calc(100vh-53px)] items-center justify-center bg-black">
        {children}
      </main>
    </div>
  );
}
