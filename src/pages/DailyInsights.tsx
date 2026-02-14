import { motion } from 'framer-motion';
import { Sun, Moon, Droplets, Brain, Flame, Lightbulb, Sparkles, ChevronRight } from 'lucide-react';

const MOCK_INSIGHTS = [
    {
        type: 'alert',
        icon: Moon,
        color: 'bg-indigo-500',
        title: 'Sleep Quality Dropped',
        body: 'You logged insomnia 3 of the last 5 nights. Try a 10-min guided relaxation before bed tonight.',
        action: 'Start Relaxation →',
    },
    {
        type: 'correlation',
        icon: Brain,
        color: 'bg-violet-500',
        title: 'Brain Fog ↔ Sleep Link',
        body: 'Your brain fog tends to spike the day after poor sleep. Prioritizing sleep tonight could help you feel sharper tomorrow.',
        action: null,
    },
    {
        type: 'positive',
        icon: Sparkles,
        color: 'bg-emerald-500',
        title: 'Hot Flashes Improving',
        body: "Your hot flash frequency has decreased by 30% this week compared to last week. Keep up the great work!",
        action: null,
    },
];

const SYMPTOM_TREND = [
    { day: 'Mon', hot: 3, mood: 2, sleep: 1 },
    { day: 'Tue', hot: 2, mood: 3, sleep: 2 },
    { day: 'Wed', hot: 1, mood: 2, sleep: 3 },
    { day: 'Thu', hot: 2, mood: 1, sleep: 2 },
    { day: 'Fri', hot: 3, mood: 2, sleep: 1 },
    { day: 'Sat', hot: 1, mood: 1, sleep: 2 },
    { day: 'Sun', hot: 2, mood: 3, sleep: 3 },
];

const QUICK_ACTIONS = [
    { label: '5-Min Breathing', emoji: '🫁', bg: 'bg-sky-50 border-sky-200' },
    { label: 'Cooling Technique', emoji: '❄️', bg: 'bg-blue-50 border-blue-200' },
    { label: 'Mood Journal', emoji: '📝', bg: 'bg-amber-50 border-amber-200' },
    { label: 'Stretch Routine', emoji: '🧘', bg: 'bg-teal-50 border-teal-200' },
];

export const DailyInsights = () => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <div className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                    <Sun className="text-amber-400" size={24} />
                    <span className="text-sm text-gray-500">{today}</span>
                </div>
                <h1 className="text-3xl font-serif font-bold">Good Morning ☀️</h1>
                <p className="text-gray-500 mt-1">Here's your personalized daily brief</p>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-6 border border-emerald-100 mb-6"
            >
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-1">Today's Wellness Score</p>
                        <div className="flex items-end gap-2">
                            <span className="text-5xl font-serif font-bold text-emerald-700">72</span>
                            <span className="text-emerald-500 text-sm font-medium mb-2">/100</span>
                        </div>
                        <p className="text-emerald-600 text-sm mt-1">↑ 5 points from yesterday</p>
                    </div>
                    <div className="w-24 h-24 rounded-full border-4 border-emerald-300 bg-white flex items-center justify-center">
                        <Sparkles className="text-emerald-500" size={32} />
                    </div>
                </div>
            </motion.div>

            <div className="space-y-4 mb-8">
                <h2 className="text-lg font-semibold flex items-center gap-2"><Lightbulb size={18} className="text-amber-400" /> Insights for You</h2>
                {MOCK_INSIGHTS.map((insight, i) => {
                    const Icon = insight.icon;
                    return (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.15 }}
                            className="bg-white rounded-2xl p-5 border border-gray-100 hover:shadow-md transition-shadow"
                        >
                            <div className="flex gap-4">
                                <div className={`w-10 h-10 rounded-full ${insight.color} text-white flex items-center justify-center shrink-0`}>
                                    <Icon size={18} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-sm">{insight.title}</h3>
                                    <p className="text-gray-500 text-sm mt-1">{insight.body}</p>
                                    {insight.action && (
                                        <button className="mt-3 text-sm font-semibold text-black flex items-center gap-1 hover:gap-2 transition-all">
                                            {insight.action} <ChevronRight size={14} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 mb-8">
                <h2 className="text-lg font-semibold mb-4">This Week's Trend</h2>
                <div className="grid grid-cols-7 gap-2 mb-4">
                    {SYMPTOM_TREND.map((day, i) => (
                        <div key={i} className="text-center">
                            <span className="text-[10px] text-gray-400 font-medium">{day.day}</span>
                            <div className="flex flex-col items-center gap-1 mt-2">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold ${day.hot >= 3 ? 'bg-red-400' : day.hot >= 2 ? 'bg-orange-300' : 'bg-green-300'}`}>{day.hot}</div>
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold ${day.mood >= 3 ? 'bg-red-400' : day.mood >= 2 ? 'bg-orange-300' : 'bg-green-300'}`}>{day.mood}</div>
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold ${day.sleep >= 3 ? 'bg-red-400' : day.sleep >= 2 ? 'bg-orange-300' : 'bg-green-300'}`}>{day.sleep}</div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex gap-6 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><Flame size={12} className="text-rose-400" /> Hot Flashes</span>
                    <span className="flex items-center gap-1"><Droplets size={12} className="text-violet-400" /> Mood</span>
                    <span className="flex items-center gap-1"><Moon size={12} className="text-indigo-400" /> Sleep</span>
                </div>
            </div>

            <div>
                <h2 className="text-lg font-semibold mb-4">Quick Relief Actions</h2>
                <div className="grid grid-cols-2 gap-3">
                    {QUICK_ACTIONS.map(action => (
                        <motion.button
                            key={action.label}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className={`flex items-center gap-3 p-4 rounded-2xl border ${action.bg} hover:shadow-sm transition-shadow cursor-pointer`}
                        >
                            <span className="text-2xl">{action.emoji}</span>
                            <span className="text-sm font-semibold">{action.label}</span>
                        </motion.button>
                    ))}
                </div>
            </div>
        </div>
    );
};
