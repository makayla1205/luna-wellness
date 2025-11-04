"use client"

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react"
import Link from "next/link";
import { useEffect, useState } from "react";


export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    

   
    const [windowWidth, setWindowWidth] = useState(0);

    useEffect(() => {
        if (typeof window !== 'undefined') {
        setWindowWidth(window.innerWidth);

        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
        }
    }, []);


    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }


//if menu is not open and width is mobile the hide the navlinks
    return (
        <div className="flex lg:flex-row flex-col justify-between p-5 pl-20 bg-white">
            <div className="flex justify-between">
                <h1 className="text-xl content-center">Luna Wellness Co.</h1>
                <Button onClick={toggleMenu} className="lg:hidden">{isMenuOpen ? <X/> : <Menu/> }</Button>
            </div>
            <ul className={`flex lg:flex-row flex-col ${!isMenuOpen && windowWidth < 1024? 'hidden' : ''}`}>
            <Link href="/" className="content-center pt-2 lg:pt-0 lg:pr-5">Home</Link>
            <Link href="/about" className="content-center pt-2 lg:pt-0 lg:pr-5">About</Link>
            <Link href="/services" className="content-center pt-2 lg:pt-0 lg:pr-5">Services</Link>
            <Link href="/blog" className="content-center pt-2 lg:pt-0 lg:pr-5">Blog</Link>
            <Button size="lg" className="lg:mt-0 mt-3">Book Now</Button>
            </ul>
            
            
            
        </div>
    )
}


