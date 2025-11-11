import { Swiper, SwiperSlide } from 'swiper/react';
import { useRef } from 'react';
import { Navigation, Pagination, Autoplay, Grid } from 'swiper/modules';
import { Link } from 'react-router-dom';
import 'swiper/css/autoplay';
import 'swiper/css/grid';
import 'swiper/css/pagination';
import 'swiper/css';




const breakpoints = {}



const Bundle: React.FC = () => {
    const data = [
        {
          id: 1,
          slug: "fishes",
          image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/BHilsa123.jpg",
          title: "Fishes",
          description: "to get your fresh fishes on demand.",
          bgColor: "#DBE5EF",
          boldColor: "#416ECF",
          link: '/fish'
        },
        {
          id: 2,
          slug: "vegetables",
          image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdMdAr9xenn5o-QULGi9w3DiZJgtwgNSukSA&s",
          title: "Vegetables",
          description: "to get your vegggies on demand.",
          bgColor: "#D9ECD2",
          boldColor: "#3D943A",
          link: '/vegetable'
        },
        {
          id: 3,
          slug: "fruits",
          image: "https://hips.hearstapps.com/hmg-prod/images/orange-1558624428.jpg",
          title: "Fruits",
          description: "to get your clean fruits on demand.",
          bgColor: "#FFEED6",
          boldColor: "#FE8E01",
          link: '/fruit'
        },
        {
          id: 4,
          slug: "finnofarms-special",
          image: "https://5.imimg.com/data5/QN/EJ/MY-12250086/honey-pouring_1_6.jpg",
          title: "FinnoFarms Special",
          description: "to get something special from us.",
          bgColor: "#EFD8D4",
          boldColor: "#D43200",
          link: '/FinnoSpecial/Sunderban Honey/00051F'
        },
      ];
    
    const width = window.innerWidth;
    
    return (
        <>
            <div className="heightFull mb-12 pb-0.5 lg:mb-14 xl:mb-16 2xl:mb-20">
            {width! < 1536 ? (
                <Carousel breakpoints={breakpoints}>
                    {data?.map((item: any) => (
                        
                        <SwiperSlide key={`bundle-key-${item.id}`}>
                        <BundleCard
                            bundle={item}
                            href={item.link}
                        />
                        </SwiperSlide>
                        
                    ))}
                </Carousel>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {data?.map((item: any) => (
                    
                        <BundleCard
                        key={`bundle-key-${item.id}`}
                        bundle={item}
                        href={item.link}
                        />
                   
                    ))}
                    </div>
                )}
            </div>
        </>
    )
}

type CarouselPropsType = {
    children?: React.ReactNode;
    className?: string;
    buttonGroupClassName?: string;
    prevActivateId?: string;
    nextActivateId?: string;
    prevButtonClassName?: string;
    nextButtonClassName?: string;
    buttonSize?: 'default' | 'small';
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
    className = '',
    buttonGroupClassName = '',
    prevActivateId = '',
    nextActivateId = '',
    prevButtonClassName = '-left-3.5 lg:-left-4  xl:-left-5',
    nextButtonClassName = '-right-3.5 lg:-right-4 xl:-right-5',
    buttonSize = 'default',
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
        return 'ltr'
    }

    const dir = getDir();

    // const nextButtonClasses = "w-7 h-7 md:w-8 md:h-8 lg:w-9 lg:h-9 xl:w-10 xl:h-10 text-base lg:text-lg xl:text-xl cursor-pointer flex items-center justify-center rounded-full bg-brand-light absolute transition duration-300 hover:bg-brand hover:text-brand-light focus:outline-none transform shadow-navigation 3xl:text-2xl right-1.5 lg:-right-4 xl:-right-5";

    // const prevButtonClasses = "w-7 h-7 md:w-8 md:h-8 lg:w-9 lg:h-9 xl:w-10 xl:h-10 text-base lg:text-lg xl:text-xl cursor-pointer flex items-center justify-center rounded-full bg-brand-light absolute transition duration-300 hover:bg-brand hover:text-brand-light focus:outline-none transform shadow-navigation 3xl:text-2xl left-1.5 lg:left-4 xl:left-5";

    return (
      <div
        className={`carouselWrapper relative ${className} ${
          pagination ? 'dotsCircle' : 'dotsCircleNone'
        }`}
      >
        <Swiper
        modules={[Navigation, Autoplay, Pagination, Grid ]}
        autoplay={{delay: 1900}}
        breakpoints={{
          '1024': {
            slidesPerView: 3,
            spaceBetween: 16,
          },
          '768': {
            slidesPerView: 2,
            spaceBetween: 16,
          },
          '680': {
            slidesPerView: 2,
            spaceBetween: 12,
          },
          '0': {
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
    className?: string;
    thumbnailClassName?: string;
    href: string;
    bundle: {
      image: string;
      title: string;
      description?: string;
      bgColor?: string;
      boldColor?: string;
    };
  }
  
  const BundleCard: React.FC<Props> = ({
    bundle,
    imgWidth = 180,
    imgHeight = 150,
    className = '',
    thumbnailClassName = 'w-36 lg:w-32 xl:w-40 2xl:w-36 3xl:w-[180px] pr-1.5  2xl:pr-2.5 2xl:',
    href,
  }) => {
    const { image, title, description, bgColor, boldColor } = bundle;
    return (
      <Link to={href} className={`group flex ${className ? className : ''}`}>
        <div
          className="relative flex items-center w-full overflow-hidden rounded-lg"
          style={{ backgroundColor: bgColor }}
        >
          <div className={`flex shrink-0 ml-5 py-5 rounded-lg ${thumbnailClassName ? thumbnailClassName : ''}`}>
            <img
              src={image ?? '/assets/placeholder/collection.svg'}
              alt={(title) || ('text-card-thumbnail')}
              width={imgWidth}
              height={imgHeight}
              className="mix-blend-multiply object-cover transition duration-200 ease-in-out transform bg-sink-thumbnail group-hover:scale-95 rounded-lg h-28 w-36"
            />
          </div>
          <div className="py-3 lg:py-5 pr-4 lg:pr-3 xl:pr-4">
            <p className="mb-[5px] text-base xl:text-lg xl:leading-7 text-opacity-80 font-semibold font-manrope px-2 text-brand-dark">
              {(title)}
            </p>
            <p className="text-sm leading-6 lg:text-13px xl:text-sm px-2">
              <span className='font-semibold' style={{ color: boldColor }}>Click here</span> {(`${description}`)}
            </p>
          </div>
        </div>
      </Link>
    );
  };

export default Bundle