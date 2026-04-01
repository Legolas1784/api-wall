// Importar dependencias
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Crear aplicación
const app = express();
app.use(express.json());

// Clave secreta JWT
const SECRET_KEY = "clave_secreta";

// Base de datos simulada
let usuarios = [];

/**
 * Registro de usuario
 */
app.post("/register", async (req, res) => {
    const { username, password } = req.body;

    // Verificar si ya existe
    const existe = usuarios.find(u => u.username === username);
    if (existe) {
        return res.status(400).json({ message: "El usuario ya existe" });
    }

    // Encriptar contraseña
    const passwordHash = await bcrypt.hash(password, 10);

    // Guardar usuario
    usuarios.push({
        username,
        password: passwordHash
    });

    res.json({ message: "Usuario registrado correctamente" });
});

/**
 * Login de usuario
 */
app.post("/login", async (req, res) => {
    const { username, password } = req.body;

    // Buscar usuario
    const user = usuarios.find(u => u.username === username);

    if (!user) {
        return res.status(400).json({ message: "Error en la autenticación" });
    }

    // Validar contraseña
    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
        return res.status(400).json({ message: "Error en la autenticación" });
    }

    // Generar token
    const token = jwt.sign({ username: user.username }, SECRET_KEY, {
        expiresIn: "1h"
    });

    res.json({
        message: "Autenticación satisfactoria",
        token
    });
});

// Iniciar servidor
app.listen(3000, () => {
    console.log("Servidor corriendo en puerto 3000");
});