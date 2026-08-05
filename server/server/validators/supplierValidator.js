import { body, validationResult } from "express-validator";

export const supplierValidation = [
  body("companyName").trim().notEmpty().withMessage("Company name is required"),

  body("gstNumber").trim().notEmpty().withMessage("GST Number is required"),

  body("email").trim().isEmail().withMessage("Valid email is required"),

  body("phone")
    .customSanitizer((value) => String(value || "").replace(/\D/g, ""))
    .isLength({ min: 10, max: 10 })
    .withMessage("Phone number must be 10 digits"),

  body("address").trim().notEmpty().withMessage("Address is required"),

  body("website")
    .optional({ checkFalsy: true })
    .customSanitizer((value) =>
      value && !value.includes("://") ? `https://${value}` : value,
    )
    .isURL()
    .withMessage("Valid website URL is required"),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is required")
    .isLength({ max: 500 })
    .withMessage("Description cannot exceed 500 characters"),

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
