let nome = "Maximus";
let xp = 8;

if (xp < 1000){
    xp = "e ferro";
}else if (xp >= 1000 && xp < 2001) {
    xp = "e bronze";
}else if (xp >2000 && xp < 5001) {
    xp = " é prata";
}else if (xp > 5000 && xp < 7001) {
        xp = " é ouro";
 }else if (xp > 7000 && xp < 8001) {
        xp = " é platina";
}else if (xp > 8000 && xp < 9001) {
        xp = " é ascendente";
 }else if (xp > 9000 && xp < 10001) {
        xp = " é imortal";
  }else if(xp > 10000) {
        xp = "voce é radiante";
 }

    console.log(" O nivel de ",nome ," é ", xp);
