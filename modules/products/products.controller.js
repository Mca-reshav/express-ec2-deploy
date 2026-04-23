import { productService } from "./products.service.js";

export const getProducts = async (req, res) => {
  const data = await productService.getProducts();
  res.json(data);
};

export const addProduct = async (req, res) => {
  const data = await productService.addProduct(req.body, req.user.id);
  res.status(201).json(data);
};
