
  import React, { useState } from "react";
  import Container from "../../components/common/Container";
  import BreadCrumb from "../../components/common/BreadCrumb";
  import { IoClose } from "react-icons/io5";
  import productImg1 from "../../assets/images/productImg1.jpg";
  import productImg4 from "../../assets/images/productImg4.jpg";
  import Image from "../../components/ui/Image";
  import Input from "../../components/ui/Input";
  import PrimaryButton from "../../components/ui/PrimaryButton";

  const data = [
    {
      id: 1,
      name: "Hat",
      price: 10.00,
      image: productImg1,
      quantity: 2,
    },
    {
      id: 2,
      name: "Sun Glass",
      price: 15.00,
      image: productImg4 ,
      quantity: 4,
    },
  ];

  const CartIndex = () => {
    const [cartData, setCartData] = useState(data);

    // Increase Quantity
    const handleIncrease = (id) => {
      setCartData((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    };

    // Decrease Quantity
    const handleDecrease = (id) => {
      setCartData((prev) =>
        prev.map((item) =>
          item.id === id && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
      );
    };

    // Remove Product
    const handleRemove = (id) => {
      setCartData((prev) =>
        prev.filter((item) => item.id !== id)
      );
    };

    // Calculate Subtotal
    const subtotal = cartData.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    return (
      <section className="pt-31 pb-35">
        <Container>
          <BreadCrumb label="Cart" rootUrl="/" rootLabel="home" />

          <div className="mt-34 border border-[#F0F0F0]">

            {/* Table Header */}
            <div className="bg-footerbg py-8 grid grid-cols-4 px-5">
              <span className="text-base font-bold text-black1">
                Product
              </span>
              <span className="text-base font-bold text-black1">
                Price
              </span>
              <span className="text-base font-bold text-black1">
                Quantity
              </span>
              <span className="text-base font-bold text-black1">
                Total
              </span>
            </div>

            {/* Table Body */}
            <div>
              {cartData.length > 0 ? (
                cartData.map((item) => (
                  <div
                    key={item.id}
                    className="px-5 py-7.5 grid grid-cols-4 items-center border-b border-footerbg"
                  >
                    {/* Product */}
                    <div className="flex gap-5 items-center">
                      <IoClose
                        onClick={() => handleRemove(item.id)}
                        className="text-xl cursor-pointer"
                      />

                      <div className="w-25 aspect-square">
                        <Image src={item.image} />
                      </div>

                      <h5 className="font-bold text-black1 text-base">
                        {item.name}
                      </h5>
                    </div>

                    {/* Price */}
                    <div className="text-xl text-black1 font-bold">
                      ${item.price.toFixed(2)}
                    </div>

                    {/* Quantity */}
                    <div>
                      <div className="border border-footerbg text-gray1 inline-flex h-9 justify-between items-center px-5 gap-10">

                        <button
                          onClick={() => handleDecrease(item.id)}
                          className="cursor-pointer"
                        >
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() => handleIncrease(item.id)}
                          className="cursor-pointer"
                        >
                          +
                        </button>

                      </div>
                    </div>

                    {/* Product Total */}
                    <div className="text-xl text-black1 font-bold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-gray1">
                  Your cart is empty!
                </div>
              )}
            </div>

            {/* Table Footer */}
            <div className="p-5 flex justify-between items-center">
              <div className="flex gap-3 items-center">
                <Input
                  type="text"
                  placeholder="SIZE"
                  className="border border-footerbg py-2 px-3"
                />

                <button className="cursor-pointer">
                  Apply coupon
                </button>
              </div>

              <button className="cursor-pointer">
                Update cart
              </button>
            </div>
          </div>

          {/* Cart Totals */}
          <div className="w-[646px] mt-13.5 ml-auto">

            <span className="text-base font-bold text-black1 block text-right">
              Cart totals
            </span>

            <div className="mt-6">
              <table
                className="border border-footerbg w-full"
                cellPadding={1}
                cellSpacing={1}
              >
                <tbody>
                  <tr className="border-b border-footerbg h-13.5">
                    <td className="w-1/2 border-r border-footerbg px-5">
                      Subtotal
                    </td>

                    <td className="w-1/2 px-5">
                      ${subtotal.toFixed(2)}
                    </td>
                  </tr>

                  <tr className="h-13.5">
                    <td className="border-r border-footerbg w-1/2 px-5">
                      Total
                    </td>

                    <td className="w-1/2 px-5">
                      ${subtotal.toFixed(2)}
                    </td>
                  </tr>
                </tbody>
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
