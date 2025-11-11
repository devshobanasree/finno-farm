import React from 'react';

export interface OrderItem {
  fish_size: string;
  _id: string;
  product_id: string;
  product_name: string;
  product_image: string;
  product_quantity: number;
  product_price: number;
  product_status: string;
  piece_size?: string;
  cut_type?: string;
}

const OrderItemTable: React.FC<{ products: OrderItem[] }> = ({ products }) => {
  return (
    <div className="overflow-x-auto lg:overflow-hidden">
      <table className="w-full min-w-[1000px] table-fixed border-collapse">
        <thead className='bg-[#f7f7f7]'>
          <tr>
            <th className="border-b py-2 px-5 text-left w-[100px]">Image</th>
            <th className="border-b py-2 px-5 text-left w-[200px]">Name</th>
            <th className="border-b py-2 px-5 text-left w-[200px]">Fish Size</th>
            <th className="border-b py-2 px-5 text-left w-[200px]">Piece Size</th>
            <th className="border-b py-2 px-5 text-left w-[150px]">Cut</th>
            <th className="border-b py-2 px-5 text-left w-[150px]">Price</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product._id} className="border-b">
              <td className="py-2 px-5 text-xs">
                <img src={product.product_image} alt={product.product_name} className="w-10 rounded-full h-auto" />
              </td>
              <td className="py-2 px-5 text-xs">{product.product_name} * {product.product_quantity}</td>
              <td className="py-2 px-5 text-xs">{product.fish_size === "NA" ? "" : product.fish_size}</td>
              <td className="py-2 px-5 text-xs">{product.piece_size === "NA" ? "" : product.piece_size}</td>
              <td className="py-2 px-5 text-xs">{product.cut_type === "NA" ? "" : product.cut_type}</td>
              <td className="py-2 px-5 text-xs">₹{product.product_price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

interface OrderDetailsProps {
  className?: string;
  products?: OrderItem[];
  subtotal?: number | string;
  delivery?: number | string;
  processing?: number | string;
  discount?: number | string;
  totalamount?: number | string;
}

const OrderDetails: React.FC<OrderDetailsProps> = ({
  className,
  products = [],
  subtotal,
  delivery,
  processing,
  discount,
  totalamount,
}) => {
  return (
    <div className={className || "flex flex-col h-auto p-4 bg-white"}>
      <h1 className="mb-6 text-lg md:text-xl lg:text-2xl font-semibold text-brand-dark">
        Order Details:
      </h1>
      <div className="overflow-y-auto">
        {products.length > 0 ? (
          <OrderItemTable products={products} />
        ) : (
          <p className="text-center text-gray-500">No products available</p>
        )}
      </div>

      <ul className="flex flex-col md:flex-row border rounded-md border-border-base bg-fill-secondary mt-6">
        <li className="flex-1 px-4 py-4 text-base font-semibold border-b border-dashed text-brand-dark md:border-b-0 md:border border-border-two lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
          <span className="block text-xs font-normal leading-5 uppercase text-brand-muted">
            Subtotal
          </span>
          ₹ {subtotal}
        </li>
        <li className="flex-1 px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark md:border-b-0 md:border lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
          <span className="block text-xs font-normal leading-5 uppercase text-brand-muted">
            Delivery Charge
          </span>
          ₹ {delivery}
        </li>
        <li className="flex-1 px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark md:border-b-0 md:border lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
          <span className="block text-xs font-normal leading-5 uppercase text-brand-muted">
            Platform Fee
          </span>
          ₹ {processing}
        </li>
        <li className="flex-1 px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark md:border-b-0 md:border lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
          <span className="block text-xs font-normal leading-5 uppercase text-brand-muted">
            Discount
          </span>
          ₹ {discount}
        </li>
        <li className="flex-1 px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark md:border-b-0 md:border lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
          <span className="block text-xs font-normal leading-5 uppercase text-brand-muted">
            Payable
          </span>
          ₹ {totalamount}
        </li>
      </ul>
    </div>
  );
};

export default OrderDetails;
