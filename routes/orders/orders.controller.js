import { createOrder } from "./orders.repository.js";

export const createNewOrder = async (req, res) => {
  try {
    const { userId, storeId, total, address, paymentMethod } = req.body;

    const order = await createOrder(
      userId,
      storeId,
      total,
      address,
      paymentMethod
    );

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