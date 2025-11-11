import { useForm } from 'react-hook-form';
import EmailIcon from '../icons/email-icon';
import SendIcon from '../icons/send-icon';
import React, { InputHTMLAttributes, useState } from 'react';

interface NewsLetterFormValues {
  email: string;
}
const defaultValues = {
  email: '',
};
const WidgetSubscription: React.FC = () => {
  const [success, setSuccess] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NewsLetterFormValues>({
    defaultValues,
  });
  function onSubmit(values: NewsLetterFormValues) {
    console.log(values, 'News letter');
    setSuccess(true)
    setTimeout(() => setSuccess(false), 4000);
  }
  return (
    <div className='flex flex-col pt-8 border-t col-span-full sm:col-span-1 md:col-start-4 xl:col-start-auto md:col-span-4 xl:col-span-3 2xl:pl-7 3xl:pl-16 sm:pt-0 sm:border-t-0 border-border-three '>
      <h3 className='text-brand-dark text-base lg:text-[17px] lg:leading-7 font-medium mb-6 lg:mb-9 lg:pb-0.5'>
        Subscribe Now
      </h3>
      <p className='text-brand-muted text-sm leading-7 lg:leading-[27px] lg:text-15px lg:-mt-1 max-w-[400px]'>
        Subscribe your email for newsletter and featured news based on your interest
      </p>
      <form
        className="relative mt-5 max-w-[400px]"
        onSubmit={handleSubmit(onSubmit)}
      >
        <span className="flex items-center absolute left-0 top-0 h-12 px-3.5 transform">
          <EmailIcon className="w-4 2xl:w-[18px] h-4 2xl:h-[18px]" />
        </span>
        <Input
          placeholder="Write your email here"
          type="email"
          id="subscription-email"
          {...register('email', {
            required: "You need to provide your email address",
            pattern: {
              value:
                /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
              message: "Please provide a valid email address",
            },
          })}
          error={errors.email?.message}
        />
        {success && (
          <p className="my-2 text-13px text-[#02b290]">
            Thank you for subscribing to our newsletter
          </p>
        )}
        <button
          className="absolute right-0 top-0 hover:opacity-80 focus:outline-none h-12 px-3 lg:px-3.5 transform scale-90 2xl:scale-100"
          aria-label="Subscribe Button"
        >
          <SendIcon className='w-[18px] 2xl:w-5 h-[18px] 2xl:h-5' />
        </button>
      </form>
    </div>
  );
};

export interface Props extends InputHTMLAttributes<HTMLInputElement> {
  labelClassName?: string;
  label?: string;
  placeholder?: string;
  name: string;
  error?: string;
  type?: string;
  shadow?: boolean;
  variant?: 'normal' | 'solid' | 'outline';
}

const Input = React.forwardRef<HTMLInputElement, Props>(
  (
    {
      label,
      name,
      error,
      placeholder,
      variant = 'normal',
      shadow = false,
      type = 'text',
      labelClassName,
      ...rest
    },
    ref
  ) => {
    return (
      <div className='w-full'>
        <input
          id={name}
          name={name}
          type={type}
          ref={ref}
          // @ts-ignore
          placeholder={placeholder}
          className='py-2 px-4 w-full appearance-none border text-input text-13px lg:text-sm font-body placeholder-[#B3B3B3] min-h-12 transition duration-150 ease-in-out focus:ring-0 text-brand-dark border-border-two focus:border-2 focus:outline-none focus:border-brand md:h-12 pl-10 2xl:px-11 h-12 rounded-md'
          autoComplete="off"
          spellCheck="false"
          aria-invalid={error ? 'true' : 'false'}
          {...rest}
        />
        {error && (
          <p className="my-2 text-13px text-brand-danger text-opacity-70">
            {error}
          </p>
        )}
      </div>
    );
  }
);


export default WidgetSubscription;
