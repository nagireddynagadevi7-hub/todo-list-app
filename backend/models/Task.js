const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({

    title:{
        type:String,
        required:true
    },

    completed:{
        type:Boolean,
        default:false
    },

    dueDate:{
        type:String,
        default:""
    },

    dueTime:{
        type:String,
        default:""
    },

    priority:{
        type:String,
        enum:["High","Medium","Low"],
        default:"Medium"
    }

});

module.exports = mongoose.model("Task",taskSchema);