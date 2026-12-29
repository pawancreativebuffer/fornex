import Header from '@/component/layout/Header';
import Footer from '@/component/layout/Footer';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
    title: "Medicare 2027 Fee Schedule: What Billing Teams Must Do",
    description: "CMS cut the 2027 Medicare physician conversion factor by up to 2.31%. Here is what changes on January 1 and how billing teams should prepare for it now.",
    keywords: [
        "2027 Medicare physician fee schedule",
        "Medicare conversion factor 2027",
        "physician fee schedule final rule",
        "modifier 25 payment adjustment",
        "practice billing 2027"
    ],
};

export default function BlogPost() {
    return (
        <main className="min-h-screen bg-[#F8FAFC]">
            {/* Header Section */}
            <section className="relative overflow-hidden bg-[#1a2b3c] min-h-[60vh] flex flex-col">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#60C6B1] rounded-full blur-[150px] opacity-30 pointer-events-none"></div>
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500 rounded-full blur-[150px] opacity-20 pointer-events-none"></div>

                <Header />

                <div className="flex-1 flex items-center relative z-10">
                    <div className="max-w-[1400px] mx-auto px-4 w-full py-10 lg:py-15 text-center">
                        <Link
                            href="/blogs"
                            className="inline-flex items-center gap-2 text-[#60C6B1] mb-8 hover:gap-3 transition-all duration-300 font-medium group mx-auto"
                        >
                            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                            Back to Insights
                        </Link>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-[1.1] max-w-6xl mx-auto">
                            The 2027 Medicare Fee Schedule Is Final. <span className="text-[#60C6B1]">Here&apos;s What Billing Teams Should Do Before January 1.</span>
                        </h1>

                        <div className="flex flex-wrap items-center justify-center gap-8 text-white/80">
                            <div className="flex gap-3">
                                <div className="w-10 h-10 rounded-full bg-[#60C6B1]/20 flex items-center justify-center border border-[#60C6B1]/30">
                                    <User size={18} className="text-[#60C6B1]" />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-white/50 font-medium text-left">Author</p>
                                    <p className="font-medium text-white">ForNex Health</p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <div className="w-10 h-10 rounded-full bg-[#60C6B1]/20 flex items-center justify-center border border-[#60C6B1]/30">
                                    <Calendar size={18} className="text-[#60C6B1]" />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-white/50 font-medium text-left">Published</p>
                                    <p className="font-medium text-white">December 21, 2026</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-15 relative z-20">
                <div className="max-w-[1400px] mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Main Article */}
                        <div className="lg:col-span-8">
                            <div className="bg-white rounded-3xl p-4 md:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100">
                                <img
                                    src="/images/2027-medicare-physician-fee-schedule.webp"
                                    alt="Hospital entrance illustrating the 2027 Medicare fee schedule cut, with conversion factors of $32.63, down 2.31% for non-APM clinicians, and $32.95, down 1.83% for APM participants."
                                    className="w-full object-cover rounded-2xl mb-10 shadow-lg"
                                />

                                <div className="prose prose-lg max-w-none prose-slate prose-headings:text-[#1a2b3c] prose-headings:font-bold prose-p:text-gray-500 prose-p:leading-relaxed">
                                    <p className="text-sm text-slate-400 mb-6 font-medium">
                                        Last reviewed: December 2026. Fornex Health.
                                    </p>

                                    <p className="mb-6">
                                        CMS released the CY 2027 Medicare Physician Fee Schedule final rule on November 4 and published it in the Federal Register on November 9. Most provisions take effect January 1, 2027.
                                    </p>

                                    <p className="mb-10">
                                        The headline is a pay cut. The detail is where billing teams earn their keep.
                                    </p>

                                    <h2 className="text-3xl font-bold mb-6">What Is the 2027 Medicare Conversion Factor?</h2>

                                    <p className="mb-6">
                                        For clinicians in a qualifying alternative payment model, the 2027 conversion factor is $32.95, down about 1.83% from $33.57. For everyone else, it&apos;s $32.63, down 2.31% from $33.40.
                                    </p>

                                    <p className="mb-6">
                                        Three moving parts explain the drop. The temporary 2.5% payment increase that applied in 2026 expires. The statutory update adds 0.75% for qualifying APM participants and 0.25% for others. And a budget neutrality adjustment landed at minus 0.12%, where the proposed rule had shown plus 0.53%.
                                    </p>

                                    <p className="mb-6">
                                        That swing in the budget neutrality number is a good reminder that proposed rules and final rules differ. Budget from the final one.
                                    </p>

                                    <p className="mb-10">
                                        The ACC&apos;s analysis puts this in a longer pattern: the conversion factor cut follows the 2.5% efficiency adjustment adopted in 2026 and cuts in each year back to 2021. The 2.5% work RVU efficiency adjustment stays in place for applicable services.
                                    </p>

                                    <h2 className="text-3xl font-bold mb-6">What Else Changed in the Final Rule?</h2>

                                    <p className="mb-6">
                                        Practice expense methodology changed, same-day visit payment changed and telehealth and remote monitoring rules shifted. Four items matter most to billing operations.
                                    </p>

                                    <p className="mb-6">
                                        Practice expense: CMS finalized a two-year phase-out of the indirect practice cost index, a practice expense stabilization adjustment and changes to how indirect costs are allocated. Specialty impact varies. One neurosurgery analysis estimates combined reductions of 3.8% to 4.3%. Yours may be better or worse.
                                    </p>

                                    <p className="mb-6">
                                        Modifier 25: CMS finalized a payment adjustment when a physician or another physician in the same practice reports a separately identifiable office or outpatient E/M visit with modifier 25 on the same day as a procedure with a 0-day global period. If your specialty does a lot of same-day visit-plus-procedure work, read that section of the rule closely.
                                    </p>

                                    <p className="mb-6">
                                        Telehealth: the originating site facility fee (Q3014) rises to $32.68, reflecting the final 2.6% update.
                                    </p>

                                    <p className="mb-10">
                                        Remote monitoring: RPM and RTM billing also changes on January 1. That deserves its own discussion and we cover it separately.
                                    </p>

                                    <img
                                        src="/images/2027-medicare-physician-fee-schedule-infographic.webp"
                                        alt="Infographic of 2027 Medicare changes to practice expense, modifier 25 and the telehealth fee, with billing steps to model impact, check payer contracts and audit claims."
                                        className="w-full object-cover rounded-2xl mb-10 shadow-lg"
                                    />

                                    <h2 className="text-3xl font-bold mb-6">What Should Billing Teams Do Now?</h2>

                                    <p className="mb-6">
                                        Model the revenue impact by service line, update your fee schedules and audit the code patterns the rule targets. A practical order of work:
                                    </p>

                                    <p className="mb-6">
                                        Pull CMS&apos;s specialty impact file for your mix and compare it to your actual volumes. The published specialty averages are a starting point. Your own CPT distribution is the real answer.
                                    </p>

                                    <p className="mb-6">
                                        Update contract and payer escalators. Any commercial contract priced as a percentage of Medicare changes automatically when the conversion factor changes. Find those contracts now.
                                    </p>

                                    <p className="mb-6">
                                        Audit modifier 25 use. Pull twelve months of same-day E/M plus 0-day procedure claims, check documentation and see how many fall under the new adjustment.
                                    </p>

                                    <p className="mb-6">
                                        Rebuild the cash flow forecast. A cut of around 2% on Medicare volume is manageable in a healthy practice and painful in a thin one.
                                    </p>

                                    <p className="mb-6">
                                        If you&apos;re also dealing with the denial and leakage side of the picture, our guide to{' '}
                                        <Link href="/blogs/medical-billing-automation-stop-revenue-leakage-now" className="text-[#60C6B1] hover:underline font-semibold">
                                            medical billing automation
                                        </Link>{' '}
                                        covers where automation helps. For rate-change modeling and billing workflow cleanup, our{' '}
                                        <Link href="/services/medical-billing-and-revenue-cycle-management" className="text-[#60C6B1] hover:underline font-semibold">
                                            Medical Billing and Revenue Cycle Management
                                        </Link>{' '}
                                        team can help.
                                    </p>

                                    <p className="mb-10">
                                        This post summarizes public coverage of the final rule and isn&apos;t legal advice. Confirm details against the rule itself or with your compliance counsel.
                                    </p>

                                    <h2 className="text-3xl font-bold mb-6">About the Author</h2>

                                    <p className="mb-10">
                                        Written by the Fornex Health content team. Fornex builds billing infrastructure and healthcare software for US healthcare organizations. See our work at{' '}
                                        <Link href="/blogs" className="text-[#60C6B1] hover:underline font-semibold">
                                            fornexhealth.com/blogs
                                        </Link>.
                                    </p>

                                    <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>

                                    <h3 className="text-xl font-bold mb-2">When was the CY 2027 Medicare Physician Fee Schedule final rule released?</h3>
                                    <p className="mb-6">
                                        November 4, 2026, with Federal Register publication on November 9. Most provisions take effect January 1, 2027.
                                    </p>

                                    <h3 className="text-xl font-bold mb-2">What is the 2027 conversion factor?</h3>
                                    <p className="mb-6">
                                        $32.95 for qualifying APM participants (down about 1.83%) and $32.63 for others (down 2.31%).
                                    </p>

                                    <h3 className="text-xl font-bold mb-2">Why did the conversion factor drop?</h3>
                                    <p className="mb-6">
                                        The temporary 2.5% increase from 2026 expired, partly offset by small statutory updates and reduced by a minus 0.12% budget neutrality adjustment.
                                    </p>

                                    <h3 className="text-xl font-bold mb-2">What is the modifier 25 change?</h3>
                                    <p className="mb-6">
                                        CMS finalized a payment adjustment for a separately identifiable E/M visit reported with modifier 25 on the same day as a 0-day global procedure.
                                    </p>

                                    <h3 className="text-xl font-bold mb-2">Does the 2.5% efficiency adjustment continue?</h3>
                                    <p className="mb-10">
                                        Yes. The work RVU efficiency adjustment adopted for 2026 remains in effect for applicable services.
                                    </p>

                                    {/* Citations Section */}
                                    <div className="mt-10 pt-8 border-t border-slate-100 bg-[#1a2b3c] p-6 rounded-2xl">
                                        <h3 className="text-xl font-bold text-[#fff] mb-5">References</h3>
                                        <ol className="space-y-3 text-sm list-decimal pl-5 text-gray-300">
                                            <li>
                                                <a href="https://www.cms.gov/newsroom/fact-sheets/calendar-year-cy-2027-medicare-physician-fee-schedule-final-rule" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline break-all">
                                                    CMS: CY 2027 Medicare Physician Fee Schedule Final Rule Fact Sheet
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://www.hklaw.com/en/insights/publications/2026/11/cms-issues-cy-2027-medicare-physician-fee-schedule-final-rule" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline break-all">
                                                    Holland &amp; Knight: CMS Issues CY 2027 Medicare Physician Fee Schedule Final Rule
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://www.acc.org/Latest-in-Cardiology/Articles/2026/11/06/19/51/2027-Medicare-Physician-Fee-Schedule-Final-Rule-An-ACC-Advocacy-Deep-Dive" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline break-all">
                                                    American College of Cardiology: 2027 Medicare Physician Fee Schedule Final Rule: An ACC Advocacy Deep Dive
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://www.aha.org/news/headline/2026-11-04-cms-issues-cy-2027-physician-fee-schedule-final-rule" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline break-all">
                                                    AHA News: CMS Issues CY 2027 Physician Fee Schedule Final Rule
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://www.bakerlaw.com/insights/cms-releases-the-2027-medicare-physician-fee-schedule-final-rule/" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline break-all">
                                                    BakerHostetler: CMS Releases the 2027 Medicare Physician Fee Schedule Final Rule
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://www.aans.org/advocacy/articles/2027-medicare-physician-fee-schedule-final-rule-cms-1848-f-summary-and-analysis/" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline break-all">
                                                    AANS: 2027 Medicare Physician Fee Schedule Final Rule Summary and Analysis
                                                </a>
                                            </li>
                                        </ol>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-10 h-fit">
                            {/* CTA Card */}
                            <div className="bg-[#60C6B1] rounded-3xl p-8 text-white relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110 duration-500"></div>
                                <h4 className="text-2xl font-bold mb-4 relative z-10">Preparing Your Billing Team for CY 2027 Medicare Cuts?</h4>
                                <p className="text-white/90 mb-8 relative z-10">
                                    Whether you need to model CPT-level revenue impact, update Medicare-linked commercial payer contracts, or audit modifier 25 claims, let our RCM experts help protect your margins.
                                </p>
                                <a
                                    href="https://calendly.com/pawan_panwar/letstalk"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block w-full py-4 bg-white text-[#60C6B1] rounded-xl font-medium text-center hover:bg-[#1a2b3c] hover:text-white transition-all duration-300 relative z-10 shadow-lg"
                                >
                                    Talk to Our Experts
                                </a>
                            </div>

                            {/* Other Blogs */}
                            <div className="bg-white rounded-3xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-slate-100">
                                <h4 className="text-xl font-bold text-[#1a2b3c] mb-6">Related Insights</h4>
                                <div className="space-y-6">
                                    <Link href="/blogs/medical-billing-automation-stop-revenue-leakage-now" className="block group">
                                        <p className="text-xs text-[#60C6B1] font-bold uppercase tracking-wider mb-1">Medical Billing</p>
                                        <h5 className="font-bold text-[#1a2b3c] group-hover:text-[#60C6B1] transition-colors line-clamp-2">Medical Billing Automation: How to Stop Revenue Leakage Now</h5>
                                    </Link>
                                    <Link href="/blogs/hospital-revenue-leakage-2025" className="block group">
                                        <p className="text-xs text-[#60C6B1] font-bold uppercase tracking-wider mb-1">Revenue Cycle</p>
                                        <h5 className="font-bold text-[#1a2b3c] group-hover:text-[#60C6B1] transition-colors line-clamp-2">Hospitals Spent Billions on Revenue Cycle AI. They Wrote Off More Money Anyway.</h5>
                                    </Link>
                                    <Link href="/blogs/medicaid-work-requirements-hospitals-2027" className="block group">
                                        <p className="text-xs text-[#60C6B1] font-bold uppercase tracking-wider mb-1">Medicaid Policy</p>
                                        <h5 className="font-bold text-[#1a2b3c] group-hover:text-[#60C6B1] transition-colors line-clamp-2">Medicaid Work Requirements Start January 1. CMS Just Offered States a Soft Landing.</h5>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
