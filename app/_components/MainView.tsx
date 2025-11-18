"use client"
import { useEffect, useState } from "react"
import Cart from "./Cart"
import Category from "./Category"
import Delivery from "./Delivery"
import ItemsSale from "./ItemsSale"
import Navigation from "./Navigation" 
import Products from "./Products" 
import axios from "axios"
import { ENDPOINT_URL } from "@/lib/modals/endpoint-url" 



const MainView = () => {
    const [selectedCat, setSelectedCat] = useState<string>('')
    
    // useEffect(()=> {
    //     const data = getCategoryAction()
    // console.log('data', data);

    // }, [])

    const fetchProducts = async () => {

    // setIsLoading(true);
    try {
      
      const res = await axios.get(`${ENDPOINT_URL}/product?category=${selectedCat}`);
      console.log('product reap', res.data);
      
    //   setProducts(res.data);
    console.log('res', res);
    
    } catch (error) {
      console.log('Error:', error);
    } finally {
    //   setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);
    
    console.log('selectedCat', selectedCat);
    
    return (
        <div className="bg-neutral-100 min-h-screen">
            <div className="fixed lg:w-full ">
                <Navigation />
            </div>
            <div className="pt-20">
            <Delivery />
                <div className="flex justify-center items-center flex-col">
                    <Category setSelectedCat={setSelectedCat} selectedCat={selectedCat} />
                    <Products selectedCat={selectedCat} />
                </div>
                <ItemsSale />
                <div className="fixed bottom-10 right-5">
                    <Cart />
                </div>
            </div>
        </div>
    )
}

export default MainView