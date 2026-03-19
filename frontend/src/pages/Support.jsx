import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { LifeBuoy, Mail, MessageSquare, ArrowRight, ChevronDown, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

const SUPPORT_CHANNELS = [
    {
        icon: MessageSquare,
        title: 'Live Chat',
        detail: 'Fast responses for order or product questions during business hours.',
    },
    {
        icon: Mail,
        title: 'Email',
        detail: 'support@nexora.in - We usually respond within 4 hours.',
    },
    {
        icon: LifeBuoy,
        title: 'Guided Help',
        detail: 'Track orders, returns, and warranty status from one place.',
    },
];

export default function Support() {
    const [openFaq, setOpenFaq] = useState(0);

    const faqs = useMemo(() => ([
        {
            q: 'Where is my order?',
            a: 'Use Track Order to see live shipment updates. If your tracking hasn’t updated in 24 hours, reach out and we’ll handle it.',
            icon: Truck,
        },
        {
            q: 'What is your return policy?',
            a: '30-day returns on eligible items in original condition. Start a return from your Order History or contact support.',
            icon: RefreshCw,
        },
        {
            q: 'How does warranty work?',
            a: 'All NEXORA devices include a 2-year warranty. If anything fails under normal use, we’ll repair or replace it.',
            icon: ShieldCheck,
        },
    ]), []);

    return (
        <section className="min-h-screen bg-[#f5f6f8] pt-28 pb-20 px-6">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <p className="text-xs uppercase tracking-[0.24em] text-blue-600 mb-3">Support</p>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight text-gray-900 mb-3">How can we help?</h1>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        Fast answers, smooth returns, and real humans when you need them. Start with the quick actions below.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6 items-start">
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {SUPPORT_CHANNELS.map(({ icon: Icon, title, detail }) => (
                                <article
                                    key={title}
                                    className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 duration-300 transition-transform"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                                        <Icon size={18} className="text-blue-600" />
                                    </div>
                                    <h2 className="text-lg font-bold text-gray-900 mb-2">{title}</h2>
                                    <p className="text-sm text-gray-500 leading-relaxed">{detail}</p>
                                </article>
                            ))}
                        </div>

                        <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                    <LifeBuoy size={18} className="text-blue-600" />
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900">Need shipping updates right now?</p>
                                    <p className="text-sm text-gray-500">Track your package in real time.</p>
                                </div>
                            </div>
                            <Link to="/track-order" className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800">
                                Track Order
                                <ArrowRight size={16} />
                            </Link>
                        </div>

                        <div className="bg-white border border-gray-200 rounded-2xl p-6">
                            <p className="text-xs font-mono tracking-widest uppercase text-gray-400 mb-4">Popular questions</p>
                            <div className="divide-y divide-gray-100">
                                {faqs.map(({ q, a, icon: Icon }, idx) => {
                                    const open = openFaq === idx;
                                    return (
                                        <div key={q} className="py-3">
                                            <button
                                                type="button"
                                                onClick={() => setOpenFaq((prev) => (prev === idx ? -1 : idx))}
                                                className="w-full flex items-center justify-between gap-4 text-left"
                                            >
                                                <div className="flex items-center gap-3 min-w-0">
                                                    <div className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
                                                        <Icon size={16} className="text-gray-700" />
                                                    </div>
                                                    <p className="font-semibold text-gray-900 truncate">{q}</p>
                                                </div>
                                                <ChevronDown
                                                    size={18}
                                                    className={`text-gray-400 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                                                />
                                            </button>
                                            <div className={`grid transition-[grid-template-rows,opacity] duration-300 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                                                <div className="overflow-hidden">
                                                    <p className="text-sm text-gray-600 leading-relaxed mt-3 pl-12 pr-2">{a}</p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <aside className="bg-white border border-gray-200 rounded-2xl p-6 shadow-soft">
                        <p className="text-xs font-mono tracking-widest uppercase text-gray-400 mb-3">Priority support</p>
                        <h2 className="text-2xl font-black tracking-tight text-gray-900 mb-2">We’ve got you.</h2>
                        <p className="text-sm text-gray-600 mb-6">
                            For urgent order issues, warranty claims, or account access, email us and we’ll respond quickly.
                        </p>
                        <a
                            href="mailto:support@nexora.in"
                            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                        >
                            <Mail size={16} />
                            Email support@nexora.in
                        </a>
                        <div className="mt-6 space-y-3 text-sm text-gray-600">
                            <div className="flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-green-500" />
                                <span>Typical response: under 4 hours</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-blue-600" />
                                <span>Warranty: 2 years on all devices</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-gray-400" />
                                <span>Returns: 30 days (eligible items)</span>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
}
