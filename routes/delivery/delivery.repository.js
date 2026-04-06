import { pool } from "../../config/db.js";

export const getAvailableOrders = async () => {
  const result = await pool.query(
    "SELECT * FROM orders WHERE status = 'pending' ORDER BY created_at DESC"
  );
  return result.rows;
};

export const acceptOrder = async (orderId, deliveryUserId) => {
  const result = await pool.query(
    `UPDATE orders
     SET status = 'accepted', delivery_user_id = $2
     WHERE id = $1
     RETURNING *`,
    [orderId, deliveryUserId]
  );
  return result.rows[0];
};