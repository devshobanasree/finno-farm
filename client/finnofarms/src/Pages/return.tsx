import { Link, Element } from 'react-scroll'
import Breadcrumb from 'src/Components/Utils/breadcrumb';

import { returnPolicy } from "src/data";

function makeTitleToDOMId(title: string) {
  return title.toLowerCase().split(" ").join("_");
}

export default function ReturnPage() {
  const backgroundThumbnail = "/assets/images/page-hero-bg.png";
  const mobileBackgroundThumbnail = "/assets/images/page-hero-bg-mobile.png";
  const width = window.innerWidth;
  return (
    <>
      <div
        className="flex justify-center md:min-h-[250px] lg:min-h-[288px] py-20 w-full bg-cover bg-no-repeat bg-center         page-header-banner"
        style={{
          backgroundImage: `url(${
            width! > 480 ? backgroundThumbnail : mobileBackgroundThumbnail
          })`,
        }}
      >
        <div className="relative flex flex-col items-center justify-center w-full">
          <h2 className="text-xl md:text-2xl lg:text-3xl 2xl:text-[40px] font-bold text-center text-brand-dark">
            <span className="block mb-3 font-bold font-manrope md:mb-4 lg:mb-5 2xl:mb-7 ">
            Return & Refund Policy
            </span>
          </h2>
          <Breadcrumb />
        </div>
      </div>
      <div className="py-12 lg:py-16 2xl:py-20 xl:px-16 2xl:px-24 3xl:px-36">
        <div className="mx-auto max-w-[1920px] px-4 md:px-6 lg:px-8 2xl:px-10">
          <div className="flex flex-col md:flex-row">
            <nav className="hidden mb-8 sm:block md:w-72 xl:w-3/12 2xl:mb-0 lg:-mt-2">
              <ol className="sticky z-10 md:top-16 lg:top-20">
                {returnPolicy?.map((item, index) => (
                  <li key={index}>
                    <Link
                      spy={true}
                      offset={-120}
                      smooth={true}
                      duration={200}
                      to={makeTitleToDOMId(item.title)}
                      activeClass="text-brand font-medium borderColor relative pl-3"
                      className="block py-3 text-sm font-medium transition-all cursor-pointer lg:text-15px text-brand-dark"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
            {/* End of section scroll spy menu */}

            <div className="md:w-9/12 md:pl-8">
              {returnPolicy?.map((item) => (
                // @ts-ignore
                <Element
                  key={item.title}
                  id={makeTitleToDOMId(item.title)}
                  className="mb-8 lg:mb-12 last:mb-0 order-list-enable"
                >
                  <h2 className="text-brand-dark mb-4 lg:mb-6 font-body text-base xl:text-lg xl:leading-7 font-semibold font-manrope">
                    {item.title}
                  </h2>
                  <div
                    className="space-y-5 text-sm leading-7 text-brand-muted lg:text-15px"
                    dangerouslySetInnerHTML={{
                      __html: item.description,
                    }}
                  />
                </Element>
              ))}
            </div>
            {/* End of content */}
          </div>
        </div>
      </div>
    </>
  );
}
