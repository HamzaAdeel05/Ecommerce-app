import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, ShoppingCart } from 'lucide-react'
import React from 'react'
import { FaHome, FaPage4, FaPagelines, FaPhone } from 'react-icons/fa'
import { FaCartShopping } from 'react-icons/fa6'
import { MdOutlineContactPage } from 'react-icons/md'

const Navigation = () => {
    return (
        <div className='p-6  bg-black overflow-hidden '>
            <div className="flex justify-between gap-2 lg:gap-5 items-center">

                <div className="flex lg:gap-4 gap-2 items-center ">
                    <div className="relative lg:w-12 w-12 h-12 lg:h-12 flex justify-center items-center rounded-2xl
                bg-gradient-to-br from-purple-600 via-pink-500 to-blue-400
                shadow-lg">
                        <ShoppingCart className='text-white text-xl lg:text-2xl' />

                    </div>

                    <h1 className='font-bold text-[10px] lg:text-xl text-white '>Ecommerce App</h1>
                </div>

                <div className="flex  items-center gap-2 sm:border rounded-2xl p-2 border-white ">
                    <Search className="text-gray-200 lg:w-5 h-5" />
                    <Input
                        type="text"
                        placeholder="Search..."
                        className="sm:w-20 lg:w-100 sm:flex hidden flex-1 text-gray-200 border-0 shadow-none ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-0 focus:border-0 focus:outline-none"
                    />
                </div>
                <div className='flex gap-1'>
                    <Button><FaHome /><span className='sm:flex gap-5 hidden'> Home</span></Button>
                    <Button ><MdOutlineContactPage /><span className='sm:flex gap-5 hidden'>Pages</span></Button>
                    <Button ><FaCartShopping /><span className='sm:flex gap-5 hidden'> Cart</span></Button>
                    <Button ><FaPhone /> <span className='sm:flex gap-5 hidden'>Contact us</span></Button>
                </div>

            </div>
        </div>
    )
}

export default Navigation