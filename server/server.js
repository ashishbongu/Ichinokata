import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });

app.post("/api/generateQuiz", async (req, res) => {
  try {
    const {
      topic,
      notes,
      difficulty,
      questionCount,
    } = req.body;

    const prompt = `
Generate a ${difficulty} quiz.

Topic:
${topic}

Notes:
${notes}

Return ONLY valid JSON.

Schema:

{
"title":"",
"questions":[
{
"id":1,
"question":"",
"options":["","","",""],
"correctAnswer":0,
"explanation":""
}
]
}

Rules:

- ${questionCount} questions
- Exactly 4 options
- correctAnswer is index (0-3)
- No markdown
- No code fences
- JSON only
`;

const completion = await groq.chat.completions.create({model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.3,
    });

    const text = completion.choices[0].message.content;

    try {
        const cleaned = text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

        const json = JSON.parse(cleaned);

        res.json(json);
    } catch {
      res.status(500).json({
        error: "Invalid JSON returned by AI",
      });
    }
  } catch (err) {
    console.log(err);

    res.status(500).json({
      error: "Something went wrong",
    });
  }
});

app.listen(process.env.PORT, () =>
  console.log("Server Running")
);