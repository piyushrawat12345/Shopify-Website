
import mongoose from "mongoose";
import Product from "../models/Product.js";

// CREATE PRODUCT
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      price,
      salePrice,
      currency,
      image,
      status,
    } = req.body;

    // Validation
    if (!name || price === undefined || price === null || price === "") {
      return res.status(400).json({
        message: "Name and price are required",
      });
    }

    const productPrice = Number(price);
    const productSalePrice =
      salePrice !== undefined && salePrice !== ""
        ? Number(salePrice)
        : 0;

    if (!Number.isFinite(productPrice) || productPrice < 0) {
      return res.status(400).json({
        message: "Please enter a valid price",
      });
    }

    if (
      !Number.isFinite(productSalePrice) ||
      productSalePrice < 0
    ) {
      return res.status(400).json({
        message: "Please enter a valid sale price",
      });
    }

    const product = await Product.create({
      name,
      price: productPrice,
      salePrice: productSalePrice,
      currency: currency || "INR",
      image: image || null,
      status: status || "Available",
    });

    return res.status(201).json({
      message: "Product created successfully",
      product,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to create product",
      error: error.message,
    });
  }
};


// GET ALL PRODUCTS
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();

    return res.status(200).json({
      success: true,
      products: products,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET PRODUCT BY ID
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.status(200).json({
      message: "Product retrieved successfully",
      product,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to fetch product",
      error: error.message,
    });
  }
};


// UPDATE PRODUCT
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    const updates = { ...req.body };

    if (updates.price !== undefined) {
      updates.price = Number(updates.price);

      if (!Number.isFinite(updates.price) || updates.price < 0) {
        return res.status(400).json({
          message: "Please enter a valid price",
        });
      }
    }

    if (updates.salePrice !== undefined) {
      updates.salePrice = Number(updates.salePrice);

      if (
        !Number.isFinite(updates.salePrice) ||
        updates.salePrice < 0
      ) {
        return res.status(400).json({
          message: "Please enter a valid sale price",
        });
      }
    }

    const allowedFields = [
      "name",
      "price",
      "salePrice",
      "currency",
      "image",
      "status",
    ];

    const filteredUpdates = {};

    for (const field of allowedFields) {
      if (updates[field] !== undefined) {
        filteredUpdates[field] = updates[field];
      }
    }

    const product = await Product.findByIdAndUpdate(
      id,
      { $set: filteredUpdates },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.status(200).json({
      message: "Product updated successfully",
      product,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to update product",
      error: error.message,
    });
  }
};


// DELETE PRODUCT
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.status(200).json({
      message: "Product deleted successfully",
      product,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to delete product",
      error: error.message,
    });
  }
};
