import Reveal from "@/components/Reveal";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SectionTag } from "@/components/Services";

export const metadata = {
  title: "Client Testimonials | Aalishaan Events",
  description: "Hear from our happy clients! Watch actual video testimonials and read reviews from weddings, corporate events, and more.",
};

const VIDEO_TESTIMONIALS = [
  {
    id: 1,
    name: "Aarti & Siddharth",
    event: "Wedding Celebration",
    description: "Listen to Aarti and Siddharth share their magical experience with our dedicated wedding planning team. From the breathtaking mandap to the flawless guest management, they describe how we transformed their dream into reality.",
    videoUrl: "https://www.instagram.com/reel/DDhF7c6vIwP/embed",
  },
  {
    id: 2,
    name: "Mr. Rajeev Sharma",
    event: "Corporate Annual Gala",
    description: "A wonderful testimonial detailing our precision and professional execution during a grand corporate gala setup. See how Aalishaan Events handles high-profile corporate environments and massive guest lists effortlessly.",
    videoUrl: "https://www.instagram.com/reel/DDhF7c6vIwP/embed",
  },
  {
    id: 3,
    name: "Kritika & Rohan",
    event: "Grand Reception",
    description: "Kritika shares her joy regarding the personalized touch, exquisite floral decor, and the stunning lighting that made her reception a true spectacle. Her words encapsulate the trust our clients place in us.",
    videoUrl: "https://www.instagram.com/reel/DDhF7c6vIwP/embed",
  },
  {
    id: 4,
    name: "The Mehta Family",
    event: "Sangeet Night",
    description: "An energetic and vibrant reflection on a spectacular sangeet night. The family talks about the seamless artist management, stage setup, and the incredible energy we brought to their cultural celebration.",
    videoUrl: "https://www.instagram.com/reel/DDhF7c6vIwP/embed",
  },
];

export default function TestimonialsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream selection:bg-gold-300/30 selection:text-text-dark text-text-dark pb-20">
        {/* Hero Section */}
        <section 
          className="relative pt-[180px] pb-24 md:pt-[220px] md:pb-32 overflow-hidden border-b border-gold-300/10"
          style={{ background: "linear-gradient(180deg, #f7f0e8 0%, #efe1cc 100%)" }}
        >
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
              <SectionTag>Client Love</SectionTag>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="font-heading text-[clamp(2.5rem,6vw,4.5rem)] font-normal leading-[1.1] mb-6 text-dark-900">
                Words from <span className="gold-gradient-text block sm:inline mt-2 sm:mt-0">Our Clients</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="text-[clamp(0.95rem,2.5vw,1.1rem)] text-text-body leading-relaxed max-w-[640px] mx-auto">
                The most rewarding part of what we do is seeing the joy on our clients&apos; faces. 
                Watch these video testimonials to hear directly about their unforgettable experiences 
                with Aalishaan Events & Entertainment.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Video Testimonials Grid */}
        <section className="py-20 md:py-24 relative">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
              {VIDEO_TESTIMONIALS.map((testimonial, index) => (
                <Reveal key={testimonial.id} delay={index * 100}>
                  <div className="bg-white rounded-[24px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-gold-300/15 flex flex-col h-full hover:shadow-[0_12px_40px_rgba(212,160,48,0.12)] hover:-translate-y-1 transition-all duration-500">
                    
                    {/* Video Container - Instagram Reel typically has a 9:16 aspect ratio or slightly adjusted for embed */}
                    <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] md:aspect-[4/5] bg-dark-800">
                      <iframe
                        src={testimonial.videoUrl}
                        title={`Testimonial from ${testimonial.name}`}
                        frameBorder="0"
                        scrolling="no"

                        allow="encrypted-media"
                        className="absolute inset-0 w-full h-full"
                      />
                    </div>
                    
                    {/* Content */}
                    <div className="p-8 sm:p-10 flex flex-col flex-1">
                      <div className="inline-flex items-center gap-2 mb-4">
                        <span className="w-6 h-[1px] bg-gradient-to-r from-gold-400 to-transparent" />
                        <span className="text-[0.75rem] font-medium tracking-[2px] uppercase text-gold-500">
                          {testimonial.event}
                        </span>
                      </div>
                      
                      <h3 className="font-heading text-2xl lg:text-3xl text-dark-900 mb-4 font-medium">
                        {testimonial.name}
                      </h3>
                      
                      <div className="mb-6 flex gap-1 text-gold-400 text-sm">
                        ★★★★★
                      </div>
                      
                      <p className="text-[1rem] text-text-body leading-relaxed">
                        &quot;{testimonial.description}&quot;
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Note about more videos */}
            <div className="mt-24 text-center">
              <Reveal delay={200}>
                <div className="inline-block p-[1px] rounded-full bg-gradient-to-r from-transparent via-gold-300/30 to-transparent mb-6 w-full max-w-[300px]" />
                <h3 className="font-heading text-2xl text-gold-600 italic font-medium">
                  We are endlessly grateful for your trust. <br className="hidden sm:block" />
                  Your celebrations are our greatest achievements.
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
