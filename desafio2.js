
let vitorias = 150;
let derrotas = 30;


function calculaRank(vitorias, derrotas){
let position = vitorias - derrotas;
    console.log(" seu saldo é de " + position + " vitorias")
let nivel = position
    if (nivel < 10){
        console.log(" e você esta no nivel de ferro")
    }else if (nivel >10 && nivel <21){
            console.log(" e você esta no nivel de bronze")
    }else if (nivel > 20 && nivel < 51){
            console.log(" e você esta no nivel de prata")
    }else if (nivel > 50 && nivel < 81){
            console.log(" e você esta no nivel de ouro")
    }else if (nivel > 80 && nivel < 91){
            console.log(" e você esta no nivel de diamante")
    }else if (nivel > 90 && nivel < 101){
            console.log(" e você esta no nivel de lendário")
    }else if (nivel >= 101){
            console.log(" e você esta no nivel de imortal")
    }
}

calculaRank(vitorias, derrotas)
