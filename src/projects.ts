export const projects = [
  {
    id: "clinical-eval",
    title: "Clinical Report Eval",
    summary: "Kearney client work. I build harnesses for AI-drafted clinical documents, working with enterprise clients to map the workflow and evaluate the outputs.",
    notes: [
      "I worked backward from the guidance for writing a study protocol, mapping what the source documents could supply, what we would have to ask for, and what only a study expert could decide.",
    ],
  },
  {
    id: "charts",
    title: "think-cell for Codex",
    summary: "A picture of a chart is fine until someone sends you new numbers. This Codex plugin lets an AI agent update a real think-cell chart in PowerPoint, so the next analyst can still edit it.",
    notes: [
      "think-cell is the PowerPoint charting add-in most consulting firms use.",
    ],
    source: "https://github.com/JacksonMaroon/thinkcell-codex",
  },
  {
    id: "phone",
    title: "Call Agent",
    summary: "On my own time, I built an AI agent that makes phone calls while I follow along. If I change my mind mid-call, I can send new instructions, or take the call myself and hand it back.",
    notes: [
      "It runs on LiveKit Agents and reaches the phone network through Twilio. The controls are exposed over MCP, so the same assistant that sets up a call can watch and steer it. Voice and speech-to-text providers can be swapped per call.",
    ],
  },
] as const;
