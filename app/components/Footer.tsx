import Waveform from "./Waveform";

export default function Footer() {
  return (
    <footer className="relative bg-sumi py-14 dark:bg-yoru">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 sm:flex-row sm:items-center sm:px-8">
        <div>
          <div className="flex items-center gap-1 font-display text-lg font-semibold text-washi">
            <span>k</span>
            <span className="relative -mx-0.5 flex h-5 w-5 items-center justify-center rounded-full border border-sango/40">
              <Waveform size="sm" className="!h-2.5" animated={false} />
            </span>
            <span>e</span>
          </div>
          <p className="mt-2 font-body text-sm text-washi/50">
            The voice behind the order.
          </p>
        </div>

        <a
          href="mailto:rahulcompani7@gmail.com"
          className="font-body text-sm text-washi/70 transition-colors hover:text-washi"
        >
          rahulcompani7@gmail.com
        </a>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl items-center justify-between px-6 sm:px-8">
        <p className="font-data text-xs text-washi/30">© {new Date().getFullYear()} Koe</p>
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-sango/50 font-data text-[10px] text-sango">
          声
        </span>
      </div>
    </footer>
  );
}
