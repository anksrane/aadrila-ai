import { useRef, useEffect, useState } from "react";
import gsap from "gsap";

const images = 
    ["https://swiperjs.com/demos/images/nature-1.jpg",
    "https://swiperjs.com/demos/images/nature-2.jpg",       
    "https://swiperjs.com/demos/images/nature-3.jpg",        
    ];

export default function CoverflowCarousel({imagesArray}) {
    const refs = useRef([]);
    const [index, setIndex] = useState(0);
    const containerRef = useRef(null);
    const intervalRef = useRef(null);    

        
    const startAutoSlide = () => {
        intervalRef.current = setInterval(() => {
        setIndex((prev) => (prev + 1) % images.length);
        }, 2500);
    };    

    const stopAutoSlide = () => {
        clearInterval(intervalRef.current);
    };    

    // ✅ Auto slide
    useEffect(() => {
        startAutoSlide();
        return () => stopAutoSlide();
    }, []);   
    
    const animate = () => {
        const offset = window.innerWidth < 640 ? 90 : 180;

        refs.current.forEach((el, i) => {
            if (!el) return;
            const diff = (i - index + images.length) % images.length;

            let x = 0;
            let scale = 0.7;
            let zIndex = 1;
            let opacity = 0.6;

            if (diff === 0) {
                x = 0;
                scale = 1;
                zIndex = 3;
                opacity = 1;
            } else if (diff === 1) {
                x = offset;
            } else {
                x = -offset;    
            }

            gsap.killTweensOf(el);

            gsap.to(el, {
                x,
                scale,
                zIndex,
                opacity,
                duration: 0.9,
                ease: "circ.out",
            });
        });
    };  

    // ✅ Animate on index change
    useEffect(() => {
        if (!refs.current.length) return;
        animate();
    }, [index]);
  
  return (
    <div 
        ref={containerRef}
        className="relative max-w-[600px] min-w-[280px] min-h-[150px] sm:min-h-[320px] mx-auto flex justify-center items-center"
        onMouseLeave={startAutoSlide}
        onMouseEnter={stopAutoSlide}
        >
      {imagesArray.map((src, i) => (
        <img
          key={src}
          src={src}
          ref={(el) => (refs.current[i] = el)}
        className="absolute w-[clamp(140px,30vw,260px)] h-auto rounded-xl object-cover shadow-lg"
        />
      ))}

    </div>
  );
}