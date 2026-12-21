import React from 'react'
import Container from '../../components/common/Container'
import BreadCrumb from '../../components/common/BreadCrumb'
import img1 from '../../assets/images/aboutImg1.png'
import img2 from '../../assets/images/aboutImg2.png'
import { Link } from 'react-router'
import Peragraph from '../../components/ui/Peragraph'


const data = [
  {
    id: 1,
    img: img1,
  },
  {
    id: 2,
    img: img2,
  },
];

const data2 = [
  {
    id: 1,
    title: "Our Vision",
    pera: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an   printer took a galley of type and scrambled it to make a type specimen book.",
  },
  {
    id: 2,
    title: "Our Story",
    pera: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic.",
  },
  {
    id: 3,
    title: "Our Brands",
    pera: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley.",
  },
];


const AboutIndex = () => {
  return (
    <section className="pt-31 pb-35">
        <Container>
            <BreadCrumb label="About" rootUrl="/" rootLabel="home" />
            <div className="mt-34 grid grid-cols-2 gap-10">

          {data.map((item) => (
            <div
              key={item.id}
              className=''
            >
             <Link to='/shop'>
                <img
                src={item.img}
                alt="About Banner"
                className="w-full h-full object-cover "
              />
             </Link>
            </div>
          ))}

        </div>
        <span className='mt-34 font-normal text-[39px] text-black1 block'>Orebi is one of the world’s leading ecommerce brands and is internationally recognized for celebrating the essence of classic Worldwide cool looking style.</span>
        <div className="mt-29.5 grid grid-cols-3 gap-10">
          {data2.map((item)=>(
            <div key={item.id} className="">
                <h3 className='font-bold text-[25px] text-black1'>{item.title}</h3>
                <Peragraph className="mt-[11px]" text={item.pera} />
            </div>
          ))}
        </div>
        </Container>
    </section>
  )
}

export default AboutIndex