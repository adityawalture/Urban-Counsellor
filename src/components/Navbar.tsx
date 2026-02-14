import { Link, useLocation } from 'react-router-dom';
import { Menu, Search, User, X } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
    { label: 'Home', path: '/' },
    { label: 'Tracker', path: '/tracker' },
    { label: 'Insights', path: '/insights' },
    { label: 'Report', path: '/report' },
    { label: 'Community', path: '/community' },
    { label: 'Library', path: '/library' },
];

export const Navbar = () => {
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            <nav className="flex justify-between items-center py-4 px-4 md:px-12 bg-white/80 backdrop-blur-xl sticky top-0 z-50 border-b border-gray-100">
                <Link to="/" className="text-2xl font-serif font-bold tracking-tight">LUMINA</Link>

                <div className="hidden md:flex items-center gap-1 bg-gray-50 px-2 py-1.5 rounded-full border border-gray-100">
                    {NAV_LINKS.map(link => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${location.pathname === link.path
                                ? 'bg-black text-white'
                                : 'text-gray-600 hover:bg-gray-200/60'
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    <button className="hidden md:flex p-2.5 rounded-full bg-gray-50 border border-gray-100 hover:bg-gray-100 transition-colors"><Search size={16} /></button>
                    <div className="hidden md:flex items-center gap-2 pl-4 pr-1 py-1 bg-gray-50 border border-gray-100 rounded-full">
                        <span className="text-xs font-semibold">Login</span>
                        <div className="h-8 w-8 rounded-full bg-black text-white flex items-center justify-center"><User size={14} /></div>
                    </div>
                    <button onClick={() => setMobileOpen(true)} className="md:hidden p-2"><Menu size={22} /></button>
                </div>
            </nav>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="fixed inset-0 z-[100] bg-white">
                    <div className="flex justify-between items-center p-4 border-b border-gray-100">
                        <Link to="/" className="text-2xl font-serif font-bold" onClick={() => setMobileOpen(false)}>LUMINA</Link>
                        <button onClick={() => setMobileOpen(false)}><X size={24} /></button>
                    </div>
                    <div className="flex flex-col p-6 gap-2">
                        {NAV_LINKS.map(link => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setMobileOpen(false)}
                                className={`px-5 py-3 rounded-2xl text-lg font-medium transition-all ${location.pathname === link.path ? 'bg-black text-white' : 'text-gray-700 hover:bg-gray-50'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </>
    );
};
