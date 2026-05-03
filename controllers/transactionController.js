
const Account = require("../model/account");
const Transaction = require("../model/transactionModel");

module.exports = {
  // Local Transfer
  async transfer(req, res) {
    try {
      const { from, to, amount } = req.body;

      if (!from || !to || !amount)
        return res
          .status(400)
          .json({ message: "Missing required fields: from, to, amount" });

      const sender = await Account.findOne({ accountNumber: from });
      const receiver = await Account.findOne({ accountNumber: to });

      if (!sender || !receiver)
        return res.status(404).json({ message: "One or both accounts not found" });

      const amt = Number(amount);
      if (sender.balance < amt)
        return res.status(400).json({ message: "Insufficient funds" });

      // Perform transfer
      sender.balance -= amt;
      receiver.balance += amt;

      await sender.save();
      await receiver.save();

      // Record transaction
      const txRef = `TX${Date.now()}`;
      const transaction = await Transaction.create({
        user: req.user?.id || null,
        fromAccount: from,
        toAccount: to,
        amount: amt,
        type: "debit",
        status: "success",
        reference: txRef,
      });

      res.status(200).json({
        message: "Transfer successful",
        transaction: {
          reference: txRef,
          from,
          to,
          amount: amt,
          status: "success",
        },
      });
    } catch (error) {
      res.status(500).json({
        message: "Transfer failed",
        error: error.message,
      });
    }
  },

  // Transaction Status (mock/local)
  async getTransactionStatus(req, res) {
    try {
      const { id } = req.params;

      const transaction =
        (await Transaction.findOne({ reference: id })) ||
        (await Transaction.findById(id));

      if (!transaction)
        return res
          .status(404)
          .json({ message: "Transaction not found", reference: id });

      res.status(200).json({
        reference: transaction.reference,
        status: transaction.status,
        amount: transaction.amount,
        from: transaction.fromAccount,
        to: transaction.toAccount,
        createdAt: transaction.createdAt,
      });
    } catch (error) {
      res.status(500).json({
        message: "Failed to fetch transaction status",
        error: error.message,
      });
    }
  },
};
