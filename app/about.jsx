export default function About() {
return (<section 
    id="tentang" 
    className="relative py-24 px-4 bg-cover bg-center bg-fixed"
    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')" }}>

      {/* Overlay warna hitam */}
        <div className="absolute inset-0 bg-black bg-opacity-80"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center bg-black/50 p-8 md:p-12 rounded-3xl backdrop-blur-md border border-gray-700 shadow-2xl">
        <h2 className="text-4xl md:text-5xl font-extrabold text-red-500 mb-8 tracking-wide uppercase drop-shadow-lg">
            Tentang Kami
        </h2>
        
        {/* Teks paragraph*/}
        <div className="space-y-6 text-lg md:text-xl leading-relaxed text-gray-200 text-justify md:text-center">
            <p>
            Kisah sukses Kopi Kapal Api bermula pada tahun 1927 di kawasan Pecinan Surabaya. Sang pendiri meracik kopi berkualitas dan pada awalnya menjualnya secara berkeliling. Pada masa itu, Pelabuhan Tanjung Perak sedang ramai dengan kapal-kapal uap (kapal api) yang menjadi simbol kemajuan, teknologi, dan kemegahan.
            </p>
            <p>
            Terinspirasi dari kapal api yang membawa pelaut mengarungi samudra dengan penuh harapan, disematkanlah nama <strong className="text-white">"Kapal Api"</strong>. Nama ini mencerminkan komitmen yang kuat untuk selalu menghadirkan kopi dengan kualitas terbaik yang mampu membangkitkan semangat masyarakat nusantara.
        </p>
        <p>
            Kini, di bawah naungan PT Santos Jaya Abadi, Kapal Api telah berkembang dari industri rumahan menjadi pemimpin pasar kopi di Indonesia. Dedikasi kami dalam memilih biji kopi pilihan dan mempertahankan resep warisan membuat aroma dan rasa Kopi Kapal Api <em className="text-red-400 font-semibold">Jelas Lebih Enak</em> dan tak tergantikan dari generasi ke generasi.
            </p>
            </div>
        </div>
    </section>);
}