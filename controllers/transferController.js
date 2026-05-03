const mongoose = require('mongoose')
const Account = require("../model/account")
const Transaction = require('../controllers/transactionController')
const { nameEnquiry, transferFunds } = require("../adapters/nibbsByPhoenixAdapter");

/**
 * Transfer funds controller
 * - Validates balance
 * - Performs NIBSS transfer
 * - Updates local accounts and logs transaction atomically
 */
const transfer = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const userId = req.user.id;
    const { to, amount } = req.body;
    const amt = Number(amount);

    if (!to || !amt) {
      return res
        .status(400)
        .json({ status: "error", message: "Missing 'to' or 'amount' field" });
    }

    //  Get sender account
    const senderAccount = await Account.findOne({ user: userId }).session(session);
    if (!senderAccount) throw new Error("Sender account not found");

    //  Validate balance
    if (senderAccount.balance < amt) {
      return res.status(400).json({
        status: "error",
        message: "Insufficient balance",
      });
    }

    // Verify destination account via NIBSS
    const enquiry = await nameEnquiry(to);
    if (!enquiry || enquiry.status?.toLowerCase() !== "success") {
      throw new Error("Invalid destination account");
    }
    const accountName = enquiry.accountName || enquiry.name;

    // Initiate NIBSS transfer
    const transferResponse = await transferFunds({
      from: senderAccount.accountNumber,
      to,
      amount: amt,
    });

    const txStatus = transferResponse.status?.toLowerCase() ?? "pending";

    if (txStatus !== "success") {
      throw new Error("Transfer failed on NIBSS");
    }

    // Log transaction first (in case of rollback)
    const transaction = await Transaction.create(
      [
        {
          user: userId,
          fromAccount: senderAccount.accountNumber,
          toAccount: to,
          amount: amt,
          type: "debit",
          status: "success",
          reference: transferResponse.reference || `TX${Date.now()}`,
        },
      ],
      { session }
    );

    // Deduct sender’s balance locally
    senderAccount.balance -= amt;
    await senderAccount.save({ session });

    // Commit transaction
    await session.commitTransaction();

    return res.status(200).json({
      status: "success",
      message: "Transfer successful",
      data: {
        reference: transaction[0].reference,
        to,
        accountName,
        amount: amt,
      },
    });
  } catch (error) {
    await session.abortTransaction();
    return res.status(500).json({
      status: "error",
      message: error.message || "Transfer failed",
    });
  } finally {
    session.endSession();
  }
};


module.exports = { transfer };
