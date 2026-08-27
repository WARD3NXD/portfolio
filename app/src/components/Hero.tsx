"use client"
import { ArrowRight } from "lucide-react";

export default function Hero(){

    const Link = "https://www.google.com";

    return(
        <section>

            <div className="flex flex-col mt-10 bg-zinc-950 w-full p-5 md:p-16 rounded-xl">

                <h1 className="text-4xl md:text-8xl font-display">Sr. Product Designer</h1>

            <div className="mt-3 md:mt-10">
                <p className="md:text-lg text-gray-500 mt-2">
                    I am a senior product designer with a passion for building user-friendly and efficient products. 
                </p>
                <p className="md:text-2xl text-md text-white-500 mt-2">
                    With 7+ years of experience
                </p>
            </div>

            <a
                href={Link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 flex md:w-fit items-center gap-2 justify-between rounded-md bg-zinc-100 px-4 py-2 font-display font-semibold text-black hover:border hover:border-white hover:bg-black hover:text-white"
            >
                <span>Click me</span>
                <ArrowRight className="h-[18px] w-[18px]" />
            </a>
       
            
            </div>


        </section>
    );
}