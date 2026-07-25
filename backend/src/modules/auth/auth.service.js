const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function criarUsuario(nome, email, senha) {
    const usuarioExistente = await prisma.usuarios.findUnique({ where: { email } });
    if (usuarioExistente) {
        throw new Error('E-mail já cadastrado');
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const usuario = await prisma.usuarios.create({
        data: {
            id: crypto.randomUUID(),
            nome,
            email,
            senha: senhaHash,
        },
    });

    const { senha: _, ...usuarioSemSenha } = usuario;
    return usuarioSemSenha;
}

async function login(email, senha) {
    const usuario = await prisma.usuarios.findUnique({ where: { email } });
    if (!usuario) {
        throw new Error('E-mail ou senha inválidos');
    }

    const senhaCorreta = await bcrypt.compare(senha, usuario.senha);
    if (!senhaCorreta) {
        throw new Error('E-mail ou senha inválidos');
    }

    const token = jwt.sign(
        { id: usuario.id, email: usuario.email },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );

    return { token };
}

module.exports = { criarUsuario, login };