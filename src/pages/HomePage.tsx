import { Link } from 'react-router-dom';
import { OrganicImage } from '../components/OrganicImage';
import { ArrowUpRight, Play, Activity, Brain, FileText, Users, BookOpen } from 'lucide-react';

const FEATURES = [
    { icon: Activity, label: 'Symptom Tracker', desc: 'Log 30+ symptoms daily', path: '/tracker', color: 'bg-rose-50 text-rose-600' },
    { icon: Brain, label: 'Daily Insights', desc: 'AI-powered wellness tips', path: '/insights', color: 'bg-violet-50 text-violet-600' },
    { icon: FileText, label: 'Doctor Report', desc: 'One-click PDF for OBGYN', path: '/report', color: 'bg-amber-50 text-amber-600' },
    { icon: Users, label: 'Community', desc: 'Anonymous support circles', path: '/community', color: 'bg-teal-50 text-teal-600' },
    { icon: BookOpen, label: 'Content Library', desc: 'Expert articles & videos', path: '/library', color: 'bg-indigo-50 text-indigo-600' },
];

export const HomePage = () => {
    return (
        <main className="px-4 md:px-12 pt-8 pb-20">
            {/* Hero Section */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Left Column: Big Organic Image */}
                <div className="lg:col-span-7 relative">
                    <OrganicImage
                        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop"
                        alt="Woman looking contemplative"
                        className="w-full h-[500px] md:h-[700px] shadow-2xl shadow-gray-200/50"
                    />

                    {/* Layered Elements on top of image */}
                    <div className="absolute top-10 right-10 md:-right-6 z-20">
                        <Link to="/tracker" className="relative group cursor-pointer block">
                            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border border-gray-900 flex items-center justify-center bg-white/10 backdrop-blur-sm group-hover:scale-110 transition-transform duration-500">
                                <ArrowUpRight size={32} className="stroke-[1.5]" />
                            </div>
                            <div className="absolute -top-2 -right-2 bg-white rounded-full px-3 py-1 text-xs font-bold border border-gray-100 shadow-sm">
                                Track Symptoms
                            </div>
                        </Link>
                    </div>

                    <div className="absolute bottom-12 left-8 md:left-[-20px] z-20 bg-white/80 backdrop-blur-xl p-4 rounded-[2rem] border border-white shadow-xl max-w-xs">
                        <div className="flex -space-x-3 mb-3 pl-2">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                                </div>
                            ))}
                            <div className="w-10 h-10 rounded-full border-2 border-white bg-black text-white flex items-center justify-center text-xs font-medium">1k+</div>
                        </div>
                        <div className="flex items-center justify-between px-2">
                            <div className="text-xs font-medium text-gray-500">Happy Members</div>
                            <div className="flex text-yellow-500 text-xs">★★★★★</div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Content */}
                <div className="lg:col-span-5 space-y-10 relative">
                    <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-teal-50/50 to-purple-50/50 blur-3xl rounded-full pointer-events-none" />

                    <div className="space-y-5">
                        <div className="inline-block px-4 py-1.5 rounded-full border border-gray-200 text-xs font-semibold bg-white uppercase tracking-wider backdrop-blur-sm">
                            / Your Intelligent Compass
                        </div>
                        <h1 className="text-4xl md:text-5xl font-serif font-medium leading-[1.1]">
                            Navigate menopause with <span className="italic">clarity & confidence</span>
                        </h1>
                        <p className="text-gray-500 text-base leading-relaxed">
                            Track symptoms, get personalized insights, connect with your community, and take control of your health journey.
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <Link to="/tracker" className="flex items-center gap-2 px-8 py-3 rounded-full bg-black text-white font-semibold hover:bg-gray-800 transition-colors">
                            Start Tracking <ArrowUpRight size={16} />
                        </Link>
                        <Link to="/community" className="flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 bg-white font-semibold hover:bg-gray-50 transition-colors">
                            <Play size={14} fill="black" /> Join Community
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="mt-24">
                <div className="text-center mb-12">
                    <div className="inline-block px-4 py-1.5 rounded-full border border-gray-200 text-xs font-semibold bg-white uppercase tracking-wider mb-4">
                        / Phase 1 Features
                    </div>
                    <h2 className="text-3xl md:text-4xl font-serif font-medium">Everything you need, in one place</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {FEATURES.map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <Link
                                key={feature.path}
                                to={feature.path}
                                className="group bg-white p-6 rounded-3xl border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-300 cursor-pointer"
                            >
                                <div className={`w-12 h-12 rounded-2xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <Icon size={22} />
                                </div>
                                <h3 className="font-semibold text-lg mb-1">{feature.label}</h3>
                                <p className="text-sm text-gray-500">{feature.desc}</p>
                                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-gray-400 group-hover:text-black transition-colors">
                                    Explore <ArrowUpRight size={12} />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>
        </main>
    );
};
