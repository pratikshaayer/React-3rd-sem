import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Card from "../components/Card";
let datas = ["data1", "data2", "data3", "data4value"]

const Products=[
  {
  title:"Table",
  price:250,
  code:"huaff5",
  id:"1",
  imageLink:"/images/figma.image.png"
},
  { 
    title:"sofa",
  price:250,
  code:"huaff5",
  id:"1",
  imageLink:"/images/figma.image.png"
  },
{
    title:"bed",
  price:250,
  code:"huaff5",
  id:"1",
  imageLink:"/images/figma.image.png"
  },
{
    title:"cupboard",
  price:250,
  code:"huaff5",
  id:"1",
  imageLink:"/images/figma.image.png"
  },

]

const quote="Best Furniture For Your Castel..."
const data1="teting"
function Home() {
  return (
    <>
    <div className="bg-[#F2F0FF]"/>
      <div className="px-20">
      <Hero />
    </div>
    <div className=" px-20 grid grid-cols-4 gap-5">
      {
        Products.map((el)=>{
          return <Card data={el}/>
        })
      }
      </div>
      
    </>
  )
}

export default Home