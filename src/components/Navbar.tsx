type NavbarProps = {
  isScrolled: boolean;
};

const navLinks = [
  { name: 'Beranda', href: '#beranda' },
  { name: 'Sambutan', href: '#sambutan' },
  { name: 'Tentang', href: '#tentang' },
  { name: 'Program Kerja', href: '#proker' },
  { name: 'Mitra', href: '#mitra' },
];

export default function Navbar({ isScrolled }: NavbarProps) {
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 text-white flex flex-col justify-center ${
        isScrolled
          ? 'bg-[#0B1120]/75 backdrop-blur-md border-b border-white/10 py-4 shadow-xl'
          : 'bg-transparent pt-8 pb-4'
      }`}
    >
      <div className="flex flex-col lg:flex-row h-auto items-center justify-between px-8 md:px-16 w-full max-w-[1400px] mx-auto">
        <a href="#beranda" className="flex items-center text-white mb-4 lg:mb-0 group">
          <span className="text-2xl md:text-[2rem] font-sans tracking-tighter drop-shadow-md font-light group-hover:text-blue-400 transition-colors">HIMATIKA</span>
          <div className="flex gap-[3px] mx-4 h-8 md:h-10 items-center drop-shadow-md">
            <div className="w-[1px] h-full bg-white opacity-40"></div>
            <div className="w-[1px] h-full bg-white opacity-60"></div>
            <div className="w-[1px] h-full bg-white opacity-40"></div>
          </div>
          <div className="flex flex-col text-[9px] md:text-[10px] font-sans tracking-[0.15em] uppercase opacity-90 leading-[1.3] drop-shadow-md">
            <span>UNU</span>
            <span>JOGJA</span>
          </div>
        </a>

        <nav className="flex flex-wrap items-center justify-center lg:justify-end gap-x-6 gap-y-3 text-xs md:text-[13px] font-sans font-bold capitalize tracking-wide drop-shadow-sm text-white">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-blue-400 transition-colors">
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
