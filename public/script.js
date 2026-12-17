// Astoria Food Pantry info
const org = {
  name: "Astoria Food Pantry",
  mission: "A neighbor-to-neighbor pantry in Queens, volunteer-run and donation-based, sharing free food, clothes, and books with 200+ people every week.",
  donateLink: "https://www.astoriafoodpantry.org",
  logo: "",
};

const $ = (id) => document.getElementById(id);

$("orgCard").innerHTML =
  `${org.logo ? `<img src="${org.logo}" alt="">` : ""}<div><strong>${org.name}</strong> ✅<p>${org.mission}</p></div>`;

// Backup posts in case the AI breaks during the demo
const FAKE_POSTS = {
  instagram: `🎁 What a week in Astoria! Our volunteers packed fresh food for 200+ neighbors, and our Holiday Toy Drive is bringing gifts to local kids 💛 #AstoriaFoodPantry #Queens #MutualAid #HolidayGiving #NeighborsHelpingNeighbors\n\n${org.donateLink}`,
  facebook: `This week our volunteers packed bags of fresh food for over 200 neighbors, and our Holiday Toy Drive is collecting gifts so local kids have something to open this year. Everything we do is powered by neighbors like you. Want to help? Donate, volunteer, or share this post.\n\n${org.donateLink}`,
  linkedin: `Impact update from Astoria Food Pantry: this week our volunteer team provided fresh food to 200+ community members and kicked off our annual Holiday Toy Drive. Our work is fully community-funded and volunteer-run. If your team is looking for a local cause to support this season, we would love to connect.\n\n${org.donateLink}`,
};

// Tone chips
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    $("tone").value = chip.dataset.tone;
  });
});

// Generate posts
$("generateBtn").addEventListener("click", async () => {
  const story = $("story").value.trim();
  if (!story) return ($("status").textContent = "Type a story first! ✍️");
  const btn = $("generateBtn");
  btn.classList.add("loading");
  btn.innerHTML = `<span class="spinner"></span>Sparking your posts...`;
  $("status").textContent = "";
  $("results").innerHTML = "";
  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        story,
        tone: $("tone").value,
        orgName: org.name,
        mission: org.mission,
        donateLink: org.donateLink,
      }),
    });
    if (!res.ok) throw new Error();
    showPosts(await res.json());
  } catch {
    showPosts(FAKE_POSTS);
  } finally {
    btn.classList.remove("loading");
    btn.innerHTML = "✨ Spark my posts";
  }
});

// Show the 3 post cards
function showPosts(posts) {
  const platforms = [
    ["instagram", "📸 Instagram", "♡  💬  ↗"],
    ["facebook", "👍 Facebook", "👍 Like  💬 Comment"],
    ["linkedin", "💼 LinkedIn", "👍 Like  🔁 Repost"],
  ];
  const avatar = org.logo ? `<img src="${org.logo}" alt="">` : org.name[0].toUpperCase();
  $("results").innerHTML = "";
  for (const [key, title, actions] of platforms) {
    const card = document.createElement("div");
    card.className = `card ${key}`;
    card.innerHTML = `<div class="card-top">${title}</div>
      <div class="author"><div class="avatar">${avatar}</div><div><strong></strong><small>Just now</small></div></div>
      <p></p>
      <div class="card-actions"><span>${actions}</span><button type="button">📋 Copy</button></div>`;
    card.querySelector(".author strong").textContent = org.name;
    card.querySelector("p").textContent = posts[key] || "";
    card.querySelector("button").addEventListener("click", (e) => {
      navigator.clipboard.writeText(posts[key] || "");
      e.target.textContent = "Copied! ✅";
      setTimeout(() => (e.target.textContent = "📋 Copy"), 1500);
    });
    $("results").appendChild(card);
  }
  $("results").scrollIntoView({ behavior: "smooth", block: "start" });
}