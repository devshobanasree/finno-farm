import CategoryHeroSection from "src/Components/Caregory-Page/Hero";
import ProductCategoryBundleGrid from "src/Components/Caregory-Page/product-bundle-grid";
import { fruit_veg_products } from "src/data";
import { AppDispatch } from "src/app/store";
import { selectFreshFishProductById, selectFreshFishProductListStatus, fetchFreshFishProductByIdAsync } from "../../Components/Home Page/FreshFishSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { Product } from "src/types";

export default function FreshFish() {
  const dispatch = useDispatch<AppDispatch>();
  const data = useSelector(selectFreshFishProductById);
  const isLoading = useSelector(selectFreshFishProductListStatus) === 'loading';
  // console.log("dataff", data);

  useEffect(() => {
    dispatch(fetchFreshFishProductByIdAsync());
  }, [dispatch]);

  return (
    <>
      <CategoryHeroSection
        backgroundThumbnail="/assets/images/bundle/attachment/vegetable.jpg"
        heroTitle="Fresh fish items"
        heroDescription="Get our freshly caught fresh fishes from the seas."
      />
      <div className="mx-auto max-w-[1920px] px-4 md:px-6 lg:px-8 2xl:px-10">
        <ProductCategoryBundleGrid className="mt-7 md:mt-8 xl:mt-10 pb-20" products={data} error={false} isLoading={isLoading} params={"Freshwater Fish"} accentColor="bg-[#4199e0]" />
      </div>
    </>
  );
}
