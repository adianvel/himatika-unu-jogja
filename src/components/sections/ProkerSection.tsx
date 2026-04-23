import { ArrowRight } from 'lucide-react';
import FadeIn from '../FadeIn';

const programs = [
  {
    title: 'Informatics Studio',
    desc: 'Ajang tahunan, kompetisi koding & e-sport',
    time: 'Tahunan',
    img: '/images/Informatics Studio.webp',
    objectPosition: '50% 50%',
  },
  {
    title: 'Informatalks 2.0',
    desc: 'Web, Mobile, AI/Data & IoT',
    time: 'Rutin Mingguan',
    img: '/images/Informatalks 2.0.webp',
    objectPosition: '50% 35%',
  },
  {
    title: 'Study Banding',
    desc: 'Bakti sosial melek literasi digital',
    time: 'Mei 2026',
    img: '/images/Study Banding.webp',
    objectPosition: '50% 50%',
  },
  {
    title: 'Workshop IT',
    desc: 'Kreativitas menciptakan MVP dalam 48 jam',
    time: 'Desember 2026',
    img: '/images/Workshop IT.webp',
    objectPosition: '50% 50%',
  },
];

export default function ProkerSection() {
  return (
    <section id="proker" className="bg-[#0B1120] border-b border-white/10 text-white pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-8 mb-16 text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight">
            <span className="font-sans text-white">Program</span>{' '}
            <span className="font-sans font-bold text-white">Kerja</span>
          </h2>
        </FadeIn>
      </div>

      <div className="flex flex-col w-full max-w-[1400px] mx-auto text-white gap-6 md:gap-8 px-4 md:px-8">
        {programs.map((proker, i) => (
          <div key={i} className="relative group w-full border border-white/10 rounded-3xl cursor-pointer overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img
                src={proker.img}
                alt={proker.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                style={{ objectPosition: proker.objectPosition }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#0B1120]/30 group-hover:bg-[#0B1120]/10 transition-colors duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120] md:from-[#0B1120]/95 via-[#0B1120]/60 to-transparent"></div>
            </div>

            <div className="relative z-10 w-full px-8 py-12 md:py-16 md:px-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 md:gap-8">
              <div className="lg:w-1/3">
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-sans font-bold text-blue-400 leading-tight">{proker.title}</h3>
              </div>

              <div className="lg:w-1/3 flex flex-col md:flex-row gap-4 md:gap-12 items-start md:items-center font-sans font-medium">
                <span className="text-white text-lg">{proker.time}</span>
                <span className="text-white/70 text-lg">{proker.desc}</span>
              </div>

              <div className="lg:w-max flex justify-end">
                <div className="flex items-center gap-4 bg-white/5 backdrop-blur-sm border border-white/20 rounded-full px-6 py-2 group-hover:bg-white/10 transition-colors">
                  <span className="font-sans text-sm font-medium tracking-wide">Program</span>
                  <div className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-white/70 group-hover:text-white transition-colors" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-8 mt-24 text-center">
        <FadeIn>
          <p className="text-white font-sans font-medium mb-6">Penasaran dengan detail program kerja kami?</p>
          <a href="#kontak" className="inline-flex items-center gap-4 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full transition-colors font-sans text-sm font-medium tracking-wide border border-blue-600">
            Semua Program
            <div className="w-6 h-6 rounded-full border border-white/40 flex items-center justify-center">
              <ArrowRight className="w-3 h-3 text-white" />
            </div>
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
