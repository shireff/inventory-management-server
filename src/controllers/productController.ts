import { Request, RequestHandler, Response } from "express";
import mongoose from "mongoose";
import { Products } from "../models/Products";
import { imageFor, withProductImage } from "../utils/productImage";

export const getProducts: RequestHandler = async (req, res): Promise<void> => {
  try {
    const search = req.query.search?.toString();
    const products = await Products.find({
      name: { $regex: search || "", $options: "i" },
    }).sort({ productId: 1 });

    if (products.length === 0) {
      res.status(404).json({ error: "No products found" });
      return;
    }

    res
      .status(200)
      .json(products.map((product) => withProductImage(product.toObject())));
  } catch (error) {
    console.log("Error From Get Products controller", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const createProduct: RequestHandler = async (
  req,
  res
): Promise<void> => {
  try {
    const { productId, name, price, rating, stockQuantity, image } = req.body;
    const missingFields = [];
    if (!name) missingFields.push("Product name");
    if (typeof price !== "number") missingFields.push("Product price");
    if (typeof stockQuantity !== "number") missingFields.push("Stock quantity");

    if (missingFields.length > 0) {
      res
        .status(400)
        .json({ error: `Missing fields: ${missingFields.join(", ")}` });
      return;
    }

    // The schema keys documents by a string _id, so a product created through
    // the API gets its id here instead of requiring the caller to invent one.
    const id = productId || new mongoose.Types.ObjectId().toString();

    const newProduct = new Products({
      _id: id,
      productId: id,
      name,
      price,
      rating,
      stockQuantity,
      image: image || imageFor(name),
    });

    await newProduct.save();

    res.status(201).json(newProduct);
  } catch (error) {
    console.log("Error From Create Product controller", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
