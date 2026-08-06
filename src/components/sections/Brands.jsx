import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { brandsData } from "../../data/brands";

// Import Swiper styling directives
import "swiper/css";

const Brands = () => {
  return (
    <section className="py-12 bg-neutral-light border-y border-slate-100 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section title can be compact since it's just a brand trust bar */}
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">
            Trusted Quality
          </span>
          <h2 className="text-2xl font-extrabold text-primary mt-1">
            Appliance Brands We Repair & Service
          </h2>
        </div>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={16}
          slidesPerView={2}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            480: { slidesPerView: 3, spaceBetween: 20 },
            768: { slidesPerView: 4, spaceBetween: 24 },
            1024: { slidesPerView: 6, spaceBetween: 28 },
          }}
          className="py-4"
        >
          {brandsData.map((brand) => (
            <SwiperSlide key={brand.id}>
              <div className="flex flex-col items-center justify-center bg-white border border-slate-150 rounded-xl px-4 py-6 shadow-sm hover:shadow hover:border-accent/40 hover:-translate-y-1 transition-all duration-300">
                <span className="font-extrabold text-lg md:text-xl text-primary tracking-tight">
                  {brand.name}
                </span>
                <span className="text-[10px] text-neutral-gray mt-1 uppercase tracking-widest font-bold">
                  {brand.category}
                </span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Brands;
