import { Fragment } from 'react';
import { ArrowRight } from 'lucide-react';
import FadeIn from '../FadeIn';

export default function MitraSection() {
  return (
    <section id="mitra" className="bg-white text-[#0B1120] py-20 lg:py-32 overflow-hidden border-b border-[#0B1120]/10 relative z-10">
      <div className="max-w-4xl mx-auto px-8 mb-20 text-center">
        <FadeIn>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-sans font-medium leading-[1.3] tracking-tight text-[#0B1120]/90">
            Bersinergi, berinovasi, dan berkembang bersama mitra strategis demi kemajuan ekosistem teknologi yang maslahat.
          </h2>
        </FadeIn>
      </div>

      <div className="relative flex overflow-x-hidden w-full group py-8">
        <div className="flex w-max animate-marquee space-x-12 md:space-x-24 items-center px-16 text-[#0B1120]">
          {[...Array(2)].map((_, arrayIndex) => (
            <Fragment key={arrayIndex}>
              <div className="text-2xl md:text-3xl font-sans font-bold tracking-tight flex items-center gap-2">
                <span className="font-medium opacity-50">Tech</span>Partner
              </div>
              <div className="text-sm md:text-base font-sans font-bold uppercase tracking-widest flex items-center gap-2 opacity-40">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div> INOVATIF
              </div>
              <div className="text-2xl md:text-3xl font-sans font-bold tracking-tight">RuangEdu</div>
              <div className="text-sm md:text-base font-sans font-bold uppercase tracking-widest flex items-center gap-2 opacity-40">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div> KOLABORASI
              </div>
              <div className="text-2xl md:text-3xl font-sans font-bold tracking-tight">Sinergi</div>
              <div className="text-2xl md:text-3xl font-sans font-bold tracking-tight text-blue-600">KreatifID</div>
              <div className="text-2xl md:text-3xl font-sans font-bold tracking-tight">
                <span className="text-blue-600">UNU</span> JOGJA
              </div>
            </Fragment>
          ))}
        </div>
        <div className="absolute inset-y-0 left-0 w-16 md:w-48 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-16 md:w-48 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
      </div>

      <div className="mt-20 flex justify-center w-full px-8">
        <FadeIn>
          <a href="#kontak" className="group flex items-center gap-4 text-xl font-medium hover:opacity-80 transition-opacity">
            Be the next
            <div className="w-10 h-10 rounded-full bg-[#0B1120] text-white flex items-center justify-center group-hover:bg-blue-600 transition-colors">
              <ArrowRight className="w-5 h-5" />
            </div>
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
