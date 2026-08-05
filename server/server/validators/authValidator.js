import { body } from "express-validator";

export const registerValidation = [
  body("name").notEmpty().withMessage("Name is required"),

  body("email").isEmail().withMessage("Invalid Email"),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password should be minimum 6 characters"),

  body("role")
    .optional()
    .isIn(["buyer", "supplier"])
    .withMessage("Invalid Role"),
];

export const loginValidation = [
  body("email").isEmail().withMessage("Invalid Email"),

  body("password").notEmpty().withMessage("Password is required"),
];
