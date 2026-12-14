import React from "react";
import Container from "../../components/common/Container";
import BreadCrumb from "../../components/common/BreadCrumb";
import { Link } from "react-router";
import SectionHeading from "../../components/common/SectionHeading";
import Input from "../../components/ui/Input";
import PrimaryButton from "../../components/ui/PrimaryButton";

const CheckoutIndex = () => {
 
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

 
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

 
    const paymentMethod = form.querySelector(
      'input[name="paymentMethod"]:checked',
    );

    if (!paymentMethod) {
      alert("Please select a payment method!");
      return;
    }

 
    const formData = new FormData(form);
    const checkoutData = Object.fromEntries(formData.entries());

    console.log("Checkout Data:", checkoutData);

    alert("Your Order Has Been Placed Successfully!");

    form.reset();
  };

  return (
    <section className="pt-31 pb-35">
      <Container>
        <BreadCrumb label="checkout" rootUrl="/" rootLabel="home" />

        <div className="flex mt-32">
          <span className="text-gray1 text-base font-normal">
            Have a coupon?{" "}
          </span>
          <Link to="#" className="text-black1 text-base font-normal">
            Click here to enter your code
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="mt-30 w-[1055px]">
          <SectionHeading text="Billing Details" />

          <div className="flex gap-10 w-full mt-10.5">
            <div className="flex flex-col w-1/2">
              <label className="text-base font-bold" htmlFor="firstName">
                First Name *
              </label>
              <Input
                type="text"
                name="firstName"
                id="firstName"
                placeholder="First Name"
                required
                className="border-b border-line py-4 outline-0"
              />
            </div>

            <div className="flex flex-col w-1/2">
              <label className="text-base font-bold" htmlFor="lastName">
                Last Name *
              </label>
              <Input
                type="text"
                name="lastName"
                id="lastName"
                placeholder="Last Name"
                required
                className="border-b border-line py-4 outline-0"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 mt-6">
            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="company">
                Company Name (optional)
              </label>
              <Input
                type="text"
                name="company"
                id="company"
                placeholder="Company Name"
                className="border-b border-line py-4 outline-0"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="country">
                Country *
              </label>
              <Input
                type="text"
                name="country"
                id="country"
                placeholder="Please select"
                required
                className="border-b border-line py-4 outline-0"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="street">
                Street Address *
              </label>
              <Input
                type="text"
                name="street"
                id="street"
                placeholder="House number and street name"
                required
                className="border-b border-line py-4 outline-0"
              />
              <Input
                type="text"
                name="apartment"
                placeholder="Apartment, suite, unit etc. (optional)"
                className="border-b border-line py-4 outline-0"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="city">
                Town/City *
              </label>
              <Input
                type="text"
                name="city"
                id="city"
                placeholder="Town/City"
                required
                className="border-b border-line py-4 outline-0"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="county">
                County (optional)
              </label>
              <Input
                type="text"
                name="county"
                id="county"
                placeholder="County"
                className="border-b border-line py-4 outline-0"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="postcode">
                Post Code *
              </label>
              <Input
                type="text"
                name="postcode"
                id="postcode"
                placeholder="Post Code"
                required
                className="border-b border-line py-4 outline-0"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="phone">
                Phone *
              </label>
              <Input
                type="tel"
                name="phone"
                id="phone"
                placeholder="Phone"
                pattern="[0-9+\-\s()]{7,20}"
                title="Enter a valid phone number"
                required
                className="border-b border-line py-4 outline-0"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="email">
                Email Address *
              </label>
              <Input
                type="email"
                name="email"
                id="email"
                placeholder="Email"
                required
                className="border-b border-line py-4 outline-0"
              />
            </div>
          </div>

          <div className="py-32.5">
            <SectionHeading text="Additional Information" />

            <div className="flex flex-col mt-10.5">
              <label className="text-base font-bold" htmlFor="notes">
                Other Notes (optional)
              </label>
              <textarea
                name="notes"
                id="notes"
                placeholder="Notes about your order, e.g. special notes for delivery."
                className="border-b border-line pt-4 pb-21.5 outline-0 resize-none"
              ></textarea>
            </div>
          </div>

          <div>
            <SectionHeading text="Your Order" />

            <table
              className="border border-footerbg w-full mt-12"
              cellPadding={1}
              cellSpacing={1}
            >
              <tbody>
                <tr className="border-b border-footerbg h-13.5">
                  <td className="w-1/2 border-r text-base font-bold text-black1 border-footerbg px-5">
                    Product
                  </td>
                  <td className="w-1/2 px-5 text-base font-normal text-gray1">
                    Total
                  </td>
                </tr>

                <tr className="h-13.5">
                  <td className="border-r border-footerbg w-1/2 px-5 text-base font-bold text-black1">
                    Product name x 1
                  </td>
                  <td className="w-1/2 px-5 text-base font-normal text-gray1">
                    389.99 $
                  </td>
                </tr>

                <tr className="h-13.5">
                  <td className="border-r border-footerbg w-1/2 px-5 text-base font-bold text-black1">
                    Subtotal
                  </td>
                  <td className="w-1/2 px-5 text-base font-normal text-gray1">
                    389.99 $
                  </td>
                </tr>

                <tr className="h-13.5">
                  <td className="border-r border-footerbg w-1/2 px-5 text-base font-bold text-black1">
                    Total
                  </td>
                  <td className="w-1/2 px-5 text-base font-normal text-gray1">
                    389.99 $
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-15 pt-6 pb-7.5 px-8.5 border border-line rounded-[2px]">
            <div>
              <label className="flex items-center gap-2 cursor-pointer text-sm text-black1">
                <Input
                  type="radio"
                  name="paymentMethod"
                  value="bank"
                  required
                  className="accent-black1 cursor-pointer"
                />
                Bank
              </label>

              <div className="bg-[#F7F8F9] px-5 py-4 mt-5 rounded-sm max-w-[1053px]">
                <p className="text-sm font-normal text-gray1">
                  Pay via Bank; you can pay with your credit card if you don't
                  have a Bank account.
                </p>
              </div>
            </div>

            <div className="mt-5">
              <label className="flex items-center gap-2 cursor-pointer text-sm text-gray1">
                <Input
                  type="radio"
                  name="paymentMethod"
                  value="bank2"
                  className="accent-black1 cursor-pointer"
                />
                Bank 2
              </label>
            </div>

            <p className="text-base text-gray1 font-normal leading-7 mt-3">
              Your personal data will be used to process your order, support
              your experience throughout this website, and for other purposes
              described in our{" "}
              <Link to="#" className="text-black1">
                privacy policy.
              </Link>
            </p>

            <PrimaryButton text="Proceed to Bank" className="mt-6" />
          </div>
        </form>
      </Container>
    </section>
  );
};

export default CheckoutIndex;
