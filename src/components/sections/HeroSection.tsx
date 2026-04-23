import { ArrowRight } from 'lucide-react';
import FadeIn from '../FadeIn';

type HeroSectionProps = {
  heroImgSrc: string;
  onHeroImgError: () => void;
};

export default function HeroSection({ heroImgSrc, onHeroImgError }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="relative w-full min-h-[100dvh] pt-24 pb-8 flex flex-col justify-center overflow-hidden bg-[#0B1120]"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={heroImgSrc}
          onError={onHeroImgError}
          alt="Tech Abstract Flow Background"
          className="w-full h-full object-cover opacity-90 mix-blend-screen"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 z-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg0MHY0MEgwIiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTAgMzkuNWg0ME0zOS41IDB2NDAiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9zdmc+')]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120]/95 via-[#0B1120]/60 to-transparent"></div>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-8 md:px-16 flex flex-col items-start mt-2 pointer-events-none">
        <FadeIn className="w-full max-w-3xl pointer-events-auto">
          <h1 className="text-[3.5rem] md:text-[5.5rem] lg:text-[7rem] font-sans font-extrabold uppercase leading-[0.9] tracking-tighter mb-6 text-white drop-shadow-2xl">
            Katalisator
            <br />Inovasi
          </h1>

          <p className="max-w-[500px] text-base md:text-lg opacity-90 leading-relaxed font-medium font-sans mb-10 text-white">
            Berada di garda terdepan peradaban digital, Himatika UNU Jogja adalah menara pengembangan solusi teknologi. Sebuah wadah kolaborasi inovasi yang dirancang oleh para visioner demi mengukir masa depan yang bermaslahat bagi umat manusia.
          </p>

          <div className="flex flex-col w-full max-w-[460px] border-t border-white/30">
            <a
              href="#kontak"
              className="flex items-center justify-between py-3.5 border-b border-white/30 group hover:text-white/70 transition-colors"
            >
              <span className="text-[14px] md:text-[15px] font-sans tracking-wide">Ayo Berkolaborasi</span>
              <ArrowRight className="w-[16px] h-[16px] text-white opacity-80 group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
