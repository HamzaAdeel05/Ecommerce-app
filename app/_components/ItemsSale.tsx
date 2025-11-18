import React from 'react'
import { FaApple } from 'react-icons/fa'
import { IoLogoGooglePlaystore } from 'react-icons/io5'

const ItemsSale = () => {
    return (
        <div className=' flex flex-col justify-center items-center px-4 rounded-full my-20 '>
            <div className="bg-yellow-500 grid lg:grid-cols-2 p-4   rounded-2xl">
                <div className="flex justify-center items-center flex-col space-y-4 mb-5">
                    <h2 className='font-bold lg:text-left text-center text-4xl'>Download Our App</h2>
                    <p>Online Orders made easy, fast and reliable</p>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex justify-center items-center  bg-black rounded-xl px-2 py-1">
                            <FaApple size={50} className='text-white' />
                            <div className="text-white text-center">
                                <h2 className=' lg:text-lg'>Get on</h2>
                                <h2 className='font-bold text-lg lg:text-2xl'>AppStore</h2>
                            </div>
                        </div>
                        <div className="flex justify-center items-center bg-black rounded-xl px-2 py-1">
                            <IoLogoGooglePlaystore size={50} className='text-white' />
                            <div className="text-white text-center">
                                <h2 className=' lg:text-lg'>Get on</h2>
                                <h2 className='font-bold text-lg lg:text-2xl'>Playstore</h2>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="">
                    <img src="https://themewagon.github.io/organic/images/banner-onlineapp.png" />
                </div>

            </div>


        </div>
    )
}

export default ItemsSale