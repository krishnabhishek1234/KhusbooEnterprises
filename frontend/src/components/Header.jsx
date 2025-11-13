import React from "react";
import { assets } from "../assets/assets";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";


const Header = () => {
  return (
    <div className="mt-6  flex justify-center">
      <div className="w-80 md:w-300 sm:w-50 h-[300px] sm:h-[400px] md:h-[500px] cursor-pointer ">
        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: true,
          }}
          pagination={{ clickable: true }}
          navigation={true}
          modules={[Autoplay, Pagination, Navigation]}
          className="h-full rounded-xl shadow-lg"
        >
          <SwiperSlide>
            <img
              src={assets.img1}
              className="w-full h-full"
              alt="Banner 1"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src={assets.img2}
              className="w-full h-full"
              alt="Banner 2"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src={assets.img3}
              className="w-full h-full"
              alt="Banner 3"
            />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  )
}

export default Header