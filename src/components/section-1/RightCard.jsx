import React from 'react'
import { MoveRight } from 'lucide-react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
    return (
        <div className=' shrink-0 h-full w-75 overflow-hidden relative bg-gray-100 rounded-4xl shadow-md'>
            <img className='w-full h-full object-cover ' src={props.img} alt="" />

            <RightCardContent id={props.id} tag={props.tag} para={props.para}/>

        </div>
    )
}

export default RightCard