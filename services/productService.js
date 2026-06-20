const { ObjectId } = require('mongodb');
const { connectDB, getCollection } = require('../config/db');
const productModel = require('../models/productModel');

const createProduct = async ({ name, description, price }) => {
  await connectDB();
  const products = getCollection(productModel.collectionName);
  const newProduct = {
    name,
    description,
    price,
    createdAt: new Date(),
  };
  const result = await products.insertOne(newProduct);
  return { id: result.insertedId.toString(), ...newProduct };
};

const getAllProducts = async () => {
  await connectDB();
  const products = getCollection(productModel.collectionName);
  const result = await products.find({}).toArray();
  return result.map((product) => ({
    id: product._id.toString(),
    name: product.name,
    description: product.description,
    price: product.price,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  }));
};

const updateProduct = async (id, updates) => {
  await connectDB();
  const products = getCollection(productModel.collectionName);
  const objectId = new ObjectId(id);
  const updateData = {
    ...updates,
    updatedAt: new Date(),
  };
  const result = await products.findOneAndUpdate(
    { _id: objectId },
    { $set: updateData },
    { returnDocument: 'after' }
  );
  if (!result.value) {
    return null;
  }
  return {
    id: result.value._id.toString(),
    name: result.value.name,
    description: result.value.description,
    price: result.value.price,
    createdAt: result.value.createdAt,
    updatedAt: result.value.updatedAt,
  };
};

const deleteProduct = async (id) => {
  await connectDB();
  const products = getCollection(productModel.collectionName);
  const objectId = new ObjectId(id);
  const result = await products.deleteOne({ _id: objectId });
  return result.deletedCount === 1;
};

module.exports = {
  createProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
};
