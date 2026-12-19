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
    image: ad1,
  },
  {
    id: 2,
    image: ad2,
  },
  {
    id: 3,
    image: ad3,
  },
];

const PromotionalBanner = () => {
  return (
    <section className="pb-32">
      <Container>
        <div className="grid gap-10 grid-cols-2">
          <div className="h-[780px]">
            {data
              .filter((item) => item.id === 1)
              .map((item) => (
                <Link key={item.id} to="/shop" className="block w-full h-full">
                  <Image
                    src={item.image}
                    alt="Promotional Banner"
                    className="w-full h-full object-cover"
                  />
                </Link>
              ))}
          </div>
          <div className="grid grid-cols-1 gap-10">
            {data
              .filter((item) => item.id !== 1)
              .map((item) => (
                <div key={item.id} className="h-[370px]">
                  <Link to="/shop" className="block w-full h-full">
                    <Image
                      src={item.image}
                      alt="Promotional Banner"
                      className="w-full h-full object-cover"
                    />
                  </Link>
                </div>
              ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PromotionalBanner;
