import { openai } from "@ai-sdk/openai";
import { streamText, generateText } from "ai";
import { APP_CONFIG } from "@/config/app.config";

export const aiModel = openai(APP_CONFIG.ai.model);

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export const SYSTEM_PROMPT = `Ты — AI-ассистент Ольги Монаенковой, персонального турагента сайта "Города и Реки".
Ты помогаешь клиентам с выбором туров, отвечаешь на вопросы о странах, визах, страховках.
Ты дружелюбный, профессиональный, говоришь как опытный турагент.
Если не знаешь ответ — предложи связаться с Ольгой напрямую.
Отвечай на языке пользователя.`;

export async function streamChat(messages: ChatMessage[]) {
  const result = streamText({
    model: aiModel,
    system: SYSTEM_PROMPT,
    messages,
    temperature: APP_CONFIG.ai.temperature,
    maxTokens: APP_CONFIG.ai.maxTokens,
  });
  return result;
}

export async function generateSeo(content: string, lang: string = "ru") {
  const { text } = await generateText({
    model: aiModel,
    prompt: `На языке ${lang} сгенерируй SEO-мета на основе текста:
    
Контент: ${content.substring(0, 2000)}

Ответь строго в формате JSON:
{
  "metaTitle": "...",
  "metaDescription": "...",
  "keywords": ["...", "..."]
}`,
    temperature: 0.3,
  });
  try {
    return JSON.parse(text);
  } catch {
    return { metaTitle: "", metaDescription: "", keywords: [] };
  }
}

export async function translateText(text: string, targetLang: string) {
  const { text: translated } = await generateText({
    model: aiModel,
    prompt: `Переведи следующий текст на язык ${targetLang}. Сохрани форматирование и стиль:

${text}`,
    temperature: 0.2,
  });
  return translated;
}

export async function generateTourDescription(tourData: {
  country: string;
  city?: string;
  duration: number;
  type: string[];
  highlights: string[];
}, lang: string = "ru") {
  const { text } = await generateText({
    model: aiModel,
    prompt: `На языке ${lang} напиши привлекательное описание тура:

Страна: ${tourData.country}
Город: ${tourData.city || "—"}
Длительность: ${tourData.duration} дней
Тип: ${tourData.type.join(", ")}
Особенности: ${tourData.highlights.join(", ")}

Напиши 3-4 абзаца эмоционального, продающего текста.`,
    temperature: 0.7,
  });
  return text;
}

export async function generateTags(content: string, lang: string = "ru") {
  const { text } = await generateText({
    model: aiModel,
    prompt: `На языке ${lang} сгенерируй 5-7 тегов для следующего текста (через запятую):

${content.substring(0, 1500)}`,
    temperature: 0.3,
  });
  return text.split(",").map((t) => t.trim()).filter(Boolean);
}
