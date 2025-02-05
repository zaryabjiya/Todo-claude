"use client";
 
 import React from 'react';
 import Image from 'next/image';

 export default function Index() {
  return (

      <div className="relative min-h-screen w-full flex mt-5 sm:pt-6 flex-col md:flex-row justify-end items-center  right-0 ">
      <Image
        src="/dp.png"
        alt="Background"
        width={385} 
        height={395} 
        className="absolute top-6 left-0 md:w-[395px] ml-6 md:ml-32 md:mt-36 md:h-[395px] object-cover w-[385px] h-[395px] md:mr-36 sm:mt-32 mt-32 md:p-1 "
      />
    
      <div className=" min-h-screen  sm:mt-0  flex  flex-col  mt-80 md:mr-9 items-center top-18 md:mt-0 md:px-14  px-0  space-y-5">
        <div className="text-center  px-4 sm:px-8  md:px-32 md:mt-0 mt-9">
          <p
            className="text-3xl sm:text-5xl md:top-4 flex justify-end items-center mt-64 font-semibold text-[#b90a56]  "
            data-aos="fade-right"
          >
            Hello! I&apos;M
          </p>
          <p
            className="font-extrabold text-5xl sm:text-6xl lg:text-7xl text-[#930b46] "
            data-aos="flip-up"
          >
            ZARYAB IRFAN
          </p>
          <p
            className="text-lg sm:text-xl font-semibold text-[#b90a56] "
            data-aos="fade-up"
          >
            A PASSIONATE TECH ENTHUSIAST & INNOVATOR
          </p>
          <p
            className="text-sm sm:text-base lg:text-lg text-[#5c1534] font-medium mt-6"
            data-aos="zoom-in"
          >
            &quot;Shaping Tomorrow&apos;s Technology, Today&quot; <br />
            &quot;Innovating in AI, Web 3.0 & the Metaverse&quot;
          </p>
        </div>
      </div>
    </div>
  );
}




























