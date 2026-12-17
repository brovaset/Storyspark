// Person 3 owns this file. Tweak the rules until the posts sound great!
export function buildPrompt({ story, tone, orgName, mission, donateLink }) {
  return `You write social media posts for a nonprofit called ${orgName || "our organization"}.
${mission ? `Their mission: ${mission}` : ""}

Turn this story into 3 posts with a ${tone || "Hopeful"} tone.

Story: ${story}

Rules:
- Instagram: short, friendly, 2-3 emojis, 5 hashtags at the end
- Facebook: warm, 3-4 sentences, end with a call to action (donate, volunteer, or share)
- LinkedIn: professional, focus on impact and results, no emojis
- Never make up facts or numbers that are not in the story
- Respect privacy: use first names only
${donateLink ? `- End every post with this donate link: ${donateLink}` : ""}

Reply with ONLY valid JSON like this:
{"instagram": "...", "facebook": "...", "linkedin": "..."}`;
}
