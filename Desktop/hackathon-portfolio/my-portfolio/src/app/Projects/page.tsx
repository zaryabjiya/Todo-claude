"use client";
import React from 'react'
import Headings from '../components/Headings'
import Page from '../components/Page'

const info = [
    {
        id: '0',
        title:'Simple Calculator',
        img: '/calculator.jpg',
        tags: ["Node", "React", "Css", "Typrscript"],
        description: 'A responsive app for performing basic arithmetic operations with a simple and intuitive interface.',
    },
    {
        id: '1',
        title:'ATM Machine',
        img: '/Atm-Machine.jpg',
        tags: ["Node", "React", "Css", "Typrscript"],
        description: 'A simulated ATM system allowing users to check balance, withdraw cash, and transfer funds securely.',
    },
    {
        id: '2',
        title:'Resume Builder',
        img: '/REsume.jpg',
        tags: ["Html", "Node", "React", "Css", "Typrscript"],
        description: 'An easy-to-use app for creating professional resumes with customizable templates and real-time formatting.',
        
    },
    {
        id: '3',
        title:'Advanture Game',
        img: '/Advanture-Game.jpg',
        tags: ["Node", "React", "Css", "Typrscript"],
        description: 'An immersive game with interactive storytelling, puzzles, and challenges for an engaging user experience.',
    },
    {
        id: '4',
        title:'Currency Convertor',
        img: '/Currency-Convertor.jpg',
        tags: ["Node", "React", "Css", "Typrscript"],
        description: 'A simple tool to quickly convert currencies with real-time exchange rates for accurate calculations.',
    },
    {
        id: '5',
        title:'ToDo List',
        img: '/Todo-List.jpg',
        tags: ["Node", "React", "Css", "Typrscript"],
        description: 'A interactive app to manage tasks, set priorities, and track progress efficiently.',
    },
    {
        id: '6',
        title:'Quiz App',
        img: '/Quiz.jpg',
        tags: ["Node", "React", "Css", "Typrscript"],
        description: 'An interactive app that offers multiple-choice quizzes on various topics, allowing users to test their knowledge and track scores.',
    },
    {
        id: '7',
        title:'CountDown Timer',
        img: '/Countdown-Timer.jpg',
        tags: ["Html", "Node", "React", "Css", "Typrscript"],
        description: 'A simple app to set and track countdowns for events, deadlines, or reminders with an intuitive interface.',
    },
];

export default function Projects() {
  return (
    <div id='projects'  className='container top-0 mt-36 pt-35 text-[#930b46] font-extrabold ' data-aos="zoom-in-up">
      <Headings title='My Portfolio' />
      <div className='text-[#000000] font-semibold ' data-aos-anchor-placement="top-bottom"  data-aos="zoom-in-down">
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8'
     data-aos-anchor-placement="top-bottom"  data-aos="flip-in-down">
      {/* <div className='grid md:grid-cols-1 lg:grid-cols-2 lg:grid-cols-3  place-item-center xl:gap-1 gap-5 xl:gap-y-9'></div> */}
    {info.map((el) => (
    <div 
    key={el.id}
    className="bg-[#ffffff] p-6 pb-4 rounded-lg bg-no-repeat shadow-lg hover:bg-[#b6b4b5] transition-colors duration-300"
    style={{ marginLeft: 'auto', marginRight: 'auto' }}>
    <Page
    key={el.id}
    title={el.title}
    tags={el.tags}
    img={el.img}
    description={el.description}
    />
    </div>))}
    </div>
    </div>
    </div>
  )
}



