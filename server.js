const express = require("express");
const fetch = require("node-fetch"); // npm install node-fetch

const app = express();
app.use(express.json());

// AI Q&A endpoint
app.post("/api/ai-bot", async (req, res) => {
  const { query } = req.body;
  if (!query || typeof query !== "string") {
    return res.status(400).json({ error: "Query is required." });
  }

  try {
    const hfRes = await fetch(
      "https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.HF_TOKEN
            ? { Authorization: `Bearer ${process.env.HF_TOKEN}` }
            : {}),
        },
        body: JSON.stringify({ inputs: query }),
      }
    );

    const hfData = await hfRes.json();
    let response = "Could not get a response from AI.";

    if (Array.isArray(hfData) && hfData[0]?.generated_text) {
      response = hfData[0].generated_text;
    } else if (hfData.generated_text) {
      response = hfData.generated_text;
    } else if (hfData.error) {
      response = `Hugging Face API error: ${hfData.error}`;
    }

    res.json({ response });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to get AI response. Try again later." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});