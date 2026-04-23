import { ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#0B1120] text-white overflow-hidden mt-12 border-t border-white/10">
      <div className="absolute inset-0 z-0">
        <img
          src="/images/footer-himat.webp"
          className="w-full h-full object-cover opacity-100"
          alt="Footer Abstract Background"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-[#0B1120]/40 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/20 to-[#0B1120]/80 pointer-events-none"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-16 py-12 md:py-16 flex flex-col lg:flex-row justify-between items-center lg:items-end gap-10">
        <div className="flex items-start gap-4">
          <h2 className="text-4xl md:text-5xl font-sans font-medium leading-[1.05] tracking-tight">
            Let's build
            <br />Himatika great...
          </h2>
        </div>

        <a href="#kontak" className="group flex items-center gap-4 text-lg md:text-xl font-sans hover:opacity-70 transition-opacity pb-2 border-b border-transparent hover:border-white/50">
          Work together
          <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
            <ArrowRight className="w-4 h-4 font-light" />
          </div>
        </a>
      </div>

      <div className="relative z-10 border-t border-white/20 w-full grid grid-cols-1 md:grid-cols-3 max-w-[1400px] mx-auto">
        <div className="border-b md:border-b-0 md:border-r border-white/20 p-6 lg:p-8">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-4">Social</h4>
          <div className="flex flex-col gap-3 font-sans font-medium text-sm md:text-base">
            <a href="#" className="hover:text-blue-500 transition-colors">
              LinkedIn
            </a>
            <a href="#" className="hover:text-blue-500 transition-colors">
              Instagram
            </a>
            <a href="#" className="hover:text-blue-500 transition-colors">
              GitHub
            </a>
          </div>
        </div>

        <div className="border-b md:border-b-0 md:border-r border-white/20 p-6 lg:p-8">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-4">Loud</h4>
          <div className="flex flex-col gap-3 font-sans font-medium text-sm md:text-base">
            <a href="#beranda" className="hover:text-blue-500 transition-colors">
              Beranda
            </a>
            <a href="#tentang" className="hover:text-blue-500 transition-colors">
              Visi & Misi
            </a>
            <a href="#proker" className="hover:text-blue-500 transition-colors">
              Program
            </a>
            <a href="#kontak" className="hover:text-blue-500 transition-colors">
              Kerjasama
            </a>
          </div>
        </div>

        <div className="p-6 lg:p-8">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-4">Contact</h4>
          <div className="flex flex-col gap-3 font-sans font-medium text-sm md:text-base">
            <a href="#" className="hover:text-blue-500 transition-colors">
              Sekretariat UNU
            </a>
            <a href="mailto:himatika@unuyo.ac.id" className="hover:text-blue-500 transition-colors">
              himatika@unuyo.ac.id
            </a>
            <a href="#" className="hover:text-blue-500 transition-colors">
              WhatsApp Admin
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/20 w-full">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between text-[10px] font-bold uppercase tracking-widest opacity-40 gap-2 text-center md:text-left">
          <p>© {new Date().getFullYear()} Himatika UNU Yogyakarta.</p>
        </div>
      </div>
    </footer>
  );
}
