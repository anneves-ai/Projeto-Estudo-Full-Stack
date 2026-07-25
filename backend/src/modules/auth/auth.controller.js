const authService = require('./auth.service');

async function register(req, res) {
    try {
        const { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({ erro: 'Nome, e-mail e senha são obrigatórios' });
        }

        const usuario = await authService.criarUsuario(nome, email, senha);
        return res.status(201).json(usuario);
    } catch (erro) {
        if (erro.message === 'E-mail já cadastrado') {
            return res.status(409).json({ erro: erro.message });
        }
        return res.status(500).json({ erro: 'Erro ao criar usuário' });
    }
}

async function login(req, res) {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({ erro: 'E-mail e senha são obrigatórios' });
        }

        const resultado = await authService.login(email, senha);
        return res.status(200).json(resultado);
    } catch (erro) {
        if (erro.message === 'E-mail ou senha inválidos') {
            return res.status(401).json({ erro: erro.message });
        }
        return res.status(500).json({ erro: 'Erro ao fazer login' });
    }
}

module.exports = { register, login };