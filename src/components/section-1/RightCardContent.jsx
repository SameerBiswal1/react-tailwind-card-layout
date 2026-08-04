import React from 'react'
import { MoveRight } from 'lucide-react'

const RightCardContent = (props) => {
    return (
        <div className='px-4 absolute top-0 left-0 h-full w-full  p-4 flex flex-col justify-between'>
            <h2 className='text-2xl font-bold bg-white py-1 px-3 rounded-full w-fit'>{props.id+1}</h2>

            <div className=" px-1 flex flex-col gap-5">
                <p className="text-md leading-normal text-white">{props.para}
                </p>

                <div className="flex justify-between gap-2">
                    <button className="bg-gray-800 text-white font-bold px-7 py-3 rounded-full">
                        {props.tag}
                    </button>
                    <button className="bg-blue-800 text-white font-bold p-3.5 rounded-full flex items-center justify-center">
                        <MoveRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default RightCardContent
