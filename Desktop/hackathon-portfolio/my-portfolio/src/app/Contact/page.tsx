"use client";

import React from 'react'
import { IoIosMail } from "react-icons/io";
import { FaPhoneVolume } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa6";



const contact = () => {
  return (
    <div id='Contact' className=' container pt-32 text-center mb-12'>
      <div className='grid grid-cols-1 gap-10'>
        <div className='space-y-6'></div>
        <h2 className="text-4xl font-extrabold text-[#930b46] underline " data-aos="zoom-in-up" >Let&apos;s Discuss Your Project</h2>
    <p className="text-lg text-black font-medium mt-4 ml-8 mr-8 t-6 mb-9" data-aos="zoom-out-up">
      I&apos;m always open to new opportunities, collaborations, and project discussions. If you&apos;re interested in working together or have any inquiries, feel free to reach out. I&apos;d be happy to help bring your ideas to life.
      <br /> Please use the form below to get in touch, and I&apos;ll respond as soon as possible. </p>
        
        <div className='flex justify-center mt-0 items-center gap-4  font-medium  text-gray-800' data-aos="zoom-out-up">
        <IoIosMail size={30} className=' text-green-600' /> zaryab@gmail.com
        </div>
        <div className='flex justify-center items-center gap-4 font-medium  text-gray-800 ' data-aos="zoom-out-up">
        <FaPhoneVolume size={25} className=' text-amber-700'  /> 021-0001-00002
        </div>
        <div className="flex justify-center items-center gap-4 font-medium text-gray-800" data-aos="zoom-out-up">
  <a href="https://www.linkedin.com/in/zaryab-irfan-980b142b4" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
    <FaLinkedin size={30} className="text-blue-600" />
    <div className="text-medium">Zaryab-LinkdIn</div>
  </a>
</div>
<div className="flex justify-center items-center gap-4 font-medium text-gray-800" data-aos="zoom-out-up">
  <a href="https://github.com/zaryabjiya" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
    <FaGithub size={30} className="text-gray-700" />
    <div className="text-medium">Zaryab-Github</div>
  </a>
</div>
  <div className='space-y-8'data-aos="fade-up"
     data-aos-anchor-placement="center-bottom">
    <div className='flex gap-3 flex-col font-bold text-[#000000]'>
      <label htmlFor="name" className='text-[#930b46] font-extrabold size-4 ml-3 text-lg'>Name:</label>
      <input type="text" className='bg-transparent font-semibold border border-[#010101] h-[50px] '
      id='name' style={{borderRadius: "10px"}}/>
    </div>

    <div className='flex gap-3 flex-col font-bold text-[#000000]'>
      <label htmlFor="mail" className='text-[#930b46] font-extrabold size-4 ml-3 text-lg'>Email:</label>
      <input type="text" className='bg-transparent font-semibold border border-[#010101] h-[50px] '
      id='mail' style={{borderRadius: "10px"}}/>
    </div>

    <div className='flex gap-3 flex-col font-bold text-[#000000]'>
      <label htmlFor="message" className='text-[#930b46] text font-extrabold size-4 ml-3 text-lg'>Message:</label>
      <textarea className='bg-transparent font-semibold border border-[#010101]  '
      id='message' rows={10} style={{borderRadius: "10px"}}>
        </textarea>
    </div>
    <button className='bg-[#8f073e] p-3 px-9 text-white text-bold hover:scale-105 
  transition-all rounded-full hover:bg-[#b94a77]'  data-aos="flip-down">Send</button>
  </div>
      </div>
    </div>
  )
}

export default contact
