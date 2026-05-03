const mongoose = require('mongoose')

const userSchema = new mongoose.Schema(
  {
   firstName: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
    },
    phone: {
      type: String,
    },
    role: {
      type: String,
      enum: ["customer", "fintech", "admin"],
      default: "customer",
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    kyc: {
      kycType: { type: String, enum: ["BVN", "NIN"], default: null },
      kycID: { type: String },
      dob: { type: String },
    },
  },
  {
    timestamps: true,
  }
);
/**
 * Encrypt password before saving
 */
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});
/**
 * Method to compare entered password and hashed password
 */
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};










module.exports = mongoose.model('User', userSchema)