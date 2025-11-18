import { model, models, Schema } from "mongoose";


const CategorySchema = new Schema (
    {
        title:{type:String , required:true , unique:true},
        description:{type:String , required:true , },
        image:{type:String,required:true}
        
    },
    {
        timestamps:true,
    }
);

const Category = models.Category || model("Category" , CategorySchema);

export default Category;