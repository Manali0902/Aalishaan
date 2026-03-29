import Reveal from "@/components/Reveal";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SectionTag } from "@/components/Services";

export const metadata = {
  title: "About Us | Aalishaan Events",
  description: "Learn more about the pillars of Aalishaan Events, our journey, and the incredible team behind every magical celebration.",
};

const ABOUT_SECTIONS = [
  {
    id: "founders",
    title: "The Pillars of Our Company",
    subtitle: "Anooj Jain & Sshaineel Jain",
    description: (
      <>
        Aalishaan Events was born out of a shared passion for creating the extraordinary. Our founders, <strong>Anooj Jain and Sshaineel Jain</strong>, believe that every event is an opportunity to craft a timeless memory. With a meticulous eye for detail and an unwavering commitment to grand storytelling, they lead the company with vision, creativity, and a deeply personalized approach to client relationships. Because of their innovative leadership and decades of combined expertise, Aalishaan continues to set the benchmark for luxury event management across India.
      </>
    ),
    videoUrl: "https://www.instagram.com/p/DKtaZOdRJXL/embed", // Reels are mostly loaded with /p/embed
  },
  {
    id: "journey",
    title: "Our Journey",
    subtitle: "15+ Years of Excellence",
    description: (
      <>
        From humble beginnings to organizing monumental, Guinness World Record-setting celebrations, our journey has been nothing short of spectacular. Over the past 15 years, we have scaled our operations seamlessly to cover more than 50 cities. The core principle guiding our growth has always been simple: treat every celebration as if it were our own. Through changing trends and immense logistical challenges, our foundational promise of flawless execution and aesthetic brilliance remains untouched.
      </>
    ),
    videoUrl: "https://www.instagram.com/p/DO-4iNej-k1/embed",
  },
  {
    id: "team",
    title: "Our Incredible Team",
    subtitle: "The Dream Weavers",
    description: (
      <>
        A grand vision requires a passionate, synchronized, and dedicated team to bring it to life. At Aalishaan, our team forms the very heartbeat of our operations. From creative directors and decorators to logistical experts and hospitality managers, every member works in perfect harmony. They are the unseen heroes working tirelessly behind the scenes—ensuring that the spotlight shines brightest on our clients and their special moments.
      </>
    ),
    videoUrl: "https://www.instagram.com/p/DVYayvED3Q5/embed",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-dark-900 selection:bg-gold-300/30 selection:text-text-light text-text-light pb-20">
        {/* Hero Section */}
        <section className="relative pt-[180px] pb-24 md:pt-[220px] md:pb-32 overflow-hidden border-b border-gold-300/10">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[url('/images/logo-tree-large.jpg')] bg-cover bg-center bg-no-repeat opacity-[0.25] mix-blend-luminosity animate-[heroZoom_30s_ease-in-out_infinite_alternate]" />
            <div className="absolute inset-0 bg-gradient-to-b from-dark-900/95 via-dark-900/80 to-dark-900" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 0%, rgba(212,160,48,0.15) 0%, transparent 70%)",
              }}
            />
          </div>

          <div className="relative z-10 max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10 text-center">
            <Reveal>
              <SectionTag>Get to know us</SectionTag>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="font-heading text-[clamp(2.5rem,6vw,4.5rem)] font-normal leading-[1.1] mb-6 text-white">
                The Story Behind <span className="gold-gradient-text block sm:inline mt-2 sm:mt-0">Aalishaan</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="text-[clamp(0.95rem,2.5vw,1.1rem)] text-text-light/70 leading-relaxed max-w-[640px] mx-auto">
                Discover the passion, the people, and the legacy that transformed Aalishaan Events & Entertainment
                into an industry leader over the past 15 years.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Dynamic Alternating Sections */}
        <section className="py-20 md:py-28 relative">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10">
            <div className="flex flex-col gap-24 lg:gap-32">
              {ABOUT_SECTIONS.map((section, index) => (
                <div
                  key={section.id}
                  className={`flex flex-col lg:flex-row gap-10 lg:gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
                >
                  {/* Media / Video side */}
                  <div className="w-full lg:w-[45%] flex justify-center">
                    <Reveal className="w-full flex justify-center">
                      <div className="relative w-full max-w-[500px] aspect-[4/5] sm:aspect-square md:aspect-video lg:aspect-[4/5] rounded-[24px] overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.4)] border border-gold-300/15 bg-dark-800">
                        <iframe
                          src={section.videoUrl}
                          title={section.title}
                          frameBorder="0"
                          scrolling="no"
                          allow="encrypted-media"
                          className="absolute inset-0 w-full h-full"
                        />
                      </div>
                    </Reveal>
                  </div>

                  {/* Text side */}
                  <div className="w-full lg:w-[55%]">
                    <Reveal delay={100}>
                      <div className="inline-flex items-center gap-2 mb-4">
                        <span className="w-8 h-[1px] bg-gradient-to-r from-gold-400 to-transparent" />
                        <span className="text-[0.8rem] font-medium tracking-[2px] uppercase text-gold-400">
                          {section.subtitle}
                        </span>
                      </div>

                      <h2 className="font-heading text-[clamp(2rem,4vw,2.8rem)] font-medium text-white mb-6 leading-tight">
                        {section.title}
                      </h2>

                      <p className="text-[1.05rem] text-text-light/80 leading-relaxed">
                        {section.description}
                      </p>
                    </Reveal>
                  </div>
                </div>
              ))}
            </div>

            {/* Final Touch Note */}
            <div className="mt-32 text-center">
              <Reveal delay={200}>
                <div className="inline-block p-[1px] rounded-full bg-gradient-to-r from-transparent via-gold-300/30 to-transparent mb-6 w-full max-w-[300px]" />
                <h3 className="font-heading text-[1.8rem] lg:text-[2.2rem] text-gold-200 italic font-medium">
                  At Aalishaan, we don&apos;t just plan events... <br className="hidden sm:block" />
                  We produce breathtaking memories.
                </h3>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
