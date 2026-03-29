import Image from "next/image";
import Reveal from "@/components/Reveal";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Explore More Services | Aalishaan Events",
  description: "Dive deep into our comprehensive event management services including weddings, corporate events, baby showers, and more.",
};

const DETAILED_SERVICES = [
  {
    category: "Weddings",
    description: "We orchestrate breathtaking weddings that perfectly encapsulate your love story. From intimate ceremonies to opulent multi-day celebrations, our team ensures absolute perfection in every detail, from floral arrangements and lighting to entertainment and guest management.",
    image: "/images/hero-wedding.png",
    pastEvents: ["Varun & Arshit", "Kshitij & Saloni", "Yash & Muskan"],
  },
  {
    category: "Baby Showers",
    description: "Welcome the newest member of your family with a beautifully styled baby shower. We design heartwarming, personalized themes using delicate pastels, elegant backdrops, and interactive elements to create unforgettable moments for the parents-to-be and guests.",
    image: "/images/service-babyshower.png",
    pastEvents: ["Pranay & Ishika's Baby", "Shivam & Somya's Baby", "Khush & Kapila's Baby"],
  },
  {
    category: "Corporate Events",
    description: "Elevate your brand with our professional corporate event planning. We specialize in high-impact galas, annual meetings, and conferences, providing seamless audiovisual integration, elegant stage designs, and flawless execution that leaves a lasting impression on your stakeholders.",
    image: "/images/service-corporate.png",
    pastEvents: ["JITO", "Acropolis", "Totall Hospital"],
  },
  {
    category: "Birthday Parties",
    description: "Celebrate milestones with extraordinary and fun-filled birthday parties. Whether it's an extravagant theme, immersive entertainment, or luxurious décor, we bring your vision to life for celebrations that are as unique as the guest of honor.",
    image: "/images/service-cultural.png",
    pastEvents: ["Jimmy's Birthday", "Soniya's Birthday", "Abhijeet's Birthday"],
  },
  {
    category: "Private Events",
    description: "Curating exclusive experiences for private gatherings with unmatched creativity and elegance. We transform ordinary days into spectacular celebrations filled with vibrant energy, extraordinary décor, and flawless hospitality.",
    image: "/images/service-inauguration.png",
    pastEvents: ["Kite Festival", "Holi Party", "New Year's Eve Party"],
  },
];

const SPECIALTY_EVENTS = [
  "Marriage Proposals",
  "Cocktail Nights",
  "Gazal Evenings",
  "Carnivals",
  "Fashion Shows",
  "Celebrity Management",
  "Music Productions",
];

const HOSTING_EVENTS = ["Baba Ramdev", "Sunidhi Chauhan"];

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream selection:bg-gold-300/30 selection:text-text-dark">
        {/* Hero Section */}
        <section className="relative pt-[180px] pb-24 md:pt-[220px] md:pb-32 bg-dark-900 border-b border-gold-300/10 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[url('/images/hero-wedding.png')] bg-cover bg-center bg-no-repeat opacity-[0.15] mix-blend-luminosity animate-[heroZoom_30s_ease-in-out_infinite_alternate]" />
            <div className="absolute top-0 inset-x-0 h-[40%] bg-gradient-to-b from-dark-900/90 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 h-[60%] bg-gradient-to-t from-dark-900 via-dark-900/80 to-transparent" />
          </div>
          
          <div className="relative z-10 max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10 text-center text-text-light">
            <Reveal>
              <span className="inline-block px-5 py-2 text-[0.65rem] font-medium tracking-[3px] uppercase text-gold-300 border border-gold-300/20 rounded-[40px] mb-6 backdrop-blur-md bg-gold-300/5">
                Our Expertise
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="font-heading text-[clamp(2.5rem,6vw,4.5rem)] font-normal leading-[1.1] mb-6">
                Comprehensive <span className="gold-gradient-text block sm:inline mt-2 sm:mt-0">Event Services</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="text-[clamp(0.95rem,2.5vw,1.1rem)] text-text-light/70 leading-relaxed max-w-[640px] mx-auto">
                Explore our specialized services tailored to make every occasion extraordinary. 
                From grand weddings to high-profile corporate galas, we bring unmatched elegance 
                and precision to every event we produce.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Detailed Categories */}
        <section className="py-20 md:py-28 bg-cream relative">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10">
            <div className="flex flex-col gap-24 lg:gap-32">
              {DETAILED_SERVICES.map((service, index) => (
                <div 
                  key={service.category} 
                  className={`flex flex-col lg:flex-row gap-10 lg:gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className="w-full lg:w-1/2">
                    <Reveal>
                      <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-gold-300/15 group">
                        <Image
                          src={service.image}
                          alt={service.category}
                          fill
                          className="object-cover transition-transform duration-[1.5s] group-hover:scale-[1.05]"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </div>
                    </Reveal>
                  </div>
                  
                  <div className="w-full lg:w-1/2">
                    <Reveal delay={100}>
                      <h2 className="font-heading text-[clamp(2rem,4vw,2.8rem)] font-medium text-text-dark mb-5 leading-tight">
                        {service.category}
                      </h2>
                      <div className={`w-[50px] h-1 bg-gradient-to-r from-gold-400 to-gold-200 mb-6 rounded-full ${index % 2 !== 0 ? 'lg:ml-auto lg:mr-0' : ''}`} />
                      
                      <p className="text-[1.05rem] text-text-body leading-relaxed mb-8">
                        {service.description}
                      </p>
                      
                      <div className="bg-white p-7 rounded-2xl shadow-[0_2px_15px_rgba(0,0,0,0.04)] border border-gold-300/10">
                        <h4 className="text-sm font-semibold tracking-wider uppercase text-gold-500 mb-5 flex items-center gap-3">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                          Featured Past Events
                        </h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {service.pastEvents.map((event, i) => (
                            <li key={i} className="flex items-start gap-3 text-[0.95rem] text-text-dark font-medium">
                              <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-2 shrink-0" />
                              {event}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Other Specialties & Hosting */}
        <section className="py-20 md:py-28 relative bg-dark-900 text-text-light border-y border-gold-300/10">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10">
            <Reveal>
              <div className="text-center mb-16">
                <span className="inline-block text-[0.65rem] font-medium tracking-[4px] uppercase text-gold-400 mb-3">
                  Beyond The Ordinary
                </span>
                <h2 className="font-heading text-[clamp(2.2rem,5vw,3.2rem)] font-normal text-white leading-tight mb-4">
                  Specialty <span className="gold-gradient-text">Events & Hosting</span>
                </h2>
                <span className="metallic-line mx-auto" />
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 max-w-[1000px] mx-auto">
              {/* Special Events */}
              <Reveal delay={100}>
                <div className="bg-dark-800 p-8 sm:p-10 rounded-[24px] border border-gold-300/15 h-full relative overflow-hidden group hover:border-gold-300/30 transition-colors duration-500">
                  <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity duration-500 text-gold-400">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  
                  <h3 className="font-heading text-2xl sm:text-3xl text-gold-300 mb-8 flex items-center gap-3">
                    Other Special Events
                  </h3>
                  
                  <ul className="space-y-4">
                    {SPECIALTY_EVENTS.map((event, i) => (
                      <li key={i} className="flex items-center gap-4 text-text-light/80 hover:text-white transition-colors">
                        <span className="w-8 h-[1px] bg-gradient-to-r from-gold-400 to-transparent" />
                        <span className="text-[1.05rem] tracking-wide">{event}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Hosting Portfolio */}
              <Reveal delay={200}>
                <div className="bg-gradient-to-br from-gold-900/40 to-dark-800 p-8 sm:p-10 rounded-[24px] border border-gold-300/20 h-full relative overflow-hidden shadow-[0_8px_30px_rgba(212,160,48,0.06)] group hover:border-gold-300/40 transition-colors duration-500">
                  <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity duration-500 text-gold-400">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                      <line x1="12" y1="19" x2="12" y2="23" />
                      <line x1="8" y1="23" x2="16" y2="23" />
                    </svg>
                  </div>

                  <h3 className="font-heading text-2xl sm:text-3xl text-gold-300 mb-8 flex items-center gap-3">
                    Celebrity Hosting
                  </h3>
                  
                  <p className="text-[0.95rem] text-text-light/70 leading-relaxed mb-8">
                    We have successfully managed and hosted events featuring top-tier celebrities and artists, ensuring VIP protocols, stage management, and a flawless experience for both the artists and the audience.
                  </p>
                  
                  <div className="space-y-6">
                    {HOSTING_EVENTS.map((guest, i) => (
                      <div key={i} className="flex items-center gap-4 bg-dark-900/50 p-4 rounded-xl border border-gold-300/10 hover:bg-gold-300/5 transition-colors">
                        <div className="w-10 h-10 rounded-full bg-gold-400/10 flex items-center justify-center text-gold-400 shrink-0 border border-gold-300/20">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                          </svg>
                        </div>
                        <span className="text-[1.1rem] font-medium text-white tracking-wide">{guest}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
