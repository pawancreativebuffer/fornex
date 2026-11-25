import Header from '@/component/layout/Header';
import Footer from '@/component/layout/Footer';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
    title: "Medicaid Work Requirements 2027: Hold-Harmless Explained",
    description: "CMS offered states a hold-harmless period until June 2027 on Medicaid work requirements. Here is what it means for hospital eligibility checks and revenue.",
    keywords: [
        "Medicaid work requirements hospitals 2027",
        "Medicaid hold-harmless period",
        "Medicaid eligibility verification hospital",
        "Medicaid coverage loss revenue cycle",
        "CMS state Medicaid directors letter"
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
                            Medicaid Work Requirements Start January 1. <span className="text-[#60C6B1]">CMS Just Offered States a Soft Landing.</span>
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
                                    <p className="font-medium text-white">November 24, 2026</p>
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
                                    src="/images/medicaid-work-requirements-hospitals-2027.webp"
                                    alt="Hospital registration staff assisting a patient with Medicaid eligibility while a CMS document and calendar highlight the 2027 work requirements and optional hold-harmless period."
                                    className="w-full object-cover rounded-2xl mb-10 shadow-lg"
                                />

                                <div className="prose prose-lg max-w-none prose-slate prose-headings:text-[#1a2b3c] prose-headings:font-bold prose-p:text-gray-500 prose-p:leading-relaxed">
                                    <p className="text-sm text-slate-400 mb-6 font-medium">
                                        Last reviewed: November 2026. Fornex Health.
                                    </p>

                                    <p className="mb-6">
                                        On November 13, CMS sent a letter to state Medicaid directors offering an optional hold-harmless period through the end of June 2027. It relates to the Medicaid work requirements scheduled to take effect on January 1, 2027.
                                    </p>

                                    <p className="mb-10">
                                        Circle the word “optional.” States decide whether to use the offer, so what your hospital sees in January depends on where you operate. If you work across several states, you may be dealing with different timelines at the same time.
                                    </p>

                                    <h2 className="text-3xl font-bold mb-6">What Did CMS Announce About Medicaid Work Requirements?</h2>

                                    <p className="mb-6">
                                        CMS told state Medicaid directors on November 13, 2026 that states may opt into a hold-harmless period lasting until the end of June 2027. The underlying work requirements are still scheduled to begin January 1, 2027.
                                    </p>

                                    <p className="mb-10">
                                        The reporting we found doesn’t spell out every term of the hold-harmless arrangement. Read the letter itself, or ask your state Medicaid agency, before you build a plan around it. What follows is an operational view, not a legal reading.
                                    </p>

                                    <h2 className="text-3xl font-bold mb-6">Why Does This Matter for Hospital Revenue?</h2>

                                    <p className="mb-6">
                                        Because coverage status will change faster than most registration workflows can track. A patient who was covered at scheduling may not be covered on the date of service, and the hospital finds out when the claim comes back.
                                    </p>

                                    <p className="mb-6">
                                        Eligibility problems were already a leading source of denials before any of this. One industry analysis puts registration and eligibility errors behind roughly 27% of all medical claim denials (<a href="https://www.certifyhealth.com/blog/10-healthcare-revenue-cycle-management-best-practices-for-2026/" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline font-semibold">CertifyHealth</a>). Add a population whose coverage is being reviewed against new requirements and that number has nowhere to go but up.
                                    </p>

                                    <p className="mb-10">
                                        The hold-harmless option may soften the first six months in states that take it. It also postpones the problem. A hospital that uses the extra time to rebuild its eligibility process comes out ahead. A hospital that treats it as a reprieve will face the same January in July.
                                    </p>

                                    <img
                                        src="/images/medicaid-work-requirements-2027-infographic.webp"
                                        alt="Infographic showing the Medicaid work requirements timeline, potential hospital claim denial risks and recommended billing team actions for eligibility verification and patient financial assistance."
                                        className="w-full object-cover rounded-2xl mb-10 shadow-lg"
                                    />

                                    <h2 className="text-3xl font-bold mb-6">What Should Billing Teams Do Before January 1?</h2>

                                    <p className="mb-6">
                                        Check eligibility more often than you do today, track failures separately and give financial counselors a script. Specifically:
                                    </p>

                                    <p className="mb-6">
                                        Ask your state Medicaid agency whether it is opting into the hold-harmless period and what the dates are. Don’t assume. Write the answer down for each state you serve.
                                    </p>

                                    <p className="mb-6">
                                        Verify Medicaid eligibility at scheduling, again a couple of days before the visit and again on the date of service. Many registration teams verify once and move on. That worked when coverage was stable.
                                    </p>

                                    <p className="mb-6">
                                        Give your financial counselors a plan for patients who lose coverage. Charity care and financial assistance applications take time, and the patient is in front of you at the worst possible moment to start one.
                                    </p>

                                    <p className="mb-6">
                                        Build two simple weekly numbers. The first is Medicaid eligibility failures per 1,000 registrations. The second is how many of those patients end up with financial assistance on file. Together they show whether coverage loss is turning into bad debt or being caught early. This is our recommendation, not a CMS requirement, and it takes a few hours to set up.
                                    </p>

                                    <p className="mb-6">
                                        Our earlier piece on the broader policy picture is still relevant:{' '}
                                        <Link href="/blogs/medicaid-cuts-2026-what-hospitals-must-do-now" className="text-[#60C6B1] hover:underline font-semibold">
                                            Medicaid Cuts 2026: What Hospitals Must Do Now
                                        </Link>. If your registration and billing workflows need a second pair of eyes, that is what our{' '}
                                        <Link href="/services/medical-billing-and-revenue-cycle-management" className="text-[#60C6B1] hover:underline font-semibold">
                                            Medical Billing and Revenue Cycle Management
                                        </Link>{' '}
                                        team does.
                                    </p>

                                    <h2 className="text-3xl font-bold mb-6">About the Author</h2>

                                    <p className="mb-10">
                                        Written by the Fornex Health content team. Fornex builds billing infrastructure and healthcare software for US hospitals and health systems. See our work at{' '}
                                        <Link href="/blogs" className="text-[#60C6B1] hover:underline font-semibold">
                                            fornexhealth.com/blogs
                                        </Link>.
                                    </p>

                                    <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>

                                    <h3 className="text-xl font-bold mb-2">When do Medicaid work requirements take effect?</h3>
                                    <p className="mb-6">
                                        January 1, 2027, according to the schedule CMS referenced in its November 13, 2026 letter to state Medicaid directors.
                                    </p>

                                    <h3 className="text-xl font-bold mb-2">What is the Medicaid hold-harmless period?</h3>
                                    <p className="mb-6">
                                        An optional period, offered by CMS to states, that runs until the end of June 2027 and relates to the work requirements. States choose whether to use it.
                                    </p>

                                    <h3 className="text-xl font-bold mb-2">Does every state get the hold-harmless period?</h3>
                                    <p className="mb-6">
                                        No. It is optional and state-level. Check with your state Medicaid agency.
                                    </p>

                                    <h3 className="text-xl font-bold mb-2">How could work requirements affect hospital billing?</h3>
                                    <p className="mb-6">
                                        Patients may lose Medicaid coverage between scheduling and the date of service, which raises eligibility denials and self-pay balances.
                                    </p>

                                    <h3 className="text-xl font-bold mb-2">What should registration teams change first?</h3>
                                    <p className="mb-10">
                                        Verify Medicaid eligibility more than once per encounter and train financial counselors to start assistance applications early.
                                    </p>

                                    {/* Citations Section */}
                                    <div className="mt-10 pt-8 border-t border-slate-100 bg-[#1a2b3c] p-6 rounded-2xl">
                                        <h3 className="text-xl font-bold text-[#fff] mb-5">References</h3>
                                        <ol className="space-y-3 text-sm list-decimal pl-5 text-gray-300">
                                            <li>
                                                <a href="https://www.legal500.com/intelligence/united-states/government-public-sector/holland-and-knight-health-dose-november-17-2026" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline break-all">
                                                    Holland &amp; Knight: Health Dose, November 17, 2026
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://www.sellersdorsey.com/insights/sellers-dorsey-digest/issue-262/" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline break-all">
                                                    Sellers Dorsey: Digest, Issue 262
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://healthexec.com/node/318966" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline break-all">
                                                    HealthExec: News You Need to Know Today, November 3, 2026
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://www.certifyhealth.com/blog/10-healthcare-revenue-cycle-management-best-practices-for-2026/" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline break-all">
                                                    CertifyHealth: 10 Healthcare Revenue Cycle Management Best Practices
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
                                <h4 className="text-2xl font-bold mb-4 relative z-10">Facing Medicaid Work Requirements &amp; Eligibility Challenges?</h4>
                                <p className="text-white/90 mb-8 relative z-10">
                                    Whether you need to rebuild eligibility verification workflows, reduce claim denial rates, or train financial counselors for coverage transitions, let our team optimize your revenue cycle.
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
                                    <Link href="/blogs/medicaid-cuts-2026-what-hospitals-must-do-now" className="block group">
                                        <p className="text-xs text-[#60C6B1] font-bold uppercase tracking-wider mb-1">Medicaid Policy</p>
                                        <h5 className="font-bold text-[#1a2b3c] group-hover:text-[#60C6B1] transition-colors line-clamp-2">Medicaid Cuts 2026: What Hospitals Must Do Now to Protect Margins and Patient Care</h5>
                                    </Link>
                                    <Link href="/blogs/hospital-operating-margins-2026" className="block group">
                                        <p className="text-xs text-[#60C6B1] font-bold uppercase tracking-wider mb-1">Hospital Margins</p>
                                        <h5 className="font-bold text-[#1a2b3c] group-hover:text-[#60C6B1] transition-colors line-clamp-2">Hospital Margins in 2026 Are Slim. The Strata Data Makes That Specific.</h5>
                                    </Link>
                                    <Link href="/blogs/healthcare-revenue-cycle-management" className="block group">
                                        <p className="text-xs text-[#60C6B1] font-bold uppercase tracking-wider mb-1">Revenue Cycle</p>
                                        <h5 className="font-bold text-[#1a2b3c] group-hover:text-[#60C6B1] transition-colors line-clamp-2">Healthcare Revenue Cycle Management: Strategies to Prevent Denials and Accelerate Cash Flow</h5>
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
