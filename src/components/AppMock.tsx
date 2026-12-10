/**
 * Stylised mock of the Sky Bridge window, built in HTML/CSS (no screenshots).
 * Animation (CSS only, see globals.css): the password dots fill, Connect is
 * pressed, then the remote screen fades in and the session bar appears on the
 * other person's screen. Reduced motion shows the connected state directly.
 * The IDs and password shown are made-up examples.
 */
export function AppMock() {
  const dots = Array.from({ length: 12 }, (_, i) => i);
  return (
    <div className="relative" aria-hidden="true">
      <div className="overflow-hidden rounded-2xl border border-[#2a2e35] bg-mock text-mock-fg shadow-2xl shadow-black/30">
        {/* Title bar */}
        <div className="flex items-center justify-between border-b border-[#23262c] px-4 py-2.5">
          <div className="flex items-center gap-2 text-[13px] font-semibold">
            <svg width="16" height="16" viewBox="0 0 32 32">
              <rect width="32" height="32" rx="7" fill="#1b1e23" />
              <path d="M7.5 8.5 L16 24 L24.5 8.5" fill="none" stroke="#ffb224" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Sky Bridge
          </div>
          <div className="flex gap-3 text-[#6b707b]">
            <span className="block h-0.5 w-3 translate-y-1.5 bg-current" />
            <span className="block h-3 w-3 border border-current" />
            <span className="relative block h-3 w-3">
              <span className="absolute left-0 top-1/2 h-px w-3 rotate-45 bg-current" />
              <span className="absolute left-0 top-1/2 h-px w-3 -rotate-45 bg-current" />
            </span>
          </div>
        </div>

        <div className="grid gap-px bg-[#1b1e23] md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
          {/* Left column: this computer + connect */}
          <div className="flex flex-col gap-px">
            <div className="bg-mock p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8a8f99]">This computer</p>
              <p className="mt-3 text-[11px] text-[#8a8f99]">Your ID</p>
              <div className="mt-1 flex items-center justify-between gap-2">
                <span className="font-mono text-lg font-semibold tracking-wider">731 205 948</span>
                <CopyChip />
              </div>
              <p className="mt-3 text-[11px] text-[#8a8f99]">Password</p>
              <div className="mt-1 flex items-center justify-between gap-2">
                <span className="font-mono text-[15px] tracking-wide">hT4q9wLmRz2e</span>
                <CopyChip />
              </div>
            </div>
            <div className="bg-mock p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8a8f99]">Connect to</p>
              <div className="mt-3 rounded-md border border-[#2a2e35] bg-[#14161a] px-3 py-2 font-mono text-[15px] tracking-wider">
                482 913 075
              </div>
              <div className="mt-2 flex h-[38px] items-center gap-[5px] rounded-md border border-[#2a2e35] bg-[#14161a] px-3">
                {dots.map((i) => (
                  <span
                    key={i}
                    className="mock-dot block h-2 w-2 rounded-full"
                    style={{ ["--i" as string]: i } as React.CSSProperties}
                  />
                ))}
              </div>
              <div className="mock-connect mt-3 flex h-9 items-center justify-center rounded-md bg-[#ffb224] text-sm font-semibold text-[#1b1300]">
                Connect
              </div>
              <p className="relative mt-2 h-4 text-[11px]">
                <span className="mock-status-waiting absolute inset-0 text-[#8a8f99]">Waiting for them to click Yes…</span>
                <span className="mock-status-connected absolute inset-0 text-[#4cc47a]">● Connected · end-to-end encrypted</span>
              </p>
            </div>
          </div>

          {/* Right: remote screen */}
          <div className="relative min-h-[15rem] bg-[#0e1013]">
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="font-mono text-[11px] text-[#5b6070]">Remote screen</p>
            </div>
            <div className="mock-remote absolute inset-0 overflow-hidden bg-gradient-to-br from-[#1d3448] via-[#20304a] to-[#2b2540]">
              {/* Remote desktop windows */}
              <div className="absolute left-[8%] top-[10%] w-[52%] rounded-md bg-[#f1efe9] shadow-lg">
                <div className="flex gap-1 border-b border-black/10 px-2 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
                  <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
                </div>
                <div className="space-y-1.5 p-2.5">
                  <div className="h-1.5 w-3/4 rounded bg-black/15" />
                  <div className="h-1.5 w-1/2 rounded bg-black/15" />
                  <div className="h-1.5 w-2/3 rounded bg-black/15" />
                  <div className="mt-2 h-8 rounded bg-[#ffb224]/40" />
                </div>
              </div>
              <div className="absolute right-[7%] top-[30%] w-[38%] rounded-md bg-[#262a31] shadow-lg">
                <div className="border-b border-white/10 px-2 py-1.5">
                  <div className="h-1.5 w-8 rounded bg-white/25" />
                </div>
                <div className="grid grid-cols-2 gap-1 p-2">
                  <div className="h-7 rounded bg-white/10" />
                  <div className="h-7 rounded bg-white/10" />
                  <div className="h-7 rounded bg-white/10" />
                  <div className="h-7 rounded bg-white/10" />
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex h-6 items-center justify-center gap-1.5 bg-black/40">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} className="h-3 w-3 rounded-sm bg-white/25" />
                ))}
              </div>
              <svg className="mock-cursor absolute left-[46%] top-[44%]" width="16" height="20" viewBox="0 0 16 20">
                <path d="M1 1l0 15 4-4 3 7 3-1-3-7 6 0z" fill="#fff" stroke="#000" strokeWidth="1" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* The other person's screen: visible session bar */}
      <div className="relative mx-auto -mt-4 w-[92%] overflow-hidden rounded-xl border border-[#2a2e35] bg-[#14161a] text-mock-fg shadow-xl shadow-black/30 sm:absolute sm:-bottom-10 sm:-left-6 sm:mx-0 sm:mt-0 sm:w-72">
        <p className="px-3 pt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8a8f99]">On their screen</p>
        <div className="px-3 pb-3 pt-2">
          <div className="mock-sessionbar flex items-center justify-between gap-2 rounded-md bg-[#d93025] px-2.5 py-1.5 text-[11px] font-medium text-white">
            <span className="truncate">731 205 948 is connected</span>
            <span className="shrink-0 rounded bg-white/95 px-1.5 py-0.5 text-[10px] font-semibold text-[#b3261e]">Disconnect</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CopyChip() {
  return (
    <span className="inline-flex h-6 items-center gap-1 rounded border border-[#2a2e35] px-1.5 text-[10px] text-[#a6aab2]">
      <svg width="10" height="10" viewBox="0 0 12 12">
        <rect x="3.5" y="3.5" width="7" height="7" rx="1" fill="none" stroke="currentColor" />
        <path d="M1.5 8V2.5a1 1 0 011-1H8" fill="none" stroke="currentColor" />
      </svg>
      Copy
    </span>
  );
}
