// Astoria Food Pantry info
const org = {
  name: "Astoria Food Pantry",
  mission: "A neighbor-to-neighbor pantry in Queens, volunteer-run and donation-based, sharing free food, clothes, and books with 200+ people every week.",
  donateLink: "https://www.astoriafoodpantry.org",
  logo: "",
};

const $ = (id) => document.getElementById(id);

$("orgCard").innerHTML =
  `${org.logo ? `<img src="${org.logo}" alt="">` : ""}<div><strong>${org.name}</strong><p>${org.mission}</p></div>`;

// Backup posts in case the AI breaks during the demo
const FAKE_NEED = {
  instagram: `We ran out of food at 10:05am on Monday and about 30 neighbors went home empty-handed. This week we need: rice, canned beans, cereal. Drop off Saturday 1-1:30pm at 25-82 Steinway St. #Astoria #FoodPantry #Queens #MutualAid #NeighborsHelpingNeighbors\n\n${org.donateLink}`,
  facebook: `Last Monday our shelves were empty by 10:05am, and about 30 neighbors went home without groceries. This week we need three things most: rice, canned beans, and cereal. Bring them Saturday 1-1:30pm to 25-82 Steinway St, or share this post so the right food reaches the right people.\n\n${org.donateLink}`,
  linkedin: `Demand at our pantry is outpacing supply: last Monday we ran out by 10:05am and turned away about 30 neighbors. This week's priority items are rice, canned beans, and cereal. Targeted donations help us serve everyone in line. Drop-off: Saturday 1-1:30pm, 25-82 Steinway St, Astoria.\n\n${org.donateLink}`,
};
const FAKE_POSTS = {
  instagram: `What a week in Astoria. Our volunteers packed fresh food for 200+ neighbors, and our Holiday Toy Drive is bringing gifts to local kids. #AstoriaFoodPantry #Queens #MutualAid #HolidayGiving #NeighborsHelpingNeighbors\n\n${org.donateLink}`,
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

$("mode").addEventListener("change", () => {
  const need = $("mode").value === "need";
  $("needFields").classList.toggle("hidden", !need);
  $("storyFields").classList.toggle("hidden", need);
});

// Generate posts
$("generateBtn").addEventListener("click", async () => {
  const mode = $("mode").value;
  const story = $("story").value.trim();
  const items = $("items").value.trim();
  if (mode === "story" && !story) return ($("status").textContent = "Write the story first.");
  if (mode === "need" && !items) return ($("status").textContent = "List the items you need first.");
  const btn = $("generateBtn");
  btn.classList.add("loading");
  btn.innerHTML = `<span class="spinner"></span>Writing the posts`;
  $("status").textContent = "";
  $("results").innerHTML = "";
  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode,
        story,
        items,
        ranOut: $("ranOut").value.trim(),
        dropoff: $("dropoff").value.trim(),
        consent: $("consent").checked,
        tone: $("tone").value,
        orgName: org.name,
        mission: org.mission,
        donateLink: org.donateLink,
      }),
    });
    if (!res.ok) throw new Error();
    showPosts(await res.json());
  } catch {
    showPosts(mode === "need" ? FAKE_NEED : FAKE_POSTS);
    $("status").textContent = "Sample posts are showing because generation is unavailable.";
  } finally {
    btn.classList.remove("loading");
    btn.innerHTML = "Write the posts";
  }
});

// Show the 3 post cards
const ICONS = {
  instagram: `<span class="logo"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.9c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9C2.4 3.9 3.9 2.3 7.1 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.2 0-3.5 0-4.8.1-2.2.1-3.3 1.2-3.4 3.4-.1 1.2-.1 1.6-.1 4.5s0 3.3.1 4.5c.1 2.2 1.2 3.3 3.4 3.4 1.2.1 1.6.1 4.8.1s3.5 0 4.8-.1c2.2-.1 3.3-1.2 3.4-3.4.1-1.2.1-1.6.1-4.5s0-3.3-.1-4.5c-.1-2.2-1.2-3.3-3.4-3.4-1.3-.1-1.6-.1-4.8-.1zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2zm6.2-3.3a1.2 1.2 0 1 1 0 2.3 1.2 1.2 0 0 1 0-2.3z"/></svg></span>`,
  facebook: `<span class="logo"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M24 12.1C24 5.5 18.6.1 12 .1S0 5.5 0 12.1c0 6 4.4 11 10.1 11.9v-8.4H7.1v-3.5h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9v2.3h3.3l-.5 3.5h-2.8V24C19.6 23.1 24 18.1 24 12.1z"/></svg></span>`,
  linkedin: `<span class="logo"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3zM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1zM7.1 20.5H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.5C0 23.2.8 24 1.8 24h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg></span>`,
};

function showPosts(posts) {
  const platforms = [
    ["instagram", "Instagram", "Save and share"],
    ["facebook", "Facebook", "Share"],
    ["linkedin", "LinkedIn", "Repost"],
  ];
  const avatar = org.logo ? `<img src="${org.logo}" alt="">` : org.name[0].toUpperCase();
  $("results").innerHTML = "";
  for (const [key, title, actions] of platforms) {
    const card = document.createElement("div");
    card.className = `card ${key}`;
    card.innerHTML = `<div class="card-top">${ICONS[key]}<span>${title}</span></div>
      <div class="author"><div class="avatar">${avatar}</div><div><strong></strong><small>Just now</small></div></div>
      <p></p>
      <div class="card-actions"><span>${actions}</span><button type="button">Copy</button></div>`;
    card.querySelector(".author strong").textContent = org.name;
    card.querySelector("p").textContent = posts[key] || "";
    card.querySelector("button").addEventListener("click", (e) => {
      navigator.clipboard.writeText(posts[key] || "");
      e.target.textContent = "Copied";
      setTimeout(() => (e.target.textContent = "Copy"), 1500);
    });
    $("results").appendChild(card);
  }
  $("results").scrollIntoView({ behavior: "smooth", block: "start" });
}
