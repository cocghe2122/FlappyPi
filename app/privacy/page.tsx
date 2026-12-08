import Link from "next/link"

export const metadata = {
  title: "Privacy Policy | Flappy Pi",
  description: "Privacy Policy for Flappy Pi on the Pi Network Ecosystem",
}

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-dvh w-full bg-[#2e1065] px-4 py-8 text-white">
      <div className="mx-auto max-w-2xl rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8">
        <div className="mb-6 flex items-center justify-between border-b border-white/15 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full border-2 border-[#fbbf24] bg-[#5b21b6] text-xl font-bold text-[#fbbf24]">
              π
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#fbbf24] sm:text-2xl">Privacy Policy</h1>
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
            Welcome to <strong>Flappy Pi</strong>. Your privacy is critically important to us. This Privacy Policy
            explains how we collect, use, and safeguard your information when you play Flappy Pi within the Pi Browser
            ecosystem.
          </p>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#fbbf24]">1. Information We Collect</h2>
            <p>
              When you log in and play Flappy Pi using Pi Network Authentication (<code>Pi SDK</code>), we collect only
              the minimum information necessary to operate the game&apos;s leaderboard and achievement system:
            </p>
            <ul className="list-disc space-y-1 pl-5 text-white/85">
              <li>
                <strong>Pi Network User ID (<code>uid</code>):</strong> A unique identifier used to save your personal
                best score and unlocked achievement badges.
              </li>
              <li>
                <strong>Pi Network Username (<code>username</code>):</strong> Displayed publicly on the in-game
                &ldquo;Top 10 Pioneers&rdquo; leaderboard.
              </li>
              <li>
                <strong>Gameplay Data:</strong> Your game scores, session duration (for anti-cheat verification), and
                unlocked badge milestones.
              </li>
            </ul>
            <p className="rounded-xl border border-[#fbbf24]/30 bg-[#fbbf24]/10 p-3 text-xs text-[#fde68a]">
              <strong>Security Guarantee:</strong> We <strong>never</strong> collect, request, or store your 24-word
              wallet passphrase, private keys, email address, phone number, or physical location.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#fbbf24]">2. How We Use Your Information</h2>
            <ul className="list-disc space-y-1 pl-5 text-white/85">
              <li>Authenticate your Pioneer account via the official Pi Network SDK.</li>
              <li>Maintain and display the real-time global Top 10 Pioneers leaderboard.</li>
              <li>Sync your personal best scores and 5-tier achievement badges across sessions.</li>
              <li>Prevent score manipulation and ensure fair play for all users.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#fbbf24]">3. Data Storage and Security</h2>
            <p>
              Your gameplay records (<code>uid</code>, <code>username</code>, high scores, and badges) are securely
              stored on Google Cloud Firestore with strict server-side access controls. We do not sell, rent, or trade
              your personal information to any third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#fbbf24]">4. Third-Party Services</h2>
            <ul className="list-disc space-y-1 pl-5 text-white/85">
              <li>
                <strong>Pi Network SDK:</strong> For user authentication and social sharing within Pi Browser.
              </li>
              <li>
                <strong>Pi Ad Network (if enabled):</strong> To display non-intrusive advertisements in compliance with
                Pi Network policies.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#fbbf24]">5. User Rights &amp; Data Deletion</h2>
            <p>
              You may request the deletion of your leaderboard score and gameplay records at any time by contacting us
              through our developer support channel on the Pi Developer Portal.
            </p>
          </section>

          <div className="border-t border-white/15 pt-4 text-center text-xs text-white/60">
            <Link href="/terms" className="underline hover:text-[#fbbf24]">
              View Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
