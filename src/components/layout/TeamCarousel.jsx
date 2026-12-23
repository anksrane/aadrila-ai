import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import 'swiper/css';

export default function TeamCarousel({teamMembers}) {

  return (
    <div className="w-full mx-auto mt-5 md:mt-10 overflow-hidden">
      
      {/* Navigation */}
      <div className="flex justify-center gap-4 mb-4">
        <button className="custom-prev p-3 rounded-lg bg-primary text-text-white font-semibold border border-primary hover:bg-white hover:text-primary transition">
          <FaArrowLeft size={16} />
        </button>

        <button className="custom-next p-3 rounded-lg bg-primary text-text-white font-semibold border border-primary hover:bg-white hover:text-primary transition">
          <FaArrowRight size={16} />
        </button>
      </div>

      <Swiper
        modules={[Navigation]}
        slideToClickedSlide={true}
        loop={true}
        spaceBetween={0}
        centeredSlides={true}
        navigation={{
          prevEl: ".custom-prev",
          nextEl: ".custom-next",
        }}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          769: {
            slidesPerView: 3,
          },
        }}         
        className="team-swiper overflow-visible"
      >
        {teamMembers.map((teamMember) => (
          <SwiperSlide key={teamMember.id} className="">
            <div className="team-card flex flex-col items-center">
              
              {/* Image */}
              <div className="team-image-wrapper transition-all duration-500">
                <img
                  src={teamMember.img}
                  alt=""
                  className="team-image"
                />
              </div>

              {/* Active Content */}
              <div className="team-content mt-[-20px]">
                <div className="bg-primary text-white rounded-2xl p-4 md:px-8 md:py-8 text-center relative">
                  
                  {/* Diamond Shape */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-primary rotate-45"></div>

                  <h3 className="text-2xl md:text-3xl font-bold uppercase">
                    {teamMember.name}
                  </h3>

                  <p className="text-orange-300 mt-2 text-lg">
                    {teamMember.designation}
                  </p>

                  <p className="text-sm mt-2 md:mt-4 leading-relaxed text-gray-200">
                    {teamMember.para}
                  </p>
                </div>
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Styles */}
      <style>{`
        .team-swiper {
          width: 100%;
          padding-top: 60px;
          overflow: visible;
        }

        .team-swiper .swiper-slide {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          transition: all 0.5s ease;
          opacity: 0.5;
          transform: scale(0.7);
        }

        .team-swiper .swiper-slide-active {
          opacity: 1;
          transform: scale(1);
          z-index: 20;
        }

        .team-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
        }

        .team-image-wrapper {
          width: 190px;
          height: 190px;
          border-radius: 9999px;
          overflow: hidden;
          transition: all 0.5s ease;
        }

        .team-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .team-content {
          opacity: 0;
          visibility: hidden;
          transform: translateY(20px);
          transition: all 0.5s ease;
          margin-top: -20px;
          width: 100%;
        }

        /* ACTIVE SLIDE */
        .team-swiper .swiper-slide-active .team-image-wrapper {
          width: 220px;
          height: 220px;
          border: 3px solid orange;
        }

        .team-swiper .swiper-slide-active .team-content {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }
        
        @media (max-width: 767px){
          .team-swiper{
            padding-top: 10px;
            padding-bottom: 0px;
          }
        }
      `}</style>
    </div>
  );
}