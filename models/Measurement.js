import mongoose from "mongoose";

const measurementSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    month: {
      type: Date,
      required: true,
      index: true,
    },
    weight: Number,
    chest: Number,
    waist: Number,
    arm: Number, // combined biceps + triceps as a single "arm" measurement
    thighs: Number,
    calves: Number,
    shoulders: Number,
    forearms: Number,
    neck: Number,
    hips: Number,
    height: Number,
  },
  { timestamps: true }
);

const Measurement = mongoose.model("Measurement", measurementSchema);

export default Measurement;
