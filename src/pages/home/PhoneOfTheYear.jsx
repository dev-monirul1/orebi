import React from "react";
import Container from "../../components/common/Container";
import bg from "../../assets/images/phoneOfTheYear.jpg";
import SectionHeading from "../../components/common/SectionHeading";
import Peragraph from "../../components/ui/Peragraph";
import PrimaryButton from "../../components/ui/PrimaryButton";
import { Link } from "react-router";

const PhoneOfTheYear = () => {
  return (
    <section>
      <Container>
        <div
          className="py-15 grid grid-cols-[633px_auto] gap-12.5"
          style={{ backgroundImage: `url(${bg})` }}
        >
          <div />
          <div className="max-w-[532px]">
            <SectionHeading text="Phone of the year" />
            <Peragraph
              text="Lorem Ipsum is simply dummy text of the printing and typesetting industry orem Ipsum.."
              className="pt-9.5 pb-11"
            />
            <Link to="/">
              <PrimaryButton text="Shop Now" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PhoneOfTheYear;
