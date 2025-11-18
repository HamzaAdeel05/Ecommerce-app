import { model, models, Schema } from "mongoose";


const ProductSchema = new Schema(
    {
        name: { type: String, required: true, },
        description: { type: String, required: false, },
        image: { type: String, required: true, },
        price: { type: Number, required: true, },
        category: { type: Schema.Types.ObjectId, ref: "Category" }
    },
    {
        timestamps: true
    }
)
const Product = models.Product || model("Product", ProductSchema)

export default Product;