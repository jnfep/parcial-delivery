import { pool } from "../../config/db.js";

export const createOrder = async (userId, storeId, total, address, paymentMethod) => {
  const result = await pool.query(
    `INSERT INTO orders (user_id, store_id, total, address, payment_method, status)
     VALUES ($1, $2, $3, $4, $5, 'pending')
     RETURNING *`,
    [userId, storeId, total, address, paymentMethod]
  );

  return result.rows[0];
};