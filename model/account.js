const mongoose = require("mongoose");

const accountSchema = new mongoose.Schema(
  {
    fintechId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Fintech",
      required: true,
    },
    name: {
      type: String,
      trim: true,
    },
    kycType: {
      type: String,
      enum: ["BVN", "NIN"],
      required: true,
    },
    kycID: {
      type: String,
      required: true,
    },
    dob: {
      type: String,
      required: true,
    },
    accountNumber: {
      type: String,
      unique: true,
      required: true,
    },
    bankCode: String,
    bankName: String,
    balance: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Account", accountSchema);
