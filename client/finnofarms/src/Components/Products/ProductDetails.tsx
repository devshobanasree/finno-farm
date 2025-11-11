import { useEffect, useState } from "react";
// import { useCart } from "@contexts/cart/cart.context";
// import { generateCartItem } from "@utils/generate-cart-item";

import { useDispatch, useSelector } from "react-redux";

import {
  fetchProductByIdAsync,
  selectProductById,
  selectProductListStatus,
} from "./productSlice";
import isEmpty from "lodash/isEmpty";
import { toast } from "react-toastify";
import CartIcon from "../icons/cart-icon";
import LabelIcon from "../icons/label-icon";
import isEqual from "lodash/isEqual";
import ThumbnailCarousel from "./thumbnail-carousel";
import usePrice from "./use-price";
import ProductAttributes from "./product-attributes";
import Counter from "./counter";
import { ImSpinner2 } from "react-icons/im";
import { Link, useParams } from "react-router-dom";
import groupBy from "lodash/groupBy";
import ProductDetailsTab from "./product-tab";
import { AppDispatch } from "src/app/store";
import Fruvegprod from "./Fruvegtabprod";

import { asyncAddItem } from "src/Pages/Reducers/asyncAddItemReducer";
import StarIcon from "../icons/star-icon";

const ProductSingleDetailsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const notify = () => {
    toast.success("Added to cart !", {
      position: "bottom-right",
    });
  };

  const params = useParams();
  const width = window.innerWidth;
  // const { data, isLoading } = useProductQuery(slug as string);

  const data = useSelector(selectProductById);

  const selectedAddress: any = useSelector(
    (state: any) => state.user.selectedAddress
  );

  const [pincode, setPincode] = useState<string>("");

  useEffect(() => {
    if (selectedAddress) {
      setPincode(selectedAddress.pincode);
      // console.log("Pin is ", pincode)
    }
  }, [selectedAddress, pincode]);

  const [unavailablePincodes, setUnavailablePincodes] = useState<string[]>([]);

  const [login, setLogin] = useState<boolean>(false);

  useEffect(() => {
    const checkToken = () => {
      if (localStorage.getItem("userToken")) {
        setLogin(true);
      } else {
        setLogin(false);
      }
    };

    checkToken();

    window.addEventListener("storage", checkToken);
    const intervalId = setInterval(checkToken, 1000);

    return () => {
      window.removeEventListener("storage", checkToken);
      clearInterval(intervalId);
    };
  }, []);

  const isLoading = useSelector(selectProductListStatus) === "loading";
  // const { addItemToCart, isInCart, getItemFromCart, isInStock } = useCart();

  const splitcal = (cal: string) => {
    return cal.replace(/[^0-9-]/g, "");
  };

  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [attributes, setAttributes] = useState<{ [key: string]: string }>({});
  const [favorite, setFavorite] = useState<boolean>(false);
  const [selectedCut, setSelectedCut] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedquan, setSelectedquan] = useState("1");
  const [added, setAdded] = useState<boolean>(true);

  const [addToCartLoader, setAddToCartLoader] = useState<boolean>(false);
  const dispatch: AppDispatch = useDispatch();
  const [selectedPrice, setSelectedPrice] = useState(1);

  const [fat, setfat] = useState("0");
  const [cal, setcal] = useState("0");
  const [prot, setprot] = useState("0");
  const [carb, setcarb] = useState("0");
  const [fib, setfib] = useState("0");
  const [sug, setsug] = useState("0");

  const [ratings, setRatings] = useState<number[]>([]);

  const [stock, setStock] = useState<number>(0);

  const [col, setCol] = useState<string>("#02b290");

  useEffect(() => {
    dispatch(
      fetchProductByIdAsync({
        id: params.id,
        category: params.category,
        productName: params.productName,
      })
    );
  }, [dispatch, params.id, params.category]);

  useEffect(() => {
    setUnavailablePincodes(data?.unavailable_pincodes || []);
  }, [data]);

  useEffect(() => {
    if (data?.product_type === "Fish") {
      setCol("#4199e0");
    } else {
      setCol("#02b290");
    }

    if (
      data?.size_price &&
      data?.size_price.length > 0 &&
      data?.product_type === "Fish"
    ) {
      setSelectedPrice(data?.size_price[0].price);
      if (data?.fish_sizes[0] !== "none") {
        setSelectedquan(data?.fish_sizes[0] ?? "1");
      } else {
        setSelectedquan("1");
      }
      setSelectedCut(data?.cuttings[0]);
      setSelectedSize(data?.size_price[0].size);
      setcal(getLastTwoWords(splitcal(data?.calories)));
      setfat(getLastTwoWords(data?.fat));
      setcarb(getLastTwoWords(data?.carbohydrate));
      setprot(getLastTwoWords(data?.protein));
      setStock(data?.product_stock);
    }
    if (data?.product_type === "Fruit" || data?.product_type === "Vegetable") {
      setSelectedPrice(data?.price);
      setcal(getLastTwoWords(splitcal(data?.calories)));
      setfat(getLastTwoWords(data?.fat));
      setcarb(getLastTwoWords(data?.carbohydrate));
      setprot(getLastTwoWords(data?.protein));
      setfib(getLastTwoWords(data?.fiber));
      setsug(getLastTwoWords(data?.sugar));
      setStock(data?.product_stock);
    }
    if (data?.product_type === "FinnoSpecial") {
      setSelectedPrice(data?.price);
      setcal(getLastTwoWords(splitcal(data?.calories)));
      setfat(getLastTwoWords(data?.fat));
      setprot(getLastTwoWords(data?.protein));
      if (data?.fiber) {
        setfib(getLastTwoWords(data?.fiber));
      } else {
        setfib("0 grams");
      }
      setcarb(getLastTwoWords(data?.carbohydrate));
      setsug(getLastTwoWords(data?.sugar));
      setStock(data?.product_stock);
    }
    setRatings(data?.ratings || []);
  }, [data, col]);

  useEffect(() => {
    const isProductAlreadyAdded = async () => {
      try {
        const storedUserMobileNo = localStorage.getItem("userMobileNo");

        if (!storedUserMobileNo) {
          console.log("User mobile number not found in local storage");
          return;
        }

        const userMobileNo = Number(storedUserMobileNo);

        if (data?.product_id && data?.product_name) {
          const response = await fetch(
            `${process.env.REACT_APP_BACKEND_URL}/check-cart-product`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                mobileNo: userMobileNo,
                product_id: data.product_id,
                cutType: selectedCut !== "" ? selectedCut : "NA",
                fishSize: selectedquan !== "1" ? selectedquan : "NA",
                selectedSize: selectedSize !== "" ? selectedSize : "NA",
              }),
            }
          );

          const result = await response.json();
          console.log(result);
          if (result.exists) {
            setAdded(true);
          } else {
            setAdded(false);
          }
        }
      } catch (error) {
        console.error("Error fetching product data:", error);
      }
    };

    isProductAlreadyAdded();
  }, [data, selectedCut, selectedSize, selectedquan]);

  function getLastTwoWords(str: string) {
    const words = str.split(/\s+/).filter((word) => word.length > 0);

    const lastTwoWords = words.slice(-2);

    return lastTwoWords.join(" ");
  }

  // const { price, basePrice, discount } = usePrice(
  //   data && {
  //     amount: data.sale_price ? data.sale_price : data.price,
  //     baseAmount: data.price,
  //     currencyCode: "USD",
  //   }
  // );
  // const { price, basePrice, discount } = {
  //   price: 8,
  //   basePrice: 10,
  //   discount: 20,
  // };

  if (isLoading) return <p>Loading...</p>;

  const handleOptionClick = (price: number, size: string) => {
    setSelectedPrice(price);
    setSelectedSize(size);
  };

  let selectedVariation: any = {};

  // const item = generateCartItem(data!, selectedVariation);
  // const outOfStock = isInCart(item.id) && !isInStock(item.id);

  const isPincodeAvailable = pincode ? unavailablePincodes.includes(pincode) : false;
  const outOfStock = !(stock > 0) || isPincodeAvailable;

  function addToCart() {
    const item = {
      productType: data?.product_type,
      productName: data?.product_name,
      quantity: selectedQuantity,
      pieceSize: selectedSize !== "" ? selectedSize : "NA",
      cutType: selectedCut !== "" ? selectedCut : "NA",
      fishSize: selectedquan !== "1" ? selectedquan : "NA",
      imageUrl: data?.images,
      id: data?.product_id,
      price: selectedPrice,
      product_stock: stock,
      unavailable_pincodes: data?.unavailable_pincodes,
    };
    dispatch(asyncAddItem(item));
    notify();
    setTimeout(() => {
      setAdded(true);
    }, 500);
  }

  function totalprice(a: number, b: number, c: number) {
    return a * b * c;
  }

  function calculateAverage(arr: number[]) {
    if (arr.length === 0) return "0.00";
    const sum = arr.reduce((acc, curr) => acc + curr, 0);
    const average = sum / arr.length;
    return average.toFixed(1);
  }
  
  function getFlooredRating(arr: number[]): number {
    const averageRating = parseFloat(calculateAverage(arr));
    
    return Math.round(averageRating);
  }
  

  return (
    <div className="pt-6 pb-2 md:pt-7">
      <div className="grid-cols-10 lg:grid gap-7 2xl:gap-8">
        <div className="col-span-5 mb-6 overflow-hidden flex items-start w-full justify-start xl:col-span-5 md:mb-8 lg:mb-0">
          {/* {!!data?.images?.length ? (
            <ThumbnailCarousel
              gallery={data?.images}
              thumbnailClassName="xl:w-[700px] flex items-start justify-center 2xl:w-[900px]"
              galleryClassName="xl:w-[150px] 2xl:w-[170px]"
            />
          ) : ( */}
          <div className="flex items-center border border-border-base justify-start">
            <img
              src={
                data?.images ??
                "/assets/images/placeholders/product-placeholder.png"
              }
              alt={data?.images!}
              width={800}
              className="w-auto h-4/5"
              height={680}
            />
          </div>
          {/* )} */}
        </div>

        <div className="flex flex-col col-span-5 shrink-0 xl:col-span-5 xl:pl-2">
          <div className="pb-3 lg:pb-5">
            <div className="md:mb-2.5 block -mt-1.5">
              <h2 className="text-lg font-medium transition-colors duration-300 text-brand-dark md:text-xl xl:text-2xl">
                {data?.product_name}
              </h2>

              {ratings.length > 0 ? (
                <div className="flex items-center gap-2 mt-4 rounded-lg">
                  <p className="text-md font-semibold text-brand-dark">
                    {calculateAverage(ratings)}
                  </p>
                  <div className="flex items-center">
                    {Array.from(
                      { length: getFlooredRating(ratings) },
                      (_, index) => (
                        <StarIcon key={index} className="h-4 w-4 mx-[0.1rem] text-yellow-100" />
                      )
                    )}
                    <span className="text-sm ml-2 font-normal text-brand-muted">
                      ({ratings.length} ratings)
                    </span>
                  </div>
                </div>
              ) : (
                <></>
              )}

            </div>
            <div className="mt-3">
              <h1 className="text-brand-dark font-semibold text-base md:text-xl xl:text-[22px]">
                <span className="text-sm sm:text-15px text-brand-muted leading-[2em] space-y-4 lg:space-y-5 xl:space-y-7">
                  Price:
                </span>{" "}
                ₹{selectedPrice}
              </h1>
            </div>
            {data?.product_quantity ? (
              <div className="text-sm font-medium md:text-15px">
                <div className="flex items-center">
                  <div className="text-sm sm:text-[15px] text-brand-muted leading-[2em] space-y-4 lg:space-y-5 xl:space-y-7">
                    Quantity : {data?.product_quantity}
                  </div>
                </div>
              </div>
            ) : (
              ""
            )}
            {!outOfStock && (
              <div className="mt-5">
                <h1 className="text-brand-dark font-bold my-1 text-base md:text-xl xl:text-[18px]">
                  Total Payable : ₹
                  {totalprice(
                    selectedQuantity,
                    selectedPrice,
                    parseFloat(selectedquan)
                  )}
                </h1>
              </div>
            )}

            {/* <div className="flex items-center mt-5">
                {discount && (
                  <>
                    <del className="text-sm text-opacity-50 md:text-15px pl-3 text-brand-dark ">
                      {basePrice}
                    </del>
                    <span className="inline-block rounded font-bold text-xs md:text-sm bg-brand-tree bg-opacity-20 text-brand-tree uppercase px-2 py-1 ml-2.5">
                      {discount} {"% Off"}
                    </span>
                  </>
                )}
              </div> */}
          </div>

          {data?.product_type === "Fish" && !outOfStock && (
            <div className="pb-3 lg:pb-5">
              {data?.isWhole && (
                <>
                  <h1 className="mb-3 font-normal capitalize text-15px text-brand-dark text-opacity-70">
                    Select fish size:
                  </h1>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-3 pb-3">
                    {data?.fish_sizes?.length > 0 ? (
                      data.fish_sizes.map((size: string, index: number) => (
                        <button
                          key={index}
                          onClick={() => setSelectedquan(size)}
                          className={`${
                            selectedquan === size
                              ? `border-[#4199e0] text-[#4199e0]`
                              : ""
                          } cursor-pointer rounded border h-9 md:h-10 p-1 mb-2 md:mb-3 mr-2 flex justify-center items-center font-medium text-sm md:text-15px text-brand-dark transition duration-200 ease-in-out hover:text-[#4199e0] hover:border-[#4199e0] px-3`}
                        >
                          {size}
                        </button>
                      ))
                    ) : (
                      <div>No sizes available</div>
                    )}
                  </div>
                </>
              )}

              <h1 className="mb-3 font-normal capitalize text-15px text-brand-dark text-opacity-70">
                Select cut type:
              </h1>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-3 pb-3">
                {data?.cuttings?.map((cut: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setSelectedCut(cut)}
                    className={`${
                      selectedCut === cut
                        ? `border-[#4199e0] text-[#4199e0]`
                        : ""
                    } cursor-pointer rounded border h-9 md:h-10 p-1 mb-2 md:mb-3 mr-2 flex justify-center items-center font-medium text-sm md:text-15px text-brand-dark transition duration-200 ease-in-out hover:text-[#4199e0] hover:border-[#4199e0] px-3`}
                  >
                    {cut}
                  </button>
                ))}
              </div>

              <h1 className="mb-3 font-normal capitalize text-15px text-brand-dark text-opacity-70">
                Select Piece Size:
              </h1>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-3 pb-3">
                {data?.size_price.map((option, index) => (
                  <div
                    key={index}
                    className={`${
                      selectedSize === option.size
                        ? `border-[#4199e0] text-[#4199e0]`
                        : ""
                    } cursor-pointer rounded border h-9 md:h-10 p-1 mb-2 md:mb-3 mr-2 flex justify-center items-center font-medium text-sm md:text-15px text-brand-dark transition duration-200 ease-in-out hover:text-[#4199e0] hover:border-[#4199e0] px-3`}
                    onClick={() => handleOptionClick(option.price, option.size)}
                  >
                    {option.size}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pb-2">
            {/* check that item isInCart and place the available quantity or the item quantity */}
           
                {(Number(data?.product_stock) < 10 && !outOfStock) &&
                  <span className="text-sm font-medium text-yellow">
                    {"Only" + " " + data?.product_stock + " " + "item left!"}
                  </span>
                } 
                {outOfStock && (
                  <div className="text-base text-red-500 whitespace-nowrap">
                    {"Product currently unavailable."}
                  </div>
                )}

            {/* {!isEmpty(selectedVariation) && (
              <span className="text-sm font-medium text-yellow">
                {selectedVariation?.is_disable ||
                selectedVariation.quantity === 0
                  ? "text-out-stock"
                  : `${
                      "text-only" +
                      " " +
                      selectedVariation.quantity +
                      " " +
                      "text-left-item"
                    }`}
              </span>
            )} */}
          </div>

          <div className="pt-1.5 lg:pt-3 xl:pt-4 space-y-2.5 md:space-y-3.5">
            <Counter
              variant="single"
              value={selectedQuantity}
              onIncrement={() => setSelectedQuantity((prev) => prev + 1)}
              onDecrement={() =>
                setSelectedQuantity((prev) => (prev !== 1 ? prev - 1 : 1))
              }
              disabled={selectedQuantity >= stock || selectedQuantity >= 10}
            />

            {login ? (
              <>
                {added ? (
                  <>
                    <Link
                      to="/cart"
                      className={` w-full px-1.5 h-12 md:h-14 bg-[${col}] text-brand-light tracking-widest md:px-6 lg:px-8 py-4 md:py-3.5 lg:py-4 hover:text-white hover:bg-opacity-90 group text-[13px] md:text-sm lg:text-15px leading-4 inline-flex items-center transition ease-in-out duration-300 font-body font-semibold text-center justify-center rounded placeholder-white focus-visible:outline-none focus:outline-none`}
                    >
                      <CartIcon color="#ffffff" className="mr-3" /> Go To Bag
                    </Link>
                  </>
                ) : (
                  <button
                    className={`${
                      outOfStock
                        ? "bg-opacity-50 cursor-no-drop"
                        : "cursor-pointer"
                    } w-full px-1.5 h-12 md:h-14 bg-[${col}] text-brand-light tracking-widest md:px-6 lg:px-8 py-4 md:py-3.5 lg:py-4 hover:text-white hover:bg-opacity-90 group text-[13px] md:text-sm lg:text-15px leading-4 inline-flex items-center transition ease-in-out duration-300 font-body font-semibold text-center justify-center rounded placeholder-white focus-visible:outline-none focus:outline-none`}
                    onClick={addToCart}
                    disabled={outOfStock}
                  >
                    <CartIcon color="#ffffff" className="mr-3" />
                    {"Add To Bag"}
                    {addToCartLoader && (
                      <ImSpinner2 className="w-5 h-5 animate-spin -mr-1 ml-3" />
                    )}
                  </button>
                )}
              </>
            ) : (
              <Link
                to="/signin"
                className={` w-full px-1.5 h-12 md:h-14 bg-[${col}] text-brand-light tracking-widest md:px-6 lg:px-8 py-4 md:py-3.5 lg:py-4 hover:text-white hover:bg-opacity-90 group text-[13px] md:text-sm lg:text-15px leading-4 inline-flex items-center transition ease-in-out duration-300 font-body font-semibold text-center justify-center rounded placeholder-white focus-visible:outline-none focus:outline-none`}
              >
                <CartIcon color="#ffffff" className="mr-3" />
                Signin
              </Link>
            )}
          </div>

          {/* {data?.tag && (
            <ul className="pt-5 xl:pt-6">
              <li className="relative inline-flex items-center justify-center text-sm md:text-15px text-brand-dark text-opacity-80 mr-2 top-1">
                <LabelIcon className="mr-2" /> {("Tags")}:
              </li>
              {data?.tag?.map((item: any) => (
                <li className="inline-block p-[3px]" key={`tag-${item.id}`}>
                  <TagLabel data={item} />
                </li>
              ))}
            </ul>
          )} */}
        </div>
      </div>

      {data?.product_type === "Fish" && (
        <ProductDetailsTab
          proddetone={data?.description}
          proddettwo={data?.view_more}
          cals={cal}
          fat={fat}
          prot={prot}
          carbs={carb}
        />
      )}

      {(data?.product_type === "Fruit" ||
        data?.product_type === "Vegetable" ||
        data?.product_type === "FinnoSpecial") && (
        <Fruvegprod
          proddetone={data?.description}
          proddettwo={data?.view_more}
          cals={cal}
          fat={fat}
          prot={prot}
          carbs={carb}
          sug={sug}
          fib={fib}
        />
      )}
    </div>
  );
};

export default ProductSingleDetailsPage;
