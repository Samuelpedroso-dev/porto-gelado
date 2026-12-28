# Porto Gelado

**Corrida 3D no navegador, em um cais nevado de 1,3 km por 900 m. Pista de 18 m de largura, 4,7 km por volta, 7 rivais e 12 carros.**

### [Jogar agora → samuelpedroso-dev.github.io/porto-gelado](https://samuelpedroso-dev.github.io/porto-gelado/)

![Largada](docs/largada.jpg)

| | |
|---|---|
| ![Menu](docs/menu.jpg) | ![Pôr do sol](docs/por-do-sol.jpg) |
| ![Chuva](docs/chuva.jpg) | ![Noite](docs/noite.jpg) |

## Modos

| Modo | O que é |
|---|---|
| Corrida | 7 rivais, de 1 a 9 voltas, três dificuldades |
| Contra o relógio | Seu melhor tempo vira um fantasma na pista |
| Drift | 100 segundos valendo ângulo e velocidade |
| Treino livre | Pista só sua |

Dá para escolher fim de tarde, pôr do sol, noite, chuva ou nevasca.

## Controles

| Tecla | Ação |
|---|---|
| W A S D ou setas | Dirigir |
| Shift | Nitro |
| Espaço | Freio de mão |
| Q | Voltar no tempo |
| C e V | Trocar a câmera, olhar para trás |
| R | Voltar à pista |
| T, L, M | Música, linha ideal, som |
| Esc | Pausa e qualidade de imagem |

Funciona também com controle de videogame e com toque.

## Como foi feito

* **Direção.** Cada eixo tem curva de aderência própria e um limite dividido entre tração, freio e curva. O peso passa de um eixo para o outro, as rodas acompanham o piso e o corpo balança sobre molas.
* **Som.** Nenhum arquivo de áudio. O motor é sintetizado cilindro por cilindro, com ressonância de escape, e a trilha é gerada na hora.
* **Imagem.** Sombras do sol, oclusão de ambiente, reflexo na pista molhada, exposição automática, raios de sol, desfoque de movimento e nitidez. Se o computador não acompanha, o jogo tira efeitos antes de baixar a resolução.
* **Modelos.** Os 12 carros e boa parte do porto são do pacote POLYGON Street Racer, da [Synty Studios](https://syntystore.com), usado sob licença. A pista, o relevo, a torcida, as placas e o céu são gerados por código.

Os modelos da Synty fazem parte do jogo pronto e não podem ser extraídos nem reutilizados. Os arquivos originais do pacote não estão neste repositório.

Usa [three.js](https://threejs.org) (MIT) e a fonte Saira Condensed (OFL).

## Montar

```
npm install
npm run build
```

O comando gera `livre.html`, uma versão do jogo só com modelos próprios e os carros do [Rali das doze palavras](https://github.com/Samuelpedroso-dev/rali-doze-palavras), que são os dados da pasta `dados`.
