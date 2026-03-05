---
title: "my research internship- federated learning with homomorphic encryption"
date: "2024-12-01"
topics:
  - research
  - internships
  - machine learning
---

### my first time interning under dr. preeth r

When I started this internship, I thought I understood machine learning.

You collect data.
You centralize it.
You train a model.
You optimize accuracy.

That mental model broke within the first few weeks.

The question that changed everything: What if the data can’t move?

Not because it’s inconvenient, but because it legally, ethically, and practically shouldn’t.
That was my entry point into Federated Learning.
Instead of bringing data to the model, you bring the model to the data.
And suddenly, machine learning stops being just about optimization, it becomes about coordination, trust, and constraints.

Under Dr. Preeth R, I worked on developing and training a machine learning model within a federated learning framework enhanced with CSP-based Homomorphic Encryption.

In simple terms:
+ Each client trained locally on its private data.
+ Only encrypted model updates were shared.
+ A central aggregator combined those updates using Federated Averaging.
+ The improved global model was redistributed.
+ The cycle repeated.

The model learned.

But it never ***saw*** the raw data.

That idea fascinated me.

### The First Realization: Privacy Is Not Automatic

I initially assumed that federated learning automatically meant “secure.”

It doesn’t.

Even without raw data, gradients can leak information.
Communication overhead can explode.
Heterogeneous data distributions can destabilize convergence.
Adversarial nodes can poison the global model.

This is where the internship became real.

I started exploring:
+ Secure aggregation protocols
+ Differential privacy mechanisms
+ Homomorphic encryption for computation over encrypted parameters
+ Personalized federated approaches for non-IID environments

Homomorphic encryption, especially, felt abstract at first.
The idea that you could compute on encrypted values without decrypting them seemed almost theoretical until we began implementing it and measuring trade-offs.

Security came at a cost.
Computation increased.
Communication became heavier.

Every design decision had consequences.

### The Second Realization: Data Is Never IID

Textbook ML assumes clean, identically distributed data.

Reality doesn’t.

In federated systems:

+ One client might have thousands of samples.
+ Another might have very few.
+ Distributions may be skewed.
+ Feature importance may vary drastically.

The global model has to reconcile all of that.

This was the first time I truly understood why distributed optimization is hard.

It’s not just about math.
It’s about imbalance.

How This Internship Changed Me

Before this, I focused mostly on:
+ Model accuracy
+ Architecture choices
+ Hyperparameter tuning

After this internship, I started thinking about:
+ Where does data live?
+ Who owns it?
+ What are the communication constraints?
+ What are the attack surfaces?
+ What regulations apply?

Machine learning stopped being just an algorithmic problem.

It became a systems problem.

### Where Federated Learning Fits

Federated Learning sits at a strange intersection:
+ Machine Learning
+ Distributed Systems
+ Cryptography
+ Data Governance

And working at that intersection made me more comfortable thinking in layers, not just writing models, but designing learning infrastructures.

### Closing Thought

This internship marked a shift.

From building models
to questioning how models should be built.

From optimizing accuracy
to balancing privacy, security, and efficiency.

Federated learning taught me that sometimes the most important part of AI isn’t the model —

It’s the boundaries you refuse to cross.