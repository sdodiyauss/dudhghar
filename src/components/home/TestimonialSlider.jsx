'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '@/data/testimonials';
import SectionHeading from '@/components/common/SectionHeading';

export default function TestimonialSlider() {
  return (
    <section className="dg-section dg-bg-green-light">
      <div className="container">
        <SectionHeading
          eyebrow="Customer Stories"
          title="Loved By Morning Households"
          subtitle="Real words from families who wake up to pure DudhGhar milk every single day."
          className="mb-5"
        />

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
          className="pb-5"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id} className="h-auto">
              <div className="dg-testimonial-card">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} size={15} fill="#DDBE83" color="#C29F5B" />
                    ))}
                  </div>
                  <Quote size={24} color="rgba(35,75,53,0.18)" />
                </div>

                <p className="mb-4 flex-grow-1" style={{ color: '#39493F', fontSize: '0.96rem' }}>
                  “{t.quote}”
                </p>

                <div className="d-flex align-items-center gap-3 pt-3 border-top">
                  <div className="dg-avatar">{t.initials}</div>
                  <div>
                    <div className="fw-semibold" style={{ color: 'var(--dg-primary)' }}>
                      {t.name}
                    </div>
                    <div className="small text-muted">
                      {t.location} • {t.plan}
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
