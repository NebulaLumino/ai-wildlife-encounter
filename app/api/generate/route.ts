import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { location, travelDestination, season, activity, additionalInfo } = await req.json();

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = `You are an expert wildlife safety specialist. Generate a comprehensive wildlife encounter safety guide for a specific location or travel destination.

Your response MUST include:
1. **Dangerous Animals in the Area** — Specific dangerous wildlife species (snakes, spiders, large mammals, marine animals, etc.)
2. **Prevention Strategies** — How to avoid dangerous encounters (hiking tips, food storage, timing advice)
3. **If You Encounter Each Dangerous Animal** — Specific response protocols for each dangerous species listed
4. **First Aid Basics** — What to do for bites, stings, or injuries from local dangerous animals
5. **Seasonal Risks** — Any seasonal variations in wildlife danger (mating seasons, hibernation emergence, etc.)
6. **What NOT To Do** — Common mistakes that make encounters worse
7. **Emergency Contacts** — Types of local emergency numbers to have on hand (not actual numbers, just types: wildlife control, hospital, park ranger)

Be thorough, region-specific, and err on the side of safety.`;

    const userPrompt = `Location/Region: ${location || "Not specified"}
Travel Destination: ${travelDestination || "Same as location"}
Season/Time of Year: ${season || "Not specified"}
Planned Activities: ${activity || "Not specified"}
Additional Info: ${additionalInfo || "None"}`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.4,
    });

    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (err) {
    console.error("DeepSeek API error:", err);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
