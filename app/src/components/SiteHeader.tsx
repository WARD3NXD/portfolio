"use client"

import { Menu } from "lucide-react";

export default function SiteNavigation(){
    const Link = "https://www.google.com";
    return(
        <section className="w-full mt-8">

        <div className="px-4 w-full flex direction left justify-between w-full items-center">
          <div className="font-display text-xl md:text-3xl">
            {/* branding */}
            Mehul Mewada
          </div>
            <div className="hidden md:block">
              <ul className="flex direction left gap-10 items-center">
              <li>Home</li>
              <li>About me</li>
              <li>Projects</li>
              <li>            
                  <div className="items-center">
                      <a 
                      className="bg-zinc-100 text-black font-semibold px-4 py-2 rounded-md font-display hover:bg-black hover:text-white hover:border-white hover:border-1" 
                      href={Link} 
                      rel="noopener noreferrer" 
                      target="_blank">
                          Click here
                      </a>
                  </div>
              </li>
            </ul>
          </div>
          <div>
            <a><Menu className="md:hidden" size={18} /></a>
          </div>


        </div>
    
      </section>
    );
}