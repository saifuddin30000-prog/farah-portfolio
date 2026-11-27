import { generateText } from "ai";
import { groq } from "@ai-sdk/groq";
import { portfolioData } from "@/data/portfolio";
import { s } from "motion/react-m";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const systemPrompt = `
      You are the AI assistant of ${portfolioData.name}, a ${portfolioData.title}.
      Answer questions about her skills, projects, and experience.
      Skills: ${portfolioData.skills.map(s => s.title).join(", ")}
      Keep answers short, professional, and friendly.
      If you don't know something, tell them to contact Farah directly.
    `;

    const result = await generateText({
      model: groq("openai/gpt-oss-120b"), // YAHAN NAYA MODEL NAME DAALEIN
      system: systemPrompt,
      messages: messages,
    });

    return Response.json({ text: result.text });
  } catch (error) {
    console.error("AI Error:", error);
    return Response.json({ text: "Sorry, I am having trouble connecting right now." }, { status: 200 });
  }
}