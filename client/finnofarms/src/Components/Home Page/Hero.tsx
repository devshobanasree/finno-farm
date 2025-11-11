import React, { useState, useEffect } from "react";
import { useSwipeable } from "react-swipeable";
import { useSpring, animated } from "react-spring";
import { useDispatch } from "react-redux";
import { setAddresses } from '../../Pages/User/UserSlice';  
import { fetchAddresses as fetchAddressesApi } from "../../Pages/User/addressApi"; 
import { useNavigate } from "react-router-dom";

export interface addressType {
  title: string;
  phoneNo: number;
  apartmentAddress: string;
  street_address: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
  _id: string;
}

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState(0);

  const nav = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchAndStoreAddresses = async () => {
      const storedMobileNo = localStorage.getItem("userMobileNo");
      if (storedMobileNo) {
        try {
          const addresses = await fetchAddressesApi(storedMobileNo);
          dispatch(setAddresses(addresses));
        } catch (error) {
          console.error("Failed to fetch addresses:", error);
        }
      } else {
        console.log("Mobile number not found in local storage.");
      }
    };

    fetchAndStoreAddresses();

    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
  
    return () => clearInterval(interval);
  }, [dispatch]);

  const slides = [
    {
      src: "/assets/images/hero/banner-1.png",
      mobSrc: "/assets/images/hero/mob-1.jpg",
      text: "Delicious fish that you deserve",
      rpart: "to enjoy at its freshest.",
      ptext: "Customized cut cleaned Fish delivered to your Doorstep.",
      textColor: "text-[#ffffff]",
      textColor2: "bg-[#ffffff]",
      bgColor: "bg-[#ffffff]",
      link: "fish"
    },
    {
      src: "/assets/images/hero/banner-3.png",
      mobSrc: "/assets/images/hero/mob-3.jpg",
      text: "Healthy vegetable that you",
      rpart: "deserve to eat fresh.",
      ptext: "Best Food Items Found Here.",
      textColor: "text-[#0b4635]",
      textColor2: "text-[#ffffff]",
      bgColor: "bg-[#02b290]",
      link: "vegetable"
    },
    {
      src: "/assets/images/hero/banner-2.png",
      mobSrc: "/assets/images/hero/mob-2.jpg",
      text: "Meet your special needs,",
      rpart: "Don't forget FinnoSpecials.",
      ptext: "Best Food Items Found Here.",
      textColor: "text-[#ffffff]",
      textColor2: "text-[#000000]",
      bgColor: "bg-[#ffffff]",
      link: "fruit"
    },
  ];

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handlers = useSwipeable({
    onSwipedLeft: () => {
      setDragging(false);
      nextSlide();
    },
    onSwipedRight: () => {
      setDragging(false);
      prevSlide();
    },
    onSwiping: (eventData) => {
      setDragging(true);
      setOffset(eventData.deltaX);
    },
    onSwiped: () => {
      setDragging(false);
      setOffset(0);
    },
    preventScrollOnSwipe: true,
    trackMouse: true,
  });

  const slideStyles = useSpring({
    transform: dragging ? `translateX(${offset}px)` : "translateX(0)",
    config: { tension: 220, friction: 30 },
  });

  return (
    <div className="relative w-full mt-2 h-[30rem]" {...handlers}>
      <div className="relative h-96 md:h-96 rounded-xl">
        {slides.map((slide, index) => (
          <animated.div
            key={index}
            className={`absolute inset-0 h-full w-full transition-opacity duration-700 ease-in-out ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
            style={slideStyles}
            data-carousel-item
          >
            <img
              src={slide.src}
              className="absolute hidden md:block w-full h-[28rem] object-cover rounded-md"
              alt={`Slide ${index + 1}`}
            />
            <img
              src={slide.mobSrc}
              className="block md:hidden border-6 md:w-full h-[28rem] mx-auto object-contain rounded-md"
              alt={`Slide ${index + 1}`}
            />
            <div className="absolute hidden inset-0 p-3 md:flex items-center justify-center flex-col">
              <h1 className={`${slide.textColor} text-3xl select-none lg:text-6xl font-bold text-center`}>
                {slide.text}
              </h1>
              <h1 className={`${slide.textColor} text-3xl select-none lg:text-6xl font-bold text-center mb-4`}>
                {slide.rpart}
              </h1>
              <p className={`${slide.textColor} text-center select-none mb-4 text-lg lg:text-xl font-[400]`}>
                {slide.ptext}
              </p>
              <button onClick={() => nav(`/${slides[currentIndex].link}`)} className={`${slide.textColor2} ${slide.bgColor} transition-all duration-200 z-[1] hover:cursor-pointer px-4 py-2 rounded-md absolute bottom-10 left-1/2 transform -translate-x-1/2`}>
                Explore More
              </button>
            </div>
          </animated.div>
        ))}
      </div>

      <div className="absolute z-30 flex -translate-x-1/2 bottom-20 rounded-lg p-1 left-1/2 space-x-3">
        {slides.map((slide, index) => (
          <button
            key={index}
            type="button"
            className={`h-2 rounded-full 
              ${index === currentIndex ? 'w-6' : 'w-3'}
              ${currentIndex === 0 ? 'bg-transparent' : 'bg-[#0b4635]'}
              `}
            aria-current={index === currentIndex ? "true" : "false"}
            aria-label={`Slide ${index + 1}`}
            onClick={() => setCurrentIndex(index)}
          ></button>
        ))}
      </div>
    </div>
  );
}
