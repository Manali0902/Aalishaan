import Image from "next/image";
import Reveal from "@/components/Reveal";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Our Achievements | Aalishaan Events",
  description: "View our prestigious achievements, global recognition, and world records including the Guinness World Record.",
};

const ACHIEVEMENTS = [
  {
    id: "guinness",
    title: "Guinness World Record",
    subtitle: "Global Recognition",
    date: "2019", // Optional date for timeline feel
    description: "We are immensely proud to be recognized by Guinness World Records. This achievement is a testament to our continuous pursuit of excellence, boundary-pushing event concepts, and the unparalleled dedication of our entire team. Watch the official record-setting moment that brought us this incredible honor.",
    media: (
      <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.4)] border border-gold-300/15">
        <iframe
          src="https://www.youtube.com/embed/jMXGCZdLkOQ?rel=0"
          title="Guinness World Record Aalishaan Events"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    ),
  },
  {
    id: "golden-book",
    title: "Golden Book of World Records",
    subtitle: "Certified Excellence",
    date: "2021",
    description: "Adding to our accolades, Aalishaan Events & Entertainment is also honored to be featured in the Golden Book of World Records. This milestone highlights our unique approach to event planning and execution, reflecting our immense capability to manage and scale massive global events flawlessly.",
    media: (
      <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.4)] border border-gold-300/15 bg-gradient-to-br from-gold-300/10 to-dark-700 p-1">
        <div className="absolute inset-0 bg-dark-900 rounded-3xl m-1 flex flex-col items-center justify-center text-center p-8">
           <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-gold-400 mb-6">
             <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
             <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
           </svg>
           <h3 className="font-heading text-2xl text-gold-300 mb-2">Golden Book of World Records</h3>
           <p className="text-text-muted text-sm max-w-[300px]">A proud addition to our legacy of breaking boundaries.</p>
        </div>
      </div>
    ),
  },
  {
    id: "radio-mirchi",
    title: "Interview with Radio Mirchi 98.3 FM",
    subtitle: "In Conversation with RJ Shivam",
    date: "2024",
    description: "Catch our exclusive interview on Radio Mirchi 98.3 FM. We sat down with RJ Shivam to discuss the behind-the-scenes magic of event planning, our journey to the Guinness World Records, and what it takes to continuously deliver breathtaking experiences.",
    media: (
      <div className="relative w-full aspect-[4/5] sm:aspect-square md:aspect-video lg:aspect-[4/5] max-w-[500px] mx-auto rounded-3xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.4)] border border-gold-300/15 bg-dark-800">
        <iframe
          src="https://www.instagram.com/p/DSDAMJIj46O/embed"
          title="Interview with Radio Mirchi 98.3 FM"
          frameBorder="0"
          scrolling="no"

          allow="encrypted-media"
          className="absolute inset-0 w-full h-full"
        />
      </div>
    ),
  },
];

export default function AchievementsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-dark-900 selection:bg-gold-300/30 selection:text-text-light text-text-light">
        {/* Hero Section */}
        <section className="relative pt-[180px] pb-24 md:pt-[220px] md:pb-32 overflow-hidden border-b border-gold-300/10">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 0%, rgba(212,160,48,0.12) 0%, transparent 70%)",
              }}
            />
          </div>
          
          <div className="relative z-10 max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10 text-center">
            <Reveal>
              <span className="inline-block px-5 py-2 text-[0.65rem] font-medium tracking-[3px] uppercase text-gold-300 border border-gold-300/20 rounded-full mb-6 backdrop-blur-md bg-gold-300/5">
                Our Pride
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="font-heading text-[clamp(2.5rem,6vw,4.5rem)] font-normal leading-[1.1] mb-6">
                Milestones & <span className="gold-gradient-text block sm:inline mt-2 sm:mt-0">Accolades</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="text-[clamp(0.95rem,2.5vw,1.1rem)] text-text-light/70 leading-relaxed max-w-[640px] mx-auto">
                A legacy built on passion, excellence, and the relentless pursuit of creating extraordinary experiences. Here are a few highlights from our journey.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Detailed Achievements */}
        <section className="py-20 md:py-28 relative">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10">
            <div className="flex flex-col gap-24 lg:gap-32">
              {ACHIEVEMENTS.map((achievement, index) => (
                <div 
                  key={achievement.id} 
                  className={`flex flex-col lg:flex-row gap-10 lg:gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className="w-full lg:w-1/2">
                    <Reveal>
                       {achievement.media}
                    </Reveal>
                  </div>
                  
                  <div className="w-full lg:w-1/2">
                    <Reveal delay={100}>
                      <div className="inline-flex items-center gap-2 mb-4">
                        <span className="w-8 h-[1px] bg-gradient-to-r from-gold-400 to-transparent" />
                        <span className="text-[0.8rem] font-medium tracking-[2px] uppercase text-gold-400">
                          {achievement.subtitle}
                        </span>
                      </div>
                      <h2 className="font-heading text-[clamp(2rem,4vw,2.8rem)] font-medium text-white mb-6 leading-tight">
                        {achievement.title}
                      </h2>
                      
                      <p className="text-[1.05rem] text-text-light/80 leading-relaxed mb-8">
                        {achievement.description}
                      </p>
                    </Reveal>
                  </div>
                </div>
              ))}
            </div>

            {/* Note about more achievements */}
            <div className="mt-32 text-center">
              <Reveal delay={200}>
                <div className="inline-block p-[1px] rounded-full bg-gradient-to-r from-transparent via-gold-300/30 to-transparent mb-6 w-full max-w-[300px]" />
                <h3 className="font-heading text-2xl text-gold-200 italic font-medium">
                  We are constantly pushing boundaries. <br className="hidden sm:block" />
                  More milestones coming soon...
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
