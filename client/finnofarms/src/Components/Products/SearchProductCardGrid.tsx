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
  params ?: string
}
const SearchProductCardGrid: FC<ProductFeedProps> = ({ className = "", products, error = false, isLoading = false, accentColor, params }) => {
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
                {products?.map((product, index) => (
                  <Link to={`/${product.product_type === "Fish" ? product.product_category : product.product_type}/${product.product_name}/${product._id}`}>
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
        </>
      )}
    </div>
  );
};

export default SearchProductCardGrid;
