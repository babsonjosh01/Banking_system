const Account = require('../model/account')
const apiClient = require('../adapters/nibbsByPhoenixAdapter')
const axios = require('axios')





module.exports = {
  // 🔹 Create Account via NIBSS
  createAccount: async (req, res) => {
    try {
      const { kycType, kycID, dob } = req.body;
      if (!kycType || !kycID || !dob) {
        return res.status(400).json({
          message: "Missing required fields: kycType, kycID, dob",
        });
      }

      // Ensure Bearer token exists
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
          message: "Bearer token missing or invalid",
        });
      }

      const token = authHeader.split(" ")[1];

      // Call external NIBSS API
      const response = await apiClient.post(
        "/api/account/create",
        { kycType, kycID, dob },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Optionally save locally for record tracking
      const newAccount = await Account.create({
        fintechId: req.user?.id || null, // if using protect() middleware
        name: response.data?.accountName || "Unnamed Account",
        kycType,
        kycID,
        dob,
        accountNumber: response.data?.accountNumber,
        bankCode: response.data?.bankCode,
        bankName: response.data?.bankName,
      });

      return res.status(201).json({
        message: "Account created successfully via NIBSS by Phoenix",
        external: response.data,
        local: newAccount,
      });
    } catch (error) {
      console.error("Create Account Error → ", error.response?.data || error.message);
      return res.status(error.response?.status || 500).json({
        message: "Account creation failed",
        details: error.response?.data || error.message,
      });
    }
  },

  // Get all accounts
  getAccounts: async (req, res) => {
    try {
      const accounts = await Account.find();
      res.status(200).json({ count: accounts.length, data: accounts });
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch accounts", error: err.message });
    }
  },

  //  Get single account by ID or number
  getAccount: async (req, res) => {
    try {
      const { id } = req.params;
      const account = await Account.findById(id);
      if (!account)
        return res.status(404).json({ message: "Account not found" });
      res.status(200).json(account);
    } catch (err) {
      res.status(500).json({ message: "Failed to retrieve account", error: err.message });
    }
  },

  // Name enquiry
  nameEnquiry: async (req, res) => {
    try {
      const { number } = req.params;
      const account = await Account.findOne({ accountNumber: number });
      if (!account)
        return res.status(404).json({ message: "Account not found" });
      res
        .status(200)
        .json({ name: account.name, accountNumber: number });
    } catch (err) {
      res.status(500).json({ message: "Name enquiry failed", error: err.message });
    }
  },

  //  Get balance
  getBalance: async (req, res) => {
    try {
      const { number } = req.params;
      const account = await Account.findOne({ accountNumber: number });
      if (!account)
        return res.status(404).json({ message: "Account not found" });
      res.status(200).json({
        accountNumber: number,
        balance: account.balance,
      });
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch balance", error: err.message });
    }
  },
};

 


