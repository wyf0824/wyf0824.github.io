---
layout: single
title: "Curriculum Vitae"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

## Education

**PhD in Computer Science** · HKUST · Sep 2026 – present<br>
Advised by [Prof. Qifeng Chen](https://cqf.io/). Supported by the Hong Kong PhD Fellowship Scheme and the HKUST RedBird PhD Award.

**BSc in Data Science and Technology** · HKUST · Sep 2022 – Jun 2026<br>
Extended Major in Artificial Intelligence, First Class Honours.

Exchange programmes

- École Polytechnique Fédérale de Lausanne (EPFL) · Aug 2024 – Jan 2025
- University of California, Berkeley · Jun – Aug 2024
- Zhiyuan College, Shanghai Jiao Tong University · Jul 2023

## Research Experience

**Research Intern, Ant Group** · Dec 2025 – present<br>
With Dr. Hao Ouyang, I developed [Découpage](/decoupage/) to control camera cuts and dialogue independently in generated video. The model uses speaker visibility to keep silent listeners from mouthing another character’s words.

**Research Assistant, HKUST** · Mar – Nov 2025<br>
With [Prof. Qifeng Chen](https://cqf.io/), I studied how to make synthetic video look realistic while preserving the shapes and motion of objects in the original scene.

**Research Assistant, EPFL VITA Lab** · Sep 2024 – Mar 2025<br>
With [Prof. Alexandre Alahi](https://people.epfl.ch/alexandre.alahi?lang=en), I reproduced motion prediction models and explored self-supervised learning for human motion.

**Research Assistant, HKUST** · Jan 2024 – Mar 2025<br>
With [Prof. Chi-Keung Tang](https://cse.hkust.edu.hk/admin/people/faculty/profile/cktang) and [Prof. Yu-Wing Tai](https://yuwingtai.github.io/), I worked on conversational motion generation and studied how language models plan paths around moving obstacles.

## Publications and Preprints

<ul>
{% for paper in site.publications reversed %}
  <li><a href="{{ paper.paperurl }}">{{ paper.title }}</a> · {{ paper.venue }}{% if paper.co_first %} · Co-first author{% endif %}</li>
{% endfor %}
</ul>

[Full author lists and project links](/publications/)

## Honours and Awards

- Hong Kong PhD Fellowship Scheme (HKPFS)
- HKUST RedBird PhD Award
- Dean’s List, HKUST (Fall 2022 – Spring 2025)
- HKUST Admission Scholarship (half tuition)
- HKSAR Talent Development Scholarship
- HKUST Exchange Scholarship

## Academic Service

Reviewer for ICLR (2026, 2027), CVPR (2026) and NeurIPS (2026).
