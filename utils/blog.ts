export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  content: string;
  body: string;
  published: boolean;
};

export const blogs: BlogPost[] = [
  {
    slug: "journey-back-into-ai-llms",
    title: "Journey back into AI/LLMs",
    description: "Understanding how LLM requests work",
    date: "2026-12-23",
    tags: ["AI", "LLMs"],
    content: `Since we're in the AI renaissance, I believe that as a developer, you need to keep up with AI, whether you like it or not. That's why I decided to revisit AI and LLMs from the beginning and dive deep into its system.

I started by exploring the Chat Completions API across different LLM providers. I noticed many providers offer OpenAI-compatible APIs, making it possible to use OpenAI's client library to interact with their models with little changes, often just switching the base URL and API key.

Afterwards, I built a small project to experiment with different models from OpenAI, Google Gemini, Groq, and two models accessed through OpenRouter (Liquid AI and NVIDIA).

I experimented with their response speeds, explored reasoning-effort settings where supported, and looked into how streaming works.`,
    body: `## How a request works

Usually, the user sends a message, the LLM processes the input and generates an output, either as a complete response or in streamed chunks.

A typical chat request contains three message roles: system, user and assistant.

The system message provides instructions on how the model should behave. The user message contains the input from the person using the application, while the assistant generates a response based on the conversation.

## Talking to different providers

I used the OpenAI client library to communicate with different models, changing the base URL and API key depending on the provider. There are also platforms like OpenRouter that provide a single base URL to access models from different providers.

## Streaming and reasoning

Then there's streaming, which is commonly used because it allows the server to send response chunks as soon as they're available, rather than making the user wait for the complete response.

We also have reasoning effort, which controls how much effort a reasoning model spends working through a problem. Increasing it can help with more complex tasks, although it doesn't guarantee better results.

## What I noticed

After testing five different LLMs, I noticed significant performance differences. Some were faster, while others provided more detailed or better-reasoned responses. These differences are influenced by several factors, including model architecture, inference infrastructure, reasoning effort and response length.`,
    published: true,
  },
];

export function getPublishedBlogs() {
  return blogs
    .filter((post) => post.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getBlogBySlug(slug: string) {
  return getPublishedBlogs().find((post) => post.slug === slug);
}

export function formatBlogDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
