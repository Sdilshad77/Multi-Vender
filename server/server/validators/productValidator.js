import { body } from "express-validator";

export const productValidation = [
  body("productName")
    .notEmpty()
    .withMessage("Product Name is required"),

  body("category")
    .notEmpty()
    .withMessage("Category is required"),

  body("brand")
    .notEmpty()
    .withMessage("Brand is required"),

  body("price")
    .isNumeric()
    .withMessage("Price must be a number"),

  body("moq")
    .isNumeric()
    .withMessage("MOQ must be a number"),

  body("unit")
    .notEmpty()
    .withMessage("Unit is required"),

  body("description")
    .notEmpty()
    .withMessage("Description is required"),

  body("stock")
    .isNumeric()
    .withMessage("Stock must be a number"),
];