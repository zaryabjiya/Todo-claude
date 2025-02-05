"use client";
import React from 'react'

const Education = () => {
  return (
    <div className=' container pt-32 text-center mb-14' id='education'>
      <h2 className='font-extrabold text-[#930b46] text-4xl mb-5  underline ' data-aos="zoom-in-up"> Academic Background </h2>
      
      <div className='education-items text-xl' data-aos="zoom-out-up">
        <h3 className='degree-title font-bold text-2xl'>Intermidiate</h3>
        <p className='institution'>Degree College For Women PH-8</p>
        <p className='durationn'>2018-2020</p>
      </div>
      
      <div className='education-items text-xl' data-aos="zoom-out-up">
        <h3 className='degree-title font-bold text-2xl'>Bachelor of Business Administration (BBA)</h3>
        <p className='institution'>Iqra University Main Campus , Karachi</p>
        <p className='durationn'>2021-2024</p>
        <ul className="coursework">
      <li>Relevant Coursework: Financial Management, Business Analytics, Marketing Strategy, Organizational Behavior</li>
    </ul>
      </div>

      <div className='education-items text-xl' data-aos="zoom-out-up">
        <h3 className='degree-title font-bold text-2xl'>Artificial Intelligence Course</h3>
        <p className='institution'>Governor House Sindh</p>
        <p className='durationn'>2024-Present</p>
        <p className="specialization">Artificial Intelligence and Web 3.0 & Metaverse</p>
    <p className="achievement">Quarter 1 completed, currently enrolled in Quarter 2</p>
      </div>
      <br />
    <br />
    <br />
    </div>
  )
}


export default Education
