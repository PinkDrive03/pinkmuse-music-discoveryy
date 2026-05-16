const API_BASE = "http://localhost:4000";

const form = document.getElementById("surveyForm");
const hoursInput = document.getElementById("hours");
const hoursDisplay = document.getElementById("hours-display");
const stressInput = document.getElementById("stress");
const stressDisplay = document.getElementById("stress-display");
const formError = document.getElementById("formError");

function updateRangeDisplays() {
  if (hoursInput && hoursDisplay) {
    hoursDisplay.textContent = `${hoursInput.value} hrs`;
  }

  if (stressInput && stressDisplay) {
    stressDisplay.textContent = `${stressInput.value}%`;
  }
}

if (hoursInput) {
  hoursInput.addEventListener("input", updateRangeDisplays);
}

if (stressInput) {
  stressInput.addEventListener("input", updateRangeDisplays);
}

updateRangeDisplays();

function getCheckedValue(name, fallback = "") {
  const checked = document.querySelector(`input[name="${name}"]:checked`);
  return checked ? checked.value : fallback;
}

function getCheckedValues(name) {
  return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map(
    (input) => input.value
  );
}

function collectSurveyData() {
  return {
    age: Number(document.getElementById("age")?.value || 18),
    hours: Number(document.getElementById("hours")?.value || 4),
    platform: getCheckedValue("platform", "spotify"),
    activities: getCheckedValues("activity"),
    mood: getCheckedValue("mood", "happy"),
    energy: Number(document.querySelector('input[name="energy"]')?.value || 50),
    mission: getCheckedValue("mission", "focus"),
    stress: Number(document.getElementById("stress")?.value || 50),
    lyrics: getCheckedValue("lyrics", "soft_vocals"),
    discovery: getCheckedValue("discovery", "balanced")
  };
}

function scoreQuiz(data) {
  const scores = {
    "Dream Pop": 20,
    "Lo-fi Chill": 20,
    "Indie Pop": 20,
    "Pop": 20,
    "EDM": 20,
    "R&B": 20,
    "Acoustic": 20,
    "Ambient Sleep": 20
  };

  const activities = data.activities || [];

  if (data.mood === "chill") {
    scores["Lo-fi Chill"] += 24;
    scores["Dream Pop"] += 18;
    scores["Ambient Sleep"] += 12;
  }

  if (data.mood === "happy") {
    scores["Pop"] += 24;
    scores["Indie Pop"] += 18;
    scores["EDM"] += 10;
  }

  if (data.mood === "sad") {
    scores["Dream Pop"] += 26;
    scores["R&B"] += 18;
    scores["Acoustic"] += 16;
    scores["Lo-fi Chill"] += 10;
  }

  if (data.mood === "fire") {
    scores["EDM"] += 26;
    scores["Pop"] += 18;
    scores["R&B"] += 12;
  }

  if (data.energy < 35) {
    scores["Ambient Sleep"] += 22;
    scores["Lo-fi Chill"] += 20;
    scores["Acoustic"] += 14;
    scores["Dream Pop"] += 12;
  } else if (data.energy < 70) {
    scores["Dream Pop"] += 16;
    scores["Indie Pop"] += 16;
    scores["R&B"] += 10;
  } else {
    scores["Pop"] += 20;
    scores["EDM"] += 22;
    scores["R&B"] += 12;
  }

  if (data.stress >= 70) {
    scores["Lo-fi Chill"] += 22;
    scores["Ambient Sleep"] += 20;
    scores["Acoustic"] += 14;
    scores["Dream Pop"] += 12;
  } else if (data.stress <= 30) {
    scores["Pop"] += 12;
    scores["Indie Pop"] += 12;
    scores["EDM"] += 10;
  }

  if (data.mission === "focus") {
    scores["Lo-fi Chill"] += 25;
    scores["Ambient Sleep"] += 10;
    scores["Indie Pop"] += 8;
  }

  if (data.mission === "calm") {
    scores["Lo-fi Chill"] += 24;
    scores["Dream Pop"] += 18;
    scores["Acoustic"] += 12;
  }

  if (data.mission === "hype") {
    scores["EDM"] += 28;
    scores["Pop"] += 24;
    scores["R&B"] += 10;
  }

  if (data.mission === "sleep") {
    scores["Ambient Sleep"] += 36;
    scores["Lo-fi Chill"] += 18;
    scores["Acoustic"] += 10;
  }

  if (data.mission === "heal") {
    scores["Dream Pop"] += 24;
    scores["R&B"] += 20;
    scores["Acoustic"] += 14;
  }

  if (data.mission === "confidence") {
    scores["Pop"] += 26;
    scores["EDM"] += 18;
    scores["R&B"] += 16;
  }

  if (activities.includes("study")) {
    scores["Lo-fi Chill"] += 20;
    scores["Ambient Sleep"] += 8;
  }

  if (activities.includes("gym")) {
    scores["EDM"] += 24;
    scores["Pop"] += 18;
  }

  if (activities.includes("relax")) {
    scores["Dream Pop"] += 18;
    scores["Lo-fi Chill"] += 18;
    scores["Acoustic"] += 12;
  }

  if (activities.includes("outing")) {
    scores["Pop"] += 18;
    scores["EDM"] += 16;
    scores["Indie Pop"] += 10;
  }

  if (data.lyrics === "instrumental") {
    scores["Lo-fi Chill"] += 18;
    scores["Ambient Sleep"] += 18;
  }

  if (data.lyrics === "soft_vocals") {
    scores["Dream Pop"] += 16;
    scores["Indie Pop"] += 14;
    scores["Acoustic"] += 10;
  }

  if (data.lyrics === "full_lyrics") {
    scores["Pop"] += 14;
    scores["R&B"] += 14;
    scores["Acoustic"] += 10;
  }

  if (data.hours >= 6) {
    scores["Indie Pop"] += 8;
    scores["Dream Pop"] += 8;
    scores["R&B"] += 8;
  }

  const sorted = Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .map(([name, score], index) => {
      const percent = Math.min(98, Math.max(45, score + 10 - index * 4));
      return {
        name,
        score: percent
      };
    });

  const top3 = sorted.slice(0, 3);
  const main = top3[0];

  return {
    predictedVibe: main.name,
    topVibes: top3,
    matchScore: main.score,
    soundMission: getMissionLabel(data.mission),
    stressLevel: data.stress,
    energyLevel: data.energy,
    activities: data.activities,
    mood: data.mood,
    lyrics: data.lyrics,
    discovery: data.discovery,
    reasons: buildReasons(data, top3)
  };
}

function getMissionLabel(mission) {
  const labels = {
    focus: "Deep Focus",
    calm: "Calm Reset",
    hype: "Energy Boost",
    sleep: "Sleep Mode",
    heal: "Emotional Healing",
    confidence: "Confidence Boost"
  };

  return labels[mission] || "Personalized Listening";
}

function buildReasons(data, top3) {
  const reasons = [];

  if (data.mood === "sad") {
    reasons.push("Your rainy mood suggests a more emotional and reflective sound.");
  } else if (data.mood === "happy") {
    reasons.push("Your bright mood leans toward catchy, uplifting, and expressive music.");
  } else if (data.mood === "fire") {
    reasons.push("Your intense mood points to stronger beats and more vibrant energy.");
  } else {
    reasons.push("Your calm mood fits soft, dreamy, and low-pressure sounds.");
  }

  if (data.stress >= 70) {
    reasons.push("Your stress level is high, so PinkMuse prioritizes music that can slow your thoughts down.");
  } else if (data.stress <= 30) {
    reasons.push("Your stress level is low, so PinkMuse can recommend more playful and adventurous sounds.");
  } else {
    reasons.push("Your stress level is balanced, so PinkMuse mixes comfort with a little discovery.");
  }

  if (data.energy < 35) {
    reasons.push("Your energy level is soft, which matches chill, ambient, or acoustic textures.");
  } else if (data.energy > 70) {
    reasons.push("Your energy level is vibrant, which supports pop, EDM, or upbeat tracks.");
  } else {
    reasons.push("Your energy level sits in the middle, so your result blends softness with movement.");
  }

  reasons.push(`Your strongest matches are ${top3.map((item) => item.name).join(", ")}.`);

  return reasons;
}

async function submitToBackend(payload) {
  try {
    const response = await fetch(`${API_BASE}/api/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch (error) {
    console.warn("Backend unavailable, using local PinkMuse scoring instead.", error);
    return null;
  }
}

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (formError) {
      formError.classList.add("hidden");
      formError.textContent = "";
    }

    const surveyData = collectSurveyData();
    const localResult = scoreQuiz(surveyData);

    const backendResult = await submitToBackend(surveyData);

    const finalResult = {
      ...localResult,
      ...(backendResult || {}),
      predictedVibe:
        backendResult?.predictedVibe ||
        backendResult?.vibe ||
        backendResult?.result ||
        backendResult?.genre ||
        localResult.predictedVibe
    };

    localStorage.setItem("pinkmuseSurveyData", JSON.stringify(surveyData));
    localStorage.setItem("pinkmuseResult", JSON.stringify(finalResult));
    localStorage.setItem("pinkmuse_result", JSON.stringify(finalResult));
    localStorage.setItem("predictedVibe", finalResult.predictedVibe);

    const oldHistory = JSON.parse(localStorage.getItem("pinkmuseHistory") || "[]");

oldHistory.unshift({
  date: new Date().toLocaleString(),
  vibe: finalResult.predictedVibe,
  mission: finalResult.soundMission,
  mood: surveyData.mood,
  stress: surveyData.stress,
  energy: surveyData.energy
});

localStorage.setItem("pinkmuseHistory", JSON.stringify(oldHistory.slice(0, 6)));

    if (backendResult?.sessionId) {
      localStorage.setItem("sessionId", backendResult.sessionId);
      window.location.href = `result.html?sessionId=${backendResult.sessionId}`;
      return;
    }

    window.location.href = "result.html";
  });
}