# 🏁 Mario Kart.JS

Simulador de corridas do Mario Kart desenvolvido em JavaScript.

## 🎮 Como Jogar

```bash
node src/index.js
```

## 🏎️ Personagens

- **Mario**: Velocidade 4, Manobrabilidade 3, Poder 3
- **Luigi**: Velocidade 3, Manobrabilidade 4, Poder 4

## 🛣️ Regras

- **5 rodadas** com blocos aleatórios
- **RETA**: Velocidade + dado (ganha ponto)
- **CURVA**: Manobrabilidade + dado (ganha ponto)  
- **CONFRONTO**: Poder + dado (perdedor perde ponto)
- Pontuação não fica negativa
- Vence quem tiver mais pontos

## 🏆 Exemplo de Saída

```
🏁🚨Corrida entre Mario e Luigi começando...

🏁 Rodada 1
Bloco: RETA
Mario 🎲 rolou um dado de velocidade 3 + 4 = 7
Luigi 🎲 rolou um dado de velocidade 5 + 3 = 8
Luigi marcou um ponto!
--------------------

🏁 Resultado Final:
Mario: 2 ponto(s)
Luigi: 3 ponto(s)

🏆 Luigi venceu a corrida!
```