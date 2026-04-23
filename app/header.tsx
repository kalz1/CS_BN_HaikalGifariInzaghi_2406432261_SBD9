export default function Header() {
return (
    <header className="bg-red-600 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between p-3 md:px-8">
        
        {/* Logo */}
        <div className="flex items-center mb-3 md:mb-0">
            <a href="#beranda" className="transition-transform duration-300 hover:scale-105">
            <img 
                src="https://iconlogovector.com/uploads/images/2024/06/lg-6677ca83a1e0e-Kapal-Api.webp" 
                alt="Logo Kapal Api" 
                className="h-12 md:h-16 w-auto object-contain bg-white p-1 rounded-md shadow-sm" />
            </a>
        </div>

        {/* Navigasi */}
        <nav className="flex space-x-8 font-bold text-lg">
            <a 
                href="#beranda" 
                className="relative group transition duration-300 hover:text-gray-200" >
                Beranda
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a 
                href="#tentang" 
                className="relative group transition duration-300 hover:text-gray-200" >
                Tentang Kami
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a 
                href="#produk" 
                className="relative group transition duration-300 hover:text-gray-200" >
                Produk
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
        </nav>

        <div className="hidden lg:block">
            <span className="bg-white text-red-600 px-4 py-2 rounded-full font-black text-sm shadow-md">
                JELAS LEBIH ENAK
            </span>
        </div>
        </div>
    </header>
    );
}