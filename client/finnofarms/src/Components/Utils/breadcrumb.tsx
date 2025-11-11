import React, { Children, useState, useEffect } from 'react';
import { IoChevronForward } from 'react-icons/io5';
import { IoHomeOutline } from 'react-icons/io5';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface Props {
  children: any;
}


function useBreadcrumb() {
  const location = useLocation();
  const [breadcrumbs, setBreadcrumbs] = useState<{ breadcrumb: string; href: string; }[]>([]);

  useEffect(() => {
    if (location) {
      const linkPath =
        location.pathname.indexOf('?') > 0
          ? location.pathname.split('/')
          : location.pathname.split('/');
      linkPath.shift();

      const pathArray = linkPath.map((path, i) => {
        const breadcrumb = path.replace("%20", " ");
        const href = (breadcrumb === "Freshwater Fish") ? '/freshfish' : (breadcrumb === "Seawater Fish") ? '/seafish' : (breadcrumb === "Shell Fish") ? '/shellfish' : ('/' + linkPath.slice(0, i + 1).join('/'));
        return { breadcrumb, href };
      });

      setBreadcrumbs(pathArray);
    }
  }, [location]);
  return breadcrumbs.slice(0, 1);
}


function convertBreadcrumbTitle(string: string) {
  return string
    .replace(/-/g, ' ')
    .replace(/oe/g, 'ö')
    .replace(/ae/g, 'ä')
    .replace(/ue/g, 'ü')
    .toLowerCase();
}


const BreadcrumbItem: React.FC<Props> = ({ children, ...props }) => {
  return (
    <li
      className="text-sm text-brand-muted px-2.5 transition duration-200 ease-in first:pl-0 last:pr-0 hover:text-brand-dark"
      {...props}
    >
      {children}
    </li>
  );
};

const BreadcrumbSeparator: React.FC<Props> = ({ children, ...props }) => {
  return (
    <li className="text-base text-brand-dark mt-[1px]" {...props}>
      {children}
    </li>
  );
};

export const BreadcrumbItems = (props: any) => {
  let children: any = React.Children.toArray(props.children);

  children = children.map((child: string, index: number) => (
    <BreadcrumbItem key={`breadcrumb_item${index}`}>{child}</BreadcrumbItem>
  ));

  const lastIndex = children.length - 1;

  children = children.reduce((acc: any, child: string, index: number) => {
    const notLast = index < lastIndex;
    if (notLast) {
      acc.push(
        child,
        <BreadcrumbSeparator key={`breadcrumb_sep${index}`}>
          {props.separator}
        </BreadcrumbSeparator>
      );
    } else {
      acc.push(child);
    }
    return acc;
  }, []);

  return (
    <div className="flex items-center borobazarBreadcrumb">
      <ol className="flex items-center w-full overflow-hidden">{children}</ol>
    </div>
  );
};

const Breadcrumb: React.FC<{ separator?: string }> = ({
  separator = (
    <IoChevronForward className="text-brand-dark text-opacity-40 text-15px" />
  ),
}) => {
  const breadcrumbs = useBreadcrumb();
  return (
    <BreadcrumbItems separator={separator}>
      <ActiveLink
        href='/'
        activeClassName="font-semibold text-heading"
      >
        <a className="inline-flex items-center">
          <IoHomeOutline className="mr-1.5 text-brand-dark text-15px" />
          Home
        </a>
      </ActiveLink>

      {breadcrumbs?.map((breadcrumb: any) => (
        <ActiveLink
          href={breadcrumb.href}
          activeClassName="font-semibold text-heading"
          key={breadcrumb.href}
        >
          <a className="capitalize">
            {convertBreadcrumbTitle(breadcrumb.breadcrumb)}
          </a>
        </ActiveLink>
      ))}
    </BreadcrumbItems>
  );
};

const ActiveLink = ({ children, activeClassName, href, ...props }: any) => {
  
  const location = useLocation();
  const { pathname } = location;
  const child = Children.only(children);
  const childClassName = child.props.className || '';

  const className =
    pathname === href
      ? `${childClassName} ${activeClassName}`.trim()
      : childClassName;

  return (
    <Link to={href} {...props}>
      {React.cloneElement(child, {
        className: className || null,
      })}
    </Link>
  );
};

export default Breadcrumb;
