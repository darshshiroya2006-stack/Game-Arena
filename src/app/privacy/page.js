import Link from "next/link";
import { Gamepad2, ArrowLeft, Shield, Lock, Eye, FileText, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Game Arena - Dvs solution",
  description:
    "Privacy Policy for Game Arena, operated by Dvs solution. Learn how we handle data, cookies, Google AdSense, and protect your privacy.",
};

export default function PrivacyPolicyPage() {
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
          <Shield className="w-4 h-4" />
          <span>Legal & Transparency</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Last updated: September 2026 • Operated by <strong>Dvs solution</strong>
        </p>
      </div>

      {/* Main Policy Content */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-10 shadow-xl border border-white/60 space-y-8 text-slate-700 text-sm sm:text-base leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-teal-500" />
            1. Overview & Consent
          </h2>
          <p>
            At <strong>Game Arena</strong> (accessible from our web domain), operated by <strong>Dvs solution</strong>, one of our main priorities is the privacy of our visitors. This Privacy Policy document outlines the types of information collected and recorded by Game Arena and how we use it.
          </p>
          <p>
            By using our website, you hereby consent to our Privacy Policy and agree to its terms. If you have additional questions or require more information about our Privacy Policy, please do not hesitate to contact us.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
            <Eye className="w-5 h-5 text-teal-500" />
            2. Log Files
          </h2>
          <p>
            Game Arena follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this as part of hosting services&apos; analytics. The information collected by log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable. The purpose of the information is for analyzing trends, administering the site, tracking users&apos; movement on the website, and gathering demographic information.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
            <Lock className="w-5 h-5 text-teal-500" />
            3. Cookies and Web Beacons
          </h2>
          <p>
            Like any other website, Game Arena uses &apos;cookies&apos;. These cookies are used to store information including visitors&apos; preferences (such as your favorite games and leaderboard usernames), and the pages on the website that the visitor accessed or visited. The information is used to optimize the users&apos; experience by customizing our web page content based on visitors&apos; browser type and/or other information.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
            <Shield className="w-5 h-5 text-teal-500" />
            4. Google DoubleClick DART Cookie & Third-Party Advertising
          </h2>
          <p>
            Google is one of our third-party vendors on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to our site and other sites on the internet.
          </p>
          <p>
            Visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at the following URL:{" "}
            <a
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-600 font-bold underline"
            >
              https://policies.google.com/technologies/ads
            </a>
          </p>
          <p>
            Third-party ad servers or ad networks use technologies like cookies, JavaScript, or Web Beacons that are used in their respective advertisements and links that appear on Game Arena, which are sent directly to users&apos; browser. They automatically receive your IP address when this occurs. These technologies are used to measure the effectiveness of their advertising campaigns and/or to personalize the advertising content that you see on websites that you visit.
          </p>
          <p className="text-xs text-slate-500 italic">
            Note that Game Arena has no access to or control over these cookies that are used by third-party advertisers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-teal-500" />
            5. CCPA Privacy Rights (Do Not Sell My Personal Information)
          </h2>
          <p>Under the CCPA, among other rights, California consumers have the right to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Request that a business disclose the categories and specific pieces of personal data collected about consumers.</li>
            <li>Request that a business delete any personal data about the consumer that a business has collected.</li>
            <li>Request that a business that sells a consumer&apos;s personal data, not sell the consumer&apos;s personal data.</li>
          </ul>
          <p>
            If you make a request, we have one month to respond to you. If you would like to exercise any of these rights, please contact us.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-teal-500" />
            6. GDPR Data Protection Rights
          </h2>
          <p>
            We want to make sure you are fully aware of all of your data protection rights. Every user is entitled to the following:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>The right to access</strong> – You have the right to request copies of your personal data.</li>
            <li><strong>The right to rectification</strong> – You have the right to request that we correct any information you believe is inaccurate.</li>
            <li><strong>The right to erasure</strong> – You have the right to request that we erase your personal data under certain conditions.</li>
            <li><strong>The right to restrict processing</strong> – You have the right to request that we restrict the processing of your personal data.</li>
            <li><strong>The right to data portability</strong> – You have the right to request that we transfer the data that we have collected to another organization.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
            <Shield className="w-5 h-5 text-teal-500" />
            7. Children&apos;s Information (COPPA Compliance)
          </h2>
          <p>
            Another part of our priority is adding protection for children while using the internet. We encourage parents and guardians to observe, participate in, and/or monitor and guide their online activity.
          </p>
          <p>
            Game Arena does not knowingly collect any Personal Identifiable Information from children under the age of 13. If you think that your child provided this kind of information on our website, we strongly encourage you to contact us immediately and we will do our best efforts to promptly remove such information from our records.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-teal-500" />
            8. Contact Information
          </h2>
          <p>
            If you have any questions or suggestions about our Privacy Policy, please contact <strong>Dvs solution</strong> through our{" "}
            <Link href="/contact" className="text-teal-600 font-bold underline">
              Contact Us page
            </Link>.
          </p>
        </section>

        <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>© {new Date().getFullYear()} Game Arena. All rights reserved by Dvs solution.</p>
          <div className="flex items-center gap-4 font-bold">
            <Link href="/about" className="hover:text-teal-600">About Us</Link>
            <Link href="/terms" className="hover:text-teal-600">Terms of Service</Link>
            <Link href="/contact" className="hover:text-teal-600">Contact Us</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
