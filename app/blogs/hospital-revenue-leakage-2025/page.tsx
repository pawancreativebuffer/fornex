import Header from '@/component/layout/Header';
import Footer from '@/component/layout/Footer';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
    title: "Hospital Revenue Leakage Hit $132B: Why AI Has Not Fixed It",
    description: "Kodiak estimates US hospitals wrote off $132.2B in 2025 despite rising AI budgets. Most of it is bad debt, not denials. Here is where to focus first.",
    keywords: [
        "hospital revenue leakage 2025",
        "hospital bad debt write-offs",
        "final denial rate hospitals",
        "revenue cycle AI results",
        "Kodiak Solutions report"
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
                            Hospitals Spent Billions on Revenue Cycle AI. <span className="text-[#60C6B1]">They Wrote Off More Money Anyway.</span>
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
                                    <p className="font-medium text-white">December 7, 2026</p>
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
                                    src="/images/hospital-revenue-leakage-2025.webp"
                                    alt="Hospital finance professional reviewing a revenue cycle analytics dashboard showing the estimated $132.2 billion in US hospital revenue losses from bad debt and final insurance denials in 2025."
                                    className="w-full object-cover rounded-2xl mb-10 shadow-lg"
                                />

                                <div className="prose prose-lg max-w-none prose-slate prose-headings:text-[#1a2b3c] prose-headings:font-bold prose-p:text-gray-500 prose-p:leading-relaxed">
                                    <p className="text-sm text-slate-400 mb-6 font-medium">
                                        Last reviewed: December 2026. Fornex Health.
                                    </p>

                                    <p className="mb-6">
                                        Here is a number that should bother anyone who signed a revenue cycle AI contract this year. Kodiak Solutions estimates that US hospitals lost $132.2 billion in net revenue to bad debt and final insurance denials in 2025.
                                    </p>

                                    <p className="mb-6">
                                        The estimate comes from a November 4 analysis of the 2,400 hospitals and 375,000 physicians on Kodiak&apos;s platform. Those organizations wrote off $52.1 billion, up 17.6% from 2024. Kodiak extrapolated that to the country&apos;s roughly 6,100 hospitals to reach the national figure.
                                    </p>

                                    <p className="mb-10">
                                        The uncomfortable part is the context. Hospitals have been raising revenue cycle technology budgets for years. The write-off rates barely moved.
                                    </p>

                                    <h2 className="text-3xl font-bold mb-6">What Did the Kodiak Report Actually Find?</h2>

                                    <p className="mb-6">
                                        Kodiak found that bad debt and final denial write-offs together consume about 10% of hospital net revenue, and that neither measure has improved despite rising technology spending. Bad debt has hovered near 7% of net revenue for three years. Final denial write-offs have plateaued near 3%.
                                    </p>

                                    <p className="mb-10">
                                        Kodiak&apos;s own explanation is worth reading closely. Providers can lower their initial denial rates or work denied claims faster without reducing the revenue they eventually write off. Speed and recovery are different things.
                                    </p>

                                    <h2 className="text-3xl font-bold mb-6">Why Hasn&apos;t AI Moved the Number?</h2>

                                    <p className="mb-6">
                                        Because most of the leakage sits in a category most revenue cycle AI doesn&apos;t target. Do the arithmetic on Kodiak&apos;s averages. Bad debt at about 7% and final denials at about 3% means roughly 70% of all write-offs are bad debt.
                                    </p>

                                    <p className="mb-6">
                                        Most of the AI marketing in this space is about denials. Predict them, prevent them, appeal them faster. That work has value. It addresses the smaller slice.
                                    </p>

                                    <p className="mb-6">
                                        The larger slice is patient balances that never get collected. That&apos;s a different problem with different fixes: price transparency before service, financial assistance screening at registration, payment plans people can actually afford and early follow-up. A smart denial tool doesn&apos;t touch any of that.
                                    </p>

                                    <p className="mb-10">
                                        There&apos;s a second trap. Initial denial rate is the number vendors like to show, because it improves quickly. Final write-offs are the number your CFO cares about, because that&apos;s the money you never see. A tool can win on the first and do nothing for the second.
                                    </p>

                                    <img
                                        src="/images/hospital-revenue-leakage-2025-infographic.webp"
                                        alt="Infographic explaining hospital revenue leakage, the estimated split between bad debt and final insurance denials, limitations of revenue cycle AI and strategies including price transparency, financial assistance screening, payment plans and insurance verification."
                                        className="w-full object-cover rounded-2xl mb-10 shadow-lg"
                                    />

                                    <h2 className="text-3xl font-bold mb-6">Where Should Hospitals Look Instead?</h2>

                                    <p className="mb-6">
                                        Start by splitting your write-offs by cause, then match each cause to a fix. Many revenue cycle teams track denial rate weekly and bad debt quarterly, if at all. Flip that.
                                    </p>

                                    <p className="mb-6">
                                        Pull your last twelve months of write-offs and sort them into bad debt, final denials and everything else. If your split looks like the national average, most of your recoverable dollars are on the patient side. Then work backward through the registration workflow. Are estimates given before service? Is financial assistance screening done at the front desk or weeks later? Is coverage re-verified before the visit?
                                    </p>

                                    <p className="mb-10">
                                        That last question will matter more soon. Medicaid work requirements are scheduled to begin January 1, 2027, and every patient who loses coverage between scheduling and service becomes a bad debt risk.
                                    </p>

                                    <h2 className="text-3xl font-bold mb-6">What Should You Ask Your Revenue Cycle AI Vendor?</h2>

                                    <p className="mb-6">
                                        Ask which write-off category the tool changes, by how many dollars, against what baseline. Four questions sort the serious vendors from the rest:
                                    </p>

                                    <p className="mb-4">
                                        Does it reduce final write-off dollars or only initial denial rates?
                                    </p>

                                    <p className="mb-4">
                                        What was the customer&apos;s baseline before launch and who measured it?
                                    </p>

                                    <p className="mb-4">
                                        Which of the three categories does the claimed improvement come from?
                                    </p>

                                    <p className="mb-6">
                                        What happens to your results if payer behavior changes?
                                    </p>

                                    <p className="mb-10">
                                        We covered where AI deployments in revenue cycle go wrong in{' '}
                                        <Link href="/blogs/what-most-hospitals-get-wrong-when-deploying-ai-agents-in-revenue-cycle" className="text-[#60C6B1] hover:underline font-semibold">
                                            What Most Hospitals Get Wrong When Deploying AI Agents in Revenue Cycle
                                        </Link>. If you want a second opinion on where your own leakage sits, our{' '}
                                        <Link href="/services/medical-billing-and-revenue-cycle-management" className="text-[#60C6B1] hover:underline font-semibold">
                                            Medical Billing and Revenue Cycle Management
                                        </Link>{' '}
                                        team starts with exactly that breakdown.
                                    </p>

                                    <h2 className="text-3xl font-bold mb-6">About the Author</h2>

                                    <p className="mb-10">
                                        Written by the Fornex Health content team. Fornex builds billing infrastructure and healthcare software for US hospitals and health systems. See our work at{' '}
                                        <Link href="/blogs" className="text-[#60C6B1] hover:underline font-semibold">
                                            fornexhealth.com/blogs
                                        </Link>.
                                    </p>

                                    <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>

                                    <h3 className="text-xl font-bold mb-2">How much revenue did US hospitals lose to bad debt and denials in 2025?</h3>
                                    <p className="mb-6">
                                        Kodiak Solutions estimated $132.2 billion, extrapolated from $52.1 billion written off by the 2,400 hospitals and 375,000 physicians on its platform.
                                    </p>

                                    <h3 className="text-xl font-bold mb-2">Is most hospital revenue leakage caused by denials?</h3>
                                    <p className="mb-6">
                                        Not according to Kodiak&apos;s averages. Bad debt runs near 7% of net revenue and final denials near 3%, so roughly 70% of write-offs are bad debt.
                                    </p>

                                    <h3 className="text-xl font-bold mb-2">Why hasn&apos;t AI reduced hospital write-offs?</h3>
                                    <p className="mb-6">
                                        Many tools improve initial denial rates or speed up denial work, which doesn&apos;t necessarily reduce the revenue ultimately written off. Bad debt, the larger category, needs different fixes.
                                    </p>

                                    <h3 className="text-xl font-bold mb-2">What should hospitals track besides denial rate?</h3>
                                    <p className="mb-6">
                                        Final write-offs by cause, including bad debt, along with the share of patients given price estimates and screened for financial assistance before service.
                                    </p>

                                    <h3 className="text-xl font-bold mb-2">Does this mean revenue cycle AI is not worth buying?</h3>
                                    <p className="mb-10">
                                        No. It means buy against a specific category and a measured baseline instead of a general promise.
                                    </p>

                                    {/* Citations Section */}
                                    <div className="mt-10 pt-8 border-t border-slate-100 bg-[#1a2b3c] p-6 rounded-2xl">
                                        <h3 className="text-xl font-bold text-[#fff] mb-5">References</h3>
                                        <ol className="space-y-3 text-sm list-decimal pl-5 text-gray-300">
                                            <li>
                                                <a href="https://healthcaredive.com/news/hospitals-write-off-132b-ai-fails-to-move-needle-with-finances/874161" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline break-all">
                                                    Healthcare Dive: Hospitals Write Off $132B as AI Fails to Move the Needle With Finances
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://www.techtarget.com/revcyclemanagement/news/366654662/Hospitals-write-off-132B-as-AI-fails-to-move-the-needle-with-finances" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline break-all">
                                                    TechTarget Revenue Cycle Management: Hospitals Write Off $132B as AI Fails to Move the Needle With Finances
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://www.beckershospitalreview.com/finance/hospitals-132b-revenue-leakage-problem/" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline break-all">
                                                    Becker&apos;s Hospital Review: Hospitals&apos; $132B Revenue Leakage Problem
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://www.accountsrecovery.net/2026/11/06/hospitals-lost-132-billion-to-bad-debt-and-denials-in-2025-report/" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline break-all">
                                                    Accounts Recovery: Hospitals Lost $132 Billion to Bad Debt and Denials in 2025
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
                                <h4 className="text-2xl font-bold mb-4 relative z-10">Reducing Bad Debt &amp; Final Write-Offs?</h4>
                                <p className="text-white/90 mb-8 relative z-10">
                                    Whether you need pre-service price estimates, front-desk financial assistance screening, or revenue cycle automation focused on net recovery, let our team help close your leakage.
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
                                    <Link href="/blogs/what-most-hospitals-get-wrong-when-deploying-ai-agents-in-revenue-cycle" className="block group">
                                        <p className="text-xs text-[#60C6B1] font-bold uppercase tracking-wider mb-1">Revenue Cycle AI</p>
                                        <h5 className="font-bold text-[#1a2b3c] group-hover:text-[#60C6B1] transition-colors line-clamp-2">What Most Hospitals Get Wrong When Deploying AI Agents in Revenue Cycle</h5>
                                    </Link>
                                    <Link href="/blogs/medicaid-work-requirements-hospitals-2027" className="block group">
                                        <p className="text-xs text-[#60C6B1] font-bold uppercase tracking-wider mb-1">Medicaid Eligibility</p>
                                        <h5 className="font-bold text-[#1a2b3c] group-hover:text-[#60C6B1] transition-colors line-clamp-2">Medicaid Work Requirements Start January 1. CMS Just Offered States a Soft Landing.</h5>
                                    </Link>
                                    <Link href="/blogs/healthcare-revenue-cycle-management" className="block group">
                                        <p className="text-xs text-[#60C6B1] font-bold uppercase tracking-wider mb-1">Revenue Cycle</p>
                                        <h5 className="font-bold text-[#1a2b3c] group-hover:text-[#60C6B1] transition-colors line-clamp-2">Healthcare Revenue Cycle Management: The Complete Guide</h5>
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
