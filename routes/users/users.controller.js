import { findUserByEmail } from "./users.repository.js";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await findUserByEmail(email);

    if (!user) {
      return res.status(404).json({
        message: "Usuario no encontrado"
      });
    }

    if (user.password !== password) {
      return res.status(401).json({
        message: "Contraseña incorrecta"
      });
    }

    return res.json({
      message: "Login exitoso",
      user
    });

  } catch (error) {
    return res.status(500).json({
      message: "Error en login",
      error: error.message
    });
  }
};