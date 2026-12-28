---
title: "9 nomes, um produto: como ensinar isso a uma máquina"
summary: "“260 Litros” e “260L” são iguais para você, mas não para um computador. Veja como a TAIL combina LLMs e regras para normalizar títulos de produtos."
category: Projects
slug: invoice-normalizacao-llm
publishedAt: 2026-12-28
authors: TAIL
cover: /images/head/invoice-normalizacao-llm.png
coverAlt: "Carrinho de compras desenhado como um grafo de nós quadrados azuis, no estilo da logo da TAIL."
relatedUrl: https://github.com/TailUFPB/invoice-data-normalizer
relatedLabel: invoice-data-normalizer no GitHub
---

## O mesmo produto, escrito de outro jeito

“Geladeira Electrolux 260 Litros 220 Volts” e “Geladeira Electrolux 260L 220 Volts” são o mesmo produto. Para um programa que compara textos letra por letra, são dois. Em catálogos e notas fiscais, abreviações e erros de digitação multiplicam esse problema e atrapalham tarefas como comparar preços.

Normalizar é levar essas variações a uma forma padrão. Medir só a semelhança entre textos não basta: “1L” e “2L” diferem em um caractere, mas são produtos distintos. É preciso entender quais partes do título identificam o produto.

## Extrair antes de comparar

O invoice-data-normalizer, projeto da TAIL, usa um modelo de linguagem (LLM) para essa leitura. A abordagem principal é zero-shot: o modelo recebe instruções, sem ser treinado para a tarefa. Ele não decide se dois produtos são iguais. Apenas devolve atributos em JSON, como tipo, marca, modelo, capacidade e voltagem.

## O LLM não trabalha sozinho

Antes do modelo, regras fixas padronizam unidades, como litros para mililitros. Depois dele, outras regras limpam a resposta e montam uma chave com os atributos mais estáveis. Os dois títulos do início chegam a “geladeira | Electrolux | 260000ml | 220v”. Com chaves iguais, a comparação fica simples.

A divisão aproveita o melhor de cada lado: o LLM lida com a linguagem bagunçada, e o código cuida do que precisa ser previsível. Até as regras exigem cuidado. Uma versão antiga lia o “4K” de uma TV como 4 kg.

## Como saber se funciona?

A equipe usa pares de títulos já rotulados como iguais ou diferentes e observa duas medidas. A precisão indica quantas uniões feitas pelo sistema estavam certas. O recall indica quantos pares iguais ele conseguiu encontrar.

Em um dos resultados salvos no repositório, com 835 pares, a precisão foi de 93,7% e o recall, de 45,7%. Ou seja, o sistema raramente uniu produtos diferentes, mas deixou passar mais da metade dos pares iguais. Um dos erros mostra como isso acontece: a mesma geladeira virou “536l” em um título e “536000ml” no outro. Um detalhe de formato bastou para separá-las.
