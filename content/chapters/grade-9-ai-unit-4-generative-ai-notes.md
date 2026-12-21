---
title: 'Unit 4: Introduction to Generative AI'
grade: 9
board: CBSE
subject: Artificial Intelligence
chapter: 4
kind: Notes
id: grade-9-ai-unit-4-generative-ai-notes
archive: grade-9-ai-unit-4-generative-ai-notes.html
converted: true
---
Grade 9 · Artificial Intelligence · Unit 4

# Unit 4: Introduction to Generative AI

Learn how generative models create content, where they help, and how to use them responsibly.

Unit 4 / Introduction to Generative AI

## Introduction to Generative AI

-   **Generative Artificial Intelligence** uses algorithms trained on existing data to produce new content that resembles human-created content: text, images, audio, code, simulations, or video.
-   **Potential fields:** natural language processing, computer vision, the metaverse, and speech synthesis.
-   Unlike a system that only sorts or labels given examples, a generative model learns patterns in examples and uses those patterns to create a new output.
-   It can produce plausible content, but plausibility does not guarantee truth.

<svg aria-label="Simplified generative AI process: learn patterns from examples, receive a prompt, generate new content, then check the result." class="figure" role="img" viewBox="0 0 820 145"><defs><marker id="a2" markerHeight="8" markerWidth="8" orient="auto" refX="7" refY="4"><path d="M0 0L8 4L0 8Z" fill="#88837c"></path></marker></defs><path class="edge" d="M185 62H224M390 62H429M595 62H634" marker-end="url(#a2)"></path><rect class="node" height="64" rx="6" width="175" x="10" y="30"></rect><text class="cap" text-anchor="middle" x="97" y="54"><tspan x="97">EXAMPLES</tspan><tspan class="detail" dy="17" x="97">training data</tspan></text><rect class="node" height="64" rx="6" width="166" x="224" y="30"></rect><text class="cap" text-anchor="middle" x="307" y="54"><tspan x="307">LEARNED</tspan><tspan class="detail" dy="17" x="307">patterns</tspan></text><rect class="node" height="64" rx="6" width="166" x="429" y="30"></rect><text class="cap" text-anchor="middle" x="512" y="54"><tspan x="512">PROMPT</tspan><tspan class="detail" dy="17" x="512">user’s request</tspan></text><rect class="node" height="64" rx="6" width="176" x="634" y="30"></rect><text class="cap" text-anchor="middle" x="722" y="54"><tspan x="722">NEW OUTPUT</tspan><tspan class="detail" dy="17" x="722">review before use</tspan></text><path class="edge" d="M722 105C722 137 97 137 97 105"></path><text class="detail" text-anchor="middle" x="410" y="132">check accuracy, fairness, privacy, and ownership</text></svg>

-   This is a simplified learning aid; actual model designs differ.
-   The handbook describes generative models as learning structures and patterns from data.

## How do generative models learn?

<div class="grid2"><div class="pair"><h3>Supervised learning / discriminative modelling</h3><ul class="study-points"><li>People provide examples with categories or labels; the model learns to classify items.</li></ul></div><div class="pair"><h3>Unsupervised or self-supervised learning / generative modelling</h3><ul class="study-points"><li>The model examines unlabelled data and finds patterns or structure without a person labelling each example.</li></ul></div></div>

<div class="note"><span class="label">Key distinction</span>A generative model uses learned patterns to create content. The output is newly assembled; it is not automatically a verified copy of a real-world fact.</div>

## Generative AI vs Conventional AI

<table><thead><tr><th>Aspect</th><th>Generative AI</th><th>Conventional AI</th></tr></thead><tbody><tr><td>Goal</td><td>Create new content.</td><td>Analyse, process, or classify existing data.</td></tr><tr><td>Training</td><td>Uses large collections of examples to learn patterns.</td><td>Often uses task-specific algorithms and training.</td></tr><tr><td>Output</td><td>Fresh and sometimes unexpected content.</td><td>More predictable results based on existing data.</td></tr><tr><td>Applications</td><td>Art, music, literature, gaming, design.</td><td>Examples in the handbook: banking, healthcare, image recognition, language processing.</td></tr></tbody></table>

## Types of Generative AI

<div class="grid2"><div class="pair"><h3>GANs (Generative Adversarial Networks)</h3><ul class="study-points"><li>Two networks work together: the <strong>generator</strong> makes data; the <strong>discriminator</strong> examines it and gives feedback.</li><li>They repeat this process as generated data improves.</li><li>Examples in the handbook include portraits of imaginary people and image transformations.</li></ul></div><div class="pair"><h3>VAEs (Variational Autoencoders)</h3><ul class="study-points"><li>Learn the distribution or pattern of the training data, then sample from it to create new data.</li><li>Handbook examples: similar images, image reconstruction, writing drafts, and new sounds or music.</li></ul></div><div class="pair"><h3>RNNs (Recurrent Neural Networks)</h3><ul class="study-points"><li>Handle sequences such as text or music by using earlier inputs to anticipate later ones.</li><li>Examples: generating text in a style, or predicting the next character or word.</li></ul></div><div class="pair"><h3>Autoencoders</h3><ul class="study-points"><li>Learn a compressed representation, then decompress it to restore a version of the original.</li><li>Examples: image denoising, compression, image creation, and drug discovery.</li></ul></div></div>

## Examples of Generative AI

<div class="grid3"><div class="pair"><h3>Art</h3><ul class="study-points"><li>The Next Rembrandt project used data analysis and 3D printing to create a new painting in the artist’s style.</li></ul></div><div class="pair"><h3>Music</h3><ul class="study-points"><li>AIVA creates original music in different genres; generative systems can also remix music.</li></ul></div><div class="pair"><h3>Language</h3><ul class="study-points"><li>Chatbots converse; language-generation systems produce text.</li></ul></div></div>

## Benefits of using Generative AI

<div class="grid3"><div class="pair"><h3>Creativity</h3><ul class="study-points"><li>Explore ideas and create personalised content.</li></ul></div><div class="pair"><h3>Efficiency</h3><ul class="study-points"><li>Automate parts of content creation, saving time and cost.</li></ul></div><div class="pair"><h3>Personalization</h3><ul class="study-points"><li>Tailor content to preferences and behaviour.</li></ul></div><div class="pair"><h3>Exploration</h3><ul class="study-points"><li>Explore design possibilities or complex problems.</li></ul></div><div class="pair"><h3>Accessibility</h3><ul class="study-points"><li>Make content creation easier for people with fewer resources or less technical experience.</li></ul></div><div class="pair"><h3>Scalability</h3><ul class="study-points"><li>Produce large volumes of content efficiently.</li></ul></div></div>

## Limitations of Using Generative AI

<div class="grid2"><div class="pair"><h3>Data bias</h3><ul class="study-points"><li>Biased or incomplete training data can produce biased, inaccurate, or harmful outputs.</li></ul></div><div class="pair"><h3>Uncertainty</h3><ul class="study-points"><li>Outputs can be unexpected or unpredictable.</li></ul></div><div class="pair"><h3>Computational demands</h3><ul class="study-points"><li>Training and generation can require substantial computing resources, time, and cost.</li></ul></div><div class="pair"><h3>Check before relying</h3><ul class="study-points"><li>Generated content may be false, unfair, or misleading; human review is necessary.</li></ul></div></div>

## Hands-on Activity: GAN Paint

-   GAN Paint lets learners switch groups of neurons in a picture-generating network to explore how visual features can be changed.
-   The handbook describes each control (such as “door” or “brick”) as representing 20 neurons and shows how changing them affects the generated scene.
-   **Study point:** treat the activity as an illustration of learned visual patterns and model controls, not as proof that an AI understands objects as a person does.

## Generative AI tools

<table><thead><tr><th>Tool named in handbook</th><th>Use described</th></tr></thead><tbody><tr><td>Artbreeder</td><td>Combine image models; use a text prompt to generate an image.</td></tr><tr><td>Runway ML</td><td>Explore tools for creating and working with generative models.</td></tr><tr><td>ChatGPT / Gemini</td><td>Try text prompts and compare the responses.</td></tr></tbody></table>

-   Tool names and features can change; learn the **type of task** each example demonstrates.
-   The handbook’s comparison activity asks students to compare human-like response, training data and technology, authenticity, internet access, ease of use, text-processing ability, and price.

## How to Use Generative AI Tools in Real-world Scenarios

-   Start with a clear prompt, choose a tool suited to the task, review the result, and revise the request if needed.
-   Example classroom prompts in the handbook ask a tool to summarise a topic, explain a simple website, draft a blog, create a presentation, discuss a research topic, or design an app idea.

<div class="note"><span class="label">Use the output responsibly</span>Check facts, bias, privacy, and ownership. Do not submit generated work as your own or share sensitive personal information.</div>

## Examples of Generative AI Tools

-   The handbook lists these examples by category.
-   Names reflect the handbook edition and may not describe current availability.

<table><thead><tr><th>Category</th><th>Examples listed</th></tr></thead><tbody><tr><td>Video</td><td>Muse AI, Visla AI, Topaz AI</td></tr><tr><td>Text</td><td>ChatGPT, Notion AI, Compose</td></tr><tr><td>Images</td><td>Midjourney, Magic Studio, Pebblely</td></tr><tr><td>Design</td><td>Visus, Piggy AI, Galileo</td></tr><tr><td>Coding</td><td>Bugasura, CodeGPT, Replit Ghostwriter</td></tr><tr><td>Audio</td><td>FineShare, Boomy AI, Playlist AI</td></tr><tr><td>Productivity</td><td>Briefly AI, Socra AI, Leexi AI</td></tr></tbody></table>

## Timeline of Generative AI

<table><thead><tr><th>Year</th><th>Milestone shown in the handbook</th></tr></thead><tbody><tr><td>2011</td><td>IBM Watson</td></tr><tr><td>2013</td><td>Variational Autoencoders (VAEs)</td></tr><tr><td>2014</td><td>Generative Adversarial Networks (GANs)</td></tr><tr><td>2015</td><td>TensorFlow</td></tr><tr><td>2016</td><td>Google DeepMind AlphaGo</td></tr><tr><td>2016–2019</td><td>OpenAI Five</td></tr><tr><td>2017</td><td>Transformers</td></tr><tr><td>2018</td><td>GPT</td></tr><tr><td>2019</td><td>GPT-2</td></tr><tr><td>2020</td><td>GPT-3</td></tr><tr><td>2022</td><td>Midjourney, Stable Diffusion, ChatGPT</td></tr><tr><td>2023</td><td>GPT-4, Bing Chat, Google Bard, LLaMA, Adobe Firefly</td></tr></tbody></table>

## Ethical considerations of using Generative AI

<table><thead><tr><th>Issue</th><th>Why it matters</th></tr></thead><tbody><tr><td>Bias</td><td>Training data can replicate or amplify unfair patterns, causing discriminatory results.</td></tr><tr><td>Misinformation</td><td>Fake news or deepfakes can mislead people and weaken trust.</td></tr><tr><td>Privacy</td><td>Generated or exposed sensitive personal information could be misused.</td></tr><tr><td>Ownership</td><td>Questions arise about rights to generated content and the work used to train models.</td></tr></tbody></table>

## The Potential Negative Impact on Society

-   Deepfakes and false content may spread misinformation or manipulate public opinion.
-   Some tasks may be automated, which can displace people from jobs they previously performed.
-   Sensitive personal information could be exposed or generated and used maliciously.

## Responsible Use of Generative AI

-   Use diverse, representative training data; check outputs for bias and misinformation.
-   Protect privacy and obtain consent.
-   Set clear rules for ownership and attribution of generated content.
-   Discuss social and ethical effects; aim for uses that benefit people.

Revision / quick recall

## Remember the sequence

-   **Examples teach patterns → a prompt guides generation → the model creates content → a person checks it for accuracy, fairness, privacy, and attribution.**

### Glossary

Autoencoder

Model that learns a compressed representation and reconstructs data.

Deepfake

Media generated or altered to make a person appear to say or do something.

Discriminator

In a GAN, the network that evaluates generated data and gives feedback.

GAN

Generative Adversarial Network; a generator and discriminator work together.

Generative AI

AI that creates new content from patterns learned in data.

Generator

In a GAN, the network that produces candidate data.

Prompt

Instruction or input that guides a generative tool’s response.

RNN

Recurrent Neural Network; a model suited to sequential data.

VAE

Variational Autoencoder; learns patterns and samples from them.

-   122–132.
