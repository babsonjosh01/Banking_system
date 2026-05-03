require('dotenv').config();

const express = require('express')
const { errorHandler } = require("./middlewares/errorMiddleware");
const cors = require('cors')
const app = express()

const connectDB = require('./config/database')
const accountRoutes = require('./routes/accountRoute')
const transferRoutes = require('./routes/transferRoute')
const transactionRoutes = require('./routes/transactionRoute')
const nibbsByPhoenixRoutes = require('./routes/nibbsByPhoenixRoute')
const validationRoutes = require('./routes/validationRoutes')
app.use(cors())
app.use(express.json())



app.use("/api/", nibbsByPhoenixRoutes)
app.use("/api/account", accountRoutes);
app.use("/api/transaction", transactionRoutes);
app.use("/api/transfer", transferRoutes); // TSQ checks, transfers, etc.
app.use("/api", validationRoutes); // BVN/NIN validation
app.use((req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
});
app.use(errorHandler);


connectDB()



app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});