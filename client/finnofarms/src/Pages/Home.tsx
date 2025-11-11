import React from "react";
import Banner from "src/Components/Home Page/Banner";
import BestSellerFishFeed from "src/Components/Home Page/BestSellerFish";
import BestSellerFruitFeed from "src/Components/Home Page/BestSellerFruit";
import BestSellerVegFeed from "src/Components/Home Page/BestSellerVeg";
import Bundle from "src/Components/Home Page/Bundle";
import Hero from "src/Components/Home Page/Hero";
import WhyFinnoFarms from "src/Components/Home Page/WhyFinnoFarms";

export default function Home() {
  return (
    <>
      <div className="mx-auto max-w-[1920px] px-4 md:px-6 lg:px-8 2xl:px-10">
        <Hero />
        <Banner />
        <Bundle />
        <BestSellerFishFeed />
        <BestSellerFruitFeed />
        <BestSellerVegFeed />
        <WhyFinnoFarms />
      </div>
    </>
  );
}
