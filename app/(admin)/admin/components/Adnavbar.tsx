"use client"

import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react"
import Link from "next/link";
import { useEffect, useState } from "react";
import LogoutButton from "./LogoutButton";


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
        <div className="flex lg:flex-row flex-col justify-between p-5 bg-resada-green text-cream">
            <div className="flex justify-between">
                <h1 className="text-xl content-center">Luna Wellness Co.</h1>
                <Button onClick={toggleMenu} className="lg:hidden">{isMenuOpen ? <X/> : <Menu/> }</Button>
            </div>
            <ul className={`flex lg:flex-row flex-col ${!isMenuOpen && windowWidth < 1024? 'hidden' : ''}`}>
            <LogoutButton/>
            </ul>
            
            
            
        </div>
    )
}


