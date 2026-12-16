---
title: Cryptography
number: 3
summary: We design protocols that keep data private while it is stored and computed on in the cloud, and attack the ones that leak.
topics:
  - name: Encrypted databases and leakage-abuse attacks
    people: [lilika-markatou]
  - name: Privacy amplification and differential privacy
    people: [andreas-athanasiou, lilika-markatou]
  - name: Hardness assumptions in code-based cryptography
    people: [tjitske-koster]
---

Encryption protects data at rest, but cloud services need to search and compute on it. Every such scheme leaks something: access patterns, result sizes, timing. We measure exactly what leaks, show how attackers can reconstruct data from it, and design protocols that leak less.

We also study the mathematical problems that new cryptographic schemes rely on, and how privacy guarantees combine and amplify across systems.
