const { ObjectId } = require('mongodb');
const { connectDB, getCollection } = require('../config/db');
const userModel = require('../models/userModel');

const createUser = async ({ name, email }) => {
  await connectDB();
  const users = getCollection(userModel.collectionName);
  const newUser = {
    name,
    email,
    createdAt: new Date(),
  };
  const result = await users.insertOne(newUser);
  return { id: result.insertedId.toString(), ...newUser };
};

const getAllUsers = async () => {
  await connectDB();
  const users = getCollection(userModel.collectionName);
  const result = await users.find({}).toArray();
  return result.map((user) => ({
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  }));
};

const updateUser = async (id, updates) => {
  await connectDB();
  const users = getCollection(userModel.collectionName);
  const objectId = new ObjectId(id);
  const updateData = {
    ...updates,
    updatedAt: new Date(),
  };
  const result = await users.findOneAndUpdate(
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
    email: result.value.email,
    createdAt: result.value.createdAt,
    updatedAt: result.value.updatedAt,
  };
};

const deleteUser = async (id) => {
  await connectDB();
  const users = getCollection(userModel.collectionName);
  const objectId = new ObjectId(id);
  const result = await users.deleteOne({ _id: objectId });
  return result.deletedCount === 1;
};

module.exports = {
  createUser,
  getAllUsers,
  updateUser,
  deleteUser,
};
