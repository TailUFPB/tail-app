---
title: "Um mundo inteiro dentro de um número"
summary: "No EcoVerse, coelhos e lobos vivem em mapas que ninguém desenhou. Entenda a geração procedural e por que uma seed permite recriar o mesmo cenário."
category: Projects
slug: ecoverse-geracao-procedural
publishedAt: 2026-12-28
authors: TAIL
cover: /images/head/ecoverse-geracao-procedural.png
coverAlt: "Cabeça de coelho desenhada como um grafo de nós quadrados verdes, no estilo da logo da TAIL."
relatedUrl: https://github.com/TailUFPB/EcoVerse
relatedLabel: EcoVerse no GitHub
---

## Regras no lugar de desenhos

Criar um mapa à mão dá controle, mas toma tempo. Na geração procedural, em vez de desenhar cada pedra, escrevemos regras e deixamos o programa montar o cenário. É a ideia por trás dos mundos de jogos como Minecraft.

O acaso entra nessas regras, mas de forma controlada. O computador usa um gerador de números pseudoaleatórios: a sequência parece aleatória, porém é calculada a partir de um número inicial, a seed. Com o mesmo programa e a mesma seed, a sequência se repete, e o mapa também.

## O mapa do EcoVerse

O EcoVerse é uma simulação da TAIL em que coelhos comem cenouras e lobos caçam coelhos. O mundo é uma grade de 20 por 20, e cada uma das 400 células passa por um sorteio com pesos: vazio tem peso 40; arbusto, flor e pedra têm 15 cada; obstáculo tem 5. Um segundo sorteio escolhe a variação visual.

Os pesos são o verdadeiro lápis do designer. Aumentar o peso dos obstáculos cria um mundo mais apertado, e aumentar o do vazio abre espaço. Ninguém decide onde fica cada pedra, só com que frequência elas aparecem.

## Cenouras que mudam sem perder a ordem

As cenouras também dependem da seed. A cada ciclo, toda célula vazia do mapa tem 8% de chance de receber uma. Se a seed fosse sempre a mesma, elas surgiriam nos mesmos lugares. A solução é simples: somar à seed o número da geração. Cada ciclo ganha um sorteio novo, que ainda pode ser repetido depois.

## Por que isso importa para IA

O objetivo do EcoVerse é servir de ambiente para aprendizado por reforço. Para comparar dois agentes de forma justa, ajuda colocá-los no mesmo cenário. Para saber se um deles aprendeu mesmo, e não só decorou um mapa, é preciso testá-lo em outros. A seed atende aos dois casos.

Na versão atual do código, os animais ainda se movem por sorteio, e o aprendizado é um próximo passo. O mundo onde eles poderão aprender, porém, já está pronto para ser recriado: basta guardar um número.
