import express from "express";
import Anthropic from "@anthropic-ai/sdk";
import "dotenv/config";
import { buildPrompt } from "./prompt.js";

const app = express();
app.use(express.json());
app.use(express.static("public"));

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from .env

// Person 3: look up a nonprofit on Every.org
app.get("/api/lookup", async (req, res) => {
  const name = req.query.name;
  if (!name) return res.status(400).json({ error: "Add ?name=" });
  try {
    const url = `https://partners.every.org/v0.2/search/${encodeURIComponent(name)}?apiKey=${process.env.EVERY_ORG_KEY}`;
    const data = await fetch(url).then((r) => r.json());
    const org = data.nonprofits?.[0];
    if (!org) return res.status(404).json({ error: "Nonprofit not found" });
    // Check these field names in Postman and adjust if needed
    res.json({
      name: org.name,
      mission: org.description,
      logo: org.logoUrl,
      donateLink: `https://www.every.org/${org.slug}#donate`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lookup failed" });
  }
});

// Person 1: turn a story into 3 posts
app.post("/api/generate", async (req, res) => {
  const { mode, story, items } = req.body;
  if (mode === "need" ? !items : !story) return res.status(400).json({ error: "Story or items are required" });
  try {
    const msg = await client.messages.create({
      model: "claude-sonnet-5-5",
      max_tokens: 1500,
      messages: [{ role: "user", content: buildPrompt(req.body) }],
    });
    const text = msg.content.map((b) => b.text || "").join("");
    const json = text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1);
    const posts = JSON.parse(json);
    if (!posts.instagram || !posts.facebook || !posts.linkedin) throw new Error("Missing a platform in AI reply");
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default app;
