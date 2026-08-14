import Link from "next/link";
import Image from "next/image";

export default function AboutSection() {
  const whyChooseUs = [
    {
      icon: "fa-user-shield",
      title: "Experienced Fencing Professionals",
      description:
        "Our skilled fencing contractors in Chennai deliver reliable fencing work with years of experience and professional expertise.",
    },
    {
      icon: "fa-award",
      title: "Quality Fencing Materials",
      description:
        "Our expert fencing contractors deliver quality fencing in Chennai and across Tamil Nadu using modern methods, ensuring precision and timely completion.",
    },
    {
      icon: "fa-sliders",
      title: "Customized Fencing Solutions",
      description:
        "Every property has different security and boundary requirements. We recommend suitable fencing solutions based on your property type, site conditions, required protection, and budget.",
    },
    {
      icon: "fa-screwdriver-wrench",
      title: "Professional Installation",
      description:
        "Our experienced installation team focuses on accurate measurements, proper alignment, secure fixing, and precise installation to ensure the fencing is structurally strong and performs reliably over time.",
    },
    {
      icon: "fa-map-location-dot",
      title: "Service Across Tamil Nadu",
      description:
        "Jayam Fencing provides professional fencing services across Chennai and throughout Tamil Nadu, supporting residential, commercial, industrial, agricultural, and open-plot fencing requirements.",
    },
    {
      icon: "fa-file-invoice-dollar",
      title: "Transparent & Competitive Pricing",
      description:
        "We provide clear project quotations based on the fencing type, material requirements, site conditions, and installation scope, helping customers plan their fencing projects with confidence.",
    },
  ];

  const fencingSolutionsList = [
    { title: "Chain Link Fencing", subtitle: "in Chennai & All Over Tamil Nadu" },
    { title: "Barbed Wire Fencing", subtitle: "in Chennai & All Over Tamil Nadu" },
    { title: "Concertina Coil & Wire Fencing", subtitle: "in Chennai & All Over Tamil Nadu" },
    { title: "Professional Fencing Contractors", subtitle: "in Chennai & All Over Tamil Nadu" },
    { title: "PVC Chain Link Fencing", subtitle: "in Chennai & All Over Tamil Nadu" },
    { title: "RCC Cement Posts", subtitle: "in Chennai & All Over Tamil Nadu" },
    { title: "Rock Stone Fencing", subtitle: "Across Tamil Nadu" },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#fafaf7] text-brand-dark overflow-hidden relative">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[400px] h-[400px] bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-24 relative z-10">
        
        {/* Top Part: Welcome to JFencing */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Image Stack with Glassmorphic Floating Badge */}
          <div className="lg:col-span-5 relative">
                     <div className="rounded-3xl overflow-hidden shadow-2xl bg-brand-dark relative h-[520px] border border-gray-200 group">
                       <Image
                         src="/images/about/ab.png"
                         alt="Jfencing Master Craftsman"
                         fill
                         className="object-cover transition-transform duration-700 group-hover:scale-105"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                     </div>
         
                     <div className="badge-float absolute -bottom-6 -right-6 sm:bottom-6 sm:-right-8 bg-brand-orange text-white p-6 sm:p-7 rounded-2xl shadow-2xl max-w-[220px] border border-white/20">
                       <div className="text-4xl font-black mb-1 leading-none">15+</div>
                       <p className="text-xs font-bold uppercase tracking-wider opacity-90">Years Of Engineering Excellence</p>
                     </div>
         
                     <div className="absolute top-6 left-6 bg-brand-dark/90 backdrop-blur-md border border-white/15 text-white py-2 px-4 rounded-xl text-xs font-bold flex items-center gap-2 shadow-xl">
                       <i className="fas fa-certificate text-brand-orange" />
                       <span>ISO 9001 Certified Quality</span>
                     </div>
                   </div>

          {/* Right Side: Welcome Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider border border-brand-orange/20">
              <i className="fas fa-shield-halved text-brand-orange" />
              Welcome to JFencing
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-dark leading-[1.15] tracking-tight">
              Trusted Fencing Contractors in <span className="text-brand-orange">Chennai & Tamil Nadu</span>
            </h2>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              JFencing is a trusted fencing contractor providing professional fencing work and complete fencing solutions in Chennai and across Tamil Nadu. As experienced fencing contractors in Chennai, we specialize in chain link fencing, barbed wire fencing, RCC post fencing, and security fencing using high-quality fencing materials for residential, commercial, industrial, and agricultural projects.
            </p>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Our expert team delivers durable and customized fencing solutions with precision, quality, and timely completion. Whether you need boundary protection for industries, factories, farms, warehouses, or residential properties, JFencing provides reliable fencing in Chennai and throughout Tamil Nadu.
            </p>

            {/* Clean Fencing Solutions Marquee */}
            <div className="pt-4 border-t border-gray-200/80">
              <h3 className="text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-4 flex items-center gap-2">
                <i className="fas fa-cubes text-brand-orange" />
                Fencing Solutions We Offer
              </h3>

              <div className="relative overflow-hidden w-full py-1">
                {/* Subtle Edge Gradient Fades */}
                <div className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-[#fafaf7] to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-[#fafaf7] to-transparent z-10 pointer-events-none" />

                <div className="animate-marquee flex items-center gap-3">
                  {[...fencingSolutionsList, ...fencingSolutionsList].map((sol, idx) => (
                    <div
                      key={idx}
                      className="bg-white px-4 py-2.5 rounded-2xl border border-gray-200/80 shadow-sm hover:border-brand-orange/40 hover:shadow-md transition-all flex items-center gap-2.5 shrink-0 whitespace-nowrap"
                    >
                      <span className="w-6 h-6 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center text-xs font-black shrink-0">
                        <i className="fas fa-check" />
                      </span>
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-brand-dark">
                        <span>{sol.title}</span>
                        <span className="text-[11px] text-gray-500 font-semibold">{sol.subtitle}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="btn-pill btn-pill-orange shadow-lg shadow-brand-orange/25 text-sm sm:text-base whitespace-nowrap"
              >
                <span>Request Free</span>
                <span className="btn-icon-wrapper">
                  <i className="fas fa-arrow-up-right-from-square text-xs" />
                </span>
              </Link>
              <Link
                href="/services"
                className="btn-pill bg-brand-dark text-white hover:bg-black transition-all duration-300 shadow-md text-sm sm:text-base whitespace-nowrap"
              >
                <span>View All</span>
                <span className="w-8 h-8 rounded-full bg-brand-orange text-white flex items-center justify-center text-xs shrink-0 shadow-md">
                  <i className="fas fa-arrow-up-right-from-square text-xs" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Part: Why Choose JFencing */}
        <div className="pt-12 border-t border-gray-200/80">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider mb-3 border border-brand-orange/20">
              <i className="fas fa-award text-brand-orange" />
              Why Choose Us
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-dark leading-tight mb-4">
              Why Choose JFencing for Your <span className="text-brand-orange">Fencing Needs?</span>
            </h2>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Choosing the right fencing contractor is important for achieving long-lasting security, durability, and value. JFencing provides professionally installed fencing solutions tailored to the requirements of residential, commercial, industrial, and agricultural properties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {whyChooseUs.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-md hover:shadow-2xl hover:border-brand-orange/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group h-full relative overflow-hidden"
              >
                {/* Accent Corner Glow */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-orange/5 rounded-bl-full pointer-events-none group-hover:bg-brand-orange/15 transition-colors duration-500" />

                <div>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-orange/15 to-brand-orange/5 text-brand-orange flex items-center justify-center text-2xl mb-6 group-hover:from-brand-orange group-hover:to-red-600 group-hover:text-white transition-all duration-300 shadow-md border border-brand-orange/20">
                    <i className={`fas ${item.icon}`} />
                  </div>
                  <h3 className="text-xl font-black text-brand-dark mb-3 leading-snug group-hover:text-brand-orange transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-black text-brand-orange tracking-wider uppercase">
                  <span>Standard of Quality</span>
                  <div className="w-7 h-7 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center group-hover:bg-brand-orange group-hover:text-white transition-all">
                    <i className="fas fa-arrow-right text-[11px] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
