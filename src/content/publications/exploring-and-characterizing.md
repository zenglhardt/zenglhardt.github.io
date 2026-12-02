---
title: Exploring and Characterizing Large Language Models for Embedded System Development and Debugging
authors:
- Zachary Englhardt
- Richard Li
- Dilini Nissanka
- Zhihan Zhang
- Girish Narayanswamy
- Joseph Breda
- Xin Liu
- Shwetak Patel
- Vikram Iyer
venue: Extended Abstracts of the CHI Conference on Human Factors in Computing Systems (CHI LBW), 2024
date: 2024-05-11
tags:
- ai
- hardware
pdf: /pdfs/llm_embedded.pdf
thumbnail: /images/pubs/llm_embedded_thumb.png
video: https://youtu.be/lcTfDHLdwUU
code: https://github.com/ubicomplab/llm-embedded
citation: |
  Zachary Englhardt, Richard Li, Dilini Nissanka, Zhihan Zhang, Girish Narayanswamy, Joseph Breda, Xin Liu, Shwetak Patel, and Vikram Iyer. 2024. Exploring and characterizing large language models for embedded system development and debugging. In Extended Abstracts of the CHI Conference on Human Factors in Computing Systems, 1–9.
bibtex: |
  @inproceedings{englhardt2024exploring,
  title={Exploring and characterizing large language models for embedded system development and debugging},
  author={Englhardt, Zachary and Li, Richard and Nissanka, Dilini and Zhang, Zhihan and Narayanswamy, Girish and Breda, Joseph and Liu, Xin and Patel, Shwetak and Iyer, Vikram},
  booktitle={Extended Abstracts of the CHI Conference on Human Factors in Computing Systems},
  pages={1--9},
  year={2024}}
---

Large language models (LLMs) have shown remarkable abilities to generate code. However, their ability to develop software for physical computing and embedded systems, which requires cross-domain hardware and software knowledge, has not been thoroughly studied. We observe through our experiments and a 15-user pilot study that even when LLMs fail to produce working code, they can generate helpful reasoning about embedded design tasks, as well as specific debugging suggestions for both novice and expert developers. These results highlight the potential to develop AI assistants to dramatically lower the barrier to entry for working with hardware. To evaluate the capabilities and limitations of LLMs, we develop an automated testbench to quantify LLM performance on embedded programming tasks and perform 450 trials. We leverage these findings to analyze how programmers interact with these tools including their productivity and sense of fulfillment and outline a human-AI collaborative workflow for developing and debugging embedded systems.
