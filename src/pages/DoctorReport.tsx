import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Calendar, Flame, Moon, Brain, Heart, Printer, Share2, CheckCircle } from 'lucide-react';

const MOCK_REPORT_DATA = {
    period: 'Jan 15 - Feb 14, 2026',
    totalLogs: 28,
    topSymptoms: [
        { name: 'Hot Flashes', icon: Flame, avg: 2.3, trend: 'decreasing', color: 'text-rose-500' },
        { name: 'Insomnia', icon: Moon, avg: 2.8, trend: 'stable', color: 'text-indigo-500' },
        { name: 'Brain Fog', icon: Brain, avg: 1.9, trend: 'increasing', color: 'text-violet-500' },
        { name: 'Joint Pain', icon: Heart, avg: 1.5, trend: 'decreasing', color: 'text-teal-500' },
    ],
    notes: [
        'Hot flash frequency has decreased 25% over the tracking period.',
        'Sleep disturbances are most common on weeknights.',
        'Brain fog correlates strongly with nights of poor sleep.',
        'Joint pain severity is highest on low-activity days.',
    ],
};

export const DoctorReport = () => {
    const [generating, setGenerating] = useState(false);
    const [generated, setGenerated] = useState(false);

    const handleGenerate = () => {
        setGenerating(true);
        setTimeout(() => {
            setGenerating(false);
            setGenerated(true);
        }, 2000);
    };

    const trendLabel = (t: string) => {
        if (t === 'decreasing') return '↓ Improving';
        if (t === 'increasing') return '↑ Worsening';
        return '→ Stable';
    };
    const trendColor = (t: string) => {
        if (t === 'decreasing') return 'text-green-600 bg-green-50';
        if (t === 'increasing') return 'text-red-600 bg-red-50';
        return 'text-gray-600 bg-gray-100';
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-serif font-bold">Doctor Report</h1>
                    <p className="text-gray-500 mt-1 text-sm">One-click PDF for your OBGYN visit</p>
                </div>
                <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2">
                    <Calendar size={16} className="text-gray-400" />
                    <span className="text-sm font-medium">{MOCK_REPORT_DATA.period}</span>
                </div>
            </div>

            {/* Report Preview Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl border border-gray-100 overflow-hidden mb-6"
            >
                {/* Report Header */}
                <div className="bg-gradient-to-r from-gray-900 to-gray-700 text-white p-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <FileText size={24} />
                            <div>
                                <h2 className="font-serif text-xl font-bold">LUMINA Health Report</h2>
                                <p className="text-gray-300 text-sm">Menopause Symptom Summary</p>
                            </div>
                        </div>
                        <div className="text-right text-sm text-ga-300">
                            <p className="text-gray-300">{MOCK_REPORT_DATA.totalLogs} days tracked</p>
                            <p className="text-white font-semibold">{MOCK_REPORT_DATA.period}</p>
                        </div>
                    </div>
                </div>

                {/* Top Symptoms Table */}
                <div className="p-6">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">Top Symptoms Overview</h3>
                    <div className="space-y-3">
                        {MOCK_REPORT_DATA.topSymptoms.map(symptom => {
                            const Icon = symptom.icon;
                            return (
                                <div key={symptom.name} className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-100">
                                    <div className="flex items-center gap-3">
                                        <Icon size={20} className={symptom.color} />
                                        <span className="font-medium text-sm">{symptom.name}</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <span className="text-lg font-bold">{symptom.avg}</span>
                                            <span className="text-xs text-gray-400 ml-1">/3 avg</span>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${trendColor(symptom.trend)}`}>
                                            {trendLabel(symptom.trend)}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* AI Notes */}
                <div className="px-6 pb-6">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">Key Observations</h3>
                    <div className="space-y-2">
                        {MOCK_REPORT_DATA.notes.map((note, i) => (
                            <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-amber-50/50 border border-amber-100/50">
                                <CheckCircle size={16} className="text-amber-500 mt-0.5 shrink-0" />
                                <p className="text-sm text-gray-700">{note}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 justify-center">
                <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={handleGenerate}
                    disabled={generating}
                    className={`flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all ${generated ? 'bg-green-500 text-white' : generating ? 'bg-gray-300 text-gray-500 cursor-wait' : 'bg-black text-white hover:bg-gray-800'
                        }`}
                >
                    {generating ? (
                        <><span className="animate-spin">⏳</span> Generating PDF...</>
                    ) : generated ? (
                        <><Download size={20} /> Download PDF</>
                    ) : (
                        <><FileText size={20} /> Generate PDF Report</>
                    )}
                </motion.button>
                <button className="flex items-center gap-2 px-6 py-4 rounded-full border border-gray-200 bg-white font-semibold hover:bg-gray-50 transition-colors">
                    <Printer size={18} /> Print
                </button>
                <button className="flex items-center gap-2 px-6 py-4 rounded-full border border-gray-200 bg-white font-semibold hover:bg-gray-50 transition-colors">
                    <Share2 size={18} /> Share with Doctor
                </button>
            </div>
        </div>
    );
};
