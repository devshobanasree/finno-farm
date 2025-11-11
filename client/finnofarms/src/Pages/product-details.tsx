import ProductSingleDetailsPage from "src/Components/Products/ProductDetails";
import Breadcrumb from "src/Components/Utils/breadcrumb";



export default function ProductPage() {
    return (
      <>
        <div className={`border-t border-border-base`} />
        <div className="pt-6 lg:pt-7">
          <div className='mx-auto max-w-[1920px] px-4 md:px-6 lg:px-8 2xl:px-10'>
            <Breadcrumb />
            <ProductSingleDetailsPage />
          </div>
        </div>
      </>
    );
  }
  