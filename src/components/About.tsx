import { business } from "../data/business";

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 pattern-dots opacity-50" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
        {/* Image side */}
        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-rose-200/60">
            <img
              src="/images/owner.webp"
              width={800}
              height={1000}
              alt={`${business.owner}, owner ${business.name}`}
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-rose-900/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="text-xs uppercase tracking-[0.3em] text-rose-200 mb-1">
                Founder & Owner
              </div>
              <div className="font-display text-2xl font-bold">{business.owner}</div>
            </div>
          </div>

          {/* Decorative circle */}
          {/* Decorative circle */}
          <div className="absolute -top-6 -left-6 w-32 h-32 border-4 border-rose-200 rounded-full -z-10" />
        </div>

        {/* Text side */}
        <div>
          <div className="divider-fancy text-rose-600 text-sm font-semibold uppercase tracking-[0.3em] mb-4">
            Tentang Kami
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Tempat Terbaik untuk{" "}
            <span className="text-gradient-rose italic">Merawat Diri</span>
          </h2>
          <p className="text-gray-600 leading-relaxed mb-5">
            <strong>{business.name}</strong> adalah salon kecantikan
            profesional yang berlokasi di {business.address}. Kami berkomitmen
            memberikan pengalaman perawatan terbaik dengan suasana nyaman dan
            staf yang berpengalaman.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            Dengan motto "Cantik Itu Wajib", kami hadir untuk membantu setiap
            wanita tampil percaya diri di setiap momen spesialnya — mulai dari
            acara harian hingga pernikahan impian.
          </p>

          {/* Features list */}
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {[
              { icon: "✨", title: "Produk Premium", desc: "Brand berkualitas" },
              { icon: "💆", title: "Staf Ahli", desc: "Berpengalaman" },
              { icon: "🏠", title: "Tempat Nyaman", desc: "Bersih & higienis" },
              { icon: "💖", title: "Harga Bersahabat", desc: "Tetap berkualitas" },
            ].map((f) => (
              <div
                key={f.title}
                className="flex items-start gap-3 p-3 rounded-xl hover:bg-rose-50 transition-colors"
              >
                <div aria-hidden="true" className="text-2xl">{f.icon}</div>
                <div>
                  <div className="font-semibold text-gray-800">{f.title}</div>
                  <div className="text-sm text-gray-500">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <a
            href="#services"
            className="inline-flex items-center gap-2 text-rose-600 font-semibold hover:gap-4 transition-all"
          >
            Jelajahi Layanan Kami
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
