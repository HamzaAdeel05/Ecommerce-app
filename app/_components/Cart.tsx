'use client';

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useCartContext } from '@/context/CardContext'; 

export default function CartSidebar() {
  const { cartItems, removeItem } = useCartContext(); // ✅ Get from context

  const total = cartItems.reduce((sum: number, item: any) => sum + item.price * item.qty, 0);

  return (
    <Sheet>
      {/* 🛒 Cart Button */}
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="relative">
          <ShoppingCart className="h-10 w-10" />
          {/* Badge */}
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -left-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cartItems.length}
            </span>
          )}
        </Button>
      </SheetTrigger>

      {/* 🧾 Sidebar */}
      <SheetContent side="right" className="w-80 sm:w-96">
        <SheetHeader>
          <SheetTitle>Your Cart</SheetTitle>
        </SheetHeader>

        <div className="mt-4 space-y-4 p-4">
          {cartItems.length === 0 ? (
            <p className="text-gray-500 text-center">Your cart is empty.</p>
          ) : (
            cartItems.map((item: any) => (
              <div key={item.id} className="flex gap-4 items-center border-b pb-2">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-contain rounded-md"
                />
                <div className="flex-1">
                  <h3 className="font-medium">{item.name}</h3>
                  <p className="text-sm text-gray-500">Qty: {item.qty}</p>
                  <p className="font-semibold">${item.price * item.qty}</p>
                </div>
                <Trash2
                  className="text-red-500 cursor-pointer hover:text-red-700"
                  onClick={() => removeItem(item.id)}
                  size={18}
                />
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="mt-6 border-t pt-4 p-4">
            <div className="flex justify-between font-semibold">
              <span>Total:</span>
              <span>${total}</span>
            </div>
            <Button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white" asChild>
              <Link href="/cart">Go to Cart</Link>
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
