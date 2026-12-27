---
permalink: /
title: "About Me"
seo_title: "Yifan Wang – Audio-Video Generation at HKUST"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<div class="intro-card">
  <p>I’m <strong>Yifan Wang</strong>, a PhD student in Computer Science at the <a href="https://hkust.edu.hk/">Hong Kong University of Science and Technology</a> (HKUST), advised by <a href="https://cqf.io/">Prof. Qifeng Chen</a>. My PhD is supported by the Hong Kong PhD Fellowship Scheme (HKPFS).</p>
  <p>I study <strong>controllable audio-video generation</strong>. How can a filmmaker cut to a listener mid-sentence while the speaker’s voice continues off screen? At Ant Group, I work with Dr. Hao Ouyang on <a href="/decoupage/">Découpage</a>, which lets filmmakers time camera cuts and dialogue independently in a screenplay.</p>
  <p>My earlier work explored how to make simulated videos look realistic and how to generate and edit human motion through conversation.</p>
</div>

## News

<ul class="news-feed">
  <li><time datetime="2026-12">Dec 2026</time><span>Our paper <a href="/decoupage/">Découpage</a> was accepted at <strong>ICLR 2027</strong>.</span></li>
  <li><time datetime="2026-09">Sep 2026</time><span>I started my PhD at HKUST with Prof. Qifeng Chen.</span></li>
  <li><time datetime="2026-06">Jun 2026</time><span>I graduated from HKUST with First Class Honours in Data Science and Technology, with an Extended Major in Artificial Intelligence.</span></li>
</ul>

## Selected Publications

{% for paper in site.publications reversed %}
{% if paper.selected %}
{% include paper.html %}
{% endif %}
{% endfor %}

[All publications and preprints](/publications/) · [Curriculum vitae](/cv/)
