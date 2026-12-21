import React from "react";
import ad1 from "../../assets/images/Ad_1.jpg";
import ad2 from "../../assets/images/Ad_2.jpg";
import ad3 from "../../assets/images/Ad_3.jpg";
import Container from "../../components/common/Container";
import Image from "../../components/ui/Image";
import { Link } from "react-router";

const data = [
  {
    id: 1,
    img: ad1,
  },
  {
    id: 2,
    img: ad2,
  },
  {
    id: 3,
    img: ad3,
  },
];

const PromotionalBanner = () => {
  return (
    <section className="pb-32">
      <Container>
        <div className="grid grid-cols-2 grid-rows-2 gap-10">

          {data.map((item, index) => (
            <div
              key={item.id}
              className={`${index === 0 ? "row-span-2" : ""}`}
            >
             <Link to='/shop'>
                <img
                src={item.img}
                alt="Promotional Banner"
                className="w-full h-full object-cover "
              />
             </Link>
            </div>
          ))}

        </div>
      </Container>
    </section>
  );
};

export default PromotionalBanner;
