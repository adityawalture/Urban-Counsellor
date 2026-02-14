import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Heart, Users, Search, Send, Clock, TrendingUp } from 'lucide-react';

const CIRCLES = [
    { id: 'hrt', name: 'HRT Users', members: 2340, posts: 156, emoji: '💊', color: 'bg-blue-50 border-blue-200' },
    { id: 'natural', name: 'Natural Remedies', members: 1890, posts: 203, emoji: '🌿', color: 'bg-green-50 border-green-200' },
    { id: 'work', name: 'Workplace Venting', members: 1450, posts: 89, emoji: '💼', color: 'bg-amber-50 border-amber-200' },
    { id: 'sleep', name: 'Sleep Warriors', members: 980, posts: 67, emoji: '🌙', color: 'bg-indigo-50 border-indigo-200' },
    { id: 'fitness', name: 'Fitness & Movement', members: 760, posts: 45, emoji: '🧘', color: 'bg-teal-50 border-teal-200' },
    { id: 'recipes', name: 'Meno-Friendly Recipes', members: 1120, posts: 98, emoji: '🥗', color: 'bg-rose-50 border-rose-200' },
];

const MOCK_POSTS = [
    {
        id: 1, author: 'Anonymous Moonflower', avatar: '🌸', time: '2h ago',
        content: "Day 3 of magnesium glycinate before bed. For the first time in months, I slept 6 hours straight! Anyone else finding this helpful?",
        likes: 42, replies: 12, circle: 'HRT Users',
    },
    {
        id: 2, author: 'Anonymous Sage', avatar: '🍃', time: '4h ago',
        content: "Had my first hot flash during an important presentation today. My face turned tomato red. But you know what? I just said 'power surge moment!' and everyone laughed. We need to normalize this! 💪",
        likes: 89, replies: 24, circle: 'Workplace Venting',
    },
    {
        id: 3, author: 'Anonymous Star', avatar: '⭐', time: '6h ago',
        content: "Question for the group: has anyone successfully switched from oral estrogen to patches? My doctor suggested it but I'm nervous about the transition.",
        likes: 15, replies: 31, circle: 'HRT Users',
    },
];

export const Community = () => {
    const [activeCircle, setActiveCircle] = useState('hrt');
    const [searchQuery, setSearchQuery] = useState('');
    const [newPost, setNewPost] = useState('');
    const [likedPosts, setLikedPosts] = useState<number[]>([]);

    const toggleLike = (postId: number) => {
        setLikedPosts(prev => prev.includes(postId) ? prev.filter(id => id !== postId) : [...prev, postId]);
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-serif font-bold">Community Circles</h1>
                    <p className="text-gray-500 mt-1 text-sm">Anonymous, safe spaces to connect and share</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1"><Users size={12} /> 8.5k members</span>
                </div>
            </div>

            <div className="relative mb-6">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search discussions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-gray-300 transition-all"
                />
            </div>

            <div className="flex gap-3 overflow-x-auto pb-4 mb-6 scrollbar-hide">
                {CIRCLES.map(circle => (
                    <motion.button
                        key={circle.id}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setActiveCircle(circle.id)}
                        className={`flex items-center gap-3 px-5 py-3 rounded-2xl border shrink-0 transition-all ${activeCircle === circle.id
                                ? 'bg-black text-white border-black'
                                : `${circle.color} hover:shadow-sm`
                            }`}
                    >
                        <span className="text-xl">{circle.emoji}</span>
                        <div className="text-left">
                            <div className="text-sm font-semibold whitespace-nowrap">{circle.name}</div>
                            <div className={`text-[10px] ${activeCircle === circle.id ? 'text-gray-300' : 'text-gray-400'}`}>{circle.members.toLocaleString()} members</div>
                        </div>
                    </motion.button>
                ))}
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-6">
                <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-200 to-rose-200 flex items-center justify-center text-lg shrink-0">✨</div>
                    <div className="flex-1">
                        <textarea
                            placeholder="Share your experience anonymously..."
                            value={newPost}
                            onChange={(e) => setNewPost(e.target.value)}
                            rows={2}
                            className="w-full resize-none text-sm focus:outline-none placeholder-gray-400"
                        />
                        <div className="flex items-center justify-between mt-2">
                            <span className="text-[10px] text-gray-400">Your identity is always anonymous</span>
                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center gap-1.5 px-5 py-2 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-800 transition-colors"
                            >
                                <Send size={14} /> Post
                            </motion.button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Recent Discussions</h2>
                    <div className="flex items-center gap-1 text-xs text-gray-400"><TrendingUp size={12} /> Trending</div>
                </div>
                {MOCK_POSTS.map((post, i) => (
                    <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-lg">{post.avatar}</div>
                            <div className="flex-1">
                                <span className="text-sm font-semibold">{post.author}</span>
                                <div className="flex items-center gap-2 text-[10px] text-gray-400">
                                    <Clock size={10} /> {post.time} · {post.circle}
                                </div>
                            </div>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed mb-4">{post.content}</p>
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => toggleLike(post.id)}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${likedPosts.includes(post.id) ? 'bg-rose-50 text-rose-500 border border-rose-200' : 'bg-gray-50 text-gray-500 border border-gray-100 hover:bg-rose-50'
                                    }`}
                            >
                                <Heart size={14} fill={likedPosts.includes(post.id) ? 'currentColor' : 'none'} /> {post.likes + (likedPosts.includes(post.id) ? 1 : 0)}
                            </button>
                            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 text-gray-500 border border-gray-100 text-xs font-medium hover:bg-gray-100 transition-colors">
                                <MessageCircle size={14} /> {post.replies} replies
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
