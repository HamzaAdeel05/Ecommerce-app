import connect from "@/lib/db";
import Category from "@/lib/modals/category";
import Product from "@/lib/modals/product";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export const GET = async (request: Request) => {
  try {
    await connect();
    
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get("category");
    const productId = searchParams.get("productId");
    const searchName = searchParams.get("search"); // Optional: search by name
    
    // If searching for a specific product by ID
    if (productId) {
      if (!mongoose.Types.ObjectId.isValid(productId)) {
        return NextResponse.json(
          { message: "Invalid product ID format" },
          { status: 400 }
        );
      }
      
      const product = await Product.findById(productId).populate('category', 'name description');
      
      if (!product) {
        return NextResponse.json(
          { message: "Product not found" },
          { status: 404 }
        );
      }
      
      return NextResponse.json(product, { status: 200 });
    }
    
    // Build filter object for multiple products
    const filter: any = {};
    
    // Filter by category
    if (categoryId) {
      if (!mongoose.Types.ObjectId.isValid(categoryId)) {
        return NextResponse.json(
          { message: "Invalid category ID format" },
          { status: 400 }
        );
      }
      
      const categoryExists = await Category.findById(categoryId);
      if (!categoryExists) {
        return NextResponse.json(
          { message: "Category not found" },
          { status: 404 }
        );
      }
      
      filter.category = categoryId;
    }
    
    // Filter by name (partial match, case-insensitive)
    if (searchName) {
      filter.name = { $regex: searchName, $options: 'i' };
    }
    
    // Fetch products with filters
    const products = await Product.find(filter).populate('category', 'name description');
    
    return NextResponse.json(products, { status: 200 });
  } catch (error: any) {
    console.error("Error in fetching products:", error);
    return NextResponse.json(
      { message: "Error in fetching products", error: error.message },
      { status: 500 }
    );
  }
};
