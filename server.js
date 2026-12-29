const express = require("express");
const OpenAI = require("openai");
const path = require("path");

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post("/api/answer", async (req, res) => {
  try {
    const question = String(req.body.question || "").trim();
    if (!question) return res.status(400).json({ error: "કૃપા કરીને પ્રશ્ન લખો." });

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      instructions: "Answer clearly and accurately in the same language as the user's question. If unsure, say so. Keep answers concise and easy to understand.",
      input: question
    });

    res.json({ answer: response.output_text || "જવાબ ઉપલબ્ધ નથી." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI જવાબ મેળવવામાં મુશ્કેલી આવી. સર્વર સેટિંગ્સ તપાસો." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Smart Answer AI running on http://localhost:${port}`));
