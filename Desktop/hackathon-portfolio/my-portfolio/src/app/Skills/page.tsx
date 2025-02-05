"use client";
import React from 'react'

const skills = () => {
  return (
    <div id='skills' className='container pt-32 min-h-screen flex justify-center items-center to-5 gap-5'>
      <div className='grid md:grid-cols-2 gap-20 items-center'>
        <div>
         <h2 className='text-center md:text-5xl text-4xl font-extrabold underline text-[#930b46] mb-8'data-aos="fade-right" >Technological Expertise</h2>
         <p className=' text-center  text-lg  font-semibold text-black t-2 mb-6' data-aos="zoom-out-up">
         I specialize in creating intuitive, responsive, and performant web applications using the latest technologies. With a strong foundation in HTML and CSS, I focus on crafting clean, semantic, and accessible layouts that provide excellent user experiences. To make design faster and more efficient, I utilize Tailwind CSS, a utility-first framework that allows me to rapidly build responsive and customizable UIs without sacrificing design quality. 
<br />
</p>

<p className=' text-center  text-lg font-semibold text-black t-2 mb-6' data-aos="zoom-out-up">
On the client side, JavaScript is the driving force behind interactive features and dynamic functionality. I build engaging, user-centric experiences with React, taking full advantage of its component-based architecture for efficient, scalable, and maintainable front-end development.
<br />
</p>

<p className=' text-center  text-lg font-semibold text-black t-2 mb-6' data-aos="zoom-out-up">
For the back end, I leverage Node.js to build fast and scalable server-side applications, handling everything from real-time data processing to user authentication. Using Next.js, I create full-stack applications that are optimized for performance, offering features like server-side rendering and static site generation to ensure fast load times and improved SEO.
<br />
</p>

<p className=' text-center  text-lg font-semibold text-black t-2 mb-6' data-aos="zoom-out-up">
With a combination of front-end and back-end expertise, I build modern, efficient, and fully integrated web applications that deliver both on performance and user experience.
<br /> 
</p>
        </div>
        <div className="bg-[#cf4372] shadow-2xl rounded-lg p-8"  data-aos="flip-right">
        <div className="grid md:grid-cols-2 gap-8">
          
          <div className="border p-6 rounded-lg shadow-lg bg-gray-50">
            <h3 className="text-2xl font-bold text-[#930b46] mb-4">Front-End</h3>
            <ul className="list-disc pl-5 text-xl space-y-3">
              <li>TypeScript</li>
              <li>HTML5</li>
              <li>CSS</li>
              <li>Tailwind CSS</li>
              <li>React.js</li>
            </ul>
          </div>

          <div className="border p-6 rounded-lg shadow-xl bg-gray-50">
            <h3 className="text-2xl font-bold text-[#930b46] mb-4">Back-End</h3>
            <ul className="list-disc pl-5 text-xl space-y-3">
              <li>Node.js</li>
              <li>Java</li>
              <li>Next.js</li>
            </ul>
          </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default skills
