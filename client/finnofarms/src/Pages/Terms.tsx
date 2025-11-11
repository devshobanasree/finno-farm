import cn from "classnames";
import { useEffect, useState } from "react";
import Breadcrumb from "src/Components/Utils/breadcrumb";
import { tnc } from "src/data";

interface HeaderProps {
  backgroundThumbnail?: string;
  heroTitle?: string;
  mobileBackgroundThumbnail?: string;
  variant?: "default" | "white";
  className?: string;
}

function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return windowSize;
}

const Terms: React.FC<HeaderProps> = ({
  backgroundThumbnail = "/assets/images/page-hero-bg.png",
  heroTitle = "Terms & Conditions",
  mobileBackgroundThumbnail = "/assets/images/page-hero-bg-mobile.png",
  variant = "default",
  className = "",
}) => {
  const { width } = useWindowSize();
  return (
    <>
      <div
        className={cn(
          "flex justify-center md:min-h-[250px] lg:min-h-[288px] py-20 w-full bg-cover bg-no-repeat bg-center page-header-banner",
          {
            "style-variant-white": variant === "white",
          },
          className
        )}
        style={{
          backgroundImage: `url(${
            width! > 480 ? backgroundThumbnail : mobileBackgroundThumbnail
          })`,
        }}
      >
        <div className="relative flex flex-col items-center justify-center w-full">
          <h2
            className={cn(
              "text-xl md:text-2xl lg:text-3xl 2xl:text-[40px] font-bold text-center",
              {
                "text-brand-dark": variant === "default",
                "text-brand-light": variant === "white",
              }
            )}
          >
            <span className="block mb-3 font-semibold md:mb-4 lg:mb-5 2xl:mb-7 ">
              {heroTitle}
            </span>
          </h2>
          <Breadcrumb />
        </div>
      </div>
      <div className="py-12 lg:py-16 2xl:py-20">
      <div className="mx-auto max-w-[1920px] px-4 md:px-6 lg:px-8 2xl:px-10">
        <div className="w-full xl:max-w-[1200px] mx-auto">
          <div>
            {tnc.map((term) => (
              <div
                key={term.id}
                className="mb-8 lg:mb-12 last:mb-0 text-sm leading-7 text-brand-dark opacity-100 lg:text-15px lg:leading-loose"
              >
                <h2 className="text-brand-dark text-base xl:text-lg xl:leading-7 font-semibold font-manrope mb-4 lg:mb-6 font-body">
                  {term.title}
                </h2>
                  {term.description.map((desc, index) => (
                    <div className="space-y-5 text-sm leading-7 text-brand-muted lg:text-15px">
                    <p className="mb-5" key={index}>
                      {desc}
                    </p>
                    </div>
                  ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default Terms;
