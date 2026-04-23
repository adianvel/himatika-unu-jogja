import FadeIn from '../FadeIn';

export default function SambutanSection() {
  return (
    <section id="sambutan" className="bg-white text-[#0B1120] py-16 lg:py-24 border-b border-black/10">
      <div className="max-w-6xl mx-auto px-8 md:px-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
        <div className="md:col-span-4 w-full max-w-[260px] lg:max-w-[320px] mx-auto md:mr-auto md:ml-0">
          <FadeIn>
            <div className="relative aspect-[4/5] bg-gray-100 overflow-hidden">
              <img
                src="/images/kahim.webp"
                alt="Ketua Himatika"
                className="w-full h-full object-cover object-center grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
          </FadeIn>
        </div>
        <div className="md:col-span-8 flex flex-col justify-center">
          <FadeIn delay={0.1}>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-sans font-medium leading-[1.3] tracking-tight mb-6 text-black/90">
              “Di era disrupsi ini, mahasiswa Informatika dituntut bukan sekadar menjadi pengguna. Kita harus bertransformasi menjadi pencipta solusi inovatif yang membawa maslahat bagi umat.”
            </h2>
            <p className="text-base md:text-lg font-sans font-medium text-gray-500">— Huda Muliya, Ketua Himatika 25/26</p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
