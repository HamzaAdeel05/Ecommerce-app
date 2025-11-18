'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import React from 'react'

const Buttons = () => {
  return (
    <div className="flex flex-col gap-4 lg:p-8">

      <Button className="p-8 bg-linear-to-br from-purple-600 to-blue-600 lg:text-xl cursor-pointer" asChild>
        <Link href='/checkout'>
        Proceed to Checkout 🚀
        </Link>
      </Button>

      <Button
        className="p-8 border border-purple-400 bg-transparent lg:text-xl text-purple-700 hover:bg-gray-200 cursor-pointer"
        asChild
      >
        <Link href="./">
          Continue Shopping <ShoppingBag className="ml-2" />
        </Link>
      </Button>
    </div>
  )
}

export default Buttons
