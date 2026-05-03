exports.validateVerification = (
  req,
  res,
  next
) => {
  const { type, number } = req.body;

  if (!type || !number) {
    return res.status(400).json({
      message:
        "type and number are required"
    });
  }

  if (
    type !== "BVN" &&
    type !== "NIN"
  ) {
    return res.status(400).json({
      message:
        "type must be BVN or NIN"
    });
  }

  if (!/^[0-9]+$/.test(number)) {
    return res.status(400).json({
      message:
        "number must contain digits only"
    });
  }

  if (number.length !== 11) {
    return res.status(400).json({
      message:
        `${type} must be 11 digits`
    });
  }

  next();
};