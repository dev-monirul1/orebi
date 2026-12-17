import React from "react";
import Container from "../../components/common/Container";
import SectionHeading from "../../components/common/SectionHeading";
import Productard from "../../components/common/Productard";
import { productData } from "../../components/dummyData/productData";


const SpecialOffer = ({sectionTitle, }) => {
  return (
    <section className="p-[128px_0_106px_0]">
      <Container>
        <SectionHeading text={sectionTitle} className="" />
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-10">
            {
                productData.map((item)=>(
                    <Productard name={item.name} slug={item.slug} price={item.price} category={item.category} image={item.image} isNew={item.isNew} discount={item.discount} />
                ))
            }
        </div>
      </Container>
    </section>
  );
};

export default SpecialOffer;
