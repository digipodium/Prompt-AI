const mongoose = require('mongoose');

const userSchema =new mongoose.Schema({
    Firstname:{
          type:String,
          required :true
    },
    Lastname:{
          type:String,
          required :true
    },
    email:{
         type: String,
         required:true
    },
    password:{
         type: String,
         required:true
    },

    //---PROGRESS TRACKING FIRLD----//
    currentLevel:{
       type: Number,
       default: 1,
       min:1,
       max:12

    },
      completedLevels:{
            type:[Number], // Array of level numbers that user has completed
            default:[]
      },

    // every level record check krne ke liye
    levelHistory:[{
      
            levelId:Number,
            score:Number,
            completedAt:{ type:Date, default:Date.now}
       }
      ],
      createdAt: { type: Date, default: Date.now }

    

    
},

   {timestamps:true} 
);

module.exports= mongoose.model("User",userSchema);
