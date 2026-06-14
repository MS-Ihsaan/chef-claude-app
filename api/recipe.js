import { InferenceClient } from "@huggingface/inference";

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make.
Format your response in markdown.
`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {
    const { ingredients } = req.body;

    const hf = new InferenceClient(process.env.HF_ACCESS_TOKEN);

    const response = await hf.chatCompletion({
      provider: "together",
      model: "Qwen/Qwen2.5-7B-Instruct",
      messages: [
        {
          role: "system",
          content: SYSTEM_PROMPT,
        },
        {
          role: "user",
          content: `I have ${ingredients.join(", ")}. Please give me a recipe I'd recommend I make!`,
        },
      ],
      max_tokens: 1024,
    });

    res.status(200).json({
      recipe: response.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to generate recipe",
    });
  }
}