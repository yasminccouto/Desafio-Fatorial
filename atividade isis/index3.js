function filtrarEntradaPet(Pet) {
    if (!pet.nome || pet.nome.trim() === "") {
        return { status: 400, mensagem: "Erro 400: Nome inválido ou vazio." };
    }

    if (pet.idade > 20 || pet.idade < 0) {
        return { status: 400, mensagem: "Erro 400: Idade fora dos limites permitidos." };
    }
 
    if (pet.especie.toLowerCase() === "gato" && !pet.isVip) {
        return { status: 400, mensagem: "Erro 400: Gatos precisam ser VIP para entrar!" };
    }
    return { status: 201, mensagem: "Sucesso 201: Entrada liberada!" };
}

const pet1 = { nome: "", idade: 3, especie: "Cachorro", isVip: false };
const pet2 = { nome: "Neguinho", idade: 8, especie: "Cachorro", isVip: false };
const pet3 = { nome: "Tom", idade: 2, especie: "Gato", isVip: false }; 
const pet4 = { nome: "Garfield", idade: 5, especie: "Gato", isVip: true }; 
const pet5 = { nome: "Bob", idade: 4, especie: "Cachorro", isVip: false }; 

console.log("Pet 1:", filtrarEntradaPet(pet1));
console.log("Pet 2:", filtrarEntradaPet(pet2));
console.log("Pet 3:", filtrarEntradaPet(pet3));
console.log("Pet 4:", filtrarEntradaPet(pet4));
console.log("Pet 5:", filtrarEntradaPet(pet5));





