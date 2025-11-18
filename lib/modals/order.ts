import { model, models, Schema } from "mongoose";

const OrderSchema = new Schema({
    userInformation: {
        name: { type: String, required: true },
        phone: { type: String, required: true },
        address: { type: String, required: true },
        city: { type: String, required: true },
        state: { type: String, required: true },
        code: { type: String, required: true },
    },
    cartItems: [
        {
            id: { type: String, required: true },
            name: { type: String, required: true },
            price: { type: Number, required: true },
            qty: { type: Number, required: true },
            image: { type: String, required: true },
        }
    ]
},
    {
        timestamps: true
    }

)

const Order = models.Order || model("Order", OrderSchema)

export default Order