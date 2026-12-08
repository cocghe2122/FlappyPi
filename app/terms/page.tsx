import Link from "next/link"

export const metadata = {
  title: "Terms of Service | Flappy Pi",
  description: "Terms of Service for Flappy Pi on the Pi Network Ecosystem",
}

export default function TermsOfServicePage() {
  return (
    <main className="min-h-dvh w-full bg-[#2e1065] px-4 py-8 text-white">
      <div className="mx-auto max-w-2xl rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8">
        <div className="mb-6 flex items-center justify-between border-b border-white/15 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full border-2 border-[#fbbf24] bg-[#5b21b6] text-xl font-bold text-[#fbbf24]">
              π
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#fbbf24] sm:text-2xl">Terms of Service</h1>
              <p className="text-xs text-white/70">Flappy Pi · Pi Network Ecosystem</p>
            </div>
          </div>
          <Link
            href="/"
            className="rounded-xl bg-[#fbbf24] px-3.5 py-2 text-xs font-bold text-[#3b0764] shadow transition active:scale-95"
          >
            ← Back to Game
          </Link>
        </div>

        <div className="space-y-5 text-sm leading-relaxed text-white/90">
          <p className="text-xs text-white/60">Effective Date: December 8, 2026</p>

          <p>
            By accessing or playing <strong>Flappy Pi</strong> via Pi Browser, you agree to be bound by these Terms of
            Service. If you do not agree with any part of these terms, please discontinue using the application.
          </p>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#fbbf24]">1. Eligibility &amp; Pi Network Account</h2>
            <p>
              Flappy Pi is designed for users of the Pi Network ecosystem. You are responsible for maintaining the
              security of your Pi Network account. Flappy Pi will never ask for your 24-word wallet passphrase.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#fbbf24]">2. Fair Play &amp; Anti-Cheat Policy</h2>
            <p>
              To keep the <strong>Top 10 Pioneers</strong> leaderboard fair and competitive, all players must play
              legitimately. You agree <strong>not</strong> to:
            </p>
            <ul className="list-disc space-y-1 pl-5 text-white/85">
              <li>Use automated bots, scripts, macros, or modified clients to manipulate gameplay.</li>
              <li>Attempt to falsify scores, exploit API endpoints, or tamper with server communications.</li>
              <li>Impersonate other Pioneers or engage in abusive behavior.</li>
            </ul>
            <p>
              Accounts found violating fair play rules will have their scores removed and may be permanently banned from
              the leaderboard.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#fbbf24]">3. Intellectual Property</h2>
            <p>
              All game graphics, audio effects, code, and the Flappy Pi interface are the property of the Flappy Pi
              development team. &ldquo;Pi&rdquo;, &ldquo;Pi Network&rdquo;, and the Pi logo are trademarks of Pi
              Community Company.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#fbbf24]">4. Entertainment Purpose &amp; Disclaimer</h2>
            <p>
              Flappy Pi is provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis strictly for
              entertainment purposes. Playing the game does not guarantee financial returns, Pi cryptocurrency rewards,
              or token airdrops.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#fbbf24]">5. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, the Flappy Pi team shall not be liable for any indirect,
              incidental, or consequential damages arising from your use of the application, network interruptions, or
              device compatibility issues.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#fbbf24]">6. Updates to Terms</h2>
            <p>
              We reserve the right to modify these Terms of Service or update game mechanics (such as badge thresholds
              and difficulty) at any time to improve the player experience.
            </p>
          </section>

          <div className="border-t border-white/15 pt-4 text-center text-xs text-white/60">
            <Link href="/privacy" className="underline hover:text-[#fbbf24]">
              View Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
