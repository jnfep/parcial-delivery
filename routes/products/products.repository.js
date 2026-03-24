import { pool } from "../../config/db.js";

export const getProductsByStoreId = async (storeId) => {
  const result = await pool.query(
    "SELECT * FROM products WHERE store_id = $1",
    [storeId]
  );
  return result.rows;
};