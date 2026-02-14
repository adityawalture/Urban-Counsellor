import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Flame, Moon, Brain, Heart, Zap, Frown, CloudRain, ThermometerSun, BedDouble, Scale, Droplets, Eye, Ear, ChevronDown, ChevronUp, Calendar, TrendingUp } from 'lucide-react';

const SYMPTOM_CATEGORIES = [
    {
        name: 'Vasomotor',
        color: 'bg-rose-50 border-rose-200 text-rose-700',
        activeColor: 'bg-rose-500 text-white border-rose-500',
        symptoms: [
            { id: 'hot-flashes', label: 'Hot Flashes', icon: Flame },
            { id: 'night-sweats', label: 'Night Sweats', icon: Moon },
            { id: 'chills', label: 'Chills', icon: ThermometerSun },
        ]
    },
    {
        name: 'Neurological',
        color: 'bg-violet-50 border-violet-200 text-violet-700',
        activeColor: 'bg-violet-500 text-white border-violet-500',
        symptoms: [
            { id: 'brain-fog', label: 'Brain Fog', icon: Brain },
            { id: 'headaches', label: 'Headaches', icon: Zap },
            { id: 'dizziness', label: 'Dizziness', icon: Eye },
            { id: 'tinnitus', label: 'Tinnitus', icon: Ear },
        ]
    },
    {
        name: 'Emotional',
        color: 'bg-amber-50 border-amber-200 text-amber-700',
        activeColor: 'bg-amber-500 text-white border-amber-500',
        symptoms: [
            { id: 'anxiety', label: 'Anxiety', icon: CloudRain },
            { id: 'mood-swings', label: 'Mood Swings', icon: Frown },
            { id: 'irritability', label: 'Irritability', icon: Zap },
            { id: 'low-mood', label: 'Low Mood', icon: CloudRain },
        ]
    },
    {
        name: 'Physical',
        color: 'bg-teal-50 border-teal-200 text-teal-700',
        activeColor: 'bg-teal-500 text-white border-teal-500',
        symptoms: [
            { id: 'joint-pain', label: 'Joint Pain', icon: Heart },
            { id: 'fatigue', label: 'Fatigue', icon: BedDouble },
            { id: 'weight-gain', label: 'Weight Changes', icon: Scale },
            { id: 'dry-skin', label: 'Dry Skin', icon: Droplets },
            { id: 'insomnia', label: 'Insomnia', icon: Moon },
            { id: 'palpitations', label: 'Palpitations', icon: Heart },
        ]
    },
];

type SeverityLevel = 0 | 1 | 2 | 3;
const SEVERITY_LABELS = ['None', 'Mild', 'Moderate', 'Severe'];
const SEVERITY_COLORS = ['bg-gray-200', 'bg-yellow-400', 'bg-orange-400', 'bg-red-500'];

export const SymptomTracker = () => {
    const [logged, setLogged] = useState<Record<string, SeverityLevel>>({});
    const [expandedCategory, setExpandedCategory] = useState<string | null>('Vasomotor');
    const [saved, setSaved] = useState(false);

    const toggleSymptom = (id: string, severity: SeverityLevel) => {
        setLogged(prev => ({ ...prev, [id]: prev[id] === severity ? 0 : severity }));
        setSaved(false);
    };

    const activeCount = Object.values(logged).filter(v => v > 0).length;

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-serif font-bold">Symptom Tracker</h1>
                    <p className="text-gray-500 mt-1 text-sm">Tap symptoms to log their severity today</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2">
                        <Calendar size={16} className="text-gray-400" />
                        <span className="text-sm font-medium">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                    </div>
                    <div className="bg-black text-white rounded-full px-4 py-2 text-sm font-semibold">
                        {activeCount} logged
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-4 mb-8 bg-white rounded-2xl p-4 border border-gray-100">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Severity:</span>
                {SEVERITY_LABELS.map((label, i) => (
                    <div key={label} className="flex items-center gap-1.5">
                        <div className={`w-3 h-3 rounded-full ${SEVERITY_COLORS[i]}`} />
                        <span className="text-xs text-gray-600">{label}</span>
                    </div>
                ))}
            </div>

            <div className="space-y-3">
                {SYMPTOM_CATEGORIES.map(category => (
                    <div key={category.name} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                        <button
                            onClick={() => setExpandedCategory(expandedCategory === category.name ? null : category.name)}
                            className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${category.color}`}>{category.name}</span>
                                <span className="text-xs text-gray-400">{category.symptoms.length} symptoms</span>
                            </div>
                            {expandedCategory === category.name ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                        </button>
                        <AnimatePresence>
                            {expandedCategory === category.name && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-hidden"
                                >
                                    <div className="px-5 pb-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {category.symptoms.map(symptom => {
                                            const Icon = symptom.icon;
                                            const currentSeverity = logged[symptom.id] || 0;
                                            return (
                                                <div key={symptom.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100">
                                                    <div className="flex items-center gap-3">
                                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${currentSeverity > 0 ? category.activeColor : category.color} transition-colors`}>
                                                            <Icon size={18} />
                                                        </div>
                                                        <span className="text-sm font-medium">{symptom.label}</span>
                                                    </div>
                                                    <div className="flex gap-1.5">
                                                        {([1, 2, 3] as SeverityLevel[]).map(sev => (
                                                            <button
                                                                key={sev}
                                                                onClick={() => toggleSymptom(symptom.id, sev)}
                                                                className={`w-7 h-7 rounded-full text-[10px] font-bold transition-all ${currentSeverity === sev ? SEVERITY_COLORS[sev] + ' text-white scale-110' : 'bg-gray-200 text-gray-500 hover:bg-gray-300'}`}
                                                            >
                                                                {sev}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>

            <div className="mt-8 flex justify-center">
                <motion.button
                    onClick={handleSave}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-2 px-10 py-4 rounded-full font-semibold text-lg transition-all ${saved ? 'bg-green-500 text-white' : 'bg-black text-white hover:bg-gray-800'}`}
                >
                    {saved ? <><Check size={20} /> Saved!</> : <><TrendingUp size={20} /> Save Today's Log</>}
                </motion.button>
            </div>
        </div>
    );
};
