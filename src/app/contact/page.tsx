import Link from "next/link";
import { FaInstagram, FaPhone, FaWhatsapp } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import ContactForm from "@/components/ContactForm";
import { FloatingPaths } from "@/components/FloatingPaths";
import LocationMap from "@/components/LocationMap";
import {
  DIRECTIONS_URL,
  INSTAGRAM_URL,
  OFFICIAL_EMAIL,
  PHONE_NUMBER,
  WHATSAPP_URL,
} from "@/lib/contants";

const ContactPage = () => {
  return (
    <main className="relative overflow-hidden bg-gradient-to-tr from-green-200 via-yellow-50 via-50% to-white">
      <div className="absolute inset-0 min-h-screen translate-y-20 overflow-hidden md:translate-y-0">
        <FloatingPaths position={0} className="text-green-800" />
      </div>
      <div className="layout relative z-20 min-h-screen !pt-28 text-white md:!pt-32">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-6 bg-gradient-to-r from-green-900 to-[#009669] bg-clip-text text-center text-4xl font-semibold text-transparent drop-shadow-2xl lg:text-5xl">
            Get in Touch
          </h1>
          <p className="mx-auto mb-8 max-w-4xl bg-gradient-to-r from-green-900 to-[#009669] bg-clip-text text-center text-2xl text-transparent drop-shadow-2xl">
            Your seaside escape is only a message away. Send us your queries or
            booking requests, and the Chivla Paradise team will be delighted to
            assist you promptly.
          </p>
          <div className="fade-in grid grid-cols-1 gap-8 !pb-20 md:grid-cols-2">
            <ContactForm />
            <div className="space-y-10">
              <div>
                <h2 className="mb-4 bg-gradient-to-r from-green-900 to-[#009669] bg-clip-text text-xl text-transparent">
                  Quick Contact
                </h2>
                <div className="flex gap-8">
                  <Link
                    href={`mailto:${OFFICIAL_EMAIL}`}
                    aria-label="Email us"
                    className="group"
                  >
                    <SiGmail className="h-6 w-6 text-red-500 transition-transform group-hover:scale-110" />
                  </Link>
                  <Link
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow us on Instagram"
                    className="group"
                  >
                    <FaInstagram className="h-6 w-6 text-pink-500 transition-transform group-hover:scale-110" />
                  </Link>
                  <Link
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with us on WhatsApp"
                    className="group"
                  >
                    <FaWhatsapp className="h-6 w-6 text-green-500 transition-transform group-hover:scale-110" />
                  </Link>
                  <Link
                    href={`tel:${PHONE_NUMBER}`}
                    aria-label="Call us"
                    className="group"
                  >
                    <FaPhone className="h-6 w-6 text-blue-500 transition-transform group-hover:scale-110" />
                  </Link>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="bg-gradient-to-r from-green-900 to-[#009669] bg-clip-text text-xl text-transparent">
                  Our Location
                </h2>
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm text-green-900 transition-colors hover:text-[#009669]"
                >
                  Get directions in Google Maps
                </a>
                <LocationMap />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ContactPage;
