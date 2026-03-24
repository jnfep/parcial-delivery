import { pool } from "../../config/db.js";

export const getAllStores = async () => {
  const result = await pool.query("SELECT * FROM stores");
  return result.rows;
};