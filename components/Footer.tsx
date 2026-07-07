import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { href: "#about", label: "About Us" },
  { href: "#programmes", label: "Programmes" },
  { href: "#why-us", label: "Why Choose Us" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

const programmes = [
  { href: "#programmes", label: "Creche" },
  { href: "#programmes", label: "Nursery" },
  { href: "#programmes", label: "Primary" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "linear-gradient(135deg, #1e1b6e 0%, #2D2A8C 50%, #1a3a5c 100%)",
      }}
    >
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-14 h-14 shrink-0">
                <Image
                  src="/logo.jpg"
                  alt="Wunderkind Castle Academy Logo"
                  fill
                  className="object-contain rounded-full border-2 border-white/20"
                />
              </div>
              <div>
                <p className="text-white font-700 text-base leading-tight">
                  Wunderkind Castle
                </p>
                <p className="text-[#27B8F4] font-600 text-base leading-tight">
                  Academy
                </p>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed max-w-xs mb-5">
              Nurturing Future Champions through excellence in education,
              creativity, and character development. Proudly serving Satellite
              Town, Lagos.
            </p>
            <p className="text-[#F59D23] italic text-sm font-500">
              ...Nurturing Future Champions...
            </p>

            {/* Phone quick-dial */}
            <div className="mt-5 flex flex-col gap-2">
              {["08159550550", "08132324243", "08158550550"].map((num) => (
                <a
                  key={num}
                  href={`tel:${num}`}
                  className="inline-flex items-center gap-2 text-blue-200 text-sm hover:text-white transition-colors"
                >
                  <span className="text-[#27B8F4]">📞</span> {num}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-700 text-base mb-4 pb-2 border-b border-white/10">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-blue-200 text-sm hover:text-[#27B8F4] transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#27B8F4] shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programmes + Address */}
          <div>
            <h4 className="text-white font-700 text-base mb-4 pb-2 border-b border-white/10">
              Programmes
            </h4>
            <ul className="flex flex-col gap-2 mb-6">
              {programmes.map((prog) => (
                <li key={prog.label}>
                  <Link
                    href={prog.href}
                    className="text-blue-200 text-sm hover:text-[#F59D23] transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F59D23] shrink-0" />
                    {prog.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-white font-700 text-base mb-2">Address</h4>
            <address className="text-blue-200 text-sm not-italic leading-relaxed">
              Plot 11 Road 1 Site C,
              <br />
              Satellite Town,
              <br />
              Lagos, Nigeria.
            </address>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-blue-300 text-xs text-center sm:text-left">
            &copy; {year} Wunderkind Castle Academy. All rights reserved.
          </p>
          <p className="text-blue-400 text-xs">
            Designed with ❤️ for quality education
          </p>
        </div>
      </div>
    </footer>
  );
}
