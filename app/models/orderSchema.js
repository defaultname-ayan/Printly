import mongoose from "mongoose"

const Order = new mongoose.Schema({
    pdf_color:{
        type: Boolean,
        required: true
    },
    pdf_pages:{
        type: Number,
        required : true
    },
    payment:{
        amount:{
            type:Number,
            required:true
        }

    }
})