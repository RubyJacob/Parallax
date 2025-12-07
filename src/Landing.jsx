import React, { useEffect, useState } from 'react';
import './index.css'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay, EffectFade } from "swiper/modules";

function Landing() {
const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div className='body w-full h-screen bg-black'>
      <div className="w-full bg-cover bg-no-repeat" style={{
     backgroundImage: "url('https://t4.ftcdn.net/jpg/00/90/76/59/360_F_90765953_xgLAsm6N7VZD1zMlO9CA8t7qwBpZ4lSr.jpg')",
      height: "45vh" 
     }}>
       <div className='wrapper ' > 
        {/* navbar */}
           <nav class="relative bg-transparent">
    <div class=" px-2 sm:px-6 lg:px-8">
      <div class="relative flex h-30 items-center justify-between">
        <div class="absolute inset-y-0 left-0 flex items-center sm:hidden">
          {/* <!-- Mobile menu button--> */}
          <button type="button" command="--toggle" commandfor="mobile-menu" class="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500">
            <span class="absolute -inset-0.5"></span>
            <span class="sr-only">Open main menu</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-slot="icon" aria-hidden="true" class="size-6 in-aria-expanded:hidden">
              <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-slot="icon" aria-hidden="true" class="size-6 not-in-aria-expanded:hidden">
              <path d="M6 18 18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
        <div class="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
          {/* <div class="flex  items-center">
             <img  className="w-52 h-auto"  src="/Travell.png" alt="Your Company"/>
          </div> */}
          <div class="hidden sm:flex flex-1 justify-center">
            
          </div>
        </div>
      </div>
    </div>
  
             </nav>
             {/* header */}
           <div className='header '>
           <img src="./Mountain.png" alt="background" className='background' />
           <img src="./Trees.png" alt="foreground" className='foreground' />
            <div class="title">
                <h1><span class="black">DESTINATION</span> <span class="outlined">UNKNOWN</span></h1>
            </div>
             </div>
             {/* parllax content */}
            <div className="parallax-container">
          {/* Background Parallax */}
      <div className="bg" style={{ transform: `translateY(${offsetY * 0.4}px)` }}/>

      {/* Foreground content */}
        <div className="grid-container">

  {/* Row 1 */}
  <h1 className="titleof">
    OESCHINEN LAKE <br />
    <span>SWITZERLAND</span>
  </h1>

  <div className="img-box big" id="img1"></div>

  <div className="small-col">
    <div className="img-box small" id="img2"></div>
    <div className="img-box small" id="img3"></div>
  </div>

  {/* Row 2 */}
  <div className="img-box bigb" id="img4"></div>

  <div className="para-box">
    <p className='text-2xl pt-5 text-justify'>
      Oeschinen Lake is one of Switzerland’s most breathtaking alpine destinations, located above the village of Kandersteg in the Bernese Oberland. Surrounded by towering snow-capped mountains, cascading waterfalls, and untouched natural beauty, the lake boasts a surreal turquoise glow created by glacial meltwater. 
    </p>
    <p  className='text-2xl text-justify' >
      During summer, travelers explore a variety of lakeside trails, enjoy boat rides, or simply relax at scenic viewpoints overlooking the crystal-clear water. In winter, Oeschinen Lake transforms into a magical frozen wonderland, ideal for snowshoeing and ice sports. Oeschinen Lake offers an unforgettable experience that perfectly captures the beauty and spirit of Switzerland.
    </p>
  </div>

        </div>

             </div>
             <div className='bgc px-20'>
             <Swiper
       modules={[Autoplay]}
       speed={1200}
      spaceBetween={20}
      slidesPerView={1}
      loop={true} 
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
    >
       <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                 text-white text-5xl font-bold tracking-widest z-20">
    EXPLORE THE WORLD  </h1>
      <SwiperSlide>
        <img src="./c5.jpg" className="w-full rounded-lg" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="./c8.jpg" className="w-full rounded-lg object-cover object-center" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="./c3.jpg" className="w-full rounded-lg" />
      </SwiperSlide>
            </Swiper>
             </div>

       </div>
       </div>
       </div>
    
    
  )
}

export default Landing