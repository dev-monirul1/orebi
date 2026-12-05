import React from "react";
import Container from "../../components/common/Container";
import BreadCrumb from "../../components/common/BreadCrumb";
import Peragraph from "../../components/ui/Peragraph";
import SectionHeading from "../../components/common/SectionHeading";
import Line from "../../components/common/Line";
import Input from "../../components/ui/Input";
import PrimaryButton from "../../components/ui/PrimaryButton";

const Registration = () => {
  return (
    <section className="pt-31 pb-35">
      <Container>
        <BreadCrumb label="Registration" rootUrl="/" rootLabel="home" />
        <Peragraph
          text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the."
          className="mt-[127px] max-w-[644px] text-gray1"
        />
        <Line className="mt-[62px] mb-[57px]" />
        <SectionHeading text="Your Personal Details" />
        <form action="" className="max-w-[1055px] mt-10.5">
          <div className=" gap-10 grid grid-cols-2 ">
            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="">
                First Name
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="First Name"
                name="firstName"
                type="text"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="">
                Last Name
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Last Name"
                name="lastName"
                type="text"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="">
                Email address
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="company@domain.com"
                name="email"
                type="email"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="">
                Telephone
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Your phone number"
                name="number"
                type="number"
              />
            </div>
          </div>
        </form>
        <Line className="mt-[69px] mb-[58px]" />
        <SectionHeading text="New Customer" />
        <form action="" className="max-w-[1055px] mt-10.5">
          <div className=" gap-10 grid grid-cols-2 ">
            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="">
                Address 1
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="4279 Zboncak Port Suite 6212"
                name="firstName"
                type="text"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="">
                Address 2
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="-"
                name="lastName"
                type="text"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="">
                City
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Your city"
                name="email"
                type="email"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="">
                Post Code
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="05228"
                name="number"
                type="number"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="">
                Division
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Please select"
                name="email"
                type="email"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="">
                District
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Please select"
                name="number"
                type="number"
              />
            </div>
          </div>
        </form>
        <Line className="mt-[69px] mb-[58px]" />
        <SectionHeading text="Your Password" />
        <form action="" className="max-w-[1055px] mt-10.5">
          <div className=" gap-10 grid grid-cols-2 ">
            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="">
                Password
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Password"
                name="email"
                type="email"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold" htmlFor="">
                Repeat Password
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Repeat Password"
                name="password"
                type="password"
              />
            </div>
          </div>
        </form>
        <Line className="mt-[69px] mb-[58px]" />
        <div className="flex gap-[15px] items-center text-[#767676] ">
          <input type="checkbox" />
          <span>I have read and agree to the Privacy Policy</span>
        </div>
        <div className="flex gap-[15px] items-center text-[#767676] ">
          <span>Subscribe Newsletter</span>
          <div className="flex items-center gap-5">
            <label className="flex items-center gap-3 cursor-pointer text-sm">
              <input
                type="radio"
                name="answer"
                value="yes"
                className="appearance-none w-3 h-3 border-2 border-gray-500 checked:bg-gray-500 checked:border-gray-500 cursor-pointer"
              />
              Yes
            </label>

            <label className="flex items-center gap-3 cursor-pointer text-sm">
              <input
                type="radio"
                name="answer"
                value="no"
                defaultChecked
                className="appearance-none w-3 h-3 border-2 border-gray-500 checked:bg-gray-500 checked:border-gray-500 cursor-pointer"
              />
              No
            </label>
          </div>
        </div>
        <PrimaryButton type="submit" text="Log In" className="mt-7.25" />
      </Container>
    </section>
  );
};

export default Registration;
