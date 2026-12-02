---
title: 'From Classification to Clinical Insights: Towards Analyzing and Reasoning About Mobile and Behavioral Health Data With Large Language Models'
authors:
- Zachary Englhardt
- Jack (Chengqian) Ma
- Margaret E Morris
- Chun-Cheng Chang
- Xuhai "Orson" Xu
- Lianhui Qin
- Daniel McDuff
- Xin Liu
- Shwetak Patel
- Vikram Iyer
equal_contribution:
- Zachary Englhardt
- Jack (Chengqian) Ma
venue: Proceedings of the ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies (IMWUT), 2024
date: 2024-05-15
tags:
- ai
- health
pdf: /pdfs/classification_to_clinical.pdf
thumbnail: /images/pubs/classification_to_clinical_thumb.png
code: https://github.com/ubicomplab/classification-to-clinical
citation: |
  Zachary Englhardt, Chengqian Ma, Margaret E. Morris, Chun-Cheng Chang, Xuhai “Orson” Xu, Lianhui Qin, Daniel McDuff, Xin Liu, Shwetak Patel, and Vikram Iyer. 2024. From Classification to Clinical Insights: Towards Analyzing and Reasoning About Mobile and Behavioral Health Data With Large Language Models. Proceedings of the ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies 8, 2: 56:1-56:25. https://doi.org/10.1145/3659604
bibtex: |
  @article{englhardt2024classification,
  title={From Classification to Clinical Insights: Towards Analyzing and Reasoning About Mobile and Behavioral Health Data With Large Language Models},
  author={Englhardt, Zachary and Ma, Chengqian and Morris, Margaret E and Chang, Chun-Cheng and Xu, Xuhai" Orson" and Qin, Lianhui and McDuff, Daniel and Liu, Xin and Patel, Shwetak and Iyer, Vikram},
  journal={Proceedings of the ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies},
  volume={8},
  number={2},
  pages={1--25},
  year={2024},
  publisher={ACM New York, NY, USA}}
---

Passively collected behavioral health data from ubiquitous sensors could provide mental health professionals valuable insights into patient's daily lives, but such efforts are impeded by disparate metrics, lack of interoperability, and unclear correlations between the measured signals and an individual's mental health. To address these challenges, we pioneer the exploration of large language models (LLMs) to synthesize clinically relevant insights from multi-sensor data. We develop chain-of-thought prompting methods to generate LLM reasoning on how data pertaining to activity, sleep and social interaction relate to conditions such as depression and anxiety. We then prompt the LLM to perform binary classification, achieving accuracies of 61.1%, exceeding the state of the art. We find models like GPT-4 correctly reference numerical data 75% of the time.<br />

While we began our investigation by developing methods to use LLMs to output binary classifications for conditions like depression, we find instead that their greatest potential value to clinicians lies not in diagnostic classification, but rather in rigorous analysis of diverse self-tracking data to generate natural language summaries that synthesize multiple data streams and identify potential concerns. Clinicians envisioned using these insights in a variety of ways, principally for fostering collaborative investigation with patients to strengthen the therapeutic alliance and guide treatment. We describe this collaborative engagement, additional envisioned uses, and associated concerns that must be addressed before adoption in real-world contexts.
