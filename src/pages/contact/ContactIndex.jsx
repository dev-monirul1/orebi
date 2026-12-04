import React, { useState } from "react";
import Container from "../../components/common/Container";
import BreadCrumb from "../../components/common/BreadCrumb";
import SectionHeading from "../../components/common/SectionHeading";
import Line from "../../components/common/Line";
import Input from "../../components/ui/Input";
import PrimaryButton from "../../components/ui/PrimaryButton";
import {
  Accordion,
  AccordionItem,
  AccordionItemButton,
  AccordionItemHeading,
  AccordionItemPanel,
} from "react-accessible-accordion";
import { FaMinus, FaPlus } from "react-icons/fa";

const data = [
  {
    id: 1,
    title: "Germany Office",
    list: [
      "575 Crescent Ave. Quakertown, PA 18951",
      "+432 533 12 523",
      "info@domain.com",
      "Mon - Fri: 9am - 6pm",
    ],
  },
  {
    id: 2,
    title: "Slovakia Office",
    list: [
      "575 Crescent Ave. Quakertown, PA 18951",
      "+432 533 12 523",
      "info@domain.com",
      "Mon - Fri: 9am - 6pm",
    ],
  },
  {
    id: 3,
    title: "Lithuania Office",
    list: [
      "575 Crescent Ave. Quakertown, PA 18951",
      "+432 533 12 523",
      "info@domain.com",
      "Mon - Fri: 9am - 6pm",
    ],
  },
];

const ContactIndex = () => {
  const [activeItem, setActiveItem] = useState();

  return (
    <section className="pt-31 pb-35">
      <Container>
        <BreadCrumb label="Contacts" rootUrl="/" rootLabel="home" />
        <form className="mt-[127px] max-w-[782px]">
          <SectionHeading text="Fill up a Form" />
          <div className="flex flex-col mt-10.5">
            <label className="text-base font-bold" htmlFor="">
              Name
            </label>
            <Input
              className="border-b border-line py-4 outline-0"
              placeholder="Your name here"
              name="name"
              type="text"
            />
          </div>
          <div className="flex flex-col mt-6">
            <label className="text-base font-bold" htmlFor="">
              Email
            </label>
            <Input
              className="border-b border-line py-4 outline-0"
              placeholder="Your email here"
              name="email"
              type="email"
            />
          </div>
          <div className="flex flex-col mt-6">
            <label className="text-base font-bold" htmlFor="">
              Message
            </label>
            <textarea
              name="message"
              type="text"
              className="border-b border-line pb-16.5 pt-2.5 outline-0 resize-none"
              placeholder="Your message here"
            />
          </div>
          <PrimaryButton text="Continue" className="mt-6" />
        </form>
        <div className="mt-35 relative">
          <iframe
            src="https://maps.google.com/maps?q=23.86772,90.32805&z=14&output=embed"
            className="w-full h-[572px] md:h-[400px] lg:h-[450px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
          <div className="w-[450px] bg-white absolute top-1/2 -translate-1/2 left-80">
            <Accordion>
              {data.map((item) => (
                <AccordionItem
                  key={item.id}
                  className=" border-b border-line last:border-b-0"
                >
                  <AccordionItemHeading
                    onClick={() => setActiveItem(item.id)}
                    className="cursor-pointer "
                  >
                    <AccordionItemButton className="px-5 py-7.5 text-base font-bold text-black1 flex justify-between items-center">
                      {item.title}
                      {activeItem == item.id ? <FaMinus /> :  <FaPlus /> }
                    </AccordionItemButton>
                  </AccordionItemHeading>
                  <AccordionItemPanel>
                    <ul className="grid grid-cols-1 gap-y-2.5 px-5 pb-7.5">
                      {item?.list.map((listItem, listIndex) => (
                        <li
                          key={listIndex}
                          className="text-base text-[#767676] font-normal"
                        >
                          {listItem}
                        </li>
                      ))}
                    </ul>
                  </AccordionItemPanel>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactIndex;
