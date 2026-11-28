"use client";
import { BedDouble, Info, Palmtree, Phone } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Autoplay, EffectCoverflow } from "swiper/modules";
import { SwiperSlide } from "swiper/react";
import { CAROUSEL_IMAGES } from "@/lib/contants";
import { FloatingPaths } from "./FloatingPaths";
import SwiperComponent from "./SwiperComponent";

const HeroBanner = () => {
  const images = [...CAROUSEL_IMAGES, ...CAROUSEL_IMAGES];
  const initialSlideIndex = Math.floor(images.length / 2);
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 min-h-screen translate-y-20 overflow-hidden md:translate-y-0">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>
      <div className="layout grid grid-cols-1 place-content-center gap-10 bg-gradient-to-tr from-yellow-200 via-yellow-50 via-50% to-white !pt-28 !pb-20 md:gap-14">
        <div className="relative z-10 flex flex-col items-center justify-center">
          <h1 className="text-center text-5xl font-semibold drop-shadow-2xl lg:text-6xl">
            {"Chivla Paradise".split(" ").map((word, wordIndex) => (
              <span key={word} className="mr-4 inline-block last:mr-0">
                {word.split("").map((letter, letterIndex) => (
                  <motion.span
                    // biome-ignore lint/suspicious/noArrayIndexKey: letters of a fixed title repeat, so position is the identity
                    key={`${word}-${letterIndex}`}
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: wordIndex * 0.1 + letterIndex * 0.03,
                      type: "spring",
                      stiffness: 150,
                      damping: 25,
                    }}
                    className="inline-block text-[#009669]"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          <p className="text-xl font-semibold text-green-900 drop-shadow-lg md:text-3xl">
            Scenic Comfort by the Malvan Coast
          </p>

          <div className="mt-8">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-2 lg:grid-cols-4 lg:gap-4 lg:px-4">
              <Link
                href="#retreat"
                className="transform rounded-xl border border-gray-100 bg-white p-4 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="mb-3 rounded-full bg-gradient-to-br from-emerald-50 to-emerald-100 p-2 lg:mb-4 lg:p-3">
                    <Palmtree className="h-10 w-10 text-emerald-600" />
                  </div>
                  <h3 className="mb-1 text-sm font-semibold text-gray-800 lg:text-base">
                    Retreat
                  </h3>
                  <p className="text-xs text-gray-600 lg:text-sm">
                    Find your perfect escape
                  </p>
                </div>
              </Link>

              <Link
                href="#about"
                className="transform rounded-xl border border-gray-100 bg-white p-4 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="mb-3 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 p-2 lg:mb-4 lg:p-3">
                    <Info className="h-10 w-10 text-blue-600" />
                  </div>
                  <h3 className="mb-1 text-sm font-semibold text-gray-800 lg:text-base">
                    About us
                  </h3>
                  <p className="text-xs text-gray-600 lg:text-sm">
                    Learn our story
                  </p>
                </div>
              </Link>

              <Link
                href="#amenities"
                className="transform rounded-xl border border-gray-100 bg-white p-4 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="mb-3 rounded-full bg-gradient-to-br from-purple-50 to-purple-100 p-2 lg:mb-4 lg:p-3">
                    <BedDouble className="h-10 w-10 text-purple-600" />
                  </div>
                  <h3 className="mb-1 text-sm font-semibold text-gray-800 lg:text-base">
                    Amenities
                  </h3>
                  <p className="text-xs text-gray-600 lg:text-sm">
                    Explore our amenities
                  </p>
                </div>
              </Link>

              <Link
                href="/contact"
                className="transform rounded-xl border border-gray-100 bg-white p-4 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="mb-3 rounded-full bg-gradient-to-br from-rose-50 to-rose-100 p-2 lg:mb-4 lg:p-3">
                    <Phone className="h-10 w-10 text-rose-600" />
                  </div>
                  <h3 className="mb-1 text-sm font-semibold text-gray-800 lg:text-base">
                    Contact us
                  </h3>
                  <p className="text-xs text-gray-600 lg:text-sm">
                    We&apos;d love to help
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>

        <div className="mask mx-auto flex w-full max-w-4xl justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="w-full"
          >
            <SwiperComponent
              speed={600}
              centeredSlides={true}
              spaceBetween={20}
              loop={true}
              initialSlide={initialSlideIndex}
              observer
              observeParents
              effect="coverflow"
              coverflowEffect={{
                rotate: 25,
                stretch: 0,
                depth: 150,
                modifier: 1,
                slideShadows: false,
                scale: 0.9,
              }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                waitForTransition: true,
              }}
              modules={[Autoplay, EffectCoverflow]}
              breakpoints={{
                320: { slidesPerView: 1.2, spaceBetween: 10 },
                640: { slidesPerView: 1.3, spaceBetween: 15 },
                768: { slidesPerView: 1.8, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 25 },
              }}
            >
              {images.map((image, index) => {
                return (
                  <SwiperSlide
                    // biome-ignore lint/suspicious/noArrayIndexKey: images are duplicated for the loop, so the same src appears twice
                    key={index}
                    className="relative grid place-content-center transition-all duration-700 ease-in-out"
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.6,
                        ease: "easeOut",
                      }}
                      className="relative overflow-hidden rounded-2xl transition-all duration-300"
                    >
                      <Image
                        src={image}
                        alt="carousel image"
                        width={200}
                        height={200}
                        className="h-80 w-full object-cover"
                        priority={index === initialSlideIndex}
                      />
                    </motion.div>
                  </SwiperSlide>
                );
              })}
            </SwiperComponent>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
