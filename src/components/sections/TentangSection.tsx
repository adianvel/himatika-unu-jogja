import { motion } from 'motion/react';
import FadeIn from '../FadeIn';

export default function TentangSection() {
  return (
    <section id="tentang" className="grid grid-cols-1 lg:grid-cols-12 border-b border-white/15">
      <div className="lg:col-span-12 p-8 lg:p-16 border-b border-white/15 bg-[#0B1120] text-center">
        <FadeIn>
          <h3 className="text-white font-bold text-xs uppercase tracking-widest mb-6">Tentang Himatika</h3>
          <p className="max-w-3xl mx-auto text-xl md:text-2xl font-sans font-bold leading-relaxed">
            Himatika UNU Jogja adalah organisasi kemahasiswaan tingkat prodi yang berfokus pada pengembangan skill teknis dan manajerial menuju generasi muslim technopreneur.
          </p>
        </FadeIn>
      </div>
      <div className="lg:col-span-6 p-8 lg:p-16 border-b lg:border-b-0 lg:border-r border-white/15 hover:bg-white/5 transition-colors">
        <FadeIn delay={0.1}>
          <div className="flex justify-between items-start mb-12">
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
              className="text-4xl font-extrabold font-sans uppercase tracking-tighter"
            >
              Visi
            </motion.h3>
            <span className="text-white text-4xl font-sans font-bold opacity-30">01</span>
          </div>
          <p className="text-base opacity-80 leading-relaxed font-medium">
            Menjadi himpunan mahasiswa yang inovatif, progresif, dan berakhlakul karimah dalam menyinergikan ilmu komputer dan teknologi informasi sesuai nilai-nilai Ahlussunnah wal Jama'ah An-Nahdliyyah.
          </p>
        </FadeIn>
      </div>
      <div className="lg:col-span-6 p-8 lg:p-16 hover:bg-white/5 transition-colors">
        <FadeIn delay={0.2}>
          <div className="flex justify-between items-start mb-12">
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
              className="text-4xl font-extrabold font-sans uppercase tracking-tighter"
            >
              Misi
            </motion.h3>
            <span className="text-white text-4xl font-sans font-bold opacity-30">02</span>
          </div>
          <ul className="space-y-4 text-sm opacity-80 leading-relaxed font-bold">
            <li className="flex gap-4 border-b border-white/10 pb-4">
              <span className="text-white">&gt;</span>
              <span>Membangun ekosistem belajar yang kolaboratif antara mahasiswa, dosen, dan praktisi industri.</span>
            </li>
            <li className="flex gap-4 border-b border-white/10 pb-4">
              <span className="text-white">&gt;</span>
              <span>Menyelenggarakan program kerja berbasis peningkatan kompetensi teknologi (programming, AI, data, dll).</span>
            </li>
            <li className="flex gap-4">
              <span className="text-white">&gt;</span>
              <span>Meningkatkan pengabdian masyarakat guna memajukan literasi digital.</span>
            </li>
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
