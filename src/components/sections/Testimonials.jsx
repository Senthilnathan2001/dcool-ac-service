import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { testimonialsData } from "../../data/testimonials";
import { ReviewCard } from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";

// Import Swiper core styles
import "swiper/css";
import "swiper/css/pagination";

const Testimonials = () => {
  return (
    <section className="py-16 md:py-24 bg-neutral-light select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="What Our Clients Say"
          subtitle="Customer Reviews"
          description="Read genuine feedback from local homeowners and business owners in Karaikudi who rely on D Cool Service Center."
        />

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 4500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12!" // Using ! to ensure padding bottom is applied over Swiper defaults
        >
          {testimonialsData.map((review) => (
            <SwiperSlide key={review.id} className="h-auto">
              <ReviewCard
                name={review.name}
                role={review.role}
                content={review.content}
                rating={review.rating}
                date={review.date}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
