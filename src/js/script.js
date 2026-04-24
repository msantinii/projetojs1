//limpeza e validação
//métodos (ação)

//trim remove espaços
const email = "    email@empresa.com     ";
const emailLimpo = email.trim();
console.log (emailLimpo)

//includes verifica se o domínio é válido
if (emailLimpo.includes("@")){
    console.log("email válido")
}else{
    console.log("email inválido")
}

//transformação de textos
const tituloLivro = "Como aprender a programar"
const texto = tituloLivro

.toLowerCase()        //deixa minúsculo

.split(" ")           //separa as palavras (" ")/ ("") separa letras/ ("a") tira os "a"

.join("-")            //junta tudo em uma coisa só com separando com o que vc escreve dentro das ""

console.log (texto)

//to fixed
const precoProduto = 199.99;
const desconto = 0.15;
const precoFinal = precoProduto * (1 - desconto);
console.log (precoFinal)
console.log(`R$ ${precoFinal.toFixed(2)}`); //formata a quantidade de casas decimais

//Métodos de array
const produtos = [
    {nome: "Teclado Mecânico", preco: 200, promocao: true},
    {nome: "Mouse Gamer", preco: 300, promocao: false},
    {nome: "Monitor", preco: 900, promocao: true},
    {nome: "Pad Mouse", preco: 70, promocao: false},
]
console.log (produtos)
