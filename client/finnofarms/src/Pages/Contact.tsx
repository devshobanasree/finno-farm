import React from 'react';
import LocationIcon2 from 'src/Components/icons/location-icon2';
import PhoneIcon from 'src/Components/icons/contact/phone-icon';
import MailIcon from 'src/Components/icons/contact/mail-icon';

const data = [
  {
    id: 1,
    slug: '/',
    icon: (
      <LocationIcon2 className="w-12 lg:w-13 xl:w-[60px] h-12 lg:h-13 xl:h-[60px]" />
    ),
    name: 'Our Location',
    description: '25, Guitendal Lane, Kadam Tala, Howrah - 711101, West Bengal',
  },
  {
    id: 2,
    slug: '/',
    icon: (
      <PhoneIcon className="w-12 lg:w-13 xl:w-[60px] h-12 lg:h-13 xl:h-[60px]" />
    ),
    name: 'Contact Us',
    description: 'Call us anytime at +91 81005 33280',
  },
  {
    id: 3,
    slug: '/',
    icon: (
      <MailIcon className="w-12 lg:w-13 xl:w-[60px] h-12 lg:h-13 xl:h-[60px]" />
    ),
    name: 'Send Mail',
    description: 'Email us at finnofarms@gmail.com',
  },
];

export default function Contact({
  heroTitle = 'Do you need support?',
  herodesc = 'Our team is ready to help',
  heroDescription = 'We are dedicated to offering high-quality, thoughtfully selected products to enhance your shopping experience.',
  backgroundThumbnail = '/assets/images/contact-page-banner.png',
}) {
  return (
    <>
    <div className='relative'>
      <div
        className="lg:min-h-[370px] 2xl:min-h-[455px] bg-[#f9f9f9] lg:py-0 h-auto pt-10 md:pt-14 pb-20 md:pb-24 flex lg:items-center bg-cover lg:bg-cover bg-left sm:bg-top lg:bg-center bg-no-repeat border-t border-border-base"
        style={{
          backgroundImage: `url(${backgroundThumbnail})`,
        }}
      >
        <div className="w-full max-w-[1484px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="sm:max-w-xs md:max-w-sm lg:max-w-xl lg:pb-5">
            <h2 className="font-bold text-xl leading-7 md:leading-snug lg:leading-snug sm:text-2xl md:text-3xl lg:text-4xl 3xl:text-5xl 3xl:leading-snug text-brand-dark tracking-tight md:pr-6 lg:pr-36 3xl:pr-0">
              {heroTitle}
            </h2>
            <h2 className="font-bold text-xl leading-7 md:leading-snug lg:leading-snug sm:text-2xl md:text-3xl lg:text-4xl 3xl:text-5xl 3xl:leading-snug text-brand-dark tracking-tight mb-2.5 md:pr-6 lg:pr-36 3xl:pr-0">
              {herodesc}
            </h2>
            <p className="text-15px lg:text-base xl:text-[17px] leading-7 lg:leading-8 xl:leading-9 text-brand-dark text-opacity-60 lg:pr-28">
              {heroDescription}
            </p>
          </div>
        </div>
      </div>


      <div className='relative lg:-mt-20 mt-0 lg:px-10 px-4 mb-12 lg:mb-14 xl:mb-16'>
        <div className='bg-brand-light shadow-contact rounded-lg p-6'>
          <div className="grid lg:grid-cols-2 grid-cols-1">
            <div className='flex flex-col justify-start items-center mt-7'>
            <div className="lg:w-3/4 w-full flex flex-col lg:justify-start justify-center lg:items-start items-center">
              <h2 className="text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-4 lg:mb-7">Support is our main priority</h2>
              <p className="text-sm text-brand-dark lg:text-15px lg:leading-loose font-normal cursor-pointer text-opacity-70">
              At FinnoFarms, we are dedicated to curating a seamless shopping experience for fresh fish, fruits, and vegetables. Our goal is to provide you with top-quality products and a user-friendly platform that makes your online grocery shopping as convenient and enjoyable as possible. We are passionate about ensuring that every item we offer meets our high standards, so you can trust us to deliver the freshest and finest produce right to your doorstep.
              </p>
              {/* <div className="flex space-x-2 my-4">
                <img src="/assets/images/support/1.png" alt="Profile 1" className="w-8 h-8 rounded-full" />
                <img src="/assets/images/support/2.png" alt="Profile 2" className="w-8 h-8 rounded-full" />
                <img src="/assets/images/support/3.png" alt="Profile 3" className="w-8 h-8 rounded-full" />
                <img src="/assets/images/support/4.png" alt="Profile 4" className="w-8 h-8 rounded-full" />
              </div> */}
            </div>
            </div>
            <div className="flex flex-col lg:pl-6 items-center w-full justify-center mt-7">
              <form className='flex flex-col' action="https://api.web3forms.com/submit" method="POST" >

              <input type="hidden" name="access_key" value={`${process.env.REACT_APP_WEB3_FORM_ACCESS_KEY}`} />

                <div className="mb-4">
                  <label className="text-sm leading-none text-brand-dark lg:text-15px lg:leading-loose font-normal cursor-pointer text-opacity-70">Full Name *</label>
                  <input 
                    placeholder='Enter your Full Name'
                    type="text" name="name" required className="py-2 mt-2 px-4 w-full appearance-none transition duration-200 ease-in-out border text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12  focus:ring-0 text-brand-dark border-border-two focus:border-2 focus:outline-none focus:border-brand h-11 md:h-12" />
                </div>
                <div className="mb-4">
                  <label className="text-sm leading-none text-brand-dark lg:text-15px lg:leading-loose font-normal cursor-pointer text-opacity-70">Email Address *</label>
                  <input 
                    placeholder='Enter your Email'
                    type="email" name="email" required className="py-2 mt-2 px-4 w-full appearance-none transition duration-200 ease-in-out border text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 focus:ring-0 text-brand-dark border-border-two focus:border-2 focus:outline-none focus:border-brand h-11 md:h-12" />
                </div>
                <div className="mb-4">
                  <label className="text-sm leading-none text-brand-dark lg:text-15px lg:leading-loose font-normal cursor-pointer text-opacity-70">Phone *</label>
                  <input 
                    placeholder='Enter your Phone'
                    type="tel" name="phone" required className="py-2 px-4 w-full mt-2 appearance-none transition duration-200 ease-in-out border text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 focus:ring-0 text-brand-dark border-border-two focus:border-2 focus:outline-none focus:border-brand h-11 md:h-12" />
                </div>
                <div className="mb-4">
                  <label className="text-sm leading-none text-brand-dark lg:text-15px lg:leading-loose font-normal cursor-pointer text-opacity-70">Message *</label>
                  <textarea 
                    placeholder='Briefly describe..'
                    name="message" required className="py-2 px-4 w-full appearance-none mt-2 transition duration-200 ease-in-out border text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] focus:ring-0 text-brand-dark border-border-two focus:border-2 focus:outline-none focus:border-brand h-11 md:h-12 min-h-20 max-h-36"></textarea>
                </div>
                <button
                  type='submit'
                  className={"group text-[13px] md:text-sm lg:text-15px leading-4 inline-flex items-center cursor-pointer transition ease-in-out duration-300 font-body font-semibold text-center justify-center tracking-[0.2px] rounded placeholder-white focus-visible:outline-none focus:outline-none h-11 md:h-[50px] bg-brand text-brand-light font-manrope px-5 lg:px-6 py-4 md:py-3.5 lg:py-4 hover:text-white hover:bg-opacity-90 focus:bg-opacity-70 w-full"}
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
          <div className="mt-10 w-5/6">
        </div>
      </div>
    </div>
      {data.length > 0 && (
        <div className="lg:px-0 xl:px-12 mt-7 grid w-screen mb-10 grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-7 max-w-[1420px] mx-auto pt-1">
          {data?.map((item) => (
            <div
              key={`contact--key${item.id}`}
              className="flex flex-col items-center text-center"
            >
              <div className="shrink-0 w-14 xl:w-16 mb-4">{item.icon}</div>
              <div className="lg:mt-0">
                <h1 className="text-lg px-3 md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-4 lg:mb-7">{item.name}</h1>
                <p className="text-sm px-3 leading-7 mb-4 text-brand-dark opacity-70 lg:text-15px lg:leading-loose">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    </>
  );
}
