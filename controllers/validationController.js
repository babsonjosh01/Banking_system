
module.exports = {

   validateBvn : (req, res) => {
  const { bvn } = req.body;
  if (/^\d{11}$/.test(bvn))
    return res.status(200).json({ valid: true, message: "Valid BVN" });
  res.status(400).json({ valid: false, message: "Invalid BVN" });
},

 validateNin : (req, res) => {
  const { nin } = req.body;
  if (/^\d{11}$/.test(nin))
    return res.status(200).json({ valid: true, message: "Valid NIN" });
  res.status(400).json({ valid: false, message: "Invalid NIN" });
}

}

