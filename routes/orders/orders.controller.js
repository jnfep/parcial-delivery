import { createOrder, getAllOrders, getOrdersByUserId } from "./orders.repository.js";

export const createNewOrder = async (req, res) => {
  try {
    const { userId, storeId, total, address, paymentMethod } = req.body;

    const order = await createOrder(userId, storeId, total, address, paymentMethod);

    return res.json({
      message: "Orden creada",
      order
    });
  } catch (error) {
    console.error("ERROR CREATE ORDER:", error);
    return res.status(500).json({
      message: "Error creando orden",
      error: error.message
    });
  }
};

export const listOrders = async (req, res) => {
  try {
    const orders = await getAllOrders();
    return res.json(orders);
  } catch (error) {
    return res.status(500).json({
      message: "Error obteniendo órdenes",
      error: error.message
    });
  }
};

export const listOrdersByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const orders = await getOrdersByUserId(userId);
    return res.json(orders);
  } catch (error) {
    return res.status(500).json({
      message: "Error obteniendo órdenes del usuario",
      error: error.message
    });
  }
};