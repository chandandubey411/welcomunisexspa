import React from "react";
import home1 from "../assets/images/home1.jpg";
import home2 from "../assets/images/home2.jpg";
import home3 from "../assets/images/home3.jpg";
import home4 from "../assets/images/home4.jpg";
import home5 from "../assets/images/home5.jpg";
import home6 from "../assets/images/home6.jpg";
import home7 from "../assets/images/home7.jpg";
import home8 from "../assets/images/home8.png";
import home9 from "../assets/images/home9.png";
import home10 from "../assets/images/home10.png";
import home11 from "../assets/images/home11.png";

const Home = () => {
  return (
    <div className="bg-[#F9F7F3] flex flex-col mb-3">
      <div className="flex md:flex-row flex-col justify-between items-center gap-10 px-3 md:px-48 bg-[#006453] ">
        <div>
          <h1 className="text-white text-6xl mb-7">Welcome Unisex Spa</h1>
          <div className="flex flex-col-reverse md:flex-row w-full md:space-x-8 items-center gap-4">
            <button className="px-2 py-1 bg-[#BDBA8D] rounded-xl w-max text-[#004D40] text-2xl hover:bg-[#B6FDB3]">
              Book Now
            </button>
            <p className="text-white text-ellipsis text-2xl">
              Rejuvenate Your Senses
            </p>
          </div>
        </div>
        <div className="rounded-xl overflow-hidden mb-5 md:my-5">
          <img src={home1} alt="" className="h-[350px] w-full object-cover" />
        </div>
      </div>
      <div className="md:ml-48 flex md:flex-row flex-col items-center  gap-4 mt-4">
        <div className="text-2xl pt-3 font-semibold bg-[#FDDCC3] w-[320px] md:w-fit rounded-xl">
          <p className="pl-7">Massage</p>
          <p>Facial</p>
          <div className="flex justify-around md:gap-6 pt-5">
            <img src={home8} alt="" className="h-24" />
            <img src={home9} alt="" className="w-28" />
          </div>
        </div>
        <div className="text-2xl pt-3 font-semibold bg-[#FDDCC3] w-[320px] md:w-fit rounded-xl">
          <p className="pl-7">Body</p>
          <p>Treatements</p>
          <div className="flex justify-around">
            <img src={home10} alt="" className="w-32" />
            <img src={home11} alt="" className="w-32" />
          </div>
        </div>
        <div className="max-w-[800px] mx-auto">
          <h1 className="text-left text-2xl font-bold mb-2">Gallery Strips</h1>
          <div className="flex gap-6 overflow-x-auto scrollbar-hide">
            <div className="rounded-lg overflow-hidden flex-shrink-0">
              <img src={home2} className="h-48 w-auto object-cover" alt="" />
            </div>
            <div className="rounded-lg overflow-hidden flex-shrink-0">
              <img src={home3} className="h-48 w-auto object-cover" alt="" />
            </div>
            <div className="rounded-lg overflow-hidden flex-shrink-0">
              <img src={home4} className="h-48 w-auto object-cover" alt="" />
            </div>
            <div className="rounded-lg overflow-hidden flex-shrink-0">
              <img src={home5} className="h-48 w-auto object-cover" alt="" />
            </div>
            <div className="rounded-lg overflow-hidden flex-shrink-0">
              <img src={home6} className="h-48 w-auto object-cover" alt="" />
            </div>
            <div className="rounded-lg overflow-hidden flex-shrink-0">
              <img src={home7} className="h-48 w-auto   object-cover" alt="" />
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row md:gap-9 mt-11">
          <div className="md:pl-48 text-white bg-[#006453]">
            <h1 className="font-serif text-6xl">Our Story</h1>
            <p className="py-4 md:px-10">
              At Welcome Unisex Spa, we believe wellness is a journey, not a
              luxury. Founded in the heart of Vasundhara, we set out to create a
              serene escape from daily stress. Our team of skilled therapists
              combines traditional techniques with modern therapies. We focus on
              holistic care — relaxing the body, calming the mind, and uplifting
              the spirit.
            </p>
          </div>
          <div className="md:pr-48">
            <p className="pt-11 text-lg">
              Every treatment is designed to rejuvenate you and restore your
              natural balance. We pride ourselves on warm hospitality and a
              soothing, hygienic environment. From rejuvenating massages to
              personalized spa packages, every visit feels special. Welcome to
              your sanctuary of peace and self-care in Vasundhara.
            </p>
          </div>
        </div>
    </div>
  );
};

export default Home;
