import WidgetAbout from './widget-about-us';
import WidgetLink from './widget-link';
import WidgetSubscription from './widget-subscription';

const Footer: React.FC = () => {

   const widgets = [
      {
        id: 1,
        widgetTitle: 'Our Information',
        lists: [
          {
            id: 1,
            title: 'About us',
            path: '/about-us',
          },
          {
            id: 2,
            title: 'Contact us',
            path: '/contact-us',
          },
        ],
      },
      {
        id: 2,
        widgetTitle: 'Our Policy',
        lists: [
          {
            id: 1,
            title: 'Privacy Policy',
            path: '/privacy',
          },
          {
            id: 2,
            title: 'Terms & Conditions',
            path: '/terms',
          },
          {
            id: 3,
            title: 'Quality Standards',
            path: '/quality',
          },
        ],
      },
      {
        id: 3,
        widgetTitle: 'Important Links',
        lists: [
          {
            id: 1,
            title: 'FAQs',
            path: '/faq',
          },
          {
            id: 2,
            title: 'Refund & Return Policy',
            path: '/return',
          },
        ],
      },
    ];
  return (
    <footer className="mt-[50px] lg:mt-14 2xl:mt-16">
      <Widgets widgets={widgets} />
      <Copyright />
    </footer>
  )
}

interface WidgetsProps {
  widgets: {
    id: number;
    widgetTitle: string;
    lists: any;
  }[];
}

const Widgets: React.FC<WidgetsProps> = ({ widgets }) => {
  
  const social = [
    {
      id: 1,
      path: 'https://www.facebook.com/people/Finno-Farms/61553337273743',
      image: '/assets/images/social/facebook.svg',
      name: 'facebook',
      width: 20,
      height: 20,
    },
    {
      id: 2,
      path: 'https://www.linkedin.com/company/finnoaq',
      image: '/assets/images/social/linkedin.svg',
      name: 'linkedin',
      width: 20,
      height: 20,
    },
    {
      id: 3,
      path: 'https://www.instagram.com/finnofarms',
      image: '/assets/images/social/instagram.svg',
      name: 'instagram',
      width: 20,
      height: 20,
    },
  ];
  return (
    <div className='mx-auto max-w-[1920px] px-4 md:px-6 lg:px-8 2xl:px-10'>
      <div className="grid grid-cols-2 md:grid-cols-7 xl:grid-cols-12 gap-5 sm:gap-9 lg:gap-11 xl:gap-7 pb-[50px]">
        <WidgetAbout social={social} />
        {widgets?.map((widget) => (
          <WidgetLink
            key={`footer-widget--key${widget.id}`}
            data={widget}
          />
        ))}
        <WidgetSubscription />
      </div>
    </div>
  );
};


const year = new Date().getFullYear();
const Copyright: React.FC = () => {
  return (
    <div className="pb-7">
      <div className='mx-auto max-w-[1920px] px-4 md:px-6 lg:px-8 2xl:px-10'>
        <div className="flex flex-col pt-6 text-center border-t md:flex-row md:justify-between border-border-three lg:pt-7">
          <p className="text-brand-dark text-sm leading-7 lg:leading-[27px] lg:text-15px">
            &copy;&nbsp;Copyright {year}&nbsp;
            <span
              className="transition-colors duration-200 ease-in-out text-brand-dark hover:text-brand">
              FinnoFarms Pvt. Ltd.
            </span>
            &nbsp; All rights reserved.
          </p>

        </div>
      </div>
    </div>
  );
};

export default Footer;
