import React from "react";
import Container from "../../components/common/Container";
import BreadCrumb from "../../components/common/BreadCrumb";
import Peragraph from "../../components/ui/Peragraph";
import SectionHeading from "../../components/common/SectionHeading";
import Line from "../../components/common/Line";
import Input from "../../components/ui/Input";
import PrimaryButton from "../../components/ui/PrimaryButton";

const Registration = () => {

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const data = Object.fromEntries(formData.entries());

    if (data.password !== data.confirmPassword) {
      alert("Password does not match!");
      return;
    }

    console.log("Registration Data:", data);

    alert("Registration Successful!");

    e.target.reset();
  };

  return (
    <section className="pt-31 pb-35">
      <Container>
        <BreadCrumb label="Registration" rootUrl="/" rootLabel="home" />
        <Peragraph
          text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the."
          className="mt-[127px] max-w-[644px] text-gray1"
        />
        <Line className="mt-[62px] mb-[57px]" />
        <form onSubmit={handleSubmit} className="max-w-[1055px] mt-10.5">
          <SectionHeading text="Your Personal Details" />
          <div className="grid grid-cols-2 gap-10 mt-10.5">
            <div className="flex flex-col">
              <label className="text-base font-bold">First Name</label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="First Name"
                name="firstName"
                type="text"
                required
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold">Last Name</label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Last Name"
                name="lastName"
                type="text"
                required
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold">Email address</label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="company@domain.com"
                name="email"
                type="email"
                required
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold">Telephone</label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Your phone number"
                name="phone"
                type="tel"
                pattern="[0-9]{11}"
                title="Enter an 11 digit phone number"
                required
              />
            </div>
          </div>
          <Line className="mt-[69px] mb-[58px]" />
          <SectionHeading text="New Customer" />
          <div className="grid grid-cols-2 gap-10 mt-10.5">
            <Input
              placeholder="Address 1"
              name="address1"
              type="text"
              required
              className="border-b border-line py-4 outline-0"
            />
            <Input
              placeholder="Address 2"
              name="address2"
              type="text"
              className="border-b border-line py-4 outline-0"
            />
            <Input
              placeholder="Your city"
              name="city"
              type="text"
              required
              className="border-b border-line py-4 outline-0"
            />
            <Input
              placeholder="Post Code"
              name="postCode"
              type="text"
              required
              className="border-b border-line py-4 outline-0"
            />
            <Input
              placeholder="Your Division"
              name="division"
              type="text"
              required
              className="border-b border-line py-4 outline-0"
            />
            <Input
              placeholder="Your District"
              name="district"
              type="text"
              required
              className="border-b border-line py-4 outline-0"
            />
          </div>
          <Line className="mt-[69px] mb-[58px]" />
          <SectionHeading text="Your Password" />

          <div className="grid grid-cols-2 gap-10 mt-10.5">
            <Input
              placeholder="Password"
              name="password"
              type="password"
              minLength={8}
              required
              className="border-b border-line py-4 outline-0"
            />
            <Input
              placeholder="Repeat Password"
              name="confirmPassword"
              type="password"
              minLength={8}
              required
              className="border-b border-line py-4 outline-0"
            />
          </div>
          <Line className="mt-[69px] mb-[58px]" />
          <div className="flex gap-[15px] items-center text-[#767676]">
            <input
              type="checkbox"
              name="privacyPolicy"
              value="accepted"
              required
            />

            <span>I have read and agree to the Privacy Policy</span>
          </div>
          <div className="flex gap-[15px] items-center text-[#767676] mt-5">
            <span>Subscribe Newsletter</span>

            <div className="flex items-center gap-5">
              <label className="flex items-center gap-3 cursor-pointer text-sm">
                <input
                  type="radio"
                  name="newsletter"
                  value="yes"
                  required
                  className="appearance-none w-3 h-3 border-2 border-gray-500 checked:bg-gray-500 checked:border-gray-500 cursor-pointer"
                />
                Yes
              </label>
              <label className="flex items-center gap-3 cursor-pointer text-sm">
                <input
                  type="radio"
                  name="newsletter"
                  value="no"
                  className="appearance-none w-3 h-3 border-2 border-gray-500 checked:bg-gray-500 checked:border-gray-500 cursor-pointer"
                />
                No
              </label>
            </div>
          </div>
          <PrimaryButton type="submit" text="Log In" className="mt-7.25" />
        </form>
      </Container>
    </section>
  );
};

export default Registration;
