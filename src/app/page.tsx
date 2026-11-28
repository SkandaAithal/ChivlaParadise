import {
  Heart,
  Leaf,
  Megaphone,
  Palette,
  Sparkles,
  Utensils,
  Waves,
  Wifi,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaInstagram } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import HeroBanner from "@/components/HeroBanner";
import Scroller from "@/components/Scroller";
import ScrollToOnLoad from "@/components/ScrollToOnLoad";
import {
  GALLERY_IMAGES,
  PROPERTY_IMAGES,
  RESTAURANT_IMAGES,
} from "@/lib/contants";

const STAR_RATING = [1, 2, 3, 4, 5];

function getRelativeTime(date: Date): string {
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  const diffInMonths = Math.floor(diffInDays / 30);
  const diffInYears = Math.floor(diffInDays / 365);

  if (diffInYears > 0) {
    return `${diffInYears} year${diffInYears > 1 ? "s" : ""} ago`;
  } else if (diffInMonths > 0) {
    return `${diffInMonths} month${diffInMonths > 1 ? "s" : ""} ago`;
  } else if (diffInDays > 0) {
    return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
  } else {
    return "Today";
  }
}

export default function Home() {
  const HONEYCOMB_IMAGES = [
    ...PROPERTY_IMAGES.slice(0, 5),
    ...RESTAURANT_IMAGES.slice(0, 2),
    ...GALLERY_IMAGES.slice(0, 3),
  ];

  return (
    <main className="relative min-h-screen">
      <ScrollToOnLoad />
      <HeroBanner />
      <section className="bg-gradient-to-br from-emerald-100 via-emerald-50/5 to-white">
        <section id="retreat" className="px-4 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 bg-gradient-to-r from-green-900 to-[#009669] bg-clip-text text-3xl font-semibold text-transparent drop-shadow-2xl md:text-4xl lg:text-5xl">
              Disconnect to Reconnect: A Beachside Retreat in Malvan
            </h2>

            <p className="mb-4 text-lg leading-relaxed text-gray-800">
              Escape the ordinary and rediscover yourself amidst the serene
              beauty of the Konkan coast. Join us for a transformative 2-day
              beachside healing retreat at the tranquil Chivla Paradise in
              Malvan.
            </p>

            <div className="my-8 h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent" />

            <h3 className="mb-4 text-2xl font-semibold text-emerald-900 md:text-3xl">
              What Awaits You
            </h3>
            <ul className="space-y-3 leading-relaxed text-gray-900">
              <li className="flex gap-3">
                <Sparkles className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
                <div>
                  <span className="font-semibold">Mindful Experiences</span>:
                  Immerse yourself in the present moment with guided practices
                  designed to cultivate inner peace.
                </div>
              </li>
              <li className="flex gap-3">
                <Waves className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
                <div>
                  <span className="font-semibold">
                    Guided Meditations by the Sea
                  </span>
                  : Let the ocean&apos;s calming energy deepen your meditative
                  journey and soothe your soul.
                </div>
              </li>
              <li className="flex gap-3">
                <Palette className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
                <div>
                  <span className="font-semibold">Art &amp; Dance Therapy</span>
                  : Express, release, and rediscover joy through the liberating
                  power of movement.
                </div>
              </li>
              <li className="flex gap-3">
                <Leaf className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
                <div>
                  <span className="font-semibold">
                    Nature-Based Healing Activities
                  </span>
                  : Engage with the natural elements of Malvan for profound
                  healing and grounding.
                </div>
              </li>
              <li className="flex gap-3">
                <Utensils className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
                <div>
                  <span className="font-semibold">
                    Delicious Local Cuisine &amp; Soulful Conversations
                  </span>
                  : Nourish your body with wholesome, local flavors and connect
                  with like-minded individuals in meaningful dialogue.
                </div>
              </li>
            </ul>

            <div className="my-6">
              <div className="mx-auto flex w-fit items-center gap-3 rounded-full border border-emerald-200 bg-emerald-100/70 px-4 py-2 text-emerald-900 shadow-sm">
                <Megaphone className="h-5 w-5 text-emerald-700" />
                <span className="font-semibold">
                  New batches to be announced soon
                </span>
              </div>
            </div>

            <div className="mx-auto mt-10 w-fit">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-green-900 to-[#009669] px-6 py-3 font-semibold text-white shadow-sm transition-all duration-300 hover:shadow-md"
              >
                Contact us for more details
              </Link>
            </div>
          </div>
        </section>
        <section id="about" className="flex min-h-screen flex-col lg:flex-row">
          <div className="hidden h-80 w-full lg:sticky lg:top-0 lg:block lg:h-screen lg:w-1/3">
            <Image
              src="/aboutus.jpg"
              alt="about us"
              height={1024}
              width={300}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="relative !my-0 flex-1 overflow-y-auto">
            <div className="px-4 pt-8 pb-8 md:px-6 lg:px-10 lg:pt-40">
              <Image
                src="/beach-bg.png"
                alt="about us"
                height={150}
                width={150}
                className="absolute top-0 right-1/2 left-1/2 -z-10 hidden -translate-x-1/2 object-cover lg:block"
              />
              <h1 className="mx-auto mb-6 w-fit bg-gradient-to-r from-green-900 to-[#009669] bg-clip-text text-center text-3xl font-semibold text-transparent drop-shadow-2xl md:text-4xl lg:text-5xl">
                Journey by the Sea
              </h1>
              <p className="mx-auto max-w-4xl text-center text-base font-semibold sm:text-lg">
                Discover your Paradise right on Chivla Beach! Our hotel offers
                cozy, modern stays by the sea, where you can enjoy stunning
                sunsets and the soothing rhythm of the waves. Our commitment to
                genuine hospitality sets us apart; our dedicated staff ensures
                every detail is met with a warm smile and personalized service.
                With warm, dedicated hospitality and spotless rooms, we ensure a
                truly comfortable and memorable coastal retreat. Ideal for
                families, friends, couples and anyone who seeks tranquility.
              </p>

              <div className="my-8 lg:my-10">
                <div className="flex flex-col items-center justify-center">
                  <Image
                    src="/founder.jpg"
                    alt="Inda Khopkar"
                    height={100}
                    width={100}
                    className="mb-4 h-60 w-60 rounded-full object-cover"
                  />
                  <h2 className="text-2xl font-semibold">Inda Khopkar</h2>
                  <div className="my-4 flex items-center justify-center gap-4">
                    <Link
                      href={`mailto:indakhopkar93@gmail.com`}
                      className="flex items-center gap-2 rounded-full bg-gradient-to-r from-green-900 to-[#009669] px-6 py-3 font-semibold text-white transition-all duration-300 hover:shadow-lg"
                    >
                      <SiGmail className="h-5 w-5" />
                    </Link>
                    <Link
                      href="https://www.instagram.com/inda07/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full border-2 border-[#009669] px-6 py-2.5 font-semibold text-[#009669] transition-all duration-300 hover:bg-[#009669] hover:text-white"
                    >
                      <FaInstagram className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
                <p className="mx-auto max-w-4xl text-center text-base font-semibold sm:text-lg">
                  I am the owner of Chivla Paradise, a serene beachside hotel on
                  Malvan’s Chivla Beach. With an MBA in Hospitality and
                  experience at renowned brands like the Taj Hotels, I bring a
                  strong foundation in creating memorable guest experiences.
                  Alongside this, I am a certified NLP trainer, passionate about
                  personal growth and well-being. At Chivla Paradise, my vision
                  is to blend world-class hospitality with wellness retreats
                  offering guests not just relaxation by the sea, but also
                  meaningful experiences that inspire inner balance and renewal.
                </p>
              </div>

              <div className="my-8 lg:my-10" id="amenities">
                <h1 className="mx-auto mb-6 w-fit bg-gradient-to-r from-green-900 to-[#009669] bg-clip-text text-center text-3xl font-semibold text-transparent drop-shadow-2xl md:text-4xl lg:text-5xl">
                  Amenities
                </h1>

                <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-2 lg:grid-cols-3 lg:gap-6 lg:px-4">
                  <div className="transform rounded-xl border border-gray-100 bg-white p-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:p-6">
                    <div className="flex flex-col items-center text-center">
                      <div className="mb-3 rounded-full bg-gradient-to-br from-orange-50 to-orange-100 p-3 lg:mb-4 lg:p-4">
                        <Image
                          src="/amenities/restaurant.png"
                          alt="In-House Restaurant"
                          height={60}
                          width={60}
                          className="h-12 w-12 object-cover lg:h-15 lg:w-15"
                        />
                      </div>
                      <h3 className="mb-2 text-base font-semibold text-gray-800 lg:text-lg">
                        In-House Restaurant
                      </h3>
                      <p className="text-xs text-gray-600 lg:text-sm">
                        Delicious local cuisine
                      </p>
                    </div>
                  </div>

                  <div className="transform rounded-xl border border-gray-100 bg-white p-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:p-6">
                    <div className="flex flex-col items-center text-center">
                      <div className="mb-3 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 p-3 lg:mb-4 lg:p-4">
                        <Image
                          src="/amenities/parking.png"
                          alt="Free Parking"
                          height={60}
                          width={60}
                          className="h-12 w-12 object-cover lg:h-15 lg:w-15"
                        />
                      </div>
                      <h3 className="mb-2 text-base font-semibold text-gray-800 lg:text-lg">
                        Free Parking
                      </h3>
                      <p className="text-xs text-gray-600 lg:text-sm">
                        Secure parking space for your vehicle
                      </p>
                    </div>
                  </div>

                  <div className="transform rounded-xl border border-gray-100 bg-white p-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:p-6">
                    <div className="flex flex-col items-center text-center">
                      <div className="mb-3 rounded-full bg-gradient-to-br from-green-50 to-green-100 p-3 lg:mb-4 lg:p-4">
                        <Image
                          src="/amenities/practice.png"
                          alt="Practice Area"
                          height={60}
                          width={60}
                          className="h-12 w-12 object-cover lg:h-15 lg:w-15"
                        />
                      </div>
                      <h3 className="mb-2 text-base font-semibold text-gray-800 lg:text-lg">
                        Generator Backup
                      </h3>
                      <p className="text-xs text-gray-600 lg:text-sm">
                        24/7 power backup for an uninterrupted stay
                      </p>
                    </div>
                  </div>

                  <div className="transform rounded-xl border border-gray-100 bg-white p-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:p-6">
                    <div className="flex flex-col items-center text-center">
                      <div className="mb-3 rounded-full bg-gradient-to-br from-purple-50 to-purple-100 p-3 lg:mb-4 lg:p-4">
                        <Image
                          src="/amenities/taxi.png"
                          alt="Taxi Service"
                          height={60}
                          width={60}
                          className="h-12 w-12 object-cover lg:h-15 lg:w-15"
                        />
                      </div>
                      <h3 className="mb-2 text-base font-semibold text-gray-800 lg:text-lg">
                        Taxi Service
                      </h3>
                      <p className="text-xs text-gray-600 lg:text-sm">
                        Convenient transportation options
                      </p>
                    </div>
                  </div>

                  <div className="transform rounded-xl border border-gray-100 bg-white p-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:p-6">
                    <div className="flex flex-col items-center text-center">
                      <div className="mb-3 rounded-full bg-gradient-to-br from-cyan-50 to-cyan-100 p-3 lg:mb-4 lg:p-4">
                        <Wifi size={48} className="h-12 w-12 lg:h-15 lg:w-15" />
                      </div>
                      <h3 className="mb-2 text-base font-semibold text-gray-800 lg:text-lg">
                        Free WiFi
                      </h3>
                      <p className="text-xs text-gray-600 lg:text-sm">
                        High-speed internet access
                      </p>
                    </div>
                  </div>

                  <div className="transform rounded-xl border border-gray-100 bg-white p-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:p-6">
                    <div className="flex flex-col items-center text-center">
                      <div className="mb-3 rounded-full bg-gradient-to-br from-pink-50 to-pink-100 p-3 lg:mb-4 lg:p-4">
                        <Heart
                          size={48}
                          className="h-12 w-12 lg:h-15 lg:w-15"
                        />
                      </div>
                      <h3 className="mb-2 text-base font-semibold text-gray-800 lg:text-lg">
                        Pet-friendly
                      </h3>
                      <p className="text-xs text-gray-600 lg:text-sm">
                        Bring your furry friends along
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="mx-auto mb-6 flex w-fit items-center justify-center gap-1">
                <h1 className="mx-auto mb-6 w-fit translate-y-5 bg-gradient-to-r from-green-900 to-[#009669] bg-clip-text text-center text-2xl font-semibold text-transparent drop-shadow-2xl sm:text-3xl md:text-4xl lg:text-5xl">
                  Rooms at
                </h1>
                <Image
                  src="/chivla-paradise-logo.png"
                  alt="Chivla Paradise"
                  height={200}
                  width={200}
                  className="w-32 md:w-60"
                />
              </div>

              <div className="mx-auto mb-8 max-w-4xl text-center text-base font-semibold sm:text-lg">
                Choose between our Sea View Room, offering breathtaking vistas
                of the ocean, and our Standard Room, a cozy retreat with all the
                comforts you need for a peaceful stay.{" "}
                <Link
                  href="/stay"
                  className="text-blue-600 underline underline-offset-4"
                >
                  View Rooms
                </Link>
              </div>
              <Scroller onHoverStop>
                {PROPERTY_IMAGES.map((image) => (
                  <Image
                    src={image}
                    alt="Gallery"
                    key={image}
                    width={400}
                    height={400}
                    priority
                    className="h-80 w-96 object-cover"
                  />
                ))}
              </Scroller>
            </div>
            <div className="mt-8">
              <div className="mx-auto mb-6 flex w-fit items-center justify-center gap-1">
                <Image
                  src="/chivla-paradise-logo.png"
                  alt="Chivla Paradise"
                  height={200}
                  width={200}
                  className="w-32 md:w-60"
                />
                <h1 className="mx-auto mb-6 w-fit translate-y-5 bg-gradient-to-r from-green-900 to-[#009669] bg-clip-text text-center text-2xl font-semibold text-transparent drop-shadow-2xl sm:text-3xl md:text-4xl lg:text-5xl">
                  Restaurant
                </h1>
              </div>
              <p className="mx-auto mb-8 max-w-4xl text-center text-base font-semibold sm:text-lg">
                The food we serve at Chivla Paradise is authentic Malvani
                cuisine and has been carefully crafted. We only use fresh fish
                and ingredients, and are happy to cater to different dietary
                requirements.
              </p>
              <Scroller onHoverStop direction="row" move="right">
                {RESTAURANT_IMAGES.map((image) => (
                  <Image
                    src={image}
                    alt="Gallery"
                    key={image}
                    width={400}
                    height={400}
                    priority
                    className="h-80 w-96 object-cover"
                  />
                ))}
              </Scroller>
            </div>
          </div>
        </section>
      </section>
      <section className="bg-gradient-to-br from-white to-orange-100">
        <section className="relative" id="gallery">
          <div className="layout overflow-hidden">
            <h1 className="mx-auto mb-4 w-fit bg-gradient-to-r from-green-900 to-[#009669] bg-clip-text px-4 text-center text-2xl font-semibold text-transparent drop-shadow-2xl sm:mb-6 sm:text-3xl md:text-4xl lg:text-5xl">
              Our Gallery
            </h1>
            <p className="mx-auto my-6 max-w-4xl px-4 text-center text-sm font-semibold sm:my-8 sm:text-base md:my-10 md:text-lg">
              Chivla Paradise rests at the edge of the beach, where rustic charm
              blends with the rhythm of the waves. From sunrise to starlit
              skies, our gallery reflects the beauty and serenity of this
              seaside escape.
            </p>

            <div className="gallery grid place-content-center px-2 sm:px-4">
              {HONEYCOMB_IMAGES.map((image) => (
                <Image
                  src={image}
                  alt="Gallery"
                  key={image}
                  height={400}
                  width={400}
                  className="h-auto w-full transition-all duration-300 hover:scale-[1.03]"
                />
              ))}
            </div>

            <div className="block md:hidden">
              <Scroller>
                {HONEYCOMB_IMAGES.map((image) => (
                  <Image
                    src={image}
                    alt="Gallery"
                    key={image}
                    height={300}
                    width={300}
                    className="mx-2 h-64 w-full rounded-xl object-cover"
                  />
                ))}
              </Scroller>
            </div>
          </div>
        </section>
        <section id="experiences" className="min-h-screen px-4 py-16">
          <div className="mx-auto max-w-7xl">
            {/* Header */}
            <div className="mb-12 text-center">
              <h2 className="mb-4 bg-gradient-to-r from-green-900 to-[#009669] bg-clip-text text-3xl font-semibold text-transparent drop-shadow-2xl md:text-4xl lg:text-5xl">
                Guest Experiences
              </h2>
              <p className="mx-auto max-w-3xl text-lg text-gray-600">
                Discover what our guests have to say about their magical stay at
                Chivla Paradise
              </p>
            </div>

            {/* Reviews Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {/* Review 1 - Julia Westmore */}
              <div className="transform rounded-2xl border border-gray-100 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-100">
                      <span className="text-lg font-semibold text-pink-600">
                        J
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        Julia Westmore
                      </h4>
                      <p className="text-sm text-gray-500">
                        {getRelativeTime(
                          new Date(Date.now() - 5 * 30 * 24 * 60 * 60 * 1000),
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {STAR_RATING.map((star) => (
                      <svg
                        key={star}
                        aria-hidden="true"
                        className="h-5 w-5 fill-current text-yellow-400"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="mb-4 leading-relaxed text-gray-700">
                  &ldquo;This place is magic. I spent 10 days in a beachfront
                  facing room. Very clean and comfortable with hot water, fan
                  and air conditioning. The staff are amazing, especially Snehal
                  who took the time to understand me, in fact all the staff were
                  extremely helpful, and the food was very good. Thank you so
                  much.&rdquo;
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">Holiday · Solo</span>
                  </div>
                </div>
              </div>

              {/* Review 2 - Swapnil Ghadigaonkar */}
              <div className="transform rounded-2xl border border-gray-100 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                      <span className="text-lg font-semibold text-blue-600">
                        S
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        Swapnil Ghadigaonkar
                      </h4>
                      <p className="text-sm text-gray-500">
                        {getRelativeTime(
                          new Date(Date.now() - 7 * 30 * 24 * 60 * 60 * 1000),
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {STAR_RATING.map((star) => (
                      <svg
                        key={star}
                        aria-hidden="true"
                        className="h-5 w-5 fill-current text-yellow-400"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="mb-4 leading-relaxed text-gray-700">
                  &ldquo;My favourite place to be whenever we visit Malvan. The
                  hospitality is really good. The positive aura you feel when
                  you enter this place. The hotel rooms are well maintained, the
                  food is authentic and the best beach view. Strongly
                  recommended if you are planning to stay in Malvan.&rdquo;
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">Holiday · Family</span>
                  </div>
                </div>
              </div>

              {/* Review 3 - sarvesh kunkolienkar */}
              <div className="transform rounded-2xl border border-gray-100 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-100">
                      <span className="text-lg font-semibold text-pink-600">
                        S
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        sarvesh kunkolienkar
                      </h4>
                      <p className="text-sm text-gray-500">
                        {getRelativeTime(
                          new Date(Date.now() - 4 * 30 * 24 * 60 * 60 * 1000),
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {STAR_RATING.map((star) => (
                      <svg
                        key={star}
                        aria-hidden="true"
                        className="h-5 w-5 fill-current text-yellow-400"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="mb-4 leading-relaxed text-gray-700">
                  &ldquo;Chivla Paradise provided a wonderful weekend escape.
                  The beachfront location is stunning, and the owners&apos;
                  warmth truly stood out. Their flexibility and accommodative
                  nature made my stay incredibly comfortable, and the personal
                  attention was exceptional. Plus, the home-cooked meals were
                  delectable.&rdquo;
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">Holiday · Family</span>
                  </div>
                </div>
              </div>

              {/* Review 4 - Neelam V */}
              <div className="transform rounded-2xl border border-gray-100 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                      <span className="text-lg font-semibold text-blue-600">
                        N
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Neelam V</h4>
                      <p className="text-sm text-gray-500">
                        {getRelativeTime(
                          new Date(Date.now() - 3 * 30 * 24 * 60 * 60 * 1000),
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {STAR_RATING.map((star) => (
                      <svg
                        key={star}
                        aria-hidden="true"
                        className="h-5 w-5 fill-current text-yellow-400"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="mb-4 leading-relaxed text-gray-700">
                  &ldquo;Chivla Paradise is a serene, beachside retreat perfect
                  for relaxation. Stunning views, delicious food, and warm,
                  attentive service made our stay truly enjoyable. Highly
                  recommended for a peaceful getaway.&rdquo;
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">Holiday · Family</span>
                  </div>
                </div>
              </div>

              {/* Review 5 - Bhagyashree Sawant */}
              <div className="transform rounded-2xl border border-gray-100 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                      <span className="text-lg font-semibold text-red-600">
                        B
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        Bhagyashree Sawant
                      </h4>
                      <p className="text-sm text-gray-500">
                        {getRelativeTime(
                          new Date(Date.now() - 1 * 30 * 24 * 60 * 60 * 1000),
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {STAR_RATING.map((star) => (
                      <svg
                        key={star}
                        aria-hidden="true"
                        className="h-5 w-5 fill-current text-yellow-400"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="mb-4 leading-relaxed text-gray-700">
                  &ldquo;We stayed here for 1 night during off season. The
                  location is awesome and since it was off season, the beach was
                  also not crowded. And the best part was that it was just
                  across the road. The rooms were clean. Food was also tasty.
                  Overall it was a wonderful experience and i would definitely
                  recommend this paradise. 😊&rdquo;
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">Holiday · Family</span>
                  </div>
                </div>
              </div>

              {/* Review 6 - Abel Light */}
              <div className="transform rounded-2xl border border-gray-100 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100">
                      <span className="text-lg font-semibold text-amber-600">
                        A
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        Abel Light
                      </h4>
                      <p className="text-sm text-gray-500">
                        {getRelativeTime(
                          new Date(Date.now() - 5 * 30 * 24 * 60 * 60 * 1000),
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {STAR_RATING.map((star) => (
                      <svg
                        key={star}
                        aria-hidden="true"
                        className="h-5 w-5 fill-current text-yellow-400"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="mb-4 leading-relaxed text-gray-700">
                  &ldquo;Great space, location and a calm and peaceful
                  environment. The beachfront view is absolutely stunning and
                  the staff is very friendly and helpful. The food is delicious
                  and authentic Malvani cuisine. Highly recommended for a
                  relaxing getaway.&rdquo;
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">Holiday · Couple</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-lg">
                <h3 className="mb-4 text-2xl font-semibold text-gray-800">
                  Ready to Experience Paradise?
                </h3>
                <p className="mb-6 text-gray-600">
                  Join our satisfied guests and create your own magical memories
                  at Chivla Paradise
                </p>
                <div className="flex flex-col justify-center gap-4 sm:flex-row">
                  <Link
                    href="/contact"
                    className="transform rounded-full bg-gradient-to-r from-green-900 to-[#009669] px-8 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    Book Your Stay
                  </Link>
                  <Link
                    className="rounded-full border-2 border-[#009669] px-8 py-3 font-semibold text-[#009669] transition-all duration-300 hover:bg-[#009669] hover:text-white"
                    target="_blank"
                    href="https://www.google.com/travel/search?q=chivla%20paradise&g2lb=4965990%2C4969803%2C72248047%2C72248049%2C72302247%2C72317059%2C72414906%2C72471280%2C72472051%2C72485658%2C72560029%2C72573224%2C72616120%2C72647020%2C72648289%2C72686036%2C72760082%2C72803964%2C72832976%2C72882230%2C72958624%2C72959983%2C72990342%2C73059275&hl=en-IN&gl=in&cs=1&ssta=1&ts=CAEaRwopEicyJTB4M2JlYWE5YWNjNzE2ZWZmYjoweDYyYTBmYTRhYjgwNmI2MWMSGhIUCgcI6Q8QCBgUEgcI6Q8QCBgVGAEyAhAA&qs=CAEyE0Nnb0luT3lhd0t2SnZ0QmlFQUU4AkIJCRy2BrhK-qBiQgkJHLYGuEr6oGI&ap=ugEHcmV2aWV3cw&ictx=111&ved=0CAAQ5JsGahcKEwjw-LWYzpePAxUAAAAAHQAAAAAQBQ"
                  >
                    View More Reviews
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
