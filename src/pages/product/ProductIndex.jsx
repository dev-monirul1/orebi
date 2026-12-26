import React, { useState } from "react";
import img1 from "../../assets/images/productImg5.png";
import img2 from "../../assets/images/productImg6.png";
import img3 from "../../assets/images/productImg7.png";
import img4 from "../../assets/images/productImg8.png";
import Image from "../../components/ui/Image";
import Container from "../../components/common/Container";
import { Link } from "react-router";
import SectionHeading from "../../components/common/SectionHeading";
import { FaStar } from "react-icons/fa";
import PrimaryButton from "../../components/ui/PrimaryButton";

const product = [
  { id: 1, image: img1 },
  { id: 2, image: img2 },
  { id: 3, image: img3 },
  { id: 4, image: img4 },
];

const colors = [
  {
    name: "gray",
    className: "bg-product-gray",
  },
  {
    name: "pink",
    className: "bg-product-pink",
  },
  {
    name: "green",
    className: "bg-product-green",
  },
  {
    name: "yellow",
    className: "bg-product-yellow",
  },
  {
    name: "mint",
    className: "bg-product-mint",
  },
];

const ProductIndex = () => {
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("S");
  const [quantity, setQuantity] = useState(1);
  const [openSection, setOpenSection] = useState("shipping");

 
  const handleQuantity = (type) => {
    if (type === "minus" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }

    if (type === "plus") {
      setQuantity((prev) => prev + 1);
    }
  };

  
  const toggleSection = (section) => {
    setOpenSection((prev) => (prev === section ? "" : section));
  };

  return (
    <section className="pb-30">
      <Container>
        <div className="mt-38 grid grid-cols-2 gap-10">
          

          {product.map((item) => (
            <Link to="/shop" key={item.id} className="block w-[780px] aspect-16/16 overflow-hidden">
              <Image
                src={item.image}
                alt="Product image"
                className="h-full w-full object-cover"
              />
            </Link>
          ))}
        </div>
        <div className="mt-38">
          <div className="w-[742px]">
         
            <div className="border-b border-line pb-5">
              <SectionHeading text="Product" />

              <div className="mt-3 flex items-center gap-3">
                <div className="text-product-yellow text-xs flex gap-[2px]">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>

                <span className="text-xs text-gray1">1 Review</span>
              </div>

              <div className="mt-3 flex items-center gap-4">
                <del className="text-sm text-gray1">$80.00</del>

                <span className="text-base font-semibold text-black1">
                  $44.00
                </span>
              </div>
            </div>

           
            <div className="space-y-7 border-b border-line py-6">
              {/* Color */}
              <div className="flex items-center">
                <span className="w-16 text-xs font-medium text-black1">
                  COLOR:
                </span>

                <div className="flex items-center gap-3">
                  {colors.map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setSelectedColor(item.name)}
                      className={`size-5 rounded-full transition-transform duration-200 ${
                        item.className
                      } ${
                        selectedColor === item.name ? "scale-150" : "scale-100"
                      }`}
                      aria-label={`Select ${item.name}`}
                    />
                  ))}
                </div>
              </div>

             
              <div className="flex items-center">
                <label
                  htmlFor="size"
                  className="w-16 text-xs font-medium text-black1"
                >
                  SIZE:
                </label>

                <select
                  id="size"
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="h-8 w-24 border border-gray2 bg-white px-2 text-xs text-gray1 outline-none"
                >
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                  <option value="XXL">XXL</option>
                </select>
              </div>

          
              <div className="flex items-center">
                <span className="w-16 text-xs font-medium text-black1">
                  QUANTITY:
                </span>

                <div className="flex h-8 items-center border border-gray2">
                  <button
                    type="button"
                    onClick={() => handleQuantity("minus")}
                    className="px-3 text-sm text-gray1 hover:text-black1"
                  >
                    -
                  </button>

                  <span className="min-w-8 text-center text-xs text-black1">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleQuantity("plus")}
                    className="px-3 text-sm text-gray1 hover:text-black1"
                  >
                    +
                  </button>
                </div>
              </div>

          
              <div className="flex items-center">
                <span className="w-16 text-xs font-medium text-black1">
                  STATUS:
                </span>

                <span className="text-xs text-gray1">In stock</span>
              </div>
            </div>

          
            <div className="flex flex-wrap gap-4 py-5">
              <PrimaryButton text="Add to Wish List" />
              <PrimaryButton text="Add to Cart" />
            </div>

         
            <div className="mt-3 border-t border-line">
         
              <div className="border-b border-line">
                <button
                  type="button"
                  onClick={() => toggleSection("features")}
                  className="flex w-full items-center justify-between py-5 text-left text-xs font-medium text-black1"
                >
                  FEATURES & DETAILS
                  <span className="text-base">
                    {openSection === "features" ? "-" : "+"}
                  </span>
                </button>

                {openSection === "features" && (
                  <div className="pb-5 text-base leading-6 text-gray1">
                    Premium quality fabric with a comfortable fit. Carefully
                    designed with high-quality materials for everyday use.
                  </div>
                )}
              </div>

           
              <div className="border-b border-line">
                <button
                  type="button"
                  onClick={() => toggleSection("shipping")}
                  className="flex w-full items-center justify-between py-5 text-left text-xs font-medium text-black1"
                >
                  SHIPPING & RETURNS
                  <span className="text-base">
                    {openSection === "shipping" ? "-" : "+"}
                  </span>
                </button>

                {openSection === "shipping" && (
                  <div className="pb-5 text-base leading-6 text-gray1">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ProductIndex;
