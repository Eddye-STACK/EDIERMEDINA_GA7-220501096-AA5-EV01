// Servicio web para registro e inicio de sesión
const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

let users = [];
const dataPath = "src/users.json";

if (fs.existsSync(dataPath)) {
    users = JSON.parse(fs.readFileSync(dataPath));
}

// Registrar usuario
app.post("/register", (req, res) => {
    const { usuario, contraseña } = req.body;

    if (!usuario || !contraseña) {
        return res.status(400).json({ mensaje: "Datos incompletos" });
    }

    const existe = users.find(u => u.usuario === usuario);
    if (existe) {
        return res.status(400).json({ mensaje: "El usuario ya está registrado" });
    }

    users.push({ usuario, contraseña });
    fs.writeFileSync(dataPath, JSON.stringify(users, null, 2));

    return res.json({ mensaje: "Registro exitoso" });
});

// Inicio de sesión
app.post("/login", (req, res) => {
    const { usuario, contraseña } = req.body;

    const user = users.find(u => u.usuario === usuario && u.contraseña === contraseña);

    if (!user) {
        return res.status(401).json({ mensaje: "Error en la autenticación" });
    }

    return res.json({ mensaje: "Autenticación satisfactoria" });
});

// Iniciar servidor
app.listen(3000, () => {
    console.log("Servidor iniciado en http://localhost:3000");
});
