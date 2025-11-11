import CategoryHeroSection from "src/Components/Caregory-Page/Hero";
import ProductCategoryBundleGrid from "src/Components/Caregory-Page/product-bundle-grid";
import { fruit_veg_products } from "src/data";
import { AppDispatch } from "src/app/store";
import { selectVegProductById, selectVegProductListStatus, fetchVegProductByIdAsync } from "../../Components/Home Page/VegetableSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { Product } from "src/types";

export default function Vegetables() {
  const dispatch = useDispatch<AppDispatch>();
  const data = useSelector(selectVegProductById);
  const isLoading = useSelector(selectVegProductListStatus) === 'loading';
  // console.log("datav", data);

  useEffect(() => {
    dispatch(fetchVegProductByIdAsync());
  }, [dispatch]);

  return (
    <>
      <CategoryHeroSection
        backgroundThumbnail="/assets/images/bundle/attachment/vegetable.jpg"
        heroTitle="Vegetable items"
        heroDescription="Get our freshly picked vegetables from the farms."
      />
      <div className="mx-auto max-w-[1920px] px-4 md:px-6 lg:px-8 2xl:px-10">
        <ProductCategoryBundleGrid className="mt-7 md:mt-8 xl:mt-10 pb-20" products={data} error={false} isLoading={isLoading} params="Vegetable" accentColor="bg-[#02b290]" />
      </div>
    </>
  );
}
