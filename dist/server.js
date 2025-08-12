"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
const port = 3000;
app.use(express_1.default.json());
let users = [{
        id: 1,
        name: "p",
        email: "p@",
        isActive: false,
    },
    { id: 2,
        name: "F",
        email: "F@",
        isActive: true
    }];
app.get('/index', (req, res) => {
    res.json(users);
});
app.get('/index/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(users => users.id === id);
    if (!user) {
        return res.status(400).json({ erro: "Não encontrado" });
    }
    res.json(user);
});
app.post('/index1', (req, res) => {
    const id = users.length + 1;
    const { name, email, isActive } = req.body;
    if (!name || !email || !isActive) {
        return res.status(400).json({ erro: "erro ao  adicionar" });
    }
    const newUser = { id, name, email, isActive };
    users.push(newUser);
    res.json(users);
});
app.put('/index/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, email, isActive } = req.body;
    const user = users.find(users => users.id === id);
    if (!user) {
        return res.status(400).json({ erro: "Não encontrado" });
    }
    if (name)
        user.name = name;
    if (email)
        user.email = email;
    if (isActive)
        user.isActive = isActive;
    res.json(user);
});
app.delete('/index/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = users.findIndex(users => users.id === id);
    console.log(index);
    if (index === -1) {
        return res.status(400).json({ erro: "Não encontrado" });
    }
    users.splice(index, 1);
    res.json({ mensagem: "Deletado" });
});
app.listen(port, () => {
    console.log("Api iniciada na porta: " + port);
});
//# sourceMappingURL=server.js.map