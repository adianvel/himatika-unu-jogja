import FadeIn from '../FadeIn';

export default function ContactSection() {
  return (
    <section id="kontak" className="relative py-24 px-8 md:px-16 overflow-hidden">
      <div className="absolute inset-0 bg-[#0B1120]"></div>
      <div className="absolute -top-[50%] -right-[50%] w-full h-[200%] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
        <div className="lg:w-1/2 flex flex-col justify-center">
          <FadeIn>
            <h2 className="text-5xl md:text-7xl font-extrabold font-sans leading-[1.05] tracking-tighter mb-8 shadow-black drop-shadow-lg text-white">
              PUNYA <span className="text-white">IDE</span> <br />
              LUAR BIASA?
            </h2>

            <p className="text-white/70 text-lg md:text-xl font-medium tracking-tight mb-12 max-w-md">
              Kami selalu terbuka untuk mendiskusikan peluang kerja sama baru, inisiatif teknologi, dan pengembangan organisasi.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-white">
              <div>
                <p className="text-white text-xs font-bold uppercase tracking-widest mb-2">Sapa Kami Secara Online</p>
                <a href="mailto:himatika@unuyo.ac.id" className="text-lg font-medium hover:text-blue-500 transition-colors block text-white">
                  himatika@unuyo.ac.id
                </a>
                <a href="tel:+6281234567890" className="text-lg font-medium hover:text-blue-500 transition-colors block mt-1 text-white">
                  +62 812 3456 7890
                </a>
              </div>
              <div>
                <p className="text-white text-xs font-bold uppercase tracking-widest mb-2">Kunjungi Kami</p>
                <p className="text-lg font-medium leading-snug text-white">
                  Gedung FTI UNU Jogja
                  <br />
                  Jl. Ringroad Barat, Dowangan,
                  <br />
                  Gamping, Sleman, DIY
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="lg:w-1/2">
          <FadeIn delay={0.2}>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-[80px]"></div>

              <h3 className="text-2xl font-bold font-sans tracking-tight mb-8">Kirimkan Pesan Anda</h3>

              <form className="relative space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <input
                      type="text"
                      placeholder="Nama Lengkap"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 focus:bg-white/10 font-medium transition-all placeholder:text-white/40"
                    />
                  </div>
                  <div className="group">
                    <input
                      type="email"
                      placeholder="Alamat Email"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 focus:bg-white/10 font-medium transition-all placeholder:text-white/40"
                    />
                  </div>
                </div>

                <div className="group">
                  <input
                    type="text"
                    placeholder="Subjek Diskusi"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 focus:bg-white/10 font-medium transition-all placeholder:text-white/40"
                  />
                </div>

                <div className="group">
                  <textarea
                    rows={4}
                    placeholder="Deskripsikan ide atau pertanyaan Anda di sini..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 focus:bg-white/10 font-medium transition-all placeholder:text-white/40 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold uppercase tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] active:scale-[0.98]"
                >
                  Kirim Sekarang
                </button>
              </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
