/**
 * MOTOVIA AI — no-cost render simulation.
 * Never uploads media or calls an AI provider.
 */
export async function simulateRender({ scene, format, onStage }) {
  const stages = [
    { state: "queued", message: "Demo job queued…", delay: 700 },
    { state: "processing", message: "Simulating the creative workflow…", delay: 1400 },
    { state: "complete", message: "Demo simulation complete. No AI video was generated.", delay: 900 }
  ];
  for (const stage of stages) {
    await new Promise((resolve) => window.setTimeout(resolve, stage.delay));
    onStage({ ...stage, scene, format });
  }
  return { id: "demo-" + Date.now(), mode: "simulation", scene, format, output: null };
}
