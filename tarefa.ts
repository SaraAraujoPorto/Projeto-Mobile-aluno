// 1. Interface Usuario
interface Usuario {
    nome: string;
    email: string;
    idade: number;
    status: boolean;
}

// 2. Array de usuários (inicialmente vazio)
let listaDeUsuarios: Usuario[] = [];

// 3. Função para cadastrar usuário
function cadastrarUsuario(usuario: Usuario): void {
    listaDeUsuarios.push(usuario);
    console.log(`✅ Usuário "${usuario.nome}" cadastrado com sucesso!`);
}

// 4. Função para listar usuários
function listarUsuarios(): void {
    console.log("\n📋 Lista de Usuários:");
    listaDeUsuarios.forEach((usuario, index) => {
        console.log(`\n#${index + 1}`);
        console.log(`Nome: ${usuario.nome}`);
        console.log(`Email: ${usuario.email}`);
        console.log(`Idade: ${usuario.idade}`);
        console.log(`Status: ${usuario.status ? "Ativo" : "Inativo"}`);
    });
}

// ===== Teste do sistema =====
cadastrarUsuario({
    nome: "Ana Silva",
    email: "ana@example.com",
    idade: 28,
    status: true
});

cadastrarUsuario({
    nome: "Carlos Souza",
    email: "carlos@example.com",
    idade: 35,
    status: false
});

cadastrarUsuario({
    nome: "Beatriz Lima",
    email: "beatriz@example.com",
    idade: 22,
    status: true
});

// Exibir todos os usuários cadastrados
listarUsuarios();
