import CategoryHeroSection from "src/Components/Caregory-Page/Hero";
import ProductCategoryBundleGrid from "src/Components/Caregory-Page/product-bundle-grid";
import { AppDispatch } from "src/app/store";
import { selectSaltFishProductById, selectSaltFishProductListStatus, fetchSaltFishProductByIdAsync } from "../../Components/Home Page/SaltFishSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { Product } from "src/types";

export default function SaltFish() {
  const dispatch = useDispatch<AppDispatch>();
  const data = useSelector(selectSaltFishProductById);
  const isLoading = useSelector(selectSaltFishProductListStatus) === 'loading';
  // console.log("datav", data);

  useEffect(() => {
    dispatch(fetchSaltFishProductByIdAsync());
  }, [dispatch]);

  return (
    <>
      <CategoryHeroSection
        backgroundThumbnail="/assets/images/bundle/attachment/vegetable.jpg"
        heroTitle="Sea water fish items"
        heroDescription="Get our freshly caught seawater fish from the seas."
      />
      <div className="mx-auto max-w-[1920px] px-4 md:px-6 lg:px-8 2xl:px-10">
        <ProductCategoryBundleGrid className="mt-7 md:mt-8 xl:mt-10 pb-20" products={data} error={false} isLoading={isLoading} params={"Seawater Fish"} accentColor="bg-[#4199e0]" />
      </div>
    </>
  );
}
