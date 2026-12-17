import React, { useState } from "react";
import Container from "../../components/common/Container";
import Testing from "../../components/test/Testing";
import {
  decrement,
  increment,
  incrementByAmount,
} from "../../slices/counterSlice";
import { useDispatch, useSelector } from "react-redux";
import SpecialOffer from "./SpecialOffer";
import PhoneOfTheYear from "./PhoneOfTheYear";
import NewArrival from "./NewArrival";
import PromotionalBanner from "./PromotionalBanner";

const HomeIndex = () => {
  const [show, setShow] = useState(true);

  const count = useSelector((state) => state.counter.value);
  const user = useSelector((state) => state.userData);

  console.log(user);

  const dispatch = useDispatch();

  return (
    <>
      <div className="py-20">
        <Container>
          <div className="">
            Name: {user.name} <br />
            Class: {user.class} <br />
            Address: {user.address} <br />
            Id: {user.id} <br />
          </div>
          <button onClick={() => dispatch(decrement())}>Decrement</button>
          <h1 className="text-2xl text-red-500 py-10">Count {count} </h1>
          <button onClick={() => dispatch(increment())}>
            Increment
          </button>
          <Testing value={show} changeState={setShow} />
        </Container>
      </div>
      <PromotionalBanner/>
      <NewArrival sectionTitle="New Arrivals" />
      <SpecialOffer sectionTitle="Our Bestsellers" />
      <PhoneOfTheYear/>
      <SpecialOffer sectionTitle="Special Offers" />
    </>
  );
};

export default HomeIndex;
