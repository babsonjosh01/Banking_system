// const axios = require('axios')

// require('dotenv').config();

// const BASE_URL = 'https://nibssbyphoenix.onrender.com/';


// // 🔐 1. Get Token
// export const getNibssToken = async () => {
//   try {
//     const res = await axios.post(`${BASE_URL}/auth/token`, {
//       apiKey: process.env.API_KEY,
//       apiSecret: process.env.API_SECRET
//     });

//     return res.data?.access_token;
//   } catch (err) {
//     throw new Error("Failed to authenticate with NIBSS");
//   }
// };

// // 🎲 2. Generate BVN
// export const generateBVN = () => {
//   return Math.floor(10000000000 + Math.random() * 90000000000).toString();
// };

// // 🆔 3. Create BVN
// export const createBVN = async (data) => {
//   try {
//     const bvn = generateBVN();

//     await axios.post(`${BASE_URL}/api/insertBvn`, {
//       bvn,
//       ...data
//     });

//     return bvn;
//   } catch (err) {
//     throw new Error("BVN creation failed");
//   }
// };

// // 🏦 4. Create Account
// export const createNibssAccount = async ({ bvn, dob }) => {
//   try {
//     const token = await getNibssToken();

//     const res = await axios.post(
//       `${BASE_URL}/api/account/create`,
//       {
//         kycType: "BVN",
//         kycID: bvn,
//         dob
//       },
//       {
//         headers: {
//           Authorization: `Bearer ${token}`
//         }
//       }
//     );

//     return res.data;
//   } catch (err) {
//     throw new Error("Account creation failed");
//   }
// };

// export const nameEnquiry = async (accountNumber) => {
//   const token = await getNibssToken();

//   const res = await axios.get(
//     `${BASE_URL}/api/account/name-enquiry/${accountNumber}`,
//     {
//       headers: {
//         Authorization: `Bearer ${token}`
//       }
//     }
//   );

//   return res.data;
// };

// // 💸 Transfer
// export const transferFunds = async (payload) => {
//   const token = await getNibssToken();

//   const res = await axios.post(
//     `${BASE_URL}/api/transfer`,
//     payload,
//     {
//       headers: {
//         Authorization: `Bearer ${token}`
//       }
//     }
//   );

//   return res.data;
// }; 

const axios = require("axios");
require("dotenv").config();

const BASE_URL = "[nibssbyphoenix.onrender.com](https://nibssbyphoenix.onrender.com)";

//  Authenticate with NIBSS to get access token
const getNibssToken = async () => {
  try {
    const res = await axios.post(`${BASE_URL}/auth/token`, {
      apiKey: process.env.API_KEY,
      apiSecret: process.env.API_SECRET,
    });

    return res.data?.access_token;
  } catch (err) {
    console.error("NIBSS Token Error →", err.response?.data || err.message);
    throw new Error("Failed to authenticate with NIBSS");
  }
};


const generateBVN = () => {
  return Math.floor(10000000000 + Math.random() * 90000000000).toString();
};

//  Create BVN on NIBSS
const createBVN = async (data) => {
  try {
    const bvn = generateBVN();

    const res = await axios.post(`${BASE_URL}/api/insertBvn`, {
      bvn,
      ...data,
    });

    if (!res.data) throw new Error("BVN creation returned no data");
    return bvn;
  } catch (err) {
    console.error("Create BVN Error →", err.response?.data || err.message);
    throw new Error("BVN creation failed");
  }
};

//Customer Account on NIBSS
const createNibssAccount = async ({ bvn, dob }) => {
  try {
    const token = await getNibssToken();

    const res = await axios.post(
      `${BASE_URL}/api/account/create`,
      {
        kycType: "BVN",
        kycID: bvn,
        dob,
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    if (!res.data)
      throw new Error("Account creation failed: No data in response.");

    return res.data;
  } catch (err) {
    console.error("Create Account Error →", err.response?.data || err.message);
    throw new Error("Account creation failed");
  }
};

// Account Name Enquiry
const nameEnquiry = async (accountNumber) => {
  try {
    const token = await getNibssToken();

    const res = await axios.get(
      `${BASE_URL}/api/account/name-enquiry/${accountNumber}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    return res.data;
  } catch (err) {
    console.error("Name Enquiry Error →", err.response?.data || err.message);
    throw new Error("Name enquiry failed");
  }
};

// Transfer Funds
const transferFunds = async (payload) => {
  try {
    const token = await getNibssToken();

    const res = await axios.post(`${BASE_URL}/api/transfer`, payload, {
      headers: { Authorization: `Bearer ${token}` },
    });

    return res.data;
  } catch (err) {
    console.error("Transfer Funds Error →", err.response?.data || err.message);
    throw new Error("Funds transfer failed");
  }
};

module.exports = {
  getNibssToken,
  generateBVN,
  createBVN,
  createNibssAccount,
  nameEnquiry,
  transferFunds,
};
