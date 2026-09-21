import Link from "next/link";
import { Gamepad2, ArrowLeft, Scale, ShieldAlert, FileCheck, HelpCircle } from "lucide-react";

export const metadata = {
  title: "Terms of Service | Game Arena - Dvs solution",
  description:
    "Terms of Service for Game Arena, operated by Dvs solution. Read our user agreement, copyright policies, and platform rules.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen py-6 sm:py-10 px-3 sm:px-6 max-w-5xl mx-auto flex flex-col gap-6 sm:gap-8">
      {/* Top Bar Navigation */}
      <div className="flex items-center justify-between bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-md border border-white/60">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-teal-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Games</span>
        </Link>
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-cyan-500 to-teal-500 flex items-center justify-center text-white shadow-sm">
            <Gamepad2 className="w-4 h-4" />
          </div>
          <span className="text-base sm:text-lg font-black tracking-tight text-slate-900">
            GAME<span className="text-teal-500">ARENA</span>
          </span>
        </Link>
      </div>

      {/* Hero Header */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-10 shadow-xl border border-white/60 space-y-3">
        <div className="flex items-center gap-2 text-teal-600 font-bold text-xs uppercase tracking-wider">
          <Scale className="w-4 h-4" />
          <span>User Agreement</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Terms of Service
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Last updated: September 2026 • Operated by <strong>Dvs solution</strong>
        </p>
      </div>

      {/* Main Content */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-10 shadow-xl border border-white/60 space-y-8 text-slate-700 text-sm sm:text-base leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-teal-500" />
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing and using <strong>Game Arena</strong> (the &quot;Service&quot;), operated by <strong>Dvs solution</strong>, you accept and agree to be bound by the terms and provisions of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.
          </p>
          <p>
            If you do not agree to abide by the above, please do not use this service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
            <Scale className="w-5 h-5 text-teal-500" />
            2. Intellectual Property & Game Ownership
          </h2>
          <p>
            Game Arena is a gaming portal that curates, hosts, and embeds free web games developed by independent creators and recognized game studios.
          </p>
          <p>
            All game titles, trademarks, logos, audio tracks, and artwork remain the exclusive property of their respective creators and publishers. Game Arena does not claim ownership over any third-party games showcased on this platform.
          </p>
          <p>
            The Game Arena brand, custom website code, visual theme, bento grid layout, and leaderboard systems are the proprietary property of <strong>Dvs solution</strong>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-teal-500" />
            3. DMCA & Copyright Infringement Notices
          </h2>
          <p>
            Dvs solution respects the intellectual property rights of others. If you believe that your copyrighted work has been copied in a way that constitutes copyright infringement and is accessible on Game Arena, please notify us immediately with the following details:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Identification of the copyrighted work claimed to have been infringed.</li>
            <li>Identification of the material that is claimed to be infringing and its location on Game Arena.</li>
            <li>Your contact information (name, email address, telephone number).</li>
            <li>A statement of good faith belief that the use is not authorized by the copyright owner.</li>
          </ul>
          <p>
            Please send your copyright inquiries via our{" "}
            <Link href="/contact" className="text-teal-600 font-bold underline">
              Contact Us page
            </Link>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-teal-500" />
            4. Permitted Use & Code of Conduct
          </h2>
          <p>Users of Game Arena agree to the following:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>You will use the platform for personal, non-commercial entertainment purposes only.</li>
            <li>You will not use automated bots, scrapers, or scripts to manipulate leaderboards or overload our servers.</li>
            <li>You will not submit offensive, harmful, or defamatory player names on our public leaderboards.</li>
            <li>You will not attempt to exploit, decompile, or reverse engineer any part of our website infrastructure.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-teal-500" />
            5. Disclaimer of Warranties & Limitation of Liability
          </h2>
          <p>
            The games and services provided on Game Arena are provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without warranties of any kind, either express or implied.
          </p>
          <p>
            In no event shall <strong>Dvs solution</strong>, its officers, employees, or partners be liable for any direct, indirect, incidental, or consequential damages resulting from your use or inability to use the platform.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
            <Scale className="w-5 h-5 text-teal-500" />
            6. Changes to Terms
          </h2>
          <p>
            Dvs solution reserves the right to modify or replace these Terms of Service at any time. Continued use of the website following any changes signifies your acceptance of the updated terms.
          </p>
        </section>

        <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>© {new Date().getFullYear()} Game Arena. All rights reserved by Dvs solution.</p>
          <div className="flex items-center gap-4 font-bold">
            <Link href="/about" className="hover:text-teal-600">About Us</Link>
            <Link href="/privacy" className="hover:text-teal-600">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-teal-600">Contact Us</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
