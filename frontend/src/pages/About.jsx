import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function About() {
    return (
        <section className="min-h-screen bg-[#f5f6f8] pt-28 pb-20 px-6">
            <div className="max-w-4xl mx-auto bg-white border border-gray-200 rounded-3xl p-8 md:p-12 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-6">
                    <Sparkles size={20} className="text-blue-600" />
                </div>

                <p className="text-xs uppercase tracking-[0.24em] text-blue-600 mb-3">About NEXORA</p>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight text-gray-900 mb-5">
                    Minimal form. Maximum intent.
                </h1>
                <p className="text-gray-600 text-lg leading-relaxed mb-4">
                    NEXORA builds precision tools for people who care deeply about performance,
                    longevity, and tactile quality. We combine engineering-first product thinking
                    with a restrained, premium design language.
                </p>
                <p className="text-gray-500 leading-relaxed mb-8">
                    This page is currently a clean placeholder while we prepare the full brand story,
                    manufacturing process, and sustainability details.
                </p>

                <div className="flex flex-wrap gap-3">
                    <Link
                        to="/catalog"
                        className="inline-flex items-center gap-2 bg-[#0071e3] hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold transition-colors"
                    >
                        Explore Catalog
                        <ArrowRight size={16} />
                    </Link>
                    <Link
                        to="/brand-story"
                        className="inline-flex items-center gap-2 border border-gray-200 hover:border-gray-300 text-gray-700 px-6 py-3 rounded-full font-semibold transition-colors"
                    >
                        Read Brand Story
                    </Link>
                </div>
            </div>
        </section>
    );
}
