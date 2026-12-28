---
title: "A whole world inside a number"
summary: "In EcoVerse, rabbits and wolves live on maps nobody drew. Learn about procedural generation and how a seed can recreate the same world."
category: Projects
slug: ecoverse-procedural-generation
publishedAt: 2026-12-28
authors: TAIL
cover: /images/head/ecoverse-geracao-procedural.png
coverAlt: "Rabbit head drawn as a graph of green square nodes, in the style of the TAIL logo."
relatedUrl: https://github.com/TailUFPB/EcoVerse
relatedLabel: EcoVerse on GitHub
---

## Rules instead of drawings

Creating a map by hand gives you control, but it takes time. In procedural generation, instead of drawing every rock, we write rules and let the program build the scene. It is the idea behind the worlds of games like Minecraft.

Chance plays a part in these rules, but in a controlled way. The computer uses a pseudorandom number generator: the sequence looks random, but it is calculated from an initial number, the seed. With the same program and the same seed, the sequence repeats, and so does the map.

## The EcoVerse map

EcoVerse is a TAIL simulation in which rabbits eat carrots and wolves hunt rabbits. The world is a 20 by 20 grid, and each of its 400 cells goes through a weighted draw: empty has a weight of 40; bush, flower and rock have 15 each; obstacle has 5. A second draw picks the visual variation.

The weights are the designer's real pencil. Raising the weight of obstacles creates a tighter world, while raising the weight of empty cells opens up space. Nobody decides where each rock goes, only how often rocks appear.

## Carrots that change but stay repeatable

Carrots depend on the seed too. In each cycle, every empty cell on the map has an 8% chance of receiving one. If the seed never changed, they would always appear in the same places. The solution is simple: add the generation number to the seed. Each cycle gets a new draw that can still be repeated later.

## Why this matters for AI

EcoVerse is meant to be an environment for reinforcement learning. To compare two agents fairly, it helps to place them in the same world. To find out whether one of them really learned, rather than memorizing a map, we need to test it in others. The seed covers both cases.

In the current version of the code, the animals still move at random, and learning is a next step. But the world where they will be able to learn is ready to be recreated: all you need to keep is a number.
