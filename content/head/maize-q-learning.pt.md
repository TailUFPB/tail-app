---
title: "Como um rato aprende a sair do labirinto"
summary: "Ninguém ensina o caminho ao rato do mAIze. Ele erra, recebe recompensas e monta uma tabela com o que funcionou. Isso é Q-Learning."
category: Projects
slug: maize-q-learning
publishedAt: 2026-12-28
authors: TAIL
cover: /images/head/maize-q-learning.png
coverAlt: "Rato de perfil desenhado como um grafo de nós quadrados verdes, no estilo da logo da TAIL."
relatedUrl: https://github.com/TailUFPB/mAIze
relatedLabel: mAIze no GitHub
---

## Aprender por tentativa e erro

Imagine entrar em um labirinto sem mapa. Você anda, bate em paredes e, em algum momento, encontra a saída. Na segunda vez, já lembra de algumas curvas. O aprendizado por reforço segue essa lógica: um agente age, observa o resultado e recebe uma recompensa, que pode ser positiva ou negativa.

O Q-Learning é um dos algoritmos mais conhecidos dessa área. Ele mantém uma tabela com uma nota para cada par de situação e ação. A nota, chamada de valor Q, estima quanta recompensa o agente ainda pode conseguir se tomar aquela ação ali. Depois de treinar, basta escolher a ação com a maior nota.

## O labirinto do mAIze

No mAIze, projeto da TAIL, o agente é um rato em um labirinto de 10 por 10. A situação dele é descrita por quatro informações: linha, coluna, o conteúdo de uma célula vizinha e quantos queijos restam. As ações são quatro: cima, baixo, esquerda e direita.

As recompensas dizem o que importa. Chegar à saída vale 5 pontos, comer um queijo vale 1 e cada passo custa 0,01. Esse custo pequeno faz diferença: sem ele, o rato perderia um bom motivo para evitar voltas desnecessárias.

## Como a tabela muda

A cada passo, o rato compara a nota antiga com o que acabou de descobrir: a recompensa recebida mais 0,99 vezes a melhor nota da situação seguinte. Depois, ajusta a nota nessa direção. Assim, o valor da saída se espalha aos poucos para as células anteriores, até formar um caminho.

## Explorar ou aproveitar?

Se o rato sempre repetisse a melhor ação conhecida, poderia ficar preso em um caminho ruim. Por isso, ele começa se movendo ao acaso e reduz essa exploração com o tempo. Na configuração do jogo, ela fica quase nula por volta da 50ª partida de treino.

Dá para ver isso acontecer: você desenha um labirinto, posiciona o rato, os queijos e a saída, e acompanha o treino ao lado de um gráfico de recompensas. A limitação também ensina. A tabela guarda notas para posições específicas, então mudar as paredes pode exigir um novo treino.
