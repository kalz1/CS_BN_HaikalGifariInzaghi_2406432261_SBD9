"use client";

import { useState } from "react";

export default function Products() {
    const daftarProduk = [{
        id: 1,
        nama: "Kapal Api Special Mix",
        deskripsi: "Kopi Kapal Api terbuat dari biji kopi pilihan dan diproses dengan mesin yang paling modern yang menghasilkan kopi berkualitas tinggi dengan aroma terbaik dan rasa yang enak. Kapal Api Special Mix dibuat dari biji kopi pilihan yang diolah dengan mesin yang paling modern dan campuran gula murni. Menjadikannya paduan spesial dari kopi dan gula. Kemasan praktisnya membuat kopi Anda siap seduh dengan aroma kopi senikmat selera pilihan. Mulai hari Anda dengan secangkir semangat untuk Indonesia dengan Kopi Kapal Api.",
        gambar: "https://d3o5ynj98toswl.cloudfront.net/242/230921-2D-KA-Spc-Mix-Rejuv-Sachet.png"},
    {
        id: 2,
        nama: "Kapal Api Special",
        deskripsi: "Kopi Kapal Api terbuat dari biji kopi pilihan dan diproses dengan mesin yang paling modern yang menghasilkan kopi berkualitas tinggi dengan aroma terbaik dan rasa yang enak. Mulai hari Anda dengan secangkir semangat untuk Indonesia dengan Kopi Kapal Api.",
        gambar: "https://media.monotaro.id/mid01/big/Perlengkapan%20Dapur%20%26%20Horeka/Minuman/Kopi/Kapal%20Api%20Kopi%20Bubuk%20Special%20Merah/hdP101573625-30.jpg"},
    {
        id: 3,
        nama: "Kapal Api Signature",
        deskripsi: "Paduan sempurna Kopi Kapal Api dengan komposisi 70% kopi arabika dan 30% kopi robusta, menghasilkan kopi dengan aroma yang harum dan tetap memberikan rasa kopi hitam khas Kapal Api sejak pertama diseduh. Nikmati aroma serta rasa khas kopi arabika dan robusta dengan Kapal Api Signature.",
        gambar: "https://secangkirsemangat.id/storage/products/2/cQK5YqDv46VLr3XZxwmK.jpg"},
    {
        id: 4,
        nama: "Kapal Api Easy Drip Flores Manggarai Blend",
        deskripsi: "Paduan kopi pilihan dan kopi Arabika dari Kabupaten Manggarai di Pulau Flores, Nusa Tenggara Timur. Kopi Flores memiliki biji lebih berat dari biji kopi pada umumnya. Kombinasi yang pas dalam kemasan kantong saring (drip bag) menghasilkan secangkir Kapal Api Easy Drip Flores Manggarai Blend dengan aroma harum, citarasa khas dan unik, serta bebas ampas.",
        gambar: "https://cdn11.bigcommerce.com/s-5wf0xbtgyb/images/stencil/1280x1280/products/4331/12149/IMG2021123010__52507.1682738155.jpg?c=2?imbypass=on"}];

    const [currentIndex, setCurrentIndex] = useState(0);

    const prevSlide = (): void => {
        setCurrentIndex((prev: number) => (prev === 0 ? daftarProduk.length - 1 : prev - 1));
    };

    const nextSlide = (): void => {
        setCurrentIndex((prev: number) => (prev === daftarProduk.length - 1 ? 0 : prev + 1));
    };

    return (<section 
        id="produk" 
        className="relative py-32 px-4 bg-cover bg-center bg-fixed flex flex-col items-center justify-center min-h-screen overflow-hidden"
        style={{ backgroundImage: "url('https://t3.ftcdn.net/jpg/03/04/46/96/360_F_304469623_3M1gDprP2alMt7Ylzdg3TpDOqGmW8gZ2.jpg')" }}>

      {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 z-0"></div>

        <div className="max-w-6xl w-full flex flex-col items-center relative z-10">
            <h2 className="text-5xl md:text-7xl font-black text-white mb-20 text-center uppercase tracking-tighter drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)]">
            Pilihan Kopi Favorit
            </h2>

        {/* Slider */}
        <div className="relative flex items-center justify-center w-full max-w-[450px] md:max-w-[550px]">

          {/* Tombol Panah kiri */}
            <button 
            onClick={prevSlide}
            className="absolute -left-16 md:-left-32 z-20 bg-white/90 hover:bg-red-600 text-gray-900 hover:text-white p-5 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-300 scale-110 md:scale-125 border-2 border-white">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
            </button>

          {/* Template produk */}
            <div className="w-full h-[600px] md:h-[750px] relative rounded-[3rem] overflow-hidden shadow-[0_35px_60px_-15px_rgba(0,0,0,0.7)] border-[6px] border-white/30 group">
            
            {/* Gambar produk */}
            <img 
                src={daftarProduk[currentIndex].gambar} 
                alt={daftarProduk[currentIndex].nama} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />

            {/* Overlay nama */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/100 via-black/40 to-transparent flex flex-col justify-end p-10 group-hover:opacity-0 transition-opacity duration-500">
                <h3 className="text-white text-4xl md:text-5xl font-black text-center drop-shadow-[0_5px_5px_rgba(0,0,0,0.9)]">
                    {daftarProduk[currentIndex].nama}
                </h3>
            </div>

            {/* Overlay detail */}
            <div className="absolute inset-0 bg-black/85 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-12 text-center backdrop-blur-md">
                <h3 className="text-yellow-500 text-4xl md:text-5xl font-black mb-6 drop-shadow-md uppercase tracking-tight">
                    {daftarProduk[currentIndex].nama}
                </h3>
                <div className="w-24 h-1.5 bg-red-500 mb-8 rounded-full"></div>
                <p className="text-white text-xl md:text-2xl leading-relaxed font-medium italic drop-shadow-sm">
                "{daftarProduk[currentIndex].deskripsi}"
                </p>
                <button className="mt-12 px-12 py-5 bg-red-600 text-white rounded-full text-xl font-bold hover:bg-white hover:text-red-700 transition-all duration-300 shadow-xl border-2 border-red-600">
                BELI SEKARANG
                </button>
            </div>
            </div>

          {/* Tombol panah kanan */}
            <button 
            onClick={nextSlide}
            className="absolute -right-16 md:-right-32 z-20 bg-white/90 hover:bg-red-600 text-gray-900 hover:text-white p-5 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-300 scale-110 md:scale-125 border-2 border-white" >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
            </button>
        </div>

        {/* Titik dibawah template produk */}
        <div className="flex justify-center mt-20 space-x-4">
            {daftarProduk.map((_, index) => (
            <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-4 rounded-full transition-all duration-500 shadow-2xl ${
                currentIndex === index ? "bg-red-600 w-16" : "bg-white/40 w-4 hover:bg-white/80"
            }`}
            ></button>
        ))}
        </div>

    </div>
    </section>);
}