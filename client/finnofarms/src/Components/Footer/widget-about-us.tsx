import { Link } from "react-router-dom";


interface AboutProps {
  social?: {
    id: string | number;
    path?: string;
    name: string;
    image: string;
    width: number;
    height: number;
  }[];
}
const WidgetAbout: React.FC<AboutProps> = ({ social }) => {

  return (
    <div className={`pb-10 sm:pb-0 mb-4 border-b col-span-full sm:col-span-1 md:col-span-3 sm:border-b-0 border-border-three sm:mb-0`}>
      <div className="flex flex-col text-center sm:text-left max-w-[300px] mx-auto sm:ml-0 pb-6 sm:pb-5">
        <Link
          to="/"
          className="inline-block focus:outline-none max-w-[131px] w-full mx-auto mb-2 lg:mb-4 sm:-ml-0 "
        >
          <img
            src="/logo2.png"
            className="lg:h-12 h-auto lg:w-[17rem] w-32 min-w-[90px] min-h-[30px]"
            alt="Logo"
          />
        </Link>
        <p className='text-brand-muted text-sm leading-7 lg:leading-[27px] lg:text-15px'>
          Farm Fresh Fish, Fruits, Vegetables to Your Doorstep! Order now for a taste of the farm fresh at home.
        </p>
      </div>

      {social && (
        <ul className="flex flex-wrap justify-center mx-auto sm:justify-start">
          {social?.map((item) => (
            <li
              className="transition hover:opacity-80 last:mr-0 md:mr-5 md:mx-0 mr-4"
              key={`social-list--key${item.id}`}
            >
              <Link to={item.path ? item.path : '/'}>
                <span>
                  <img
                    src={item.image}
                    alt={item.name}
                    height={item.height}
                    width={item.width}
                    className="transform scale-85 md:scale-100"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default WidgetAbout;
