import NewProductCard from "../Products/NewProducCard";
import ProductCardLoader from "../Products/ProductCardLoader";
import { Product } from "src/types";
import { bestsellerfruitdata } from "src/data";
import { AppDispatch } from "src/app/store";
import { selectFruitProductById, selectFruitProductListStatus, fetchFruitProductByIdAsync } from "./FruitSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { Link } from "react-router-dom";


const BestSellerFruitFeed = () => {
  const dispatch = useDispatch<AppDispatch>();
  const data = useSelector(selectFruitProductById);
  const isLoading = useSelector(selectFruitProductListStatus) === 'loading';

  useEffect(() => {
    dispatch(fetchFruitProductByIdAsync());
  }, [dispatch]);

    const error: Error | undefined = new Error();
  return (
    <ProductsGridBlock
      products={data}
      loading={isLoading}
      error={error?.message}
      limit={6}  
      uniqueKey="best-sellers"
    />
  );
};

interface ProductsProps {
  products?: any[];
  loading: boolean;
  error?: string;
  limit?: number;
  uniqueKey?: string;
}
  
  const ProductsGridBlock: React.FC<ProductsProps> = ({
    products,
    loading,
    error,
    limit,
    uniqueKey,
  }) => {
    return (
      <div className='mb-12 lg:mb-14 xl:mb-16'>
        <div className="-mt-1.5 mb-5 xl:mb-6 text-center pb-2 lg:pb-3 xl:pb-4 3xl:pb-7">
            <h2 className='text-brand-dark 3xl:text-[25px] 3xl:leading-9 text-lg lg:text-xl xl:text-[22px] xl:leading-8 font-bold font-manrope'>
                Best-selling Fruit Products
            </h2>
            <p className='text-brand-muted text-sm leading-7 lg:text-15px xl:text-base pb-0.5 mt-1.5 lg:mt-2.5 xl:mt-3'>
                We provide best quality & fresh fruits near your location
            </p>
        </div>
        <div className="grid  grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 3xl:grid-cols-7 md:gap-4 2xl:gap-5">
          {error ? (
            <div className="w-full h-full py-4 px-5 text-13px md:text-sm text-brand-danger col-span-full font-semibold flex items-center justify-center border border-brand-danger/40 rounded">
                {error}
            </div>
          ) : loading && !products?.length ? (
            Array.from({ length: limit! }).map((_, idx) => (
                <ProductCardLoader key={`${uniqueKey}-${idx}`} uniqueKey={`${uniqueKey}-${idx}`} />
            ))
          ) : (
            products?.slice(0, limit).map((product: any, index: number) => (
              <Link key={index} to={`/Fruit/${product.product_name}/${product._id}`}>
              <NewProductCard
                key={`${index}-${product.product_id}`} 
                product={product}
                image={product.images}  
                name={product.product_name}
                price={product.price}
                quantity={product.product_quantity}
                accentColor={'bg-brand'}
                category={product.product_category}
              />
              </Link>
            ))
          )}
  
          
        </div>
      </div>
    );
  };
  


export default BestSellerFruitFeed;
