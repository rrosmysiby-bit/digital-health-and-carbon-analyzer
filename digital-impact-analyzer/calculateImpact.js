function getImpactResults() {
  const data = JSON.parse(localStorage.getItem("impactData"));

  if (!data) return null;

  const screenTime = Number(data.screenTime);
  const nightUsage = data.nightUsage;
  const internet = data.internet;
  const device = data.device;
  const breaks = data.breaks; // ✅ NEW

  // ================= HEALTH SCORE =================
  let healthScore = 100;

  // Base screen time impact (moderate)
  healthScore -= screenTime * 5;

  // Night usage penalty
  if (nightUsage === "yes") {
    healthScore -= 15;
  }

  // ✅ Break behavior impact (IMPORTANT)
  if (breaks === "none") {
    healthScore -= 20;   // worst case
  } 
  else if (breaks === "short") {
    healthScore -= 10;
  } 
  else if (breaks === "good") {
    healthScore += 5;    // reward good habit
  }

  // Clamp between 0–100
  healthScore = Math.max(0, Math.min(100, Math.round(healthScore)));

  // ================= CARBON SCORE =================
  let carbonScore = screenTime * 4;

  const internetFactor = {
    Low: 0.8,
    Medium: 1,
    High: 1.4
  }[internet];

  const deviceFactor = {
    Smartphone: 0.7,
    Tablet: 1,
    Laptop: 1.3,
    Desktop: 1.6
  }[device];

  carbonScore = carbonScore * internetFactor * deviceFactor;

  // Clamp
  carbonScore = Math.max(0, Math.min(100, Math.round(carbonScore)));

  return { healthScore, carbonScore };
}