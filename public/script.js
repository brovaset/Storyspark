// Person 2 owns this file.
let org = null; // filled in by the Every.org lookup

const $ = (id) => document.getElementById(id);

// Backup posts in case the AI breaks during the demo
const FAKE_POSTS = {
  instagram: "📚 Big win this week! Maria read her first full book at our after-school program! 🎉 #Literacy #Nonprofit #Kids #Reading #Community",
  facebook: "This week, 9-year-old Maria finished her first full book at our after-school program. Moments like this are why we do what we do. Want to help more kids like Maria? Donate or share this post today.",
  linkedin: "Impact update: a student in our after-school literacy program completed her first full book this week. Consistent reading support builds confidence and lifelong skills.",
};

$("findBtn").addEventListener("click", async () => {
  const name = $("orgSearch").value.trim();
  if (!name) return;
  $("status").textContent = "Looking up your nonprofit...";
  try {
    const res = await fetch(`/api/lookup?name=${encodeURIComponent(name)}`);
    if (!res.ok) throw new Error();
    org = await res.json();
    $("orgCard").innerHTML = `
      ${org.logo ? `<img src="${org.logo}" alt="">` : ""}
      <div><strong>${org.name}</strong><p>${org.mission || ""}</p></div>`;
    $("orgCard").classList.remove("hidden");
    $("status").textContent = "";
  } catch {
    org = null;
    $("status").textContent = "Couldn't find that nonprofit. You can still generate posts.";
  }
});

$("generateBtn").addEventListener("click", async () => {
  const story = $("story").value.trim();
  if (!story) return ($("status").textContent = "Type a story first!");
  $("status").textContent = "Generating... ✨";
  $("results").innerHTML = "";
  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        story,
        tone: $("tone").value,
        orgName: org?.name || $("orgSearch").value,
        mission: org?.mission,
        donateLink: org?.donateLink,
      }),
    });
    if (!res.ok) throw new Error();
    showPosts(await res.json());
    $("status").textContent = "";
  } catch {
    showPosts(FAKE_POSTS);
    $("status").textContent = "AI had a hiccup, showing sample posts.";
  }
});

function showPosts(posts) {
  const platforms = [
    ["instagram", "📸 Instagram"],
    ["facebook", "👍 Facebook"],
    ["linkedin", "💼 LinkedIn"],
  ];
  $("results").innerHTML = "";
  for (const [key, title] of platforms) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<h3>${title}</h3><p></p><button type="button">Copy</button>`;
    card.querySelector("p").textContent = posts[key] || "";
    card.querySelector("button").addEventListener("click", (e) => {
      navigator.clipboard.writeText(posts[key] || "");
      e.target.textContent = "Copied! ✅";
      setTimeout(() => (e.target.textContent = "Copy"), 1500);
    });
    $("results").appendChild(card);
  }
}
