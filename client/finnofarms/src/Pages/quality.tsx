import Breadcrumb from 'src/Components/Utils/breadcrumb';


export default function QualityPage() {
  const backgroundThumbnail = "/assets/images/page-hero-bg.png";
  const mobileBackgroundThumbnail = "/assets/images/page-hero-bg-mobile.png";
  const width = window.innerWidth;
  return (
    <>
      <div
        className="flex justify-center md:min-h-[250px] lg:min-h-[288px] py-20 w-full bg-cover bg-no-repeat bg-center         page-header-banner"
        style={{
          backgroundImage: `url(${
            width! > 480 ? backgroundThumbnail : mobileBackgroundThumbnail
          })`,
        }}
      >
        <div className="relative flex flex-col items-center justify-center w-full">
          <h2 className="text-xl md:text-2xl lg:text-3xl 2xl:text-[40px] font-bold text-center text-brand-dark">
            <span className="block mb-3 font-bold font-manrope md:mb-4 lg:mb-5 2xl:mb-7 ">
                Quality Standards
            </span>
          </h2>
          <Breadcrumb />
        </div>
      </div>
      <div className="py-12 lg:py-16 2xl:py-20">
        <div className='mx-auto max-w-[1920px] px-4 md:px-6 lg:px-8 2xl:px-10'>
        <div className="w-full xl:max-w-[1200px] mx-auto">
              <div
                className="mb-8 lg:mb-12 last:mb-0 order-list-enable"
              >
                <div
                  className="text-brand-muted text-sm lg:text-15px leading-7 space-y-5"
                  dangerouslySetInnerHTML={{
                    __html: "<p>Finnofarms.in brings you the next level of freshness with our broad range of farm fresh fish and horticulture products that will delight and warrant a healthier lifestyle choice for you. We are committed to high quality, fresh products and transparency with our customers. Our extensive supply network helps us deliver the freshest lot to your kitchen door. For us, quality is an in-built process designed to cater to your requirements and followed by food safety and regulatory norms. We take precautions to ensure that our products meet the highest standards of quality and the procedures we have in place are rigorous and consistently followed. Our team of experts inspect the food products at every stage, from supply to delivery, ensuring that our products are 100% premium quality and fresh.</p>",
                  }}
                />
              </div>
          </div>
        </div>
      </div>
    </>
  );
}
