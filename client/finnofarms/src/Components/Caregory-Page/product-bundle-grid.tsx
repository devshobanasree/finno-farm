import { useState, type FC } from "react";
import cn from "classnames";
import { ImSpinner2 } from "react-icons/im";
import NewProductCard from "../Products/NewProducCard";
import ProductCardLoader from "../Products/ProductCardLoader";
import { Product } from "src/types";
import { Link } from "react-router-dom";

interface ProductFeedProps {
  element?: any;
  className?: string;
  products: any[];
  error?: boolean;
  isLoading?: boolean;
  accentColor: string;
  params?: string;
}
const ProductCategoryBundleGrid: FC<ProductFeedProps> = ({
  className = "",
  products,
  error = false,
  isLoading = false,
  accentColor,
  params,
}) => {
  const screenWidth = window.innerWidth;
  const [loadMore, setLoadMore] = useState(false);
  const limit = screenWidth < 640 ? 8 : screenWidth < 1024 ? 12 : 18;

  const loadmore = (): void => {
    setLoadMore(true);
  };

  return (
    <div className={cn(className)}>
      {error ? (
        <div className="w-full h-full py-4 px-5 text-13px md:text-sm text-brand-danger col-span-full font-semibold flex items-center justify-center border border-brand-danger/40 rounded">
          {error}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 3xl:grid-cols-7 gap-3 md:gap-4 2xl:gap-5">
            {isLoading && !products?.length ? (
              Array.from({ length: limit }).map((_, idx) => (
                <ProductCardLoader
                  key={`product--key-${idx}`}
                  uniqueKey={`product--key-${idx}`}
                />
              ))
            ) : (
              <>
                {products?.slice(0, limit)?.map((product, index) => (
                  <Link
                    to={`/${
                      params === "Fish" ? product.product_category : params
                    }/${product.product_name}/${product._id}`}
                  key={`product--key-${index}`}
                  >
                    <NewProductCard
                      key={`${index}-${product.product_id}`}
                      product={product}
                      image={product.images}
                      name={product.product_name}
                      price={product.price || product.size_price[0].price}
                      quantity={product.product_quantity}
                      accentColor={accentColor}
                      category={product.product_category}
                    />
                  </Link>
                ))}
                {loadMore &&
                  products
                    ?.slice(limit, products?.length)
                    ?.map((product, index) => (
                      <Link
                        to={`/${
                          params === "Fish" ? product.product_category : params
                        }/${product.product_name}/${product._id}`}
                      >
                        <NewProductCard
                          key={`${index}-${product.product_id}`}
                          product={product}
                          image={product.images}
                          name={product.product_name}
                          price={product.price || product.size_price[0].price}
                          quantity={product.product_quantity}
                          accentColor={accentColor}
                          category={product.product_category}
                        />
                      </Link>
                    ))}
              </>
            )}
          </div>

          {!loadMore && products?.length > limit && (
            <div className="text-center pt-8 xl:pt-10">
              <button
                className="group text-[13px] md:text-sm lg:text-15px leading-4 inline-flex items-center cursor-pointer transition ease-in-out duration-300 font-body font-semibold text-center justify-center rounded placeholder-white focus-visible:outline-none focus:outline-none h-12 md:h-14 bg-brand text-brand-light tracking-widest px-5 md:px-6 lg:px-8 py-4 md:py-3.5 lg:py-4 hover:text-white hover:bg-opacity-90"
                onClick={() => loadmore()}
              >
                Load More
                {/* {loading && (
              <ImSpinner2 className="w-5 h-5 animate-spin -mr-1 ml-3" />
            )} */}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ProductCategoryBundleGrid;
