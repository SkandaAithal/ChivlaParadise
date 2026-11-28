"use client";

import Image from "next/image";
import React from "react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay } from "swiper/modules";
import { SwiperSlide } from "swiper/react";
import { FloatingPaths } from "@/components/FloatingPaths";
import SwiperComponent from "@/components/SwiperComponent";
import { Button } from "@/components/ui/button";
import { PROPERTY_IMAGES } from "@/lib/contants";

const StayPage = () => {
  const [activeIndex, setActiveIndex] = React.useState<number>(0);
  const swiperRef = React.useRef<SwiperType | null>(null);
  const images = React.useMemo(
    () => [
      ...PROPERTY_IMAGES,
      "/restaurant/restaurant-1.jpg",
      "/restaurant/restaurant-2.jpg",
    ],
    [],
  );
  const visibleIndices = React.useMemo(() => {
    const total = images.length;
    if (total <= 5) return images.map((_, i) => i);
    const offsets = [-2, -1, 0, 1, 2];
    return offsets.map((offset) => (activeIndex + offset + total) % total);
  }, [activeIndex, images]);

  return (
    <main className="relative min-h-screen">
      <div className="absolute inset-0 translate-y-20 overflow-hidden md:translate-y-0">
        <FloatingPaths position={1} />
        <FloatingPaths position={-4} />
      </div>
      <div className="layout pt-page min-h-screen bg-gradient-to-bl from-yellow-200 via-yellow-50 via-50% to-white">
        <h1 className="mx-auto mb-6 w-fit translate-y-5 bg-gradient-to-r from-green-900 to-[#009669] bg-clip-text text-center text-4xl font-semibold text-transparent drop-shadow-2xl lg:text-5xl">
          Stay at Chivla Paradise
        </h1>

        <div className="mx-auto w-full max-w-5xl pt-8">
          <div className="relative">
            <SwiperComponent
              slidesPerView={1.3}
              spaceBetween={20}
              centeredSlides
              loop
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                waitForTransition: true,
                pauseOnMouseEnter: true,
              }}
              breakpoints={{
                320: { slidesPerView: 1.1, spaceBetween: 10 },
                640: { slidesPerView: 1.1, spaceBetween: 15 },
                768: { slidesPerView: 1.3, spaceBetween: 20 },
              }}
              modules={[Autoplay]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
                setActiveIndex(
                  (swiper as SwiperType).realIndex ?? swiper.activeIndex ?? 0,
                );
              }}
              onSlideChange={(swiper) =>
                setActiveIndex(
                  (swiper as SwiperType).realIndex ?? swiper.activeIndex,
                )
              }
              className="mask"
            >
              {images.map((src) => (
                <SwiperSlide key={src}>
                  <div className="relative h-[500px] w-full sm:h-[460px] md:h-[420px]">
                    <Image
                      src={src}
                      alt="Property image"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 800px"
                      className="rounded-xl object-cover"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </SwiperComponent>
          </div>

          <div className="mask flex items-center justify-center gap-2 overflow-hidden p-4 sm:gap-3">
            {visibleIndices.map((idx) => {
              const img = images[idx];
              const isActive = idx === activeIndex;
              return (
                <Button
                  variant={"outline"}
                  key={`${img}-${idx}`}
                  aria-label={`Go to image ${idx + 1}`}
                  aria-selected={isActive}
                  onClick={() => swiperRef.current?.slideToLoop?.(idx)}
                  className={`group relative h-20 w-20 overflow-hidden rounded-lg ring-2 transition focus:outline-none focus-visible:ring-[#009669]/70 sm:w-28 md:h-24 md:w-32 ${
                    isActive
                      ? "ring-[#009669]"
                      : "ring-transparent hover:ring-[#009669]/50"
                  }`}
                >
                  <Image
                    src={img}
                    alt="Thumbnail"
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/10" />
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
};

export default StayPage;
