import { getAllStores } from "./stores.repository.js";

export const getStores = async (req, res) => {
  try {
    const stores = await getAllStores();
    res.json(stores);
  } catch (error) {
    res.status(500).json({
      message: "Error obteniendo tiendas",
      error: error.message
    });
  }
};