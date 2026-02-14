import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Play, Clock, Search, Bookmark } from 'lucide-react';

const CATEGORIES = ['All', 'Hot Flashes', 'Sleep', 'Nutrition', 'Mental Health', 'Exercise', 'HRT'];

const ARTICLES = [
    {
        id: 1, type: 'article', category: 'Hot Flashes',
        title: 'Understanding Why Hot Flashes Happen',
        subtitle: 'The science behind vasomotor symptoms and what your body is telling you.',
        readTime: '5 min read', image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&auto=format&fit=crop',
        featured: true, tag: 'Popular',
    },
    {
        id: 2, type: 'video', category: 'Sleep',
        title: '10-Minute Guided Relaxation for Better Sleep',
        subtitle: 'A calming visualization designed specifically for menopausal insomnia.',
        readTime: '10 min', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&auto=format&fit=crop',
        featured: false, tag: 'New',
    },
    {
        id: 3, type: 'article', category: 'Nutrition',
        title: 'The Menopause-Friendly Plate',
        subtitle: 'Foods that fight inflammation, support bone health, and balance hormones.',
        readTime: '7 min read', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&auto=format&fit=crop',
        featured: false, tag: 'Expert',
    },
    {
        id: 4, type: 'video', category: 'Exercise',
        title: 'Low-Impact HIIT for Joint Pain Days',
        subtitle: 'Stay active without aggravating your joints. Modify any move to your comfort level.',
        readTime: '15 min', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&auto=format&fit=crop',
        featured: false, tag: null,
    },
    {
        id: 5, type: 'article', category: 'Mental Health',
        title: 'Brain Fog Is Real: Strategies That Work',
        subtitle: 'Cognitive changes during menopause and evidence-based techniques to stay sharp.',
        readTime: '6 min read', image: 'https://images.unsplash.com/photo-1493836512294-502baa1986e2?w=400&auto=format&fit=crop',
        featured: false, tag: 'Trending',
    },
    {
        id: 6, type: 'article', category: 'HRT',
        title: "HRT Demystified: Risks, Benefits, and Who It's For",
        subtitle: 'An evidence-based guide to Hormone Replacement Therapy from our medical advisors.',
        readTime: '8 min read', image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&auto=format&fit=crop',
        featured: false, tag: 'Expert',
    },
];

export const ContentLibrary = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [bookmarked, setBookmarked] = useState<number[]>([]);

    const filtered = ARTICLES.filter(a =>
        (activeCategory === 'All' || a.category === activeCategory) &&
        (searchQuery === '' || a.title.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const featured = ARTICLES.find(a => a.featured);

    const toggleBookmark = (id: number) => {
        setBookmarked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-serif font-bold">Content Library</h1>
                    <p className="text-gray-500 mt-1 text-sm">Evidence-based articles & videos curated by experts</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                    <BookOpen size={14} /> {ARTICLES.length} resources
                </div>
            </div>

            <div className="relative mb-6">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search articles and videos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-gray-300 transition-all"
                />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
                {CATEGORIES.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeCategory === cat ? 'bg-black text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {featured && activeCategory === 'All' && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative rounded-3xl overflow-hidden mb-8 cursor-pointer group"
                >
                    <img src={featured.image} alt={featured.title} className="w-full h-[300px] object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold">{featured.category}</span>
                            <span className="bg-amber-400 text-black px-3 py-1 rounded-full text-xs font-bold">⭐ Featured</span>
                        </div>
                        <h2 className="text-2xl font-serif font-bold text-white mb-2">{featured.title}</h2>
                        <p className="text-gray-300 text-sm">{featured.subtitle}</p>
                        <div className="flex items-center gap-3 mt-4 text-white/70 text-xs">
                            <Clock size={12} /> {featured.readTime}
                        </div>
                    </div>
                </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filtered.filter(a => !a.featured || activeCategory !== 'All').map((article, i) => (
                    <motion.div
                        key={article.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer"
                    >
                        <div className="relative h-40 overflow-hidden">
                            <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            {article.type === 'video' && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Play size={20} fill="black" className="ml-0.5" />
                                    </div>
                                </div>
                            )}
                            {article.tag && (
                                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                    {article.tag}
                                </span>
                            )}
                            <button
                                onClick={(e) => { e.stopPropagation(); toggleBookmark(article.id); }}
                                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                            >
                                <Bookmark size={14} fill={bookmarked.includes(article.id) ? 'black' : 'none'} />
                            </button>
                        </div>
                        <div className="p-5">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{article.category}</span>
                                <span className="text-gray-300">·</span>
                                <span className="flex items-center gap-1 text-[10px] text-gray-400"><Clock size={10} /> {article.readTime}</span>
                            </div>
                            <h3 className="font-semibold text-sm mb-1 group-hover:text-black transition-colors">{article.title}</h3>
                            <p className="text-xs text-gray-500 line-clamp-2">{article.subtitle}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
