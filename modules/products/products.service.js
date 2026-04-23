import { Product } from "../../models/product.model.js";

export const productService = {
  getProducts: async () => {
    return await Product.find().populate("createdBy", "name");
  },
  addProduct: async (data, userId) => {
    return await Product.create({
      ...data,
      createdBy: userId,
    });
  },
};
