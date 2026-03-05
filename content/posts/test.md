---
title: "ai poker- my first ai proj"
date: "2025-03-02"
topics:
  - ai
  - projects
---


### figuring out how an agent should think

This was my first attempt at building an AI agent that makes decisions under uncertainty.
I chose poker because it isn’t just about rules. It’s about probability, incomplete information, and trade-offs.

The goal wasn’t to build a perfect poker bot, but to understand how an AI can reason with hidden information, evaluate risk, and make decisions without knowing the full state of the game.

The AI evaluates possible actions (fold, call, raise) based on:

+ hand strength and probability estimates
+ game state (pot size, betting round)
+ simple heuristics to balance risk and reward

Instead of hardcoding moves, I focused on making the decision process explicit and explainable.

decision logic: 
if hand_strength > pot_odds * risk_tolerance:
    return ('call', current_bet_to_call)

^^^ The AI compares expected value rather than hard rules.

What surprised me was how quickly the state space grows, even in a simplified version of poker.
Handling uncertainty and avoiding overly aggressive or overly passive behavior took several iterations.

This project helped me understand:

+ how decision-making differs when information is incomplete
+ why even simple AI agents need clear evaluation metrics
+ how small heuristic changes can drastically affect behavior

More importantly, it made me realize that building AI is as much about defining the right problem as it is about implementing algorithms.

**What i learnt:**
+ hand evaluation is harder than it looks
+ poker is about uncertainty, not strength
+ “learning” doesn’t have to mean neural networks
+ genetic updates can be simple but expressive

This project wasn’t about performance, it was about learning how to think like an AI system.

![snippet of the output](/blog/poker.png)

