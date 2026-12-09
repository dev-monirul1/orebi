import React from "react";
import Container from "../../components/common/Container";
import BreadCrumb from "../../components/common/BreadCrumb";
import { IoClose } from "react-icons/io5";
import productImg1 from "../../assets/images/productImg1.jpg";
import Image from "../../components/ui/Image";
import Input from "../../components/ui/Input";
import PrimaryButton from "../../components/ui/PrimaryButton";

const data = [
  {
    id: 1,
    name: "Hat",
    price: "10.00",
    image: productImg1,
    quantity: 2,
  },
  {
    id: 2,
    name: "Sun Glass",
    price: "15.00",
    image: productImg1,
    quantity: 4,
  },
];

const CartIndex = () => {
  return (
    <section className="pt-31 pb-35">
      <Container>
        <BreadCrumb label="Cart" rootUrl="/" rootLabel="home" />
        <div className="mt-34 border border-[#F0F0F0] ">
          {/* table header */}
          <div className=" bg-footerbg py-8 grid grid-cols-4 px-5">
            <span className="text-base font-bold text-black1">Product</span>
            <span className="text-base font-bold text-black1">Price</span>
            <span className="text-base font-bold text-black1">Quantity</span>
            <span className="text-base font-bold text-black1">Total</span>
          </div>
          {/* table body */}
          <div className="">
            {data.map((item, index) => (
              <div className="px-5 py-7.5 grid grid-cols-4 items-center border-b border-footerbg ">
                <div className="flex gap-5 items-center ">
                  <IoClose className="text-xl cursor-pointer" />
                  <div className="w-25 aspect-[16/16]">
                    <Image src={item.image} />
                  </div>
                  <h5 className="font-bold text-black1 text-base">
                    {item.name}
                  </h5>
                </div>
                <div className="text-xl text-black1 font-bold">
                  ${item.price}
                </div>
                <div className="">
                  <div className="border border-footerbg text-gray1 inline-flex h-9 justify-between items-center px-5 gap-10 ">
                    <button className="cursor-pointer">-</button>
                    <span>{item.quantity}</span>
                    <button className="cursor-pointer">+</button>
                  </div>
                </div>
                <div className="text-xl text-black1 font-bold">
                  ${item.quantity * item.price}
                </div>
              </div>
            ))}
          </div>
          {/* table footer */}
          <div className="p-5 flex justify-between items-center">
            <div className="flex gap-3 items-center">
              <Input
                type="text"
                placeholder="SIZE"
                className="border border-footerbg py-2 px-3"
              />
              <button className="cursor-pointer ">Apply coupon</button>
            </div>
            <button className="cursor-pointer">Update cart</button>
          </div>
        </div>
        <div className="w-[646px] mt-13.5 ml-auto">
            <span className="text-base font-bold text-black1 block text-right">Cart totals</span>
            <div className="mt-6">
                <table className="border border-footerbg w-full" cellPadding={1} cellSpacing={1} >
                    <tr className="border-b border-footerbg h-13.5">
                        <td className="w-1/2 border-r border-footerbg px-5">Subtotal</td>
                        <td className="w-1/2 px-5">389.99 $</td>
                    </tr>
                    <tr className="h-13.5">
                        <td className="border-r border-footerbg w-1/2 px-5">Total</td>
                        <td className="w-1/2 px-5">389.99 $</td>
                    </tr>
                </table>
            </div>
            <div className="flex justify-end mt-7.5">
            <PrimaryButton text="Proceed to Checkout" />
            </div>
        </div>
      </Container>
    </section>
  );
};

export default CartIndex;
