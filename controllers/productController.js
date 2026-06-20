const productService = require('../services/productService');

const createProduct = async (req, res, next) => {
  try {
    const { name, description, price } = req.body;
    if (!name || !description || price === undefined) {
      return res.status(400).json({ error: 'Name, description, and price are required.' });
    }

    const newProduct = await productService.createProduct({ name, description, price });
    return res.status(201).json(newProduct);
  } catch (error) {
    return next(error);
  }
};

const getAllProducts = async (req, res, next) => {
  try {
    const products = await productService.getAllProducts();
    return res.status(200).json(products);
  } catch (error) {
    return next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { name, description, price } = req.body;

    if (!name && !description && price === undefined) {
      return res.status(400).json({ error: 'At least one field (name, description, or price) must be provided.' });
    }

    const updatedProduct = await productService.updateProduct(id, { name, description, price });
    if (!updatedProduct) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    return res.status(200).json(updatedProduct);
  } catch (error) {
    return next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const id = req.params.id;
    const deleted = await productService.deleteProduct(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
};
