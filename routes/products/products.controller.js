import { getProductsByStoreId } from "./products.repository.js";

export const getProductsByStore = async (req, res) => {
  try {
    const { storeId } = req.params;
    const products = await getProductsByStoreId(storeId);
    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: "Error obteniendo productos",
      error: error.message
    });
  }
};