
"use client";

import Link from 'next/link';
import { AiOutlineMenuFold, AiOutlineMenuUnfold } from "react-icons/ai";
import { useState } from 'react';
import Image from 'next/image';

export default function Navbar() {
  const [isMenuFold, setIsMenuFold] = useState(false);
  const toggleMenu = () => setIsMenuFold(!isMenuFold);

  return (
    <nav className="w-full bg-[#a41251] border-b-4 border-[#a01350] block text-white fixed top-0 left-0 z-20">
   
    <div className="flex justify-between items-center px-4 py-2 md:px-6 md:py-3">
      <Image src="/logo.png" alt="logo"  className="h-16 w-25 " width={100} height={300}/> 
  
      <ul className="hidden md:flex gap-4 text-xl md:gap-16 font-bold ">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/About">About</Link></li>
        <li><Link href="/Contact">Contact</Link></li>
        <li><Link href="/Education">Education</Link></li>
        <li><Link href="/Skills">Skills</Link></li>
        <li><Link href="/Projects">Projects</Link></li>
      </ul>
  
      {/* Mobile Menu Icon */}
      <div className="md:hidden text-3xl" onClick={toggleMenu}>
        {isMenuFold ? <AiOutlineMenuUnfold size={40} /> : <AiOutlineMenuFold size={40} />}
      </div>
    </div>
  
    {/* Mobile Navbar */}
    {isMenuFold && (
      <ul className="absolute left-0 top-[60px] w-full bg-[#930b46] text-center py-4 md:hidden z-50">
        <li className="py-2 border-b border-white"><Link href="/" onClick={toggleMenu}>Home</Link></li>
        <li className="py-2 border-b border-white"><Link href="/About" onClick={toggleMenu}>About</Link></li>
        <li className="py-2 border-b border-white"><Link href="/Contact" onClick={toggleMenu}>Contact</Link></li>
        <li className="py-2 border-b border-white"><Link href="/Education" onClick={toggleMenu}>Education</Link></li>
        <li className="py-2 border-b border-white"><Link href="/Skills" onClick={toggleMenu}>Skills</Link></li>
        <li className="py-2"><Link href="/Projects" onClick={toggleMenu}>Projects</Link></li>
      </ul>
    )}
  </nav>
  
  );
}


















