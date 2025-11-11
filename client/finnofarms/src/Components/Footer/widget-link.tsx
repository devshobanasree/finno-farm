import { Link } from "react-router-dom";


interface Props {
  data: {
    widgetTitle?: string;
    lists: {
      id: string;
      path?: string;
      title: string;
      icon?: any;
    }[];
  };
}

const WidgetLink: React.FC<Props> = ({ data }) => {
  const { widgetTitle, lists } = data;
  return (
    <div className="pb-3.5 sm:pb-0 col-span-1 md:col-span-2">
      <h3 className='text-brand-dark text-base lg:text-[17px] lg:leading-7 font-medium mb-6 sm:mb-6 lg:mb-9 pb-0.5'>
        {widgetTitle}
      </h3>
      <ul className="flex flex-col space-y-3 text-sm lg:text-15px">
        {lists.map((list) => (
          <li
            key={`widget-list--key${list.id}`}
            className="text-brand-muted flex items-baseline"
          >
            {list.icon && (
              <span className="mr-3 relative top-0.5 lg:top-1 text-sm lg:text-base">
                {list.icon}
              </span>
            )}

            <Link
              to={list.path ? list.path : '#!'}
              className="transition-colors duration-200 hover:text-brand-dark"
            >
              {list.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default WidgetLink;
