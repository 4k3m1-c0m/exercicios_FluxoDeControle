//Fluxo de Controle

const menu = 19;

switch (menu) {
    case 1:
        console.log("Exercício 1 selecionando. Executando...\n");
        exercicio1();
        break;

    case 2:
        console.log("Exercício 2 selecionando. Executando...\n");
        exercicio2();
        break;

    case 3:
        console.log("Exercício 3 selecionando. Executando...\n");
        exercicio3();
        break;

    case 4:
        console.log("Exercício 4 selecionando. Executando...\n");
        exercicio4();
        break;

    case 5:
        console.log("Exercício 5 selecionando. Executando...\n");
        exercicio5();
        break;

    case 6:
        console.log("Exercício 6 selecionando. Executando...\n");
        exercicio6();
        break;

    case 7:
        console.log("Exercício 7 selecionando. Executando...\n");
        exercicio7();
        break;

    case 8:
        console.log("Exercício 8 selecionando. Executando...\n");
        exercicio8();
        break;

    case 9:
        console.log("Exercício 9 selecionando. Executando...\n");
        exercicio9();
        break;

    case 10:
        console.log("Exercício 10 selecionando. Executando...\n");
        exercicio10();
        break;

    case 11:
        console.log("Exercício 11 selecionando. Executando...\n");
        exercicio11();
        break;

    case 12:
        console.log("Exercício 12 selecionando. Executando...\n");
        exercicio12();
        break;

    case 13:
        console.log("Exercício 13 selecionando. Executando...\n");
        exercicio13();
        break;

    case 14:
        console.log("Exercício 14 selecionando. Executando...\n");
        exercicio14();
        break;

    case 15:
        console.log("Exercício 15 selecionando. Executando...\n");
        exercicio15();
        break;

    case 16:
        console.log("Exercício 16 selecionando. Executando...\n");
        exercicio16();
        break;

    case 17:
        console.log("Exercício 17 selecionando. Executando...\n");
        exercicio17();
        break;

    case 18:
        console.log("Exercício 18 selecionando. Executando...\n");
        exercicio18();
        break;

    case 19:
        console.log("Exercício 19 selecionando. Executando...\n");
        exercicio19();
        break;

    case 20:
        console.log("Exercício 20 selecionando. Executando...\n");
        exercicio20();
        break;
}

// EXERCÍCIOS 

//1 - Verificar se número é positivo
function exercicio1() {
    const n = 13;

    if (n > 0) console.log("Positivo");
    else console.log("Negativo");
}

//2 - Número par ou ímpar
function exercicio2() {
    const n = 77;

    if (n % 2 === 0) console.log("Par");
    else console.log("Ímpar");
}

//3 - Boas-vindas por turno
function exercicio3() {
    const turno = "M";

    if (turno === "M") console.log("Bom dia");
    else if (turno === "T") console.log("Boa tarde");
    else console.log("Boa noite");
}

//4 - Maior de dois números
function exercicio4() {
    const a = 10;
    const b = 7;

    if (a > b) {
        console.log(a);
    } else {
        console.log(b);
    }
}

//5 - Uso do operador ternário
function exercicio5() {
    const n = 7;

    console.log(n >= 0 ? "Positivo" : "Negativo");
}

//6 - Menu simples com switch
function exercicio6() {
    const opcao = 2;

    switch (opcao) {
        case 1:
            console.log("Início");
            break;
        case 2:
            console.log("Sobre");
            break;
        case 3:
            console.log("Sair");
            break;
    }
}

//7 - Contador de 1 a 5 com while
function exercicio7() {
    let i = 1;

    while (i <= 5) {
        console.log(i);
        i++;
    }
}

//8 - Exercicio 4 selecionado
function exercicio8() {
    let i = 5;

    do {
        console.log(i);
        i--;
    } while (i >= 1);
}

//9 - Imprimir de 1 a 10 com for
function exercicio9() {
    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }
}

//10 - Somar números de 1 a 10

function exercicio10() {
    let soma = 0;

    for (let i = 1; i <= 10; i++) {
        soma += i;
    }

    console.log(soma);
}

//11 - Imprimir elementos de um array com for
function exercicio11() {
    const arr = [1, 2, 3];

    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
    }
}

//12 - Usar for...of com array
function exercicio12() {
    const nomes = ["Ana", "João", "Carlos"];

    for (let n of nomes) {
        console.log(n);
    }
}

//13 - Usar for...in com objeto
function exercicio13() {
    const usuario = {
        nome: "Lucas",
        idade: 20,
        curso: "ADS"
    };

    for (let k in usuario) {
        console.log(k + ": " + usuario[k]);
    }
}

//14 - Parar contagem com break
function exercicio14() {
    for (let i = 1; i <= 10; i++) {
        if (i === 5) break;
        console.log(i);
    }
}

//15 - Pular número com continue
function exercicio15() {
    for (let i = 1; i <= 10; i++) {
        if (i === 7) continue;
        console.log(i);
    }
}

//16 - Classificar nota do aluno

function exercicio16() {
    const nota = 8;

    if (nota < 6) console.log("Reprovado");
    else if (nota < 8) console.log("Recuperação");
    else console.log("Aprovado");
}

//17 - Tabuada de um número

function exercicio17() {
    const n = 5;

    for (let i = 1; i <= 10; i++) {
        console.log(`${n} x ${i} = ${n * i}`);
    }
}

//18 - Contar elementos numéricos em um array misto

function exercicio18() {
    const lista = [1, "oi", true, 7, 9, "js"];
    let contador = 0;

    for (let item of lista) {
        if (typeof item === "number") {
            contador++;
        }
    }

    console.log("Quantidade:", contador);
}

//19 - Verificar se uma palavra é palíndromo

function exercicio19() {
    const palavra = "arara";

    const reversa = palavra.split("").reverse().join("");

    if (palavra === reversa) {
        console.log("Palíndromo");
    } else {
        console.log("Não é palíndromo");
    }
}

//20 - Menu interativo com switch e while

function exercicio20() {
    let op = 3;

    while (op !== 3) {
        switch (op) {
            case 1:
                console.log("Olá");
                break;
            case 2:
                console.log("Teste");
                break;
            case 3:
                console.log("Saindo...");
                break;
        }
    }

    console.log("Menu encerrado");
}