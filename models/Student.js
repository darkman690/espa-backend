const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    phone: { 
      type: String, 
      required: true, 
      unique: true,      // 🚀 Phone must be unique
      trim: true 
    },

    email: { 
      type: String, 
      required: true, 
      unique: true,      // 🚀 Email must be unique
      lowercase: true,
      trim: true
    },

    qualification: { type: String },

    parent: { type: String },

    parentName: { type: String },

    status: { 
      type: String, 
      enum: ["active", "inactive"], 
      default: "active"   // 🚀 Default active
    },

    batch: { type: String },

    schoolName: { type: String }
  },
  { timestamps: true }
);

// Fix for unique index warning
studentSchema.index({ phone: 1 }, { unique: true });
studentSchema.index({ email: 1 }, { unique: true });

module.exports = mongoose.model("Student", studentSchema);
