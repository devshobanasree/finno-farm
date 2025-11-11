import React from "react";
import PlusIcon from "../icons/plus-icon";
import { Product } from "src/types";


interface ProductProps {
  product: Product;
  image: string;
  name: string;
  price: string;
  quantity: number;
  category: string;
  accentColor: string;
}

function RenderPopupOrAddToCart({
  data,
  accentColor,
}: {
  data: Product;
  accentColor: string;
}) {
  const { quantity } = data ?? {};

  const width = window.innerWidth;
  const iconSize = width > 1024 ? "19" : "17";
  const outOfStock = false;
  function handlePopupView() {}

  if (Number(quantity) < 1 || outOfStock) {
    return (
      <span className="text-[11px] md:text-xs font-bold text-brand-light uppercase inline-block bg-brand-danger rounded-full px-2.5 pt-1 pb-[3px] mx-0.5 sm:mx-1">
        OUT OF STOCK
      </span>
    );
  }

  return (
    <button
      className={`inline-flex items-center justify-center w-8 h-8 text-4xl rounded-full ${accentColor} lg:w-10 lg:h-10 text-brand-light focus:outline-none focus-visible:outline-none`}
      aria-label="Count Button"
      onClick={handlePopupView}
    >
      <PlusIcon width={iconSize} height={iconSize} opacity="1" />
    </button>
  );
}

export default function NewProductCard({
  product,
  image,
  name,
  price,
  quantity,
  accentColor,
  category,
}: ProductProps) {
  return (
    <article
  className="flex flex-col group overflow-hidden rounded-md cursor-pointer transition-all duration-300 shadow-card hover:shadow-cardHover relative h-full"
  title={name}
>
  <div className="relative shrink-0">
    <div className="relative flex overflow-hidden max-w-[230px] mx-auto transition-transform duration-300 ease-in-out transform group-hover:scale-105">
      <img
        src={image ?? "/assets/images/placeholders/product.png"}
        alt={name || "Product Image"}
        width={230}
        height={200}
        className="object-cover bg-fill-thumbnail h-48"
      />
      <div className={`absolute inset-0 ${accentColor} opacity-0 scale-95 group-hover:opacity-60 group-hover:scale-100  transition-all duration-200 flex items-center justify-center text-white`}>
        {category}
      </div>
    </div>
    <div className="w-full h-full absolute top-0 pt-2.5 md:pt-3.5 px-3 md:px-4 lg:px-[18px] z-10 -mx-0.5 sm:-mx-1">
      <div className="block product-count-button-position">
        <RenderPopupOrAddToCart data={product} accentColor={accentColor} />
      </div>
    </div>
  </div>

  <div className="flex flex-col px-3 md:px-4 lg:px-[18px] pb-5 lg:pb-6 lg:pt-1.5 h-full">
    <div className="mb-1 lg:mb-1.5 -mx-1">
      <span className="inline-block mt-3 mx-1 text-sm font-semibold sm:text-15px lg:text-base text-brand-dark">
        Rs.{price}
      </span>
    </div>

    <h2 className="text-brand-dark text-13px sm:text-sm lg:text-15px leading-5 sm:leading-6 mb-1.5">
      {name}
    </h2>
    <div className="mt-auto text-13px sm:text-sm">{quantity}</div>
  </div>
</article>

  );
}
