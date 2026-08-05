import { body, validationResult } from "express-validator";

export const inquiryValidation = [
  body("product").notEmpty().withMessage("Product is required"),

  body("message").notEmpty().withMessage("Message is required"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    next();
  },
];
