import { getAvailableOrders, acceptOrder } from "./delivery.repository.js";

export const listAvailableOrders = async (req, res) => {
  try {
    const orders = await getAvailableOrders();
    return res.json(orders);
  } catch (error) {
    return res.status(500).json({
      message: "Error obteniendo órdenes disponibles",
      error: error.message
    });
  }
};

export const acceptDeliveryOrder = async (req, res) => {
  try {
    const { orderId, deliveryUserId } = req.body;
    const order = await acceptOrder(orderId, deliveryUserId);

    return res.json({
      message: "Orden aceptada",
      order
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error aceptando orden",
      error: error.message
    });
  }
};