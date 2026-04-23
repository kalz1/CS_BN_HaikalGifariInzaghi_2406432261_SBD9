export default function Hero() {
    return (
    <section 
        id="beranda" 
        className="relative bg-cover bg-center py-32 px-4 text-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')" }} >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>

        <div className="relative z-10 max-w-2xl mx-auto bg-black/40 p-8 rounded-xl backdrop-blur-sm border border-gray-600">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Jelas Lebih Enak</h2>
        <p className="text-lg md:text-xl text-gray-200 mb-8">
            Awali hari Anda dengan secangkir semangat dari Kapal Api. Terbuat dari biji kopi pilihan terbaik.
        </p>
        <a 
            href="#produk" 
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300" >
            Lihat Produk Kami
        </a>
        </div>
    </section>
    );
}