---
permalink: /
title: "About me"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

I'm a machine learning research scientist and engineer based in New York City. I currently work on applying machine learning to problems in natural language processing. In the past, I have done research on compressed sensing and brain-computer interfaces.

Blog posts
======
{% for post in site.posts %}
- [{{ post.title }}]({{ post.url | relative_url }}) <small>({{ post.date | date: "%B %Y" }})</small>
{% endfor %}
