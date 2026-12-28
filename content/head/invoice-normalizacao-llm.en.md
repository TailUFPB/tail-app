---
title: "9 names, one product: how to teach that to a machine"
summary: "“260 Litros” and “260L” mean the same to you, but not to a computer. See how TAIL combines LLMs and rules to normalize product titles."
category: Projects
slug: invoice-llm-normalization
publishedAt: 2026-12-28
authors: TAIL
cover: /images/head/invoice-normalizacao-llm.png
coverAlt: "Shopping cart drawn as a graph of blue square nodes, in the style of the TAIL logo."
relatedUrl: https://github.com/TailUFPB/invoice-data-normalizer
relatedLabel: invoice-data-normalizer on GitHub
---

## The same product, written differently

“Geladeira Electrolux 260 Litros 220 Volts” and “Geladeira Electrolux 260L 220 Volts” are the same refrigerator, described in Portuguese. To a program that compares text letter by letter, they are two products. In catalogs and invoices, abbreviations and typos multiply the problem and get in the way of tasks such as comparing prices.

To normalize is to bring these variations into a standard form. Measuring text similarity alone is not enough: “1L” and “2L” differ by one character, yet they are different products. We need to understand which parts of the title identify the product.

## Extract before comparing

The invoice-data-normalizer, a TAIL project, uses a large language model (LLM) for this reading. The main approach is zero-shot: the model receives instructions without being trained for the task. It does not decide whether two products are the same. It only returns attributes as JSON, such as type, brand, model, capacity and voltage.

## The LLM does not work alone

Before the model, fixed rules standardize units, such as liters to milliliters. After it, other rules clean the answer and build a key from the most stable attributes. Both titles from the beginning become “geladeira | Electrolux | 260000ml | 220v”. Once the keys match, the comparison is simple.

This split uses the best of each side: the LLM handles messy language, and the code takes care of what must be predictable. Even rules need care. An older version read the “4K” of a TV as 4 kg.

## How do we know it works?

The team uses pairs of titles already labeled as the same or different and looks at two measures. Precision shows how many of the matches made by the system were right. Recall shows how many of the true matches it managed to find.

In one of the results saved in the repository, with 835 pairs, precision was 93.7% and recall was 45.7%. In other words, the system rarely joined different products, but it missed more than half of the true matches. One of the errors shows how this happens: the same refrigerator became “536l” in one title and “536000ml” in the other. A formatting detail was enough to separate them.
