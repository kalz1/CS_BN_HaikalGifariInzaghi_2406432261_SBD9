import React from 'react';

export default function Footer() { return (
    <footer className="bg-red-700 text-white pt-16 pb-8 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
        
        {/* Logo & branding */}
        <div className="flex flex-col items-center md:items-start">
            <img 
            src="https://iconlogovector.com/uploads/images/2024/06/lg-6677ca83a1e0e-Kapal-Api.webp" 
            alt="Logo Kapal Api" 
            className="h-16 w-auto mb-6 bg-white p-2 rounded-lg shadow-md" />

        <p className="text-sm leading-relaxed">
            Kapal Api telah menemani pecinta kopi Indonesia sejak 1927. Menghadirkan kualitas terbaik dari biji kopi pilihan. Jelas lebih enak!
            </p>
        </div>

        {/* Lokasi */}
        <div>
            <h4 className="text-xl font-black mb-6 uppercase tracking-wider border-b-2 border-white/20 pb-2">
            Lokasi Kami
        </h4>
        <p className="italic text-gray-100">
            brazilian jiu jitsu<br />
            leo messi<br />
            kaka
            </p>
        </div>

        {/* Medsos */}
        <div>
            <h4 className="text-xl font-black mb-6 uppercase tracking-wider border-b-2 border-white/20 pb-2">
            Ikuti Kami
            </h4>
            <div className="flex flex-col space-y-4 items-center md:items-start">
            {/* Instagram */}
            <a href="#" className="flex items-center space-x-3 hover:text-gray-300 transition-colors group">
                <span className="p-2 bg-white/10 rounded-full group-hover:bg-white group-hover:text-red-700 transition-all">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </span>
                <span className="font-bold">@kopikapalapi</span>
            </a>

            {/* TikTok */}
            <a href="#" className="flex items-center space-x-3 hover:text-gray-300 transition-colors group">
                <span className="p-2 bg-white/10 rounded-full group-hover:bg-white group-hover:text-red-700 transition-all">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.03 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-3.4 2.97-6.28 6.37-6.51 1.08-.06 2.15.14 3.11.61v4.41c-.9-.49-1.99-.67-3-.47-1.45.24-2.69 1.35-3.07 2.74-.23.83-.17 1.74.19 2.52.4.92 1.15 1.66 2.07 2.06.76.32 1.6.35 2.41.22 1.2-.21 2.27-1 2.77-2.09.35-.76.46-1.61.44-2.45.01-4.73.01-9.46.01-14.19z"/>
                </svg>
                </span>
                <span className="font-bold">@kopikapalapi</span>
            </a>

            {/* YouTube */}
            <a href="#" className="flex items-center space-x-3 hover:text-gray-300 transition-colors group">
                <span className="p-2 bg-white/10 rounded-full group-hover:bg-white group-hover:text-red-700 transition-all">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                </span>
                <span className="font-bold">@kopikapalapi</span>
            </a>
            </div>
        </div>

        {/* Form saran */}
        <div>
            <h4 className="text-xl font-black mb-6 uppercase tracking-wider border-b-2 border-white/20 pb-2">
            Kritik & Saran
            </h4>
            <div className="flex flex-col space-y-3">
            <input 
                type="email" 
                placeholder="Email Anda" 
                className="p-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all" 
            />
            <textarea 
                rows={2}
                placeholder="Saran Anda..." 
                className="p-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
            />
            <button className="bg-white text-red-700 font-black py-3 rounded-md hover:bg-red-50 transition-colors uppercase text-sm shadow-lg">
                Kirim Pesan
                </button>
            </div>
        </div>

    </div>

      {/* Copyright section */}
    <div className="mt-16 text-center text-xs opacity-70 border-t border-white/10 pt-8">
        <p className="mb-1 uppercase tracking-widest">HEHE</p>
        <p>&copy; Kopi Kapal Api</p>
    </div>
    </footer>);
}