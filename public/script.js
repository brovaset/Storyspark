// ✏️ Your nonprofit's info
const org = {
  name: "Your Nonprofit Name",
  mission: "One sentence about what your nonprofit does.",
  donateLink: "https://yournonprofit.org/donate",
  logo: "",
};

const $ = (id) => document.getElementById(id);

$("orgCard").innerHTML =
  `${org.logo ? `<img src="${org.logo}" alt="">` : ""}<div><strong>${org.name}</strong> ✅<p>${org.mission}</p></div>`;

const FAKE_POSTS = {
  instagram: `🥫 This week we packed 200 meals for local families! 💛 Thank you to every volunteer. #CommunityLove #EndHunger #Nonprofit #GiveBack #NYC\n\n${org.donateLink}`,
  facebook: `This week our volunteers packed 200 meals for families in our neighborhood. Every bag means one less worry for a parent. Want to help us do even more? Donate or share this post today.\n\n${org.donateLink}`,
  linkedin: `Impact update: our team and volunteers packed 200 meals for local families this week. Community support makes this work possible.\n\n${org.donateLink}`,
};

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    $("tone").value = chip.dataset.tone;
  });
});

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
      body: JSON.stringify({ story, tone: $("tone").value, orgName: org.name, mission: org.mission, donateLink: org.donateLink }),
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