import { Link, Element } from "react-scroll";
import Breadcrumb from "src/Components/Utils/breadcrumb";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { MdKeyboardArrowRight } from "react-icons/md";
import cn from "classnames";

import { faqData } from "src/data";
import { useRef } from "react";

function makeTitleToDOMId(title: string) {
  return title.toLowerCase().split(" ").join("_");
}

export default function FaQPage() {
  const backgroundThumbnail = "/assets/images/page-hero-bg.png";
  const mobileBackgroundThumbnail = "/assets/images/page-hero-bg-mobile.png";
  const width = window.innerWidth;
  const faq = faqData;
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
              Frequently Asked Questions
            </span>
          </h2>
          <Breadcrumb />
        </div>
      </div>
      <div className="mx-auto max-w-[1920px] px-4 md:px-6 lg:px-8 2xl:px-10">
        <div className="flex flex-col max-w-2xl py-12 mx-auto 2xl:max-w-4xl md:py-20">
          {faq?.map((item, index) => (
            <Accordion
              key={`${item.title}-${index}`}
              item={item}
              translatorNS="faq"
            />
          ))}
        </div>
      </div>
    </>
  );
}

type CollapseProps = {
  item: any;
  translatorNS: string;
  variant?: "gray" | "transparent";
};

export const Accordion: React.FC<CollapseProps> = ({
  item,
  translatorNS,
  variant = "gray",
}) => {
  const { id, title, description } = item;
  const disclosureRef = useRef(null);

  return (
    <div className="w-full">
      <div className="w-full mx-auto mb-4 rounded shadow-category text-brand-light group">
        <Disclosure>
          {({ open }) => (
            <div>
              <Disclosure.Button
                ref={disclosureRef}
                className="flex justify-between w-full px-5 py-4 text-base font-medium 2xl:px-6 2xl:py-6 text-left text-brand-dark focus:outline-none"
              >
                <span
                  className={cn(
                    "text-sm font-medium leading-relaxed text-heading pr-2",
                    {
                      "md:text-base": variant === "gray",
                      "md:text-base lg:text-lg": variant === "transparent",
                    }
                  )}
                >
                  {title}
                </span>
                <MdKeyboardArrowRight
                  className={`text-xl lg:text-2xl text-brand-dark text-opacity-60 group-hover:text-opacity-100 -mr-2 lg:-mr-1.5 shrink-0 ${
                    open ? "transform rotate-90" : ""
                  }`}
                />
              </Disclosure.Button>

              <Transition
                show={open}
                enter="transition duration-500 ease-out"
                enterFrom="transform scale-5 opacity-0"
                enterTo="transform scale-10 opacity-100"
                leave="transition duration-75 ease-out"
                leaveFrom="transform scale-100 opacity-100"
                leaveTo="transform scale-5 opacity-0"
              >
                {(ref) => (
                  <TransitionChild
                    ref={ref}
                    static
                  >
                    <Disclosure.Panel static>
                      <div className="px-5 pb-4 -mt-1 text-sm leading-7 2xl:pb-7 2xl:px-6 2xl:mt-0 2xl:text-15px text-brand-dark opacity-70">
                        {description}
                      </div>
                    </Disclosure.Panel>
                  </TransitionChild>
                )}
              </Transition>
            </div>
          )}
        </Disclosure>
      </div>
    </div>
  );
};
