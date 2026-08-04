import React from 'react'
import { MoveUpRight } from 'lucide-react';
import HeroText from './HeroText';
import Arrow from './Arrow';

const LeftContent = () => {
    return (
        <div className='px-3  h-full w-2/6 bg-gray-300 flex flex-col justify-between rounded-l-3xl' >
        <HeroText/>   
        <Arrow/>   
            
        </div>
    )
}

export default LeftContent  