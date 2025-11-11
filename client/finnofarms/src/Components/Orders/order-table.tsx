import Table from "rc-table";
import cn from "classnames";
import "rc-table/assets/index.css";
import RCPagination, { PaginationProps } from "rc-pagination";
import "rc-pagination/assets/index.css";
import React, { InputHTMLAttributes, useState } from "react";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import relativeTime from "dayjs/plugin/relativeTime";
import timezone from "dayjs/plugin/timezone";
import { GrNext, GrPrevious } from "react-icons/gr";
import { BsSearch } from "react-icons/bs";
import usePrice from "../Products/use-price";
import { useNavigate } from "react-router-dom";
import { formatDistance, parse } from "date-fns";

export const CreatedAt: React.FC<{ createdAt?: any }> = ({ createdAt }) => {
  dayjs.extend(relativeTime);
  dayjs.extend(utc);
  dayjs.extend(timezone);
  return <span className="whitespace-nowrap tracking-tight">{createdAt}</span>;
};

interface Item {
  id: string | number;
  price: number;
  quantity?: number;
  stock?: number;
  [key: string]: any;
}

const calculateTotal = (billDetails: {
  itemTotal: number;
  deliveryCharge: number;
  processingCharge: number;
  discount: number;
}) =>
  billDetails.itemTotal +
  billDetails.deliveryCharge +
  billDetails.processingCharge -
  billDetails.discount;

const TotalPrice: React.FC<{ billDetails: any }> = ({ billDetails }) => {
  const { price } = usePrice({
    amount: Math.round(calculateTotal(billDetails)),
    currencyCode: "INR",
  });
  return <span className="font-semibold text-xs text-black">{price}</span>;
};

export const Status: React.FC<{ item?: { status?: string } }> = ({ item }) => {
  const status = item?.status || "";

  const capitalizeFirstLetter = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  };

  const getBulletColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "placed":
        return "bg-gray-400";
      case "approved":
        return "bg-yellow";
      case "delivered":
        return "bg-brand";
      case "refunded":
        return "bg-brand";
      case "refund issued":
        return "bg-red-500";
      case "cancelled":
        return "bg-red-500";
      default:
        return "bg-yellow-500";
    }
  };

  return (
    <span className={status.replace(/\s/g, "_").toLowerCase()}>
      <span
        className={`bullet ${getBulletColor(status)}`}
        style={{
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          marginRight: "4px",
        }}
      />
      {capitalizeFirstLetter(status)}
    </span>
  );
};

const columns = [
  {
    title: "Order Id",
    dataIndex: "tracking_number",
    key: "tracking_number",
    width: 140,
    render: (text: any) => (
      <span className="tracking-tight text-xs font-semibold text-gray-600">
        {text}
      </span>
    ),
  },
  {
    title: "Order Placed",
    dataIndex: "created_at",
    key: "created_at",
    width: 140,
    render: function createdAt(items: any) {
      return <CreatedAt createdAt={items} />;
    },
  },
  {
    title: "Status",
    key: "status",
    width: 145,
    render: function status(item: any) {
      return <Status item={item} />;
    },
  },
  {
    title: "Mode",
    dataIndex: "paymentMode",
    key: "paymentMode",
    width: 140,
    render: (text: any) => (
      <span className="whitespace-nowrap tracking-tight text-black">
        {text}
      </span>
    ),
  },
  {
    title: "Total Price",
    key: "total",
    width: 130,
    render: function totalPrice(items: any) {
      return <TotalPrice billDetails={items.total} />;
    },
  },
];

function getOrderPlacedDate(orderDate: string) {
  const parsedDate = parse(orderDate, "dd.MM.yyyy HH:mm:ss", new Date());

  // Get current date
  const now = new Date();

  // Calculate the time difference
  const distance = formatDistance(parsedDate, now, { addSuffix: true });

  // Return the formatted distance
  return distance;
}

const OrderTable: React.FC<{ orders?: any }> = ({ orders = [] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [value, setValue] = useState("");
  const countPerPage = 5;

  const updatePage = (p: number) => {
    setCurrentPage(p);
  };

  const filteredOrders = value
    ? orders
        .filter((order: any) =>
          order.order_id
            .replace("order_", "")
            .toLowerCase()
            .includes(value.toLowerCase())
        )
        .filter(
          (order: any) =>
            !(
              order.paymentMode === "Pay Online" &&
              order.payment_id === "Payment Not Complete"
            )
        )
    : orders.filter(
        (order: any) =>
          !(
            order.paymentMode === "Pay Online" &&
            order.payment_id === "Payment Not Complete"
          )
      );

  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * countPerPage,
    currentPage * countPerPage
  );

  const onChangeSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentPage(1);
    setValue(e.target.value);
  };

  const onSubmitHandle = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const structuredOrders = paginatedOrders.map((order: any) => ({
    key: order._id,
    tracking_number: order.order_id.replace("order_", ""),
    created_at: getOrderPlacedDate(order.orderPlaced_date),
    status: order.status,
    paymentMode: order.paymentMode,
    total: order.bill_details,
  }));

  const navigate = useNavigate();

  return (
    <>
      <div className="items-center mb-5 md:flex md:justify-between sm:mb-10">
        <h2 className="mb-4 text-sm font-semibold md:text-xl text-brand-dark md:mb-0">
          My order list
        </h2>
        <form onSubmit={onSubmitHandle} className="relative">
          <span className="absolute right-3 top-[80%] transform -translate-y-1/2 order-icon-color">
            <BsSearch size={19} />
          </span>
          <Input
            name="search"
            type="text"
            value={value}
            onChange={onChangeSearch}
            placeholder="Search Order list"
            inputClassName=" h-[46px] w-full bg-white border border-[#E3E8EC] rounded-md order-search focus:border-2 focus:outline-none focus:border-brand focus:text-brand-muted"
          />
        </form>
      </div>
      <div className="order-list-table-wraper">
        <Table
          className="order-list-table"
          columns={columns}
          data={structuredOrders}
          rowKey="key"
          scroll={{ x: 750 }}
          rowClassName={() => "cursor-pointer"}
          onRow={(record: any) => ({
            onClick: () => {
              navigate(`/orders/order-details/${record.tracking_number}`);
            },
          })}
        />
      </div>
      {!value.trim() && (
        <div className="mt-5 text-right">
          <Pagination
            current={currentPage}
            onChange={updatePage}
            pageSize={countPerPage}
            total={filteredOrders.length}
            prevIcon={<GrPrevious size={12} style={{ color: "#090B17" }} />}
            nextIcon={<GrNext size={12} style={{ color: "#090B17" }} />}
            className="order-table-pagination"
          />
        </div>
      )}
    </>
  );
};

export interface Props extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  inputClassName?: string;
  labelClassName?: string;
  label?: string;
  placeholder?: string;
  name: string;
  error?: string;
  type?: string;
  shadow?: boolean;
  variant?: "normal" | "solid" | "outline";
}

const classes = {
  root: "py-2 px-4 w-full appearance-none transition duration-150 ease-in-out border text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12 transition duration-200 ease-in-out text-brand-dark focus:ring-0",
  normal:
    "bg-gray-100 border-gray-300 focus:shadow focus:text-brand-light focus:border-brand",
  solid:
    "text-brand-dark border-border-two focus:border-2 focus:outline-none focus:border-brand h-11 md:h-12",
  outline: "border-gray-300 focus:border-brand",
  shadow: "focus:shadow",
};

const Input = React.forwardRef<HTMLInputElement, Props>(
  (
    {
      className = "block",
      label,
      name,
      error,
      placeholder,
      variant = "normal",
      shadow = false,
      type = "text",
      inputClassName,
      labelClassName,
      ...rest
    },
    ref
  ) => {
    const rootClassName = cn(
      classes.root,
      {
        [classes.normal]: variant === "normal",
        [classes.solid]: variant === "solid",
        [classes.outline]: variant === "outline",
      },
      {
        [classes.shadow]: shadow,
      },
      inputClassName
    );

    return (
      <div className={className}>
        {label && (
          <label
            htmlFor={name}
            className={`block font-normal text-sm leading-none mb-3 cursor-pointer ${
              labelClassName || "text-brand-dark text-opacity-70"
            }`}
          >
            {label}
          </label>
        )}
        <input
          id={name}
          name={name}
          type={type}
          ref={ref}
          placeholder={placeholder}
          className={rootClassName}
          autoComplete="off"
          spellCheck="false"
          aria-invalid={error ? "true" : "false"}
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

const Pagination: React.FC<PaginationProps> = (props) => {
  return <RCPagination {...props} />;
};

export default OrderTable;
