---
title: "How a rat learns its way out of a maze"
summary: "Nobody shows the mAIze rat the way out. It makes mistakes, earns rewards and builds a table of what worked. That is Q-Learning."
category: Projects
slug: maze-q-learning
publishedAt: 2026-12-28
authors: TAIL
cover: /images/head/maize-q-learning.png
coverAlt: "Side view of a rat drawn as a graph of green square nodes, in the style of the TAIL logo."
relatedUrl: https://github.com/TailUFPB/mAIze
relatedLabel: mAIze on GitHub
---

## Learning by trial and error

Imagine entering a maze without a map. You walk, bump into walls and, at some point, find the exit. The second time, you already remember a few turns. Reinforcement learning follows this logic: an agent acts, observes the result and receives a reward, which can be positive or negative.

Q-Learning is one of the best-known algorithms in the field. It keeps a table with a score for every pair of situation and action. That score, called the Q-value, estimates how much reward the agent can still earn by taking that action there. After training, it simply picks the action with the highest score.

## The mAIze labyrinth

In mAIze, a TAIL project, the agent is a rat in a 10 by 10 maze. Its situation is described by four pieces of information: row, column, the contents of a neighboring cell and how many pieces of cheese are left. It has four actions: up, down, left and right.

The rewards say what matters. Reaching the exit is worth 5 points, eating a piece of cheese is worth 1 and each step costs 0.01. That small cost makes a difference: without it, the rat would lose a good reason to avoid unnecessary detours.

## How the table changes

At each step, the rat compares the old score with what it has just discovered: the reward received plus 0.99 times the best score of the next situation. It then adjusts the score in that direction. Little by little, the value of the exit spreads to the cells before it, until a path takes shape.

## Explore or exploit?

If the rat always repeated the best action it knew, it could get stuck on a poor path. So it starts by moving at random and explores less over time. With the game's settings, exploration drops to almost zero around the 50th training run.

You can watch it happen: draw a maze, place the rat, the cheese and the exit, and follow the training next to a chart of rewards. The limitation is instructive too. The table stores scores for specific positions, so moving the walls may require training again.
