import mongoose from "mongoose";

/* 🔹 Sub Schemas */

const noteSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
  },
  { timestamps: true }
);

const paymentSchema = new mongoose.Schema(
  {
    amount: { type: Number, required: true },
  },
  { timestamps: true }
);

const callSchema = new mongoose.Schema(
  {
    duration: { type: Number, default: 0 },
  },
  { timestamps: true }
);

/* 🔹 Main Lead Schema */

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String },

    course: { type: String, default: "N/A" },
    location: { type: String, default: "N/A" },

    status: {
      type: String,
      enum: ["new", "interested", "follow-up", "closed"],
      default: "new",
    },

    source: { type: String },

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    notes: [noteSchema],
    payments: [paymentSchema],
    calls: [callSchema],
  },
  { timestamps: true }
);

/* 🔥 SAFE EXPORT (avoid overwrite error) */
const Lead = mongoose.models.Lead || mongoose.model("Lead", leadSchema);

export default Lead;