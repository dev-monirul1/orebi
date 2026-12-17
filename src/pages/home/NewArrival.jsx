
import React from "react";
import Container from "../../components/common/Container";
import Productard from "../../components/common/Productard";
import SectionHeading from "../../components/common/SectionHeading";
import { productData } from "../../components/dummyData/productData";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

import "swiper/css/navigation";

import { Navigation } from "swiper/modules";

const NewArrival = ({ sectionTitle }) => {
  return (
    <section>
      <Container>
        <SectionHeading text={sectionTitle} />

        <div className="mt-12 relative">
            <button className="prev absolute left-0 top-[185px] -translate-y-1/2 z-20 size-16 rounded-full bg-black/80 flex items-center justify-center text-white cursor-pointer hover:bg-black/50 transition-all duration-300">prev</button>
            <button className="next absolute right-0 top-[185px] -translate-y-1/2 z-20 size-16 rounded-full bg-black/80 flex items-center justify-center text-white cursor-pointer hover:bg-black/50 transition-all duration-300">next</button>
          <Swiper
            slidesPerView={4}
            spaceBetween={30}
            pagination={{
              clickable: true,
            }}
            loop={true}
            navigation={{
                nextEl:".next",
                prevEl:".prev"
            }}
            modules={[Navigation]}
            className="mySwiper"
          >
            {productData.map((item, index) => (
              <SwiperSlide key={index}>
                <Productard
                  name={item.name}
                  slug={item.slug}
                  price={item.price}
                  category={item.category}
                  image={item.image}
                  isNew={item.isNew}
                  discount={item.discount}
                />
              </SwiperSlide>
            ))}
            {productData.map((item, index) => (
              <SwiperSlide key={index}>
                <Productard
                  name={item.name}
                  slug={item.slug}
                  price={item.price}
                  category={item.category}
                  image={item.image}
                  isNew={item.isNew}
                  discount={item.discount}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </section>
  );
};

export default NewArrival;
