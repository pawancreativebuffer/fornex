import Header from '@/component/layout/Header';
import Footer from '@/component/layout/Footer';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
    title: "CMS Extends Home Health Enrollment Moratorium: What Now",
    description: "CMS extended its home health agency enrollment moratorium six months from November 12. Here is what it means for existing agencies, billing and compliance.",
    keywords: [
        "home health agency enrollment moratorium",
        "CMS home health moratorium 2026",
        "home health compliance billing",
        "home care documentation audit",
        "home health fraud enforcement"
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
                            CMS Extended the Home Health Enrollment Moratorium. <span className="text-[#60C6B1]">Existing Agencies Should Read This Twice.</span>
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
                                    <p className="font-medium text-white">December 3, 2026</p>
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
                                    src="/images/cms-home-health-enrollment-moratorium-2026.webp"
                                    alt="Home healthcare nurse assisting an elderly patient alongside a CMS enrollment moratorium notice and calendar highlighting the six-month extension effective November 12, 2026."
                                    className="w-full object-cover rounded-2xl mb-10 shadow-lg"
                                />

                                <div className="prose prose-lg max-w-none prose-slate prose-headings:text-[#1a2b3c] prose-headings:font-bold prose-p:text-gray-500 prose-p:leading-relaxed">
                                    <p className="text-sm text-slate-400 mb-6 font-medium">
                                        Last reviewed: November 2026. Fornex Health.
                                    </p>

                                    <p className="mb-6">
                                        On November 12, CMS announced it is extending its moratorium on enrollment of home health agencies for another six months. The extension took effect that day.
                                    </p>

                                    <p className="mb-10">
                                        If you run an established agency, your first reaction may be relief. Fewer new competitors. That reaction is understandable and incomplete. A moratorium is a fraud-prevention tool, and the attention that comes with it lands on agencies that are already billing.
                                    </p>

                                    <h2 className="text-3xl font-bold mb-6">What Does the Home Health Enrollment Moratorium Mean?</h2>

                                    <p className="mb-6">
                                        A moratorium pauses new Medicare enrollment of home health agencies. CMS announced on November 12, 2026 that it is extending the pause for six months. Agencies that are already enrolled aren’t directly blocked from billing.
                                    </p>

                                    <p className="mb-10">
                                        The sources we found don’t list the geographic scope of this extension. CMS has used enrollment moratoria in designated areas before, so check the official notice for your service area instead of assuming it applies everywhere.
                                    </p>

                                    <h2 className="text-3xl font-bold mb-6">Why Should Existing Agencies Care?</h2>

                                    <p className="mb-6">
                                        Because enforcement is the context. The moratorium arrives alongside several signals pointing the same way.
                                    </p>

                                    <p className="mb-6">
                                        In June, the DOJ announced a national healthcare fraud takedown charging 455 defendants in schemes totaling $6.5 billion, naming home health and personal care as high-risk service lines (<a href="https://www.caremarketing.com/doj-fraud-home-care-compliance-marketing/" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline font-semibold">CareMark</a>). Reporting at the time said CMS was also using analytics to flag billing outliers across all providers. On November 12, six senators led by Sen. Wyden wrote to CMS Administrator Oz about program integrity efforts, including the Medicaid Integrity Program.
                                    </p>

                                    <p className="mb-10">
                                        An honest agency with sloppy records can look like a dishonest one in a data model. Visit notes that don’t support the service billed, care plans that haven’t been reviewed in months and EVV timestamp mismatches all create patterns. Nobody asks about your intent first.
                                    </p>

                                    <img
                                        src="/images/cms-home-health-enrollment-moratorium-infographic.webp"
                                        alt="Infographic explaining the CMS home health enrollment moratorium extension, its impact on existing agencies and key compliance actions involving face-to-face documentation, authorizations, visit notes, EVV records and care plans."
                                        className="w-full object-cover rounded-2xl mb-10 shadow-lg"
                                    />

                                    <h2 className="text-3xl font-bold mb-6">What Should Established Agencies Do Now?</h2>

                                    <p className="mb-6">
                                        Audit the documentation chain from intake to claim, starting with the pieces auditors request first.
                                    </p>

                                    <p className="mb-6">
                                        Check that every active admission has complete face-to-face documentation and a confirmed authorization on file. Most intake failures start there, and we cover the full workflow in our{' '}
                                        <Link href="/blogs/home-care-patient-intake-the-complete-operational-guide" className="text-[#60C6B1] hover:underline font-semibold">
                                            home care patient intake guide
                                        </Link>.
                                    </p>

                                    <p className="mb-6">
                                        Compare a sample of recent claims to visit notes and EVV records. If the three don’t tell the same story, find out why before a reviewer does.
                                    </p>

                                    <p className="mb-6">
                                        Review care plans for update dates. A plan that hasn’t changed while the patient’s condition has is the most common mismatch we see.
                                    </p>

                                    <p className="mb-10">
                                        Then look at the money side. Our{' '}
                                        <Link href="/blogs/home-care-billing-management-revenue-cycle-guide" className="text-[#60C6B1] hover:underline font-semibold">
                                            home care billing management guide
                                        </Link>{' '}
                                        walks through the stages where agencies lose revenue and where documentation gaps turn into denials.
                                    </p>

                                    <h2 className="text-3xl font-bold mb-6">About the Author</h2>

                                    <p className="mb-10">
                                        Written by the Fornex Health content team. Fornex builds healthcare software and billing infrastructure for US healthcare organizations, including home care agencies. See our work at{' '}
                                        <Link href="/blogs" className="text-[#60C6B1] hover:underline font-semibold">
                                            fornexhealth.com/blogs
                                        </Link>.
                                    </p>

                                    <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>

                                    <h3 className="text-xl font-bold mb-2">What did CMS announce on November 12, 2026?</h3>
                                    <p className="mb-6">
                                        CMS extended its moratorium on enrollment of home health agencies for another six months, effective November 12, 2026.
                                    </p>

                                    <h3 className="text-xl font-bold mb-2">Does the moratorium stop existing agencies from billing Medicare?</h3>
                                    <p className="mb-6">
                                        A moratorium pauses new enrollments. Agencies already enrolled aren’t directly blocked, but you should confirm details in the official notice.
                                    </p>

                                    <h3 className="text-xl font-bold mb-2">Where does the moratorium apply?</h3>
                                    <p className="mb-6">
                                        The sources we reviewed don’t specify. Check CMS’s notice for the geographic scope that covers your agency.
                                    </p>

                                    <h3 className="text-xl font-bold mb-2">Why is CMS extending it?</h3>
                                    <p className="mb-6">
                                        Moratoria are fraud-prevention tools. The extension arrived amid heavy federal enforcement attention on home health and personal care.
                                    </p>

                                    <h3 className="text-xl font-bold mb-2">How can agencies reduce audit risk?</h3>
                                    <p className="mb-10">
                                        Make sure visit notes, care plans, EVV records and claims tell a consistent story, and keep authorizations and face-to-face documentation current.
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
                                                <a href="https://www.caremarketing.com/doj-fraud-home-care-compliance-marketing/" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline break-all">
                                                    CareMark: DOJ 2026 Fraud Takedown: Home Care Compliance
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://kffhealthnews.org/morning-breakout/health-industry-111826/" target="_blank" rel="noopener noreferrer" className="text-[#60C6B1] hover:underline break-all">
                                                    KFF Health News: Morning Briefing, November 18, 2026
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
                                <h4 className="text-2xl font-bold mb-4 relative z-10">Strengthening Home Health Compliance &amp; Billing?</h4>
                                <p className="text-white/90 mb-8 relative z-10">
                                    Whether you need to audit intake-to-claim documentation, align EVV records with visit notes, or prevent billing denials, let our team support your agency’s compliance.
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
                                    <Link href="/blogs/home-care-patient-intake-the-complete-operational-guide" className="block group">
                                        <p className="text-xs text-[#60C6B1] font-bold uppercase tracking-wider mb-1">Home Care Intake</p>
                                        <h5 className="font-bold text-[#1a2b3c] group-hover:text-[#60C6B1] transition-colors line-clamp-2">Home Care Patient Intake: The Complete Operational Guide</h5>
                                    </Link>
                                    <Link href="/blogs/home-care-billing-management-revenue-cycle-guide" className="block group">
                                        <p className="text-xs text-[#60C6B1] font-bold uppercase tracking-wider mb-1">Home Care Billing</p>
                                        <h5 className="font-bold text-[#1a2b3c] group-hover:text-[#60C6B1] transition-colors line-clamp-2">Home Care Billing Management: The Revenue Cycle Guide</h5>
                                    </Link>
                                    <Link href="/blogs/evv-compliance-home-care-billing" className="block group">
                                        <p className="text-xs text-[#60C6B1] font-bold uppercase tracking-wider mb-1">EVV Compliance</p>
                                        <h5 className="font-bold text-[#1a2b3c] group-hover:text-[#60C6B1] transition-colors line-clamp-2">EVV Compliance in Home Care Billing: What Agencies Need to Know</h5>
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
