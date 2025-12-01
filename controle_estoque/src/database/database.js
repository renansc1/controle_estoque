import { openDatabaseSync } from "expo-sqlite";

const db = openDatabaseSync("app.db");

export const initDb = () => {
    try {
        db.execSync(`CREATE TABLE IF NOT EXISTS usuarios (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, email TEXT NOT NULL UNIQUE, senha TEXT NOT NULL);`);

        db.execSync(`CREATE TABLE IF NOT EXISTS produtos (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL, nome TEXT NOT NULL, quantidade INTEGER NOT NULL, preco REAL DEFAULT 0, FOREIGN KEY (user_id) REFERENCES usuarios(id));`);

        return Promise.resolve();
    } catch (err) {
        console.error("Erro ao inicializar o app:", err);
        return Promise.reject(err);
    }
};


export const createUser = (nome, email, senha) => {
    try {
        db.runSync(
            "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)",
            [nome, email, senha]
        );
        return Promise.resolve(true);
    } catch (err) {
        return Promise.reject(err);
    }
};

export const loginUser = (email, senha) => {
    try {
        const user = db.getFirstSync(
            "SELECT * FROM usuarios WHERE email = ? AND senha = ?",
            [email, senha]
        );
        if (user) {
            delete user.senha;
            return Promise.resolve(user);
        } else {
            return Promise.resolve(null);
        }
    } catch (err) {
        return Promise.reject(err);
    }
};

export const inserirProduto = (nome, quantidade, preco, userId) => {
    try {
        db.runSync(
            "INSERT INTO produtos (nome, quantidade, preco, user_id) VALUES (?, ?, ?, ?)",
            [nome, quantidade, preco, userId]
        );
        return Promise.resolve(true);
    } catch (err) {
        return Promise.reject(err);
    }
};

export const buscarProdutos = (userId) => {
    try {
        const rows = db.getAllSync(
            "SELECT * FROM produtos WHERE user_id = ?",
            [userId]
        );
        return Promise.resolve(rows);
    } catch (err) {
        return Promise.reject(err);
    }
};

export const removerProduto = (id) => {
    try {
        db.runSync("DELETE FROM produtos WHERE id = ?", [id]);
        return Promise.resolve(true);
    } catch (err) {
        return Promise.reject(err);
    }
};

export const atualizarProduto = (id, nome, quantidade, preco) => {
    try {
        db.runSync(
            "UPDATE produtos SET nome = ?, quantidade = ?, preco = ? WHERE id = ?",
            [nome, quantidade, preco, id]
        );
        return Promise.resolve(true);
    } catch (err) {
        return Promise.reject(err);
    }
};

export const calcularValorTotalEstoque = (userId) => {
    try {
        const result = db.getFirstSync(
            "SELECT SUM(preco * quantidade) as total FROM produtos WHERE user_id = ?",
            [userId]
        );
        return Promise.resolve(result ? result.total : 0);
    } catch (err) {
        console.error("Erro ao calcular valor total do estoque:", err);
        return Promise.reject(err);
    }
};

export const calcularTotalUnidades = (userId) => {
    try {
        const result = db.getFirstSync(
            "SELECT SUM(quantidade) as total FROM produtos WHERE user_id = ?",
            [userId]
        );
        return Promise.resolve(result ? result.total : 0);
    } catch (err) {
        console.error("Erro ao calcular total de unidades:", err);
        return Promise.reject(err);
    }
};