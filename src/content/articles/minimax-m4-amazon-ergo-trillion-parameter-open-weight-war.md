---
title: "The Trillion-Parameter Trojan Horse: Inside the Open-Weight War"
subtitle: "Why MiniMax's 2.74-trillion-parameter M4, Amazon's 1.1-trillion Ergo, and Nvidia's Nemotron 4 are giving away frontier model weights to lock developers onto rival silicon."
category: "AI & Silicon"
issue: "Issue 07"
pubDate: "2026-12-04"
readTime: "10 MIN READ"
author: "Margin & Myth Editorial"
featured: false
coverChartType: "china_ai"
coverImage: "/images/articles/minimax-m4-amazon-ergo-trillion-parameter-open-weight-war.jpg"
keyFigures:
  - label: "MiniMax M4 Scale"
    value: "2.74T / 66B"
    note: "Total vs. active MoE parameters; tops 27 of 30 open benchmarks"
  - label: "Output Token Cost"
    value: "$3.10 / 1M"
    note: "3.2x cheaper than GPT-6.2 Sol ($10) & 4.8x under Gemini 4 Neon ($15)"
  - label: "Amazon Ergo Scale"
    value: "1.1T / 55B"
    note: "First AWS open-weight flagship; 400+ tok/s on Trainium3SR chips"
sources:
  - "VentureBeat & MiniMax 78-Page Technical Report: MiniMax M4 2.74T MoE and Ascend 950DT Co-Design (December 3, 2026)"
  - "AWS re:Invent Disclosures, Stratechery & CNBC: Amazon Ergo 1.1T-A55B and Nvidia Nemotron 4 Rollout (December 1-4, 2026)"
  - "Superpower Daily & AI/TLDR Benchmark Audit: Open-Weight Frontier MoE Economics (December 3, 2026)"
summary: "Within 72 hours in December 2026, Shanghai's MiniMax unveiled its 2.74-trillion-parameter M4 model optimized for Huawei Ascend 950DT chips at $3.10 per million output tokens, just as Amazon released its 1.1-trillion-parameter open-weight Ergo model tied to Trainium3SR silicon. Frontier open weights have become a Trojan horse to sell underlying hardware."
faq:
  - q: "How does MiniMax M4 compare in size and price to Western proprietary models like GPT-6.2 Sol and Gemini 4 Neon?"
    a: "MiniMax M4 is a 2.74-trillion-parameter Mixture-of-Experts model with 66 billion active parameters per token and a 1-million-token context window, priced at $3.10 per million output tokens, 3.2 times cheaper than OpenAI's GPT-6.2 Sol ($10.00) and 4.8 times cheaper than Google's Gemini 4 Neon ($15.00)."
  - q: "Why is MiniMax M4's optimization for Huawei Ascend 950DT chips strategically important?"
    a: "By co-designing its 66-billion-active-parameter MoE routing specifically for domestic Huawei Ascend 950DT accelerators, MiniMax demonstrated that Chinese labs can reach frontier performance on 27 of 30 open-weight benchmarks without relying exclusively on export-controlled Nvidia clusters."
  - q: "Why did Amazon launch the 1.1-trillion-parameter Ergo model as an open-weight release?"
    a: "Amazon released Ergo (1.1 trillion total parameters, 55 billion active) under open weights on Hugging Face while optimizing it to run at over 400 tokens per second at $1.00 per million tokens on AWS's custom Trainium3SR chips, using open software to capture enterprise cloud and silicon spend."
---

For the past eighteen months, a comforting consensus held sway in Silicon Valley boardrooms: open-weight artificial intelligence was a charity project for small models, while the multi-trillion-parameter frontier belonged exclusively to closed, proprietary APIs. If an enterprise wanted a model capable of orchestrating hundreds of autonomous coding steps, designing analog circuits, or building three-dimensional simulation environments, it had to pay the toll booth of OpenAI, Anthropic, or Google.

In the first week of December 2026, that toll booth was flanked from both sides of the Pacific within 72 hours.

On December 3, Shanghai-based MiniMax published a 78-page technical report unveiling [MiniMax M4](https://venturebeat.com/technology/minimax-m4-is-here-a-new-frontier-model-optimized-for-non-nvidia-chips-with-open-weights-to-come), a 2.74-trillion-parameter natively multimodal Mixture-of-Experts (MoE) model with an open-weight release commitment that immediately climbed the [Hacker News front page](https://news.ycombinator.com/item?id=50747624) and sent the company's Hong Kong-listed shares surging 19.14 percent on HK$4.785 billion in trading volume.

Just days earlier at AWS re:Invent, Amazon had broken its own long-standing proprietary tradition by releasing [Amazon Ergo](https://ai.com.tw/amazon-ergo/), a 1.1-trillion-parameter open-weight MoE model, while Nvidia countered on December 3 by previewing [Nemotron 4](https://shattered.io/nvidia-nemotron-4-5x-token-speed-nemotron-3-5-decision-8b-dec-3/) with promises of a fivefold leap in token throughput.

When three companies with wildly different geopolitical passports all converge on open-weight models between 1.1 trillion and 2.74 trillion parameters in the same week, something far deeper than open-source altruism is at work. Nobody can run a 2.74-trillion-parameter checkpoint on a consumer laptop. At the trillion-parameter scale, open weights are not a gift to hobbyists. They are a hardware Trojan horse designed to commoditize rival software layers while locking enterprise inference onto specific, non-interchangeable silicon.

## Inside MiniMax M4's 78-Page Ledger: 2.74 Trillion Parameters on Non-Nvidia Silicon

To grasp how the economics of frontier models shifted this week, start with the architecture outlined in MiniMax's M4 technical paper. For most of 2026, MiniMax suffered a brutal valuation compression on the Hong Kong Stock Exchange, falling from its March peak as investors questioned whether an independent Chinese lab could survive a domestic token price war against cash-rich giants like Alibaba and Tencent while facing tightening U.S. semiconductor export controls.

MiniMax M4 was engineered specifically as an answer to that double squeeze. While the model's total parameter count reaches a massive 2.74 trillion, its sparse Mixture-of-Experts routing activates only [66 billion parameters per token](https://superpowerdaily.com/posts/minimax-introduces-m4-with-trillion-parameter-scale-but-weights-will-come-later) across a 1-million-token context window.

Before MiniMax even published the formal paper on December 3, early-access testers using the internal codename "M78" flooded X with demonstrations that caught Western developers off guard. One engineer wired M4 into Claude Code and watched it run autonomously for one hour and 35 minutes from a single text prompt to construct a complete, playable 3D game, generating every three-dimensional mesh, surface texture, and audio effect purely in code without downloading a single external asset. Another tester prompted M4 to visualize one second of global internet traffic using real data; the model wrote the rendering pipeline, compiled the visuals, and scored the audio to output a 2-minute-22-second film.

The 78-page technical report explains why those multi-hour agent runs did not collapse mid-trajectory. Rather than tuning M4 primarily for single-turn conversational polish, MiniMax trained the model around multi-step tool execution across hundreds of turns, where an agent must inspect its own compiler errors or rendered frames and self-correct. Across 30 evaluations reported in the paper, M4 achieved the highest open-weight score on [27 benchmarks](https://venturebeat.com/technology/minimax-m4-is-here-a-new-frontier-model-optimized-for-non-nvidia-chips-with-open-weights-to-come), outperforming open peers from DeepSeek, Moonshot AI, and Zhipu AI across institutional financial modeling, analog circuit design, and desktop computer operation.

| Frontier Model (Dec 2026) | Total / Active Parameters | Context Window | Output API Price (per 1M Tokens) | Primary Silicon Co-Design Target |
| --- | --- | --- | --- | --- |
| **MiniMax M4 (Open-Weight Commitment)** | 2.74T total / 66B active MoE | 1,000,000 tokens | **$3.10** | Huawei Ascend 950DT & non-Nvidia domestic clusters |
| **Amazon Ergo (Open-Weight on HF)** | 1.1T total / 55B active MoE | Enterprise long-context | **$1.00** (on AWS Bedrock) | AWS custom Trainium3SR inference accelerators (400+ tok/s) |
| **Nvidia Nemotron 4 (Open-Weight Preview)** | Frontier Super & 8B Decision tiers | Multi-step agentic | Bundled / Enterprise API | Nvidia Blackwell & Rubin NVLink GPU racks (up to 5x speed) |
| **OpenAI GPT-6.2 Sol (Proprietary)** | Undisclosed frontier dense/MoE | Frontier long-context | **$10.00** | Microsoft Azure / Nvidia & custom accelerator fleet |
| **Google Gemini 4 Neon (Proprietary)** | Adapted from Gemini 4 Carbon | 1,000,000 tokens | **$15.00** | Google custom TPU fleet |

Even more revealing than the benchmark sweep is a single hardware detail buried in the technical report: MiniMax explicitly optimized M4's 66-billion-active-parameter routing for high inference efficiency on domestic **Huawei Ascend 950DT** accelerators.

At $3.10 per million output tokens, M4 undercuts OpenAI's GPT-6.2 Sol ($10.00) by a factor of 3.2 and Google's Gemini 4 Neon ($15.00) by a factor of 4.8. By proving that a 2.74-trillion-parameter model can deliver frontier agentic coding and 3D spatial reasoning while running efficiently on non-Nvidia Chinese silicon, MiniMax has handed domestic cloud buyers a blueprint for escaping the Singapore GPU rental bottleneck.

## Amazon Ergo and the Cloud Landlord's Counter-Attack

Now look across the Pacific at why Amazon and Nvidia suddenly joined the open-weight offensive this week. As [CNBC reported on December 4](https://www.cnbc.com/2026/12/04/aws-nvidia-open-weight-ai.html), U.S. technology giants have watched Chinese labs like DeepSeek, Qwen, and MiniMax capture global developer mindshare by releasing high-performing open-weight models that enterprise engineering teams can fine-tune without handing proprietary data to a closed API monopoly.

For Amazon Web Services, which generates roughly 60 percent of Amazon's operating profit, the rise of closed model APIs posed an existential threat. When a corporate customer pays $15 per million tokens to a closed model provider, the model lab captures the software margin while squeezing the cloud landlord into a low-margin utility pipe. Worse, if Nvidia holds a monopoly on the GPUs running those models, AWS gets squeezed from below on hardware capital expenditure at the exact same time it gets squeezed from above on software margins.

Amazon's release of **Ergo** at re:Invent is a textbook complement-commoditization maneuver. As [Stratechery analyzed](https://stratechery.com/2026/aws-reinvent-structural-security-containing-agents/), AWS paired a coherent agentic security framework with a 1.1-trillion-parameter open-weight model (activating 55 billion parameters per token) that anyone can download from Hugging Face.

Why give away the weights of a 1.1-trillion-parameter model that cost hundreds of millions of dollars to train? Because downloading 2.2 terabytes of raw FP16 model weights from Hugging Face does not magically give a bank or a hospital the hardware to run it. To serve a 1.1-trillion-parameter MoE model in production with low latency, an enterprise needs a tightly coupled cluster of high-bandwidth-memory accelerators.

And as AWS demonstrated this week, Ergo is co-designed with Amazon's new **Trainium3SR** inference chip to scream at more than [400 tokens per second](https://shattered.io/nvidia-nemotron-4-5x-token-speed-nemotron-3-5-decision-8b-dec-3/) at a Bedrock price of just **$1.00 per million tokens**. The open-weight license eliminates the enterprise customer's fear of vendor lock-in at the software layer ("we own the weights and our fine-tuned 'exhaust' data stays inside our VPC"), which paradoxically convinces the enterprise to sign a multi-year compute contract running on Amazon's proprietary Trainium silicon.

Nvidia is playing the exact same game from the opposite end of the wire. By unveiling **Nemotron 4** and its specialized 8-billion-parameter decision model with claims of up to 5x higher token throughput on Nvidia GPU systems, Jensen Huang is ensuring that whenever an enterprise decides to self-host an open-weight agent stack instead of paying OpenAI or AWS, the default weights are pre-tuned to run fastest on CUDA and NVLink.

## Why Europe's 9-Billion Prelude Model Highlights the Compute Divide

The scale of the U.S.-China trillion-parameter battle looks even starker when placed beside Europe's latest open-weight milestone. On the exact same day MiniMax unveiled its 2.74-trillion-parameter M4 architecture, the European open-source consortium OpenEuroLLM announced [Prelude 9B](https://openeurollm.eu/blog/prelude-announcement), a 9-billion-parameter open model that drew more than 800 points on Hacker News.

Prelude 9B is an admirable piece of sovereign linguistic engineering, designed to run locally across European Union languages with strict regulatory compliance. Yet the 300-fold gap in parameter scale between Europe's 9-billion-parameter flagship and Shanghai's 2.74-trillion-parameter MoE exposes the brutal capital threshold of the 2026 frontier.

As machine-learning researcher Sebastian Raschka noted in his December 2026 analysis of [how far behind open-weight models really are](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html), the gap between open weights and closed Western APIs has narrowed to a few months only for laboratories that control massive, vertically integrated accelerator clusters. Training and serving a sparse Mixture-of-Experts model above one trillion total parameters requires high-bisection-bandwidth interconnects across thousands of chips, whether those chips are AWS Trainium3SR pods, Nvidia NVL72 racks, or Huawei Ascend 950DT clusters.

Small, dense models under 30 billion parameters remain essential for edge devices, laptops, and low-latency routing. Indeed, Nvidia's December 3 rollout paired its frontier Nemotron 4 roadmap with a compact 8-billion-parameter decision model specifically built to handle fast routing inside multi-agent pipelines.

Yet the high-margin enterprise replacement cycle, where autonomous software agents refactor million-line codebases, audit legal contracts across a million tokens of context, or synthesize full 3D simulation assets in a single 95-minute run, demands the deep world knowledge stored inside a one-trillion-plus parameter reservoir combined with the low inference cost of a 55-billion to 66-billion active-parameter MoE gate.

## The Delayed-Weight Catch and the Death of Pure Model Margins

Skeptics reading MiniMax's December 3 announcement were quick to point out a telling caveat. As [Superpower Daily noted](https://superpowerdaily.com/posts/minimax-introduces-m4-with-trillion-parameter-scale-but-weights-will-come-later), while MiniMax pledged to release M4 under an open-weight license and published its 78-page architectural report on GitHub, the actual downloadable weights are being held back initially while the company monetizes early demand through its $3.10 API and monthly coding subscriptions.

That staged rollout is not a contradiction; it is the new survival playbook for independent model labs. In a market where a single competitor's release can wipe out 25 percent of an independent AI company's market capitalization in two trading days, MiniMax uses the *promise* and transparency of open weights, backed by verifiable early-access viral demos in Claude Code and 3D rendering, to win global developer loyalty and re-rate its equity, while using the initial API window to harvest high-margin enterprise cash flow.

More broadly, the simultaneous arrival of MiniMax M4 (2.74T), Amazon Ergo (1.1T), and Nvidia Nemotron 4 marks the end of the illusion that raw foundation-model weights can sustain software-like 80 percent gross margins in isolation.

In 1999, technology investors believed that operating systems and browser licenses would extract permanent monopoly rents from the internet, until Linux and open-source web servers turned the base software stack into a free public good that existed to sell cloud hosting, enterprise support, and underlying server chips.

In December 2026, the trillion-parameter MoE layer has reached its Linux inflection point. When an enterprise can run a 1.1-trillion-parameter model on AWS Trainium3SR for $1.00 per million tokens, or a 2.74-trillion-parameter model optimized for Huawei Ascend 950DT for $3.10, paying $10.00 to $15.00 per million tokens for a closed API requires an increasingly heroic leap of faith. The model weights are becoming the free bait; the real empire is the silicon rack underneath.
