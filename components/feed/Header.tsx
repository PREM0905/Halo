'use client';

import React from 'react';



interface HeaderProps {

  activeView?: 'feed' | 'reels';

}



const Header = ({ activeView = 'feed' }: HeaderProps) => {

  return (

    <div className={`absolute top-4 left-0 right-0 z-[45] flex justify-center items-center px-4 py-4 pointer-events-none ${activeView === 'reels' ? 'bg-gradient-to-b from-black/60 to-transparent' : ''}`}>

      <h1 className={`text-3xl md:text-5xl font-extrabold tracking-tight text-center font-serif ${activeView === 'reels' ? 'text-white' : 'text-white'}`}>

        {activeView === 'reels' ? 'Reels' : 'Your Orbit Hub'}

      </h1>

    </div>

  );

};



export default Header;

