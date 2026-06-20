const orderService = require('../services/orderService');

const createOrder = async (req, res, next) => {
  try {
    const { userId, productIds, total } = req.body;
    if (!userId || !Array.isArray(productIds) || productIds.length === 0 || total === undefined) {
      return res.status(400).json({ error: 'userId, productIds, and total are required.' });
    }

    const newOrder = await orderService.createOrder({ userId, productIds, total });
    return res.status(201).json(newOrder);
  } catch (error) {
    return next(error);
  }
};

const getAllOrders = async (req, res, next) => {
  try {
    const orders = await orderService.getAllOrders();
    return res.status(200).json(orders);
  } catch (error) {
    return next(error);
  }
};

const updateOrder = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { status, productIds, total } = req.body;

    if (status === undefined && productIds === undefined && total === undefined) {
      return res.status(400).json({ error: 'At least one field (status, productIds, or total) must be provided.' });
    }

    const updatedOrder = await orderService.updateOrder(id, { status, productIds, total });
    if (!updatedOrder) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    return res.status(200).json(updatedOrder);
  } catch (error) {
    return next(error);
  }
};

const deleteOrder = async (req, res, next) => {
  try {
    const id = req.params.id;
    const deleted = await orderService.deleteOrder(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createOrder,
  getAllOrders,
  updateOrder,
  deleteOrder,
};
