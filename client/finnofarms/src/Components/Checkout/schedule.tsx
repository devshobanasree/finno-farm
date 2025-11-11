import { useEffect, useState } from 'react';
import { Description, Label, Radio, RadioGroup } from '@headlessui/react';
import cn from 'classnames';
import { useDispatch } from 'react-redux';
import { setTimeSlot } from 'src/Pages/Reducers/OrderSlice';

const deliveryDateSchedule = [
  '8:00 am to 11:00 am',
  '11:00 am to 2:00 pm',
];

export default function DeliverySchedule() {

  const [dateSchedule, setDateSchedule] = useState(deliveryDateSchedule[0]);
  const dispatch = useDispatch();
  
  useEffect(() => {
    dispatch(setTimeSlot(dateSchedule));
  }, [dateSchedule])

  function getDay(date: string) {
    const day = date.split(',');
    return day[0];
  }
  function getMonth(date: string) {
    const month = date.split(',');
    return month[1];
  }

  return (

    <div className="w-full">
      <div className="w-full mx-auto">
        <RadioGroup value={dateSchedule} onChange={setDateSchedule}>
          <Label className="sr-only">
            {('text-delivery-schedule')}
          </Label>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-5">
            {deliveryDateSchedule.map((date) => (
              <Radio
                key={date}
                value={date}
                className={({ checked }) =>
                  cn(
                    'relative rounded-lg px-5 py-3 cursor-pointer text-sm focus:outline-none',
                    checked ? 'bg-brand text-brand-light' : 'bg-gray-100'
                  )
                }
              >
                {({ checked }) => (
                  <div className="text-center">
                    <Label
                      as="p"
                      className={`font-semibold text-sm  ${
                        checked ? 'text-brand-light' : 'text-gray-900'
                      }`}
                    >
                      {getDay(date)}
                    </Label>
                    <Description
                      as="span"
                      className={`text-[15px] ${
                        checked ? 'text-brand-light' : 'text-gray-500'
                      }`}
                    >
                      {getMonth(date)}
                    </Description>
                  </div>
                )}
              </Radio>
            ))}
          </div>
        </RadioGroup>
      </div>
    </div>
  );
}
