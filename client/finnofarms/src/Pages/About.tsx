import React from "react";
import Breadcrumb from "src/Components/Utils/breadcrumb";

function AboutUs() {
  const backgroundThumbnail = "/assets/images/page-hero-bg.png";
  const mobileBackgroundThumbnail = "/assets/images/page-hero-bg-mobile.png";
  const width = window.innerWidth;

  return (
    <div className="bg-white">
      
      {/* <img src="/assets/images/about-us.png" className='my-3 h-[15rem] lg:h-full w-screen' alt="banner" /> */}
      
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
              About Us
            </span>
          </h2>
          <Breadcrumb />
        </div>
      </div>
      <div className="py-3 lg:px-2 px-4 lg:mt-16 mt-8 flex flex-col items-center justify-center">
        <div className="lg:w-3/4 w-full">
          <h2 className="text-lg md:text-xl lg:text-[24px] text-[#02b28fd6] font-semibold mb-4 lg:mb-7">
            Welcome to FinnoFarms - Farms to Market & Table - Delivering
            Freshness EveryDay
          </h2>
          <p className="text-sm leading-7 mb-3 text-brand-dark opacity-70 lg:text-15px lg:leading-loose">
            At Finno Farms, we are passionate about delivering more than just
            food – we bring a commitment to quality, health, and sustainability
            directly to your doorstep. Founded on the principles of providing
            fresh and responsibly sourced produce, we take pride in connecting
            you with the very best from the farm to your home.
          </p>
          <img
            src="https://res.cloudinary.com/dqbxgjov1/image/upload/v1727591183/k3movvqhloeioabe8m5t.jpg"
            className="rounded-lg mb-5 mt-7 block lg:hidden w-72 h-72 mx-auto"
            alt="banner"
          />
          <p className="text-sm leading-7 mb-3 text-brand-dark opacity-70 lg:text-15px lg:leading-loose">
            <span className="text-[#02b290] font-semibold">
              Fresh from the Sea :{" "}
            </span>
            Fresh from the Sea: Our commitment to freshness extends from the
            depths of the ocean to the heart of your kitchen. Enjoy a diverse
            selection of premium fish, caught and delivered with care. From
            delicate flavors to robust profiles, our seafood is a celebration of
            the ocean’s bounty.
          </p>
          <img
            src="https://res.cloudinary.com/dqbxgjov1/image/upload/v1706685034/FooterMedia/kvy5m5vyeypjofqfjegh.jpg"
            className="rounded-lg mb-5 mt-7 block lg:hidden w-72 h-72 mx-auto"
            alt="banner"
          />
          <p className="text-sm leading-7 mb-3 text-brand-dark opacity-70 lg:text-15px lg:leading-loose">
            <span className="text-[#02b290] font-semibold">
              Fruits from the Earth :{" "}
            </span>
            Experience the natural sweetness and vibrant colors of farm-fresh
            fruits. Handpicked and delivered at their peak, our fruits are a
            burst of nutrition and flavor. Savor the goodness of nature with
            every bite.
          </p>
          <img
            src="https://res.cloudinary.com/dqbxgjov1/image/upload/v1701983144/aboutusVeg_wdl0dh.jpg"
            className="rounded-lg mb-5 mt-7 block lg:hidden w-72 h-72 mx-auto"
            alt="banner"
          />
          <p className="text-sm leading-7 mb-3 text-brand-dark opacity-70 lg:text-15px lg:leading-loose">
            <span className="text-[#02b290] font-semibold">
              Vegetables with a Difference :{" "}
            </span>{" "}
            Elevate your culinary creations with our crisp and flavorful
            vegetables. Grown with care and delivered with precision, our
            veggies are a testament to the richness of the soil and the
            dedication of our partner farmers.
          </p>
          <div className="hidden lg:block">
            <div className="grid grid-cols-3 gap-3 mb-5">
              <img
                src="https://res.cloudinary.com/dqbxgjov1/image/upload/v1727591183/k3movvqhloeioabe8m5t.jpg"
                className="rounded-lg my-3 w-72 h-72 mx-auto"
                alt="banner"
              />
              <img
                src="https://res.cloudinary.com/dqbxgjov1/image/upload/v1706685034/FooterMedia/kvy5m5vyeypjofqfjegh.jpg"
                className="rounded-lg my-3 w-72 h-72 mx-auto"
                alt="banner"
              />
              <img
                src="https://res.cloudinary.com/dqbxgjov1/image/upload/v1701983144/aboutusVeg_wdl0dh.jpg"
                className="rounded-lg my-3 w-72 h-72 mx-auto"
                alt="banner"
              />
            </div>
          </div>
          <p className="text-sm leading-7 mb-6 text-brand-dark opacity-70 lg:text-15px lg:leading-loose mt-10">
            <span className="text-[#02b290] font-semibold">
              Our Commitment to You:
            </span>{" "}
            Finno Farms is more than a delivery service; we are your partners in
            a lifestyle that values health, taste, and convenience. We
            prioritize sustainability, supporting local farmers, and ensuring
            that your choices make a positive impact on both your well-being and
            the environment.
          </p>
          <h1 className="text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-4 ">
          Join the Finno Farms Family and experience the difference
          </h1>
          <p className="text-sm leading-7 mb-4 text-brand-dark opacity-70 lg:text-15px lg:leading-loose">
            Whether you're a seasoned chef, a health enthusiast, or someone who
            simply appreciates the joy of fresh, high-quality food, Finno Farms
            is here for you. Explore our website, make your selections, and let
            us bring the farm-fresh goodness to your door.
            Dive into a world where freshness isn’t just a promise, it's a way
            of life. Join us in redefining the way you eat, live, and enjoy the
            finest from land and sea. Welcome to Finno Farms – Your Fresh
            Lifestyle Awaits!
          </p>
          <h1 className="text-brand-dark font-medium text-base lg:text-lg leading-7 2xl:text-[20px] lg:leading-loose lg:mt-4 mb-1.5">
            For enquiries please contact us at :{" "}
            <span className="text-[#02b290] font-semibold">
              finnofarms@gmail.com
            </span>{" "}
          </h1>
          <img src="/assets/images/thanks.png" className="mx-auto max-w-[200px] mb-1.5" />
          <p className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose">
            Our Privacy Policy is incorporated into the Terms and Conditions of
            Use of the website, and is subject to change from time to time
            without notice. It is strongly recommended that you periodically
            review our Privacy Policy as posted on the website.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
