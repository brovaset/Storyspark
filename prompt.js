// Person 3 owns this file. Tweak the rules until the posts sound great!
export function buildPrompt({ mode, story, items, ranOut, dropoff, consent, tone, orgName, mission, donateLink }) {
  const org = orgName || "our organization";
  const privacy = consent
    ? "- The person agreed to be featured: you may use their first name only."
    : "- PRIVACY: never include names, ages, or any detail that could identify a person we serve. Describe them generally (\"a neighbor\", \"a family\").";

  const task = mode === "need"
    ? `Write 3 posts asking the community to donate the specific items this pantry needs this week.

Items needed: ${items}
${ranOut ? `What happened last distribution: ${ranOut}` : ""}
${dropoff ? `Drop-off address and hours: ${dropoff}` : ""}

- Open with the concrete problem (what ran out, when, who was turned away) if it is given
- Name the exact items needed, in order, so people bring the right food
- Include the drop-off address and hours exactly as written`
    : `Turn this story into 3 posts.

Story: ${story}`;

  return `You write social media posts for a nonprofit called ${org}.
${mission ? `Their mission: ${mission}` : ""}

${task}

Tone: ${tone || "Hopeful"}

Rules:
- Instagram: short, friendly, no emojis, 5 hashtags at the end
- Facebook: warm, 3-4 sentences, end with a call to action (donate, volunteer, or share)
- LinkedIn: professional, focus on impact and results, no emojis
- Do not use emojis in any post
- Never make up facts or numbers that are not given above
${privacy}
${donateLink ? `- End every post with this donate link: ${donateLink}` : ""}

Reply with ONLY valid JSON like this:
{"instagram": "...", "facebook": "...", "linkedin": "..."}`;
}
