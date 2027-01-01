---
id: "grade-9-ai-generative-reviewed-grid-academic"
title: "Generative Artificial Intelligence"
subject: "Artificial Intelligence"
grade: 9
board: "CBSE"
chapter: 0
kind: "Notes"
---
## Visual model

![Generative AI study model from examples to output and review](__GRID_BASE__/media/grid-ai-generative.svg)

## What generative AI does

Generative AI produces content such as text, images, audio, video or code using patterns learned from data. A prompt supplies a request or context for generation. The output can look convincing and still contain errors. A classifier might label a photograph as a cat; a generative system might produce a new cat image.

## Learning and generating

During training, a model adjusts its parameters using examples and an objective. During generation, it uses those learned parameters and any supplied context to produce an output. Training and generation are different stages. Some models are trained or adapted with labels, so a generative model is not necessarily trained without supervision.

| Approach | Typical task | Example |
| --- | --- | --- |
| Discriminative | Distinguish categories or predict a label | Label an image as a tree |
| Generative | Produce new content resembling patterns in data | Generate an image of a tree |

These categories describe goals. A larger application can combine both approaches.

## Model families

A generative adversarial network (GAN) trains a generator to produce samples and a discriminator to distinguish generated from training samples. Their competing objectives provide a learning signal. A variational autoencoder (VAE) learns a probabilistic representation and can decode samples from it into new examples.

A recurrent neural network (RNN) processes sequences using information from earlier steps. It can be used for generation, although not every RNN is generative. An autoencoder learns to reconstruct inputs through an internal representation. A basic autoencoder is not automatically a generative model. Transformer models use attention to combine information across positions and can support text generation.

## Applications and limits

A student might use a tool to draft practice questions, explore designs or translate a draft. A teacher can check the result against the prescribed material. Tools can speed up drafting and broaden the ideas explored. They can also produce inaccurate, biased or unsuitable content and require computing resources.

A generated image or recording can mislead people about an event. Training data and prompts can raise privacy and ownership concerns. Use approved tools, avoid sharing private information, check claims against reliable sources, and acknowledge assistance when required. Never treat a realistic appearance as proof of authenticity.

## Classroom investigation

If the teacher provides access to GAN Paint, start with an example scene, select one available feature control and adjust it. Compare the original and edited image. Record the requested change, what actually changed and any unexpected effects. Restore the original before trying another control. A control illustrates learned features; it does not prove human-like understanding. Tool availability and controls may change.

For a real-versus-generated image activity, ask the teacher for two images with documented origins. Record a guess and reasons for each, then check the source information. Visual clues alone cannot prove whether an image was generated.

For a text-tool comparison, give two school-approved tools the same non-sensitive prompt, such as “Explain why a fair die has six outcomes.” ChatGPT and Gemini are examples of text tools named in the handbook. Compare relevance, factual accuracy, clarity and stated limitations. Check each explanation against the lesson. Record the date and any access restrictions because features and prices change.

Examples listed in the handbook include Artbreeder and Midjourney for images, ChatGPT and Gemini for text, and AIVA and Boomy for music or audio. These are historical examples from the handbook. Features and access can change. Choose the output type needed for the task.

## Worked response

A learner asks a tool to create three probability questions. One answer claims that a fair die has five equally likely outcomes. A die numbered 1 to 6 has six outcomes. Correct the answer and check the remaining questions before using the quiz. If the prompt contained a classmate's private details, remove them and follow the school's privacy rules.

## Check and explain

**How does generation differ from classification?**

Classification assigns a category or predicts a label for an input. Generation produces content, such as a new description or image. A system may perform both tasks.

**Why should a realistic image be checked before sharing it as evidence?**

A model can generate a plausible image of an event that did not happen. Check its origin and corroborate the claim with reliable sources.

## Source references

- [CBSE Artificial Intelligence Class IX curriculum, Unit 4](https://cbseacademic.nic.in/web_material/Curriculum27/Sec/417-AI-IX.pdf)
- CBSE/Intel Class IX AI facilitator handbook, Unit 4 (school assignment 260)
- [IBM, What is a generative model?](https://www.ibm.com/think/topics/generative-model)
- [IBM, What is an autoencoder?](https://www.ibm.com/think/topics/autoencoder)
