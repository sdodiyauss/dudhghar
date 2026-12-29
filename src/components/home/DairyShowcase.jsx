'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { homeDairyShowcase } from '@/data/categories';
import SectionHeading from '@/components/common/SectionHeading';
import CategoryCard from '@/components/shop/CategoryCard';

export default function DairyShowcase() {
  return (
    <section className="dg-section dg-bg-cream-soft">
      <div className="container">
        <SectionHeading
          eyebrow="Explore The Pantry"
          title="Our Dairy Products"
          subtitle="Beyond morning milk—discover cultured, slow-crafted staples prepared fresh every single day."
          className="mb-5"
        />

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1.3}
          autoplay={{ delay: 3800, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            576: { slidesPerView: 2.2 },
            768: { slidesPerView: 3.2 },
            992: { slidesPerView: 4.2 },
            1200: { slidesPerView: 5 },
          }}
          className="pb-5"
        >
          {homeDairyShowcase.map((item) => (
            <SwiperSlide key={item.title} className="h-auto">
              <CategoryCard item={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
