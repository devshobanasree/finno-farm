import CategoryHeroSection from "src/Components/Caregory-Page/Hero";
import ProductCategoryBundleGrid from "src/Components/Caregory-Page/product-bundle-grid";
import { fruit_veg_products } from "src/data";
import { AppDispatch } from "src/app/store";
import { selectFreshFishProductById, selectFreshFishProductListStatus, fetchFreshFishProductByIdAsync } from "../../Components/Home Page/FreshFishSlice";
import { selectSaltFishProductById, selectSaltFishProductListStatus, fetchSaltFishProductByIdAsync } from "../../Components/Home Page/SaltFishSlice";
import { selectShellFishProductById, selectShellFishProductListStatus, fetchShellProductByIdAsync } from "../../Components/Home Page/ShellFishSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { Product } from "src/types";

export default function Fish() {
    const dispatch = useDispatch<AppDispatch>();
    const dataff = useSelector(selectFreshFishProductById);
    const datasf = useSelector(selectSaltFishProductById);
    const datashf = useSelector(selectShellFishProductById);
    const isLoading = useSelector(selectFreshFishProductListStatus) === 'loading';
    const datanew = dataff.concat(datasf)
    const data = datanew.concat(datashf);

    useEffect(() => {
        dispatch(fetchFreshFishProductByIdAsync());
        dispatch(fetchSaltFishProductByIdAsync());
        dispatch(fetchShellProductByIdAsync());
      }, [dispatch]);
      const error: Error | undefined = new Error();

  return (
    <>
      <CategoryHeroSection
        backgroundThumbnail="/assets/images/bundle/attachment/vegetable.jpg"
        heroTitle="Fish items"
        heroDescription="Get our freshly caught fishes from the seas."
      />
      <div className="mx-auto max-w-[1920px] px-4 md:px-6 lg:px-8 2xl:px-10">
        <ProductCategoryBundleGrid className="mt-7 md:mt-8 xl:mt-10 pb-20" products={data} error={false} isLoading={isLoading} params="Fish" accentColor="bg-[#4199e0]" />
      </div>
    </>
  );
}
