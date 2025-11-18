"use client"
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useCartContext } from '@/context/CardContext';
import { ENDPOINT_URL } from '@/lib/modals/endpoint-url';
import axios from 'axios';
import Link from 'next/link';
import react, { useEffect, useState } from 'react';

interface ProductType {
  _id: string;
  name: string;
  description: string;
  image: string;
  price: number;
}

const Products = ({ selectedCat }: { selectedCat: string | null }) => {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { addToCart } = useCartContext(); // ✅ Get addToCart from context

  const cat = selectedCat ?? '';

  const fetchProducts = async () => {

    setIsLoading(true);
    try {

      const res = await axios.get(`${ENDPOINT_URL}/product?category=${selectedCat}`);
      console.log('product reap', res.data);

      setProducts(res.data);
    } catch (error) {
      console.log('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [cat]);

  console.log('products', products);

  return (
    <div className="flex justify-center items-center mb-40">
      <div className="lg:w-400">
        <h2 className="font-extrabold text-3xl flex justify-center my-10">Products</h2>
        <div className="mx-4 grid grid-cols-2 lg:grid-cols-5 gap-10">
          {products.map((item: ProductType) => (

            <Link key={item._id} href={`product/${item._id}`}>
              <Card
                className="cursor-pointer justify-center"
              // onClick={() => addToCart({
              //   id: item._id,
              //   name: item.name,
              //   price: item.price,
              //   qty: 1, // initial quantity
              //   image: item.image,
              // })}
              >
                <CardHeader>
                  <div className='w-full h-56 border p-4 rounded-xl'>
                    <img className="w-full h-full object-cover mb-2 rounded-md" src={item.image} />
                  </div>
                </CardHeader>
                <CardContent className='space-y-2'>
                  <h2 className="font-medium text-neutral-800">{item.name}</h2>
                  <p className="text-gray-400 text-[12px] line-clamp-2">{item.description}</p>
                  <h3 className="font-bold">{item.price}$</h3>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
