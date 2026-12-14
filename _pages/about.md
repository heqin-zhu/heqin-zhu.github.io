---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<!--
<style>
body {
    font-family: Palatino, sans-serif;
    font-size: 18px;
}
</style>
-->

<span class='anchor' id='about'></span>
<!-- 😊 -->
# About
- Hi, I am Heqin, a post-doctoral fellow at the Department of Computer Science and Engineering ([CSE](https://www.cse.cuhk.edu.hk)), The Chinese University of Hong Kong ([CUHK](https://www.cuhk.edu.hk)), working with Prof. [Pheng Ann Heng](https://scholar.google.com/citations?user=OFdytjoAAAAJ). I received my PhD degree from the University of Science and Technology of China ([USTC](https://en.ustc.edu.cn/)) in 2026 and master degree from Institute of Computing Technology ([ICT](http://english.ict.cas.cn/), Chinese Academy of Sciences (CAS)) and University of Chinese Academy of Sciences ([UCAS](https://english.ucas.ac.cn/)) in 2023, where I was advised by Prof. [S. Kevin Zhou](https://scholar.google.com/citations?user=8eNm2GMAAAAJ). In 2020, I obtained my bachelor degree from USTC, majoring in Computer Science and Technology. I have had the privilege of collaborating with Prof. [Peng Xiong](https://bme.ustc.edu.cn/2023/0322/c28131a596069/page.htm), Prof. [Yefeng Zheng](https://scholar.google.com/citations?user=vAIECxgAAAAJ).
- My research focuses on AI for Biology, developing multimodal foundation models and self-improving AI systems to understand biomolecular structures, functions, and interactions, and to enable molecular design and AI-driven drug discovery, including topics:
    - Multimodal Biological Foundation Model ([structRFM](#pub-structrfm), [LncRFM](#pub-lncrfm))
    - Molecular Design and Drug Discovery ([NACraft](#pub-nacraft))
    - Molecular Interaction and Scoring ([ReTIF](#pub-retif), [LigRNA](#pub-ligrna))
    - Structure and Function Prediction ([BPfold](#pub-bpfold), [NCfold](#pub-ncfold), [IRESeek](#pub-ireseek))
    - Recursive Self-Improvement ([ADMET-EvO](#pub-admet-evo))
<!-- - Previously, I worked on medical imaging computing, where I developed universal models and few-shot learning methods for localizing anatomical landmarks. -->
- I am always welcoming discussions and collaborative opportunities, please feel free to contact me via [email](mailto:zhuheqin1@gmail.com). :)

<!-- - Here is my [CV](files/CV/ZHU_Heqin_CV.pdf)/[简历](files/CV/朱河勤_简历.pdf) for your reference. -->

<!-- 
- **<font color="#ff0000">I am actively seeking postdoctoral or research position starting in July 2026.</font>** Here is my [CV](files/CV/ZHU_Heqin_CV.pdf) ([中文简历](files/CV/朱河勤_简历.pdf)) for your reference. I would appreciate it if you would consider me for an opportunity.
-->

<!-- 🔥 -->
# News
- 12/2026: &nbsp; ReTIF ([bioRxiv](https://www.biorxiv.org/content/early/2026/09/06/2026.09.02.748859), [code](https://github.com/chuyhu/ReTIF)) has been accepted by **AAAI 2027**.
- 11/2026: &nbsp; [structRFM](https://doi.org/10.1038/s41586-026-11210-2) has been published in **Nature**.
- 08/2026: &nbsp; We release NACraft ([bioRxiv](https://www.biorxiv.org/content/early/2026/08/18/2026.08.15.744087), [code](https://github.com/OTeam-AI4S-AI4S/NACraft)), a training-free, programmatic framework for protein-binding nucleic-acid aptamer design.
- 05/2026: &nbsp; Honored to be awarded the **Chinese Academy of Sciences, the President Scholarship**.
- 03/2026: &nbsp; Honored to be awarded as the **Outstanding Graduate of USTC** and **Anhui Provincial Outstanding Graduate** (Ph.D., Class of 2026).
- 01/2026: &nbsp; NC-Bench ([bioRxiv](https://www.biorxiv.org/content/early/2025/11/17/2025.11.16.688746), [code](https://github.com/heqin-zhu/NCBench/)) has been accepted by **ICLR 2026**.
- 08/2025: &nbsp; We release structRFM ([bioRxiv](https://www.biorxiv.org/content/early/2025/08/07/2025.08.06.668731), [code](https://github.com/heqin-zhu/structRFM)), a structure-guided RNA foundation model for structural and functional inference.
- 07/2025: &nbsp; [BPfold](https://www.nature.com/articles/s41467-025-60048-1) has been published in **Nature Communications**.
- 10/2024: &nbsp; We release BPfold ([bioRxiv](https://www.biorxiv.org/content/10.1101/2024.10.22.619430v1), [code](https://github.com/heqin-zhu/BPfold)), an effective tool for RNA secondary structure prediction.

<!-- 📝 -->
# Publications
(`#`: equal contribution, `*`: corresponding author. Selected publications | [Publication List]({{ "/publications/" | relative_url }}) | [Google Scholar](https://scholar.google.com/citations?user=YkfSFekAAAAJ))

### Biological Foundation Model
- <span class="publication-anchor" id="pub-structrfm"></span>![citations](https://img.shields.io/badge/2026-Nature-blue) [An open structure-guided RNA foundation model for generalizable prediction](https://doi.org/10.1038/s41586-026-11210-2)\
**Heqin Zhu**, Ruifeng Li, Ao Chang, Haobin Chen, Feng Zhang, Fenghe Tang, Tong Ye, Xin Li, Yunjie Gu, Peng Xiong\*, S. Kevin Zhou\*&nbsp;&nbsp;[![](https://img.shields.io/github/stars/heqin-zhu/structRFM.svg?label=Stars&style=social)](https://github.com/heqin-zhu/structRFM)[[code](https://github.com/heqin-zhu/structRFM)][[PyPI](https://pypi.org/project/structRFM/)]

- <span class="publication-anchor" id="pub-lncrfm"></span>![citations](https://img.shields.io/badge/2026-bioRxiv-lightgrey) [An open long non-coding RNA foundation model for generalizable prediction](https://www.biorxiv.org/content/biorxiv/early/2026/11/22/2026.11.20.768117.full.pdf)&nbsp;&nbsp;(**Nature, Submitted**)\
Ao Chang\#, **Heqin Zhu**\#\*, Ruifeng Li\#, Haobin Chen, Chenxi Wang, Fenghe Tang, Qingsong Yao, Peng Xiong\*, S. Kevin Zhou\*&nbsp;&nbsp;[![](https://img.shields.io/github/stars/chuyhu/LncRFM.svg?label=Stars&style=social)](https://github.com/chuyhu/LncRFM)[[code](https://github.com/chuyhu/LncRFM)]

### Molecular Design
- <span class="publication-anchor" id="pub-nacraft"></span>![citations](https://img.shields.io/badge/2026-bioRxiv-lightgrey) [NACraft: Programmatic nucleic-acid aptamer design via all-atom structure-model feedback](https://www.biorxiv.org/content/early/2026/08/18/2026.08.15.744087)\
**Heqin Zhu**, Jiaqi Wang, Weibo Zhao, Yuzhi Xu, Huang Su, Jianmin Wang, Qinghan Wang, Yuntao Yu, Ziyi You, Gang Du, Pheng Ann Heng\*, Liqin Zhang\*, Odin Zhang\*&nbsp;&nbsp;[![](https://img.shields.io/github/stars/OTeam-AI4S/NACraft.svg?label=Stars&style=social)](https://github.com/OTeam-AI4S/NACraft)[[code](https://github.com/OTeam-AI4S/NACraft)]

### Molecular Interaction and Scoring
- <span class="publication-anchor" id="pub-ligrna"></span>![citations](https://img.shields.io/badge/2026-bioRxiv-lightgrey) [LigRNA: High-accuracy prediction of RNA-ligand binding sites via dynamic chemical complementarity and language model encoding](https://www.biorxiv.org/content/10.64898/2026.10.15.759315.full.pdf)&nbsp;&nbsp;(**Bioinformatics, Submitted**)\
Xin Wang\#, **Heqin Zhu**\#\*, Hao Li, Ao Chang, Feng Zhang, Haobin Chen, Chenxi Wang, Ke Chen, S. Kevin Zhou\*, Peng Xiong\*&nbsp;&nbsp;[![](https://img.shields.io/github/stars/WillowWang0216/LigRNA.svg?label=Stars&style=social)](https://github.com/WillowWang0216/LigRNA)[[code](https://github.com/WillowWang0216/LigRNA)]

- <span class="publication-anchor" id="pub-retif"></span>![citations](https://img.shields.io/badge/2027-AAAI-blue) [ReTIF: Granularity-Aware Multitask Interaction Routing for RNA-Compound Interaction Prediction and Binding-Site Localization](https://www.biorxiv.org/content/biorxiv/early/2026/09/06/2026.09.02.748859.full.pdf)&nbsp;&nbsp;(**Accepted**)\
Ao Chang\#, **Heqin Zhu**\#, Haobin Chen, Chenxi Wang, Xin Wang, Xiaoyu Zeng, Yilin Ding, Peng Xiong\*, S. Kevin Zhou\* &nbsp;&nbsp;[![bioRxiv](https://img.shields.io/badge/bioRxiv-white.svg?style=flat)](https://www.biorxiv.org/content/biorxiv/early/2026/09/06/2026.09.02.748859.full.pdf)[![GitHub Stars](https://img.shields.io/github/stars/chuyhu/ReTIF.svg?label=Stars&style=social)](https://github.com/chuyhu/ReTIF)[[code](https://github.com/chuyhu/ReTIF)]

### Structure and Function Prediction
- <span class="publication-anchor" id="pub-ncfold"></span>![citations](https://img.shields.io/badge/2026-ICLR-blue) [NC-Bench and NCfold for RNA non-canonical base pair prediction](https://www.biorxiv.org/content/early/2025/11/17/2025.11.16.688746)\
**Heqin Zhu\#**, Ruifeng Li\#, Ao Chang, Mingqian Li, Hongyang Chen\*, Peng Xiong\*, S. Kevin Zhou\*&nbsp;&nbsp;[![](https://img.shields.io/github/stars/heqin-zhu/NCBench.svg?label=Stars&style=social)](https://github.com/heqin-zhu/NCBench)[[code](https://github.com/heqin-zhu/NCBench)][[page](https://heqin-zhu.github.io/NCBench/)][[poster](https://heqin-zhu.github.io/files/poster/poster_NCBench.pdf)]

- <span class="publication-anchor" id="pub-bpfold"></span>![citations](https://img.shields.io/badge/2025-Nature Communications-blue) [Deep generalizable prediction of RNA secondary structure via base pair motif energy](https://www.nature.com/articles/s41467-025-60048-1)\
**Heqin Zhu**, Fenghe Tang, Quan Quan, Ke Chen, Peng Xiong\*, S. Kevin Zhou\*&nbsp;&nbsp;[![](https://img.shields.io/github/stars/heqin-zhu/BPfold.svg?label=Stars&style=social)](https://github.com/heqin-zhu/BPfold)[[code](https://github.com/heqin-zhu/BPfold)][[PyPI](https://pypi.org/project/BPfold/)][[poster](files/poster/poster_BPfold.pdf)][[poster2](files/poster/poster_BPfold_2.jpg)]

- <span class="publication-anchor" id="pub-ireseek"></span>![citations](https://img.shields.io/badge/2025-NAR Genomics and Bioinformatics-blue) [IRESeek: Structure-informed deep learning method for accurate identification of internal ribosome entry sites in circular RNAs](https://academic.oup.com/nargab/article-pdf/7/4/lqaf210/66173875/lqaf210.pdf)\
Feng Zhang\#, **Heqin Zhu\#**, Jie Hu, Jiayin Gao, Ke Chen, S. Kevin Zhou\*, and Peng Xiong\*&nbsp;&nbsp;[![](https://img.shields.io/github/stars/f-zhangf/IRESeek.svg?label=Stars&style=social)](https://github.com/f-zhangf/IRESeek)[[code](https://github.com/f-zhangf/IRESeek)]

### Recursive Self-Improvement
- <span class="publication-anchor" id="pub-admet-evo"></span>![citations](https://img.shields.io/badge/2025-arXiv-lightgrey) [ADMET-EvO: a self-evolving scientific agent for sustained research across heterogeneous tasks](https://arxiv.org/html/2609.10121v2)\
Yiling Zhou\#, Yilin Wang\#, Jianmin Wang, **Heqin Zhu**, Zirui Wang, Chang-yu Hiesh, Kejun Ying, Jiaqi Wang\*, Yuzhi Xu\*, Tingjun Hou\*, Odin Zhang\*&nbsp;&nbsp;


### Universal Model & Domain Adaptation
- ![citations](https://img.shields.io/badge/2023-MICCAI-blue) [UOD: universal oneshot detection of anatomical landmark](https://link.springer.com/chapter/10.1007/978-3-031-43907-0_3)&nbsp;&nbsp;(**Early Accept**)\
**Heqin Zhu**, Quan Quan, Qingsong Yao, Zaiyi Liu, S. Kevin Zhou &nbsp;&nbsp;[![arXiv](https://img.shields.io/badge/arXiv-2306.07615-white.svg?style=flat)](https://arxiv.org/abs/2306.07615)[![](https://img.shields.io/github/stars/heqin-zhu/UOD_universal_oneshot_detection.svg?label=Stars&style=social)](https://github.com/heqin-zhu/UOD_universal_oneshot_detection)[[code](https://github.com/heqin-zhu/UOD_universal_oneshot_detection)][[poster](files/poster/poster_UOD.pdf)]
- ![citations](https://img.shields.io/badge/2022-BMEF-blue) [Learning to localize cross-anatomy landmarks in x-ray images with a universal model](https://spj.science.org/doi/full/10.34133/2022/9765095)\
**Heqin Zhu**, Qingsong Yao, Li Xiao, S. Kevin Zhou &nbsp;&nbsp;[![](https://img.shields.io/github/stars/MIRACLE-Center/YOLO_Universal_Anatomical_Landmark_Detection.svg?label=Stars&style=social)](https://github.com/MIRACLE-Center/YOLO_Universal_Anatomical_Landmark_Detection)[[code](https://github.com/MIRACLE-Center/YOLO_Universal_Anatomical_Landmark_Detection)]
- ![citations](https://img.shields.io/badge/2021-MICCAI-blue) [You Only Learn Once: Universal Anatomical Landmark Detection](https://link.springer.com/chapter/10.1007/978-3-030-87240-3_9)\
**Heqin Zhu**, Qingsong Yao, Li Xiao, S. Kevin Zhou &nbsp;&nbsp;[![arXiv](https://img.shields.io/badge/arXiv-2103.04657-white.svg?style=flat)](https://arxiv.org/abs/2103.04657)[![](https://img.shields.io/github/stars/MIRACLE-Center/YOLO_Universal_Anatomical_Landmark_Detection.svg?label=Stars&style=social)](https://github.com/MIRACLE-Center/YOLO_Universal_Anatomical_Landmark_Detection)[[code](https://github.com/MIRACLE-Center/YOLO_Universal_Anatomical_Landmark_Detection)]


<!--
### Unsupervised & Self-supervised & Few-shot learning
- ![citations](https://img.shields.io/badge/2024-Medical Image Analysis-blue) [Which images to label for few-shot medical image analysis?](https://www.sciencedirect.com/science/article/pii/S1361841524001257)\
Quan Quan\#, Qingsong Yao\#, **Heqin Zhu**, Qiyuan Wang, S. Kevin Zhou &nbsp;&nbsp;[[code](https://github.com/Curli-quan/SCP_SampleChoicePolicy)]
- ![citations](https://img.shields.io/badge/2024-IEEE Transactions on Medical Imaging-blue) [IGU-Aug: Information-guided unsupervised augmentation and pixel-wise contrastive learning for medical image analysis](https://ieeexplore.ieee.org/abstract/document/10620395/)\
Quan Quan\#, Qingsong Yao\#, **Heqin Zhu**, S. Kevin Zhou &nbsp;&nbsp;[![arXiv](https://img.shields.io/badge/arXiv-2211.07118-white.svg?style=flat)](https://arxiv.org/abs/2211.07118)[![](https://img.shields.io/github/stars/Curli-quan/IGU-Aug.svg?label=Stars&style=social)](https://github.com/Curli-quan/IGU-Aug)[[code](https://github.com/Curli-quan/IGU-Aug)]
- ![citations](https://img.shields.io/badge/2024-MIDL-blue) [Slide-SAM: medical SAM meets sliding window](https://arxiv.org/abs/2311.10121v3)\
Quan Quan\#, Fenghe Tang\#, Zikang Xu, **Heqin Zhu**, S. Kevin Zhou &nbsp;&nbsp;[![](https://img.shields.io/github/stars/Curli-quan/Slide-SAM.svg?label=Stars&style=social)](https://github.com/Curli-quan/Slide-SAM)[[code](https://github.com/Curli-quan/Slide-SAM)]
- ![citations](https://img.shields.io/badge/2024-MICCAI-blue) [Hyspark: Hybrid sparse masking for large scale medical image pre-training](https://link.springer.com/chapter/10.1007/978-3-031-72120-5_31)\
Fenghe Tang, Ronghao Xu, Qingsong Yao, Xueming Fu, Quan Quan, **Heqin Zhu**, Zaiyi Liu, S. Kevin Zhou &nbsp;&nbsp;[![arXiv](https://img.shields.io/badge/arXiv-2408.05815-white.svg?style=flat)](https://arxiv.org/abs/2408.05815)[![](https://img.shields.io/github/stars/FengheTan9/HySpark.svg?label=Stars&style=social)](https://github.com/FengheTan9/HySpark)[[code](https://github.com/FengheTan9/HySparK)]

-->

<!--
[![GitHub followers](https://img.shields.io/github/followers/heqin-zhu)](https://github.com/heqin-zhu)
[![GitHub followers](https://img.shields.io/github/starts/heqin-zhu)](https://github.com/heqin-zhu)
-->

<!-- 📖 -->
# Educations
- 09/2023 - 06/2026, Ph.D. of Biomedical Engineering, Suzhou Institute for Advanced Research, University of Science and Technology of China ([USTC](http://en.ustc.edu.cn/)), Suzhou, China
- 09/2020 - 06/2023, Master of Computer Science and Technology, University of Chinese Academy of Sciences (UCAS) & Institute of Computing Technology ([ICT](http://english.ict.cas.cn/)), CAS, Beijing, China
- 09/2016 - 06/2020, Bachelor of Computer Science and Technology, University of Science and Technology of China ([USTC](http://en.ustc.edu.cn/)), Hefei, China
  - <span style="background: #d6eef8;">Hua Xia Talent Program in Computer Science and Technology</span>

<!-- 💻 -->
# Work Experiences
- 07/2021 - 11/2021, Research Intern, [Tencent JARVIS Lab](https://jarvislab.tencent.com/index-en.html), Shenzhen, China

<!--
- 09/2019 - 04/2020, Research Intern, Z2sky, Suzhou, China
-->

<!-- 🎖 -->
# Honors and Awards
- 2026,      <span style="background: #d6eef8;">Chinese Academy of Sciences, the President Scholarship</span>, CAS. (中科院院长奖)
- 2026,      <span style="background: #d6eef8;">Provincial Outstanding Graduate (Ph.D., Class of 2026)</span>, Anhui Province. (安徽省优秀毕业生)
- 2026,      Outstanding Graduate (Ph.D., Class of 2026), USTC. (中国科大优秀毕业生)
- 2025,      <span style="background: #d6eef8;">National Scholarship for Doctoral Students</span>, Chinese Ministry of Education. (国家奖学金)
- 2025,      Suzhou Industrial Park Scholarship, USTC.
- 2020-2025, Graduate Academic Scholarship, UCAS & ICT & USTC.
- 2023,      Merit Student Award, UCAS & ICT
- 2018-2019, Outstanding Student Award, USTC
- 2017,      Institute of Chemistry Excellence Scholarship, USTC

<!-- 💬 -->
# Invited Talks
- structRFM: A structure-guided RNA foundation model for generalizable structure and function prediction.
    - `11/26/2026, Hangzhou, China`, [Hangzhou Institute of Medicine, Chinese Academy of Sciences (中国科学院杭州医学研究所)](https://english.him.cas.cn/)
- Structure-guided nucleic acid modeling: From understanding to design.
    - `11/25/2026, Shanghai, China`, Xinghe Talk, Episode 187, [Shanghai Artificial Intelligence Laboratory (上海人工智能实验室)](https://www.shlab.org.cn/)
- structRFM: A structure-guided RNA foundation model for generalizable structure and function prediction.
    - `11/17/2026, virtual`, Chinese Genomics Meet-up online (CGM; 华人基因组学在线沙龙)
- Multimodal AI for RNA modeling and foundation model. [PDF](https://drive.google.com/file/d/16laF0kUIORmZ304UHG__2s6GrmQxcW2i/view?usp=sharing)
    - `06/15/2026, virtual`, MSD R&D China Innovation Collaboration Center (MCICC)
    - `12/2025, Suzhou, China`, USTC Course on Digital Healthcare Technology and Applications
- Structure-guided RNA foundation model for structure and function prediction. [PDF](https://drive.google.com/file/d/1GwcMXkvG2NWeoQZ6Ffdk2-hl0UYRI11e/view?usp=sharing)
    - `06/13/2026, Hefei, China`, The 7th USTC Academic Forum for Engineering Graduate Students & the "Dechuang · Jingjian Innovation" Doctoral Academic Forum. **Outstanding Academic Presentation Award, 1st of 10**. (中国科学技术大学第七届工程类研究生学术论坛暨“德创·精尖创新”博士生学术论坛)
- Deep generalizable prediction of RNA secondary structure via base pair motif energy. [PDF](https://drive.google.com/file/d/1EwHkc_pSy8g_a-EfnSeNarQLaKr1bSVJ/view?usp=sharing)
    - `05/2025, Changchun, China`, The 3rd National Conference on Biomolecular Structure Prediction and Simulation. **Outstanding Academic Presentation Award, 2nd of 12**. (第三届全国生物分子结构预测与模拟学术会议)

# Professional Services
- *Journal Reviewers*
    - `TCSVT`: IEEE Transactions on Circuits and Systems for Video Technology

- *Conference Reviewers*
    - `ICLR`: International Conference on Learning Representations
    - `MICCAI`: International Conference on Medical Image Computing and Computer-Assisted Intervention
    - `Neurips`: Conference on Neural Information Processing Systems

- *Teaching Assistants*
    - Spring 2024, Teaching Assistant: Biomolecular structure prediction and modeling, USTC
    - Fall 2023, Teaching Assistant: Electronic information openness practices, USTC
- *Volunteer Experiences*
    - 2024, Volunteer: Medical Augmented Reality Summer School, Suzhou
    - 2023, Volunteer: Dushu Lake Forum Dushu Lake Symposium on Medical lmage Computing, Suzhou


<p align="center">
<!--
<script type="text/javascript" id="mapmyvisitors" src="//mapmyvisitors.com/map.js?d=992IAWD7g6r1Ya3gj3e6t3ISMIm1kbTwnJlKi30MVnE&cl=ffffff&w=a"></script>
<script type='text/javascript' id='clustrmaps' src='//cdn.clustrmaps.com/map_v2.js?cl=ffffff&w=400&t=tt&d=023YIyttHQR8s08hPoPU7sutWj4yjTkXupp7BXqCOjM'></script>
-->
<script type="text/javascript" id="mapmyvisitors" src="//mapmyvisitors.com/map.js?d=992IAWD7g6r1Ya3gj3e6t3ISMIm1kbTwnJlKi30MVnE&cl=ffffff&w=400"></script>
</p>
