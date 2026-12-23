import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import 'swiper/css';

export default function BlogCarousel() {
  const products = [
    { id: 1, name: "Product 1" },
    { id: 2, name: "Product 2" },
    { id: 3, name: "Product 3" },
    { id: 4, name: "Product 4" },
    { id: 5, name: "Product 5" },
  ];

  return (
    <div className="w-full mx-auto my-5">
      <Swiper
        modules={[Navigation]}
        spaceBetween={16}
        slidesPerView={3}
        slidesPerGroup={1}   
        loop={true}
        navigation={{
          prevEl: '.custom-prev',
          nextEl: '.custom-next',
        }}        
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}    
      >
        {products.map(product => (
          <SwiperSlide key={product.id}>
            <div className="relative p-5 flex flex-col justify-end items-center">
                {/* Background Accent */}
                <div className="absolute bottom-0 min-h-24 w-full rounded-2xl bg-gradient-to-r from-purple-100 to-blue-100"></div>
                    {/* Card */}
                    <div className="relative bg-white rounded-2xl shadow-lg p-6">
                        <h3 className="text-xl font-bold font-raleway text-[16px] text-text-darker mb-3">
                            How AI is Revolutionizing Document Management for Enterprises
                        </h3>
                        <p className="text-primary text-[12px] font-manrope font-medium text-sm mt-2">
                            24 July, 2023
                        </p>
                        <p className="text-[14px] font-manrope text-text-grey mt-4 leading-relaxed">
                            Lorem Ipsum is simply dummy text of the printing and typesetting
                            industry. Lorem Ipsum has been the industry's standard dummy text...
                        </p>
                    </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ✅ Bottom Navigation */}
      <div className="flex justify-center gap-4 mt-6">
        
        <button className="custom-prev p-3 rounded-lg bg-primary text-text-white font-semibold border border-primary hover:bg-white hover:text-primary transition">
          <FaArrowLeft size={20} strokeWidth={1} />
        </button>

        <button className="custom-next p-3 rounded-lg bg-primary text-text-white font-semibold border border-primary hover:bg-white hover:text-primary transition">
          <FaArrowRight size={20} strokeWidth={1} />
        </button>

      </div>      
    </div>
  );
}