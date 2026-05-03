const nibbsByPhoenixAdapter = require('../adapters/nibbsByPhoenixAdapter')



const {
  createBVN,
  createNibssAccount,
  nameEnquiry,
  transferFunds,
  getNibssToken,
} = require("../adapters/nibbsByPhoenixAdapter");
const Account = require("../model/account");
const User = require("../model/userModel");

/**
 * NIBSS by Phoenix Controller
 * Handles all external interactions + local record persistence
 */
module.exports = {
  // 🔹 Create BVN
  async createBvn(req, res) {
    try {
      const { firstName, lastName, dob, phone } = req.body;

      if (!firstName || !lastName || !dob || !phone) {
        return res
          .status(400)
          .json({ message: "Missing required fields: firstName, lastName, dob, phone" });
      }

      const bvn = await createBVN({ firstName, lastName, dob, phone });

      return res.status(201).json({
        message: "BVN created successfully via NIBSS",
        data: { bvn, firstName, lastName, dob, phone },
      });
    } catch (error) {
      console.error("BVN Creation Error →", error.message);
      res.status(500).json({ message: error.message });
    }
  },
   onboard : async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = new Account({ name, email });
    await user.save();
    res.status(201).json({ message: "Fintech onboarded successfully", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
  },

  //  Create NIBSS Account (BVN-based)
  async createNibssAccount(req, res) {
    try {
      const { bvn, dob } = req.body;
      if (!bvn || !dob) {
        return res
          .status(400)
          .json({ message: "Missing required fields: bvn, dob" });
      }

      const response = await createNibssAccount({ bvn, dob });

      // Optionally store locally
      const account = await Account.create({
        fintechId: req.user?.id || null,
        kycType: "BVN",
        kycID: bvn,
        dob,
        accountNumber: response?.accountNumber || "N/A",
        bankCode: response?.bankCode,
        bankName: response?.bankName,
        balance: response?.balance || 0,
      });

      res.status(201).json({
        message: "Account created successfully",
        external: response,
        local: account,
      });
    } catch (error) {
      console.error("Create Account Error →", error.message);
      res.status(500).json({ message: "Account creation failed", error: error.message });
    }
  },

  //  Account Name Enquiry
  async nameEnquiry(req, res) {
    try {
      const { accountNumber } = req.params;
      if (!accountNumber)
        return res.status(400).json({ message: "Account number required" });

      const result = await nameEnquiry(accountNumber);
      res.status(200).json({
        message: "Name enquiry successful",
        data: result,
      });
    } catch (error) {
      console.error("Name Enquiry Error →", error.message);
      res.status(500).json({
        message: "Name enquiry failed",
        error: error.message,
      });
    }
  },

  //  Transfer Funds
  async transferFunds(req, res) {
    try {
      const { from, to, amount } = req.body;
      if (!from || !to || !amount)
        return res
          .status(400)
          .json({ message: "Missing required fields: from, to, amount" });

      const response = await transferFunds({ from, to, amount });
      res.status(201).json({
        message: "Transfer successful",
        data: response,
      });
    } catch (error) {
      console.error("Transfer Error →", error.message);
      res.status(500).json({
        message: "Transfer failed",
        error: error.message,
      });
    }
  },

  //  Validate NIBSS Token (utility)
  async getToken(req, res) {
    try {
      const token = await getNibssToken();
      res.status(200).json({ message: "Token retrieved", token });
    } catch (error) {
      console.error("Token Retrieval Error →", error.message);
      res.status(500).json({
        message: "Failed to get NIBSS token",
        error: error.message,
      });
    }
  },
};
