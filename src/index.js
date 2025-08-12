const player1 = {
    NOME : "Mario",
    VELOCIDADE : 4,
    MANOBRABILIDADE: 3,
    PODER : 3,
    PONTOS : 0,
};

const player2 = {
    NOME : "Luigi",
    VELOCIDADE : 3,
    MANOBRABILIDADE: 4,
    PODER : 4,
    PONTOS : 0,
};


async function rolldice(){
  return Math.floor(Math.random() * 6) + 1;
}

 async function getRandomBlock(){
    let random = Math.random()
    let result 

    switch (true) {
        case random < 0.33:
            result = "RETA"
            break;
        case random < 0.66:
            result = "CURVA"
            break;
        default:
            result = "CONFRONTO"
            break;
    }
    return result
 }

async function logRollResult(characterName, block, diceResult, attribute) {

  console.log(`${characterName} 🎲 rolou um dado de ${block} ${diceResult} + 
    ${attribute} = 
    ${
      diceResult + attribute 
    }`
  );
}

async function playRaceEngine(character1, character2) {
    for(let round = 1; round <= 5; round++) {
        console.log(`🏁 Rodada ${round}`);

        // sortear bloco
        let block = await getRandomBlock()
        console.log(`Bloco: ${block}`);

          // rolar os dados
      let diceResult1 = await rolldice();
      let diceResult2 = await rolldice();

      //teste de habilidade
      let totalTestSkill1 = 0;
      let totalTestSkill2 = 0;

      if(block === "RETA") {
        totalTestSkill1 = diceResult1 + character1.VELOCIDADE;
        totalTestSkill2 = diceResult2 + character2.VELOCIDADE;

        await logRollResult(
          character1.NOME,
          "velocidade",
          diceResult1,
          character1.VELOCIDADE
        );

        await logRollResult(
          character2.NOME,
          "velocidade",
          diceResult2,
          character2.VELOCIDADE
        );
      }
      if(block === "CURVA") {
        totalTestSkill1 = diceResult1 + character1.MANOBRABILIDADE;
        totalTestSkill2 = diceResult2 + character2.MANOBRABILIDADE;

        await logRollResult(
          character1.NOME,
          "manobrabilidade",
          diceResult1,
          character1.MANOBRABILIDADE
        );
        
        await logRollResult(
          character2.NOME,
          "manobrabilidade",
          diceResult2,
          character2.MANOBRABILIDADE
        );

      }
      if(block === "CONFRONTO") {
        totalTestSkill1 = diceResult1 + character1.PODER;
        totalTestSkill2 = diceResult2 + character2.PODER;

        await logRollResult(
          character1.NOME,
          "poder",
          diceResult1,
          character1.PODER
        );
        
        await logRollResult(
          character2.NOME,
          "poder",
          diceResult2,
          character2.PODER
        );

        if(totalTestSkill1 > totalTestSkill2) {
          console.log(`${character2.NOME} perdeu um ponto!`);
          character2.PONTOS--;
          if(character2.PONTOS < 0) character2.PONTOS = 0;
        } else if(totalTestSkill2 > totalTestSkill1) {
          console.log(`${character1.NOME} perdeu um ponto!`);
          character1.PONTOS--;
          if(character1.PONTOS < 0) character1.PONTOS = 0;
        }
      } else {
        if(totalTestSkill1 > totalTestSkill2){
          console.log(`${character1.NOME} marcou um ponto!`);
          character1.PONTOS++;
        }else if(totalTestSkill2 > totalTestSkill1){
          console.log(`${character2.NOME} marcou um ponto!`);
          character2.PONTOS++;
        }
      }
      
      console.log("--------------------");
   }
}

(async function main() {
    console.log(` 🏁🚨Corrida entre ${player1.NOME} e ${player2.NOME} começando... \n`
    );

    await playRaceEngine(player1, player2);
    
    console.log("\n🏁 Resultado Final:");
    console.log(`${player1.NOME}: ${player1.PONTOS} ponto(s)`);
    console.log(`${player2.NOME}: ${player2.PONTOS} ponto(s)`);
    
    if(player1.PONTOS > player2.PONTOS) {
        console.log(`\n🏆 ${player1.NOME} venceu a corrida!`);
    } else if(player2.PONTOS > player1.PONTOS) {
        console.log(`\n🏆 ${player2.NOME} venceu a corrida!`);
    } else {
        console.log(`\n🤝 A corrida terminou empatada!`);
    }
})();



