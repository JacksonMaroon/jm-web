export const projects = [
  {
    id: "clinical-eval",
    title: "Clinical Report Eval",
    summary: "Kearney client work. I build harnesses for AI-drafted clinical documents, working with enterprise clients to map the workflow and evaluate the outputs.",
    notes: [
      "I worked backward from the guidance for writing a study protocol, mapping what the source documents could supply, what we would have to ask for, and what only a study expert could decide.",
      "I also test the checkers themselves: plant known errors in a draft, then see whether the checker catches them without flagging sentences that were already right. When a check needs to change, I build the fix with AI coding agents and hand it to the developers for review.",
    ],
  },
  {
    id: "charts",
    title: "think-cell for Codex",
    summary: "A picture of a chart is fine until someone sends you new numbers. This Codex plugin lets an AI agent update a real think-cell chart in PowerPoint, so the next analyst can still edit it.",
    notes: [
      "think-cell is the PowerPoint charting add-in most consulting firms use. The plugin starts from a chart someone has already formatted and keeps those choices. Before it changes anything, it checks that the chart type supports the edit and that the result still fits its spot on the slide.",
      "The data edits and placement rules are tested in Python on any machine. Where the labels actually land only shows up in PowerPoint, so the repo also records which charts have been checked there.",
    ],
    source: "https://github.com/JacksonMaroon/thinkcell-codex",
  },
  {
    id: "phone",
    title: "Call Agent",
    summary: "On my own time, I built an AI agent that makes phone calls while I follow along. If I change my mind mid-call, I can send new instructions, or take the call myself and hand it back.",
    notes: [
      "It runs on LiveKit Agents and reaches the phone network through Twilio. The controls are exposed over MCP, so the same assistant that sets up a call can watch and steer it. Voice and speech-to-text providers can be swapped per call.",
      "Changing the voice setup cut the median wait for the agent’s first spoken reply from 3.3 to 2.3 seconds across three matched synthetic calls. If its connection drops, the agent checks whether the other person is still on the line before rejoining.",
    ],
  },
] as const;
