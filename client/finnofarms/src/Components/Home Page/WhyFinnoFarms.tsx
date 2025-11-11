import { Swiper, SwiperSlide } from "swiper/react";
import { useRef } from "react";
import { Navigation, Pagination, Autoplay, Grid } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css/autoplay";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css";

const breakpoints = {};

const WhyFinnoFarms: React.FC = () => {
  const data = [
    {
      id: 1,
      slug: "feel-the-thirsty-in-summer-anytime",
      image: "/assets/images/collection/1.png",
      title: "Procurement from Farmers",
      description: "collection-description-one",
    },
    {
      id: 2,
      slug: "most-popular-item-for-Fast-food",
      image: "/assets/images/collection/2.png",
      title: "Quality Check of Production",
      description: "collection-description-two",
    },
    {
      id: 3,
      slug: "authentic-japanese-food-in-real-taste",
      image: "/assets/images/collection/3.png",
      title: "Transport and Delivery",
      description: "collection-description-three",
    },
    {
      id: 4,
      slug: "explore-our-family-of-freshest®-foods",
      image: "/assets/images/collection/4.png",
      title: "Farm Fresh Taste",
      description: "collection-description-four",
    },
  ];

  const width = window.innerWidth;

  return (
    <>
      <div className="mb-12 lg:mb-14 xl:mb-16 2xl:mb-20 pb-1 lg:pb-0 3xl:pb-2.5">
        <div className="-mt-1.5 mb-5 xl:mb-6 text-center pb-2 lg:pb-3 xl:pb-4 3xl:pb-7">
          <h2 className="text-brand-dark text-lg lg:text-xl xl:text-[22px] xl:leading-8 font-bold font-manrope">
            Why FinnoFarms?
          </h2>
          <p className="text-brand-muted text-sm leading-7 lg:text-15px xl:text-base mt-1.5 lg:mt-2.5 xl:mt-3">
            At Finno Farms, we're not just delivering fresh products, we're also
            delivering a commitment to quality, health, and convenience.
            
          </p>
          <p className="text-brand-muted text-sm leading-7 lg:text-15px xl:text-base px-7 pb-0.5 mt-1.5 lg:mt-2.5 xl:mt-3">
          Direct from the farm to your doorstep, our mission is to redefine your shopping experience. We take pride in providing you with the freshest, responsibly sourced produce that nourishes your body and delights your taste buds. 🌊🍏

Join us on this journey of flavor and well-being!
            
          </p>
        </div>
        {width! < 1536 ? (
          <Carousel breakpoints={breakpoints}>
            {data?.map((item: any) => (
              <SwiperSlide className="px-1.5 md:px-2 xl:px-2.5 py-4" key={`WhyFinnoFarms-key-${item.id}`}>
                <WhyFinnoFarmsCard key={item.id} collection={item} href="" />
              </SwiperSlide>
            ))}
          </Carousel>
        ) : (
          <div className="gap-5 2xl:grid 2xl:grid-cols-4 3xl:gap-7">
            {data?.map((item: any) => (
              <WhyFinnoFarmsCard
                key={item.id}
                collection={item}
                href=""
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

type CarouselPropsType = {
  children?: React.ReactNode;
  className?: string;
  buttonGroupClassName?: string;
  prevActivateId?: string;
  nextActivateId?: string;
  prevButtonClassName?: string;
  nextButtonClassName?: string;
  buttonSize?: "default" | "small";
  centeredSlides?: boolean;
  loop?: boolean;
  slidesPerColumn?: number;
  breakpoints?: {} | any;
  pagination?: {} | any;
  navigation?: {} | any;
  autoplay?: {} | any;
  grid?: {} | any;
};

const Carousel: React.FunctionComponent<CarouselPropsType> = ({
  children,
  className = "",
  buttonGroupClassName = "",
  prevActivateId = "",
  nextActivateId = "",
  buttonSize = "default",
  breakpoints,
  navigation = true,
  pagination = false,
  loop = false,
  grid,
  autoplay,
  ...props
}) => {
  const prevRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);

  const getDir: () => any = () => {
    return "ltr";
  };

  const dir = getDir();
  return (
    <div
      className={`carouselWrapper relative -mx-1.5 md:-mx-2 xl:-mx-2.5 -my-4 ${className} ${
        pagination ? "dotsCircle" : "dotsCircleNone"
      }`}
    >
      <Swiper
        modules={[Navigation, Autoplay, Pagination, Grid]}
        autoplay={{ delay: 1900 }}
        breakpoints={{
          "1024": {
            slidesPerView: 3,
          },
          "768": {
            slidesPerView: 3,
          },
          "500": {
            slidesPerView: 2,
          },
          "0": {
            slidesPerView: 1,
          },
        }}
        dir={dir}
        pagination={pagination}
        grid={grid}
        navigation={
          navigation
            ? {
                prevEl: prevActivateId.length
                  ? `#${prevActivateId}`
                  : prevRef.current!, // Assert non-null
                nextEl: nextActivateId.length
                  ? `#${nextActivateId}`
                  : nextRef.current!, // Assert non-null
              }
            : {}
        }
        {...props}
      >
        {children}
      </Swiper>
      {/* {Boolean(navigation) && (
          <div
            className={`flex items-center w-full absolute top-2/4 z-10`}
          >
            {prevActivateId.length > 0 ? (
              <div className={prevButtonClasses} id={prevActivateId}>
                {dir === 'rtl' ? <IoIosArrowForward /> : <IoIosArrowBack />}
              </div>
            ) : (
              <div ref={prevRef} className={prevButtonClasses}>
                {dir === 'rtl' ? <IoIosArrowForward /> : <IoIosArrowBack />}
              </div>
            )}

            {nextActivateId.length > 0 ? (
              <div className={nextButtonClasses} id={nextActivateId}>
                {dir === 'rtl' ? <IoIosArrowBack /> : <IoIosArrowForward />}
              </div>
            ) : (
              <div ref={nextRef} className={nextButtonClasses}>
                {dir === 'rtl' ? <IoIosArrowBack /> : <IoIosArrowForward />}
              </div>
            )}
          </div>
        )} */}
    </div>
  );
};

interface Props {
  imgWidth?: number | string;
  imgHeight?: number | string;
  href: string;
  collection: {
    image: string;
    title: string;
    description?: string;
  };
}

const WhyFinnoFarmsCard: React.FC<Props> = ({
  collection,
  imgWidth = 440,
  imgHeight = 280,
  href,
}) => {
  const { image, title } = collection;
  return (
    <Link
      to={href}
      className="flex flex-col overflow-hidden rounded-md group shadow-card "
    >
      <img
        src={image ?? "/assets/images/placeholders/collectionPlaceholder"}
        alt={(title) || ("text-card-thumbnail")}
        width={imgWidth}
        height={imgHeight}
        className="object-cover transition duration-300 ease-in-out transform bg-fill-thumbnail group-hover:opacity-90 group-hover:scale-105"
      />
      <div className="flex flex-col px-4 pt-4 pb-4 lg:px-5 xl:px-6 lg:pt-5 md:pb-5 lg:pb-6 xl:pb-7">
        
        <p className="mb-1 lg:mb-1.5 text-center truncate group-hover:text-brand text-base xl:text-lg xl:leading-7 text-opacity-80 font-semibold font-manrope text-brand-dark">
            {title}
        </p>
        {/* <p className="truncate lg:text-15px xl:text-base text-brand-muted text-sm leading-7">
            {description}
        </p> */}
      </div>
    </Link>
  );
};

export default WhyFinnoFarms;
