import cn from 'classnames';
import MinusIcon from '../icons/minus-icon';
import PlusIcon from '../icons/plus-icon';

type ButtonEvent = (
  e: React.MouseEvent<HTMLButtonElement | MouseEvent>
) => void;

type CounterProps = {
  value: number;
  variant?: 'default' | 'cart' | 'single';
  onDecrement: ButtonEvent;
  onIncrement: ButtonEvent;
  className?: string;
  disabled?: boolean;
};

const Counter: React.FC<CounterProps> = ({
  value,
  variant = 'default',
  onDecrement,
  onIncrement,
  className,
  disabled,
}) => {
  const size = variant === 'single' ? '22' : '14';
  return (
    <div className='h-11 md:h-14 bg-[#f3f5f9] flex items-center justify-between rounded overflow-hidden shrink-0'>
      <button
        onClick={onDecrement}
        className='w-10 h-10 rounded-full transform scale-80 lg:scale-100 text-brand-dark hover:bg-fill-four ml-auto flex items-center justify-center shrink-0 transition-all ease-in-out duration-300 focus:outline-none focus-visible:outline-none'>
        <span className="sr-only">{('button-minus')}</span>
        <MinusIcon width={size} height={size} opacity="1" />
      </button>
      <span
        className='text-base md:text-[17px] w-12 md:w-20 xl:w-28 font-semibold text-brand-dark flex items-center justify-center h-full transition-colors duration-250 ease-in-out cursor-default shrink-0'>
        {value}
      </span>
      <button
        onClick={onIncrement}
        disabled={disabled}
        className='w-10 h-10 rounded-full scale-80 lg:scale-100 text-heading hover:bg-fill-four mr-auto group flex items-center justify-center shrink-0 transition-all ease-in-out duration-300 focus:outline-none focus-visible:outline-none'
        title={disabled ? 'Out Of Stock' : ''}
      >
        <span className="sr-only">{('button-plus')}</span>
        <PlusIcon width={size} height={size} opacity="1" />
      </button>
    </div>
  );
};

export default Counter;
