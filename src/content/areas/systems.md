---
title: System Security
number: 2
summary: We harden operating systems and software against exploitation, and use deception to catch attackers who get in anyway.
topics:
  - name: Operating system and system call security
    people: [alexios-voulimeneas, antreas-dionysiou]
  - name: Memory safety in binaries
    people: [antreas-dionysiou]
  - name: Deception and data breach detection
    people: [antreas-dionysiou]
  - name: Security of space systems
    people: [vissarion-moutafis, alexios-voulimeneas]
  - name: Security and privacy of machine learning
    people: [antreas-dionysiou]
---

Software runs on layers that attackers know well. We build defenses into those layers: system call interposition that holds up under attack, checks for memory safety in compiled code, and execution techniques that make exploits fail.

When prevention fails, detection has to work. We study deception, such as honeywords and decoy data, that reveals a breach the moment stolen data is used.
