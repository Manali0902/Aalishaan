import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";

export const metadata = {
  title: "Contact Us | Aalishaan Events",
  description: "Get in touch with the Aalishaan Events team. Let's create magic together for your next grand celebration.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-20 bg-dark-900 selection:bg-gold-300/30 selection:text-text-light text-text-light">
        <Contact />
      </main>
      <Footer />
    </>
  );
}
