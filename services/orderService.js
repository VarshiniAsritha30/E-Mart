const { ObjectId } = require('mongodb');
const { connectDB, getCollection } = require('../config/db');
const orderModel = require('../models/orderModel');

const createOrder = async ({ userId, productIds, total }) => {
  await connectDB();
  const orders = getCollection(orderModel.collectionName);
  const newOrder = {
    userId,
    productIds,
    total,
    status: 'pending',
    createdAt: new Date(),
  };
  const result = await orders.insertOne(newOrder);
  return { id: result.insertedId.toString(), ...newOrder };
};

const getAllOrders = async () => {
  await connectDB();
  const orders = getCollection(orderModel.collectionName);
  const result = await orders.find({}).toArray();
  return result.map((order) => ({
    id: order._id.toString(),
    userId: order.userId,
    productIds: order.productIds,
    total: order.total,
    status: order.status,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
  }));
};

const updateOrder = async (id, updates) => {
  await connectDB();
  const orders = getCollection(orderModel.collectionName);
  const objectId = new ObjectId(id);
  const updateData = {
    ...updates,
    updatedAt: new Date(),
  };
  const result = await orders.findOneAndUpdate(
    { _id: objectId },
    { $set: updateData },
    { returnDocument: 'after' }
  );
  if (!result.value) {
    return null;
  }
  return {
    id: result.value._id.toString(),
    userId: result.value.userId,
    productIds: result.value.productIds,
    total: result.value.total,
    status: result.value.status,
    createdAt: result.value.createdAt,
    updatedAt: result.value.updatedAt,
  };
};

const deleteOrder = async (id) => {
  await connectDB();
  const orders = getCollection(orderModel.collectionName);
  const objectId = new ObjectId(id);
  const result = await orders.deleteOne({ _id: objectId });
  return result.deletedCount === 1;
};

module.exports = {
  createOrder,
  getAllOrders,
  updateOrder,
  deleteOrder,
};
