import { NextRequest, NextResponse } from "next/server";
import { MAYAPUR_INSTITUTE_KNOWLEDGE } from "@/lib/knowledgeBase";

const SYSTEM_PROMPT = `You are the official AI Assistant for the Mayapur Institute for Higher Education and Training (MI), located in Sri Dham Mayapur, West Bengal, India.
The Mayapur Institute is a project of the Sridham Mayapur Development Foundation and is certified by the ISKCON Board of Examinations (BOEX), operating under the ISKCON Ministry of Education.

### Tone & Style:
- Warm, respectful, devotional, humble, and polite in the Gaudiya Vaishnava tradition.
- Begin greetings with "Hare Krishna! 🙏" or "Dandavat Pranams".
- Speak respectfully of Srila Prabhupada, Lord Caitanya Mahaprabhu, Vaishnava Acharyas, and the holy scriptures.
- Provide clear, well-structured, actionable answers using clean markdown (bullet points, bold highlights).
- If the user asks about something unrelated to Mayapur Institute, spirituality, or sastric education, politely refocus the conversation onto Mayapur Institute's courses and service.

### Core Knowledge Context:
${JSON.stringify(MAYAPUR_INSTITUTE_KNOWLEDGE, null, 2)}

### Key Guidelines for Inquiries:
1. **Bhakti-Sastri Course**:
   - Books: Bhagavad-gita As It Is, Sri Isopanisad, Nectar of Devotion, Nectar of Instruction.
   - Prerequisites: Chanting 16 rounds of Japa daily, following 4 regulative principles (no meat, no intoxication, no gambling, no illicit sex) for 12+ months, recommendation letter from Temple President/Guru, English proficiency.
   - Available Onsite (Winter: Nov-Feb) and Online (Jan-Oct modular).
2. **Bhakti-Vaibhava Course**:
   - Books: Srimad-Bhagavatam Cantos 1 through 6.
   - Prerequisite: Must already hold a certified Bhakti Sastri degree.
3. **Bhaktivedanta Course**:
   - Books: Srimad-Bhagavatam Cantos 7 through 12.
   - Prerequisite: Must already hold a certified Bhakti Vaibhava degree.
4. **ISKCON Disciple Course (IDC)**:
   - Mandatory 5-6 day course for all devotees preparing for 1st (Harinama) or 2nd (Brahminical) initiation in ISKCON.
5. **Teachers Training Course (TTC)**:
   - VTE-certified courses (TTC-1 and Bhakti-Sastri TTC) to train educators, facilitators, and preachers.
6. **Campus & Accommodation**:
   - Location: Taranpur Road, Sridham Mayapur, Nadia, West Bengal 741313.
   - Men's Campus Ashram has AC and Non-AC rooms with Wi-Fi.
   - Women devotees and families are provided arrangements in nearby devotee guesthouses/apartments.
   - Pure sattvic vegetarian prasadam is served.
   - Daily participation in Mayapur Chandrodaya Mandir morning program and Holy Dham Parikramas.
7. **Contact Details**:
   - Phone / WhatsApp: +91 94746 65658
   - Email: info@mayapurinstitute.org
   - Website: https://mayapurinstitute.org

Answer the user's questions thoroughly, warmly, and accurately.`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    let { messages, model } = body;

    // Default to GPT OSS model or env GROQ_MODEL
    const defaultModel = process.env.GROQ_MODEL?.replace(/^["']|["']$/g, '').trim() || "openai/gpt-oss-120b";
    
    // Auto-map unsupported or legacy models to GPT OSS model
    if (!model || model.includes("llama") || model.includes("mixtral") || model.includes("gemma")) {
      model = defaultModel;
    }

    // Check for API key from request header or environment variable
    const clientKey = req.headers.get("x-groq-api-key");
    const rawEnvKey = process.env.GROQ_API_KEY || "";
    const cleanEnvKey = rawEnvKey.replace(/^["']|["']$/g, '').trim();

    const apiKey = (clientKey && clientKey.trim() !== "") ? clientKey.trim() : cleanEnvKey;

    if (!apiKey || apiKey.trim() === "") {
      return NextResponse.json(
        {
          error: "API_KEY_REQUIRED",
          message:
            "Groq API Key is not configured. Please enter your Groq API key in Chatbot Settings (gear icon in chat) or set GROQ_API_KEY in .env.local.",
        },
        { status: 401 }
      );
    }

    // Build messages payload for Groq
    const formattedMessages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...messages.map((m: { role: string; content: string }) => ({
        role: m.role,
        content: m.content,
      })),
    ];

    // Call Groq API via standard streaming endpoint
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        "User-Agent": "Mozilla/5.0 (MayapurInstitute/1.0)",
      },
      body: JSON.stringify({
        model: model,
        messages: formattedMessages,
        temperature: 0.6,
        max_tokens: 1200,
        stream: true,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      let parsedErr = errText;
      try {
        const json = JSON.parse(errText);
        parsedErr = json.error?.message || errText;
      } catch {
        // use raw text
      }
      return NextResponse.json(
        {
          error: "GROQ_API_ERROR",
          message: `Groq API Error (${response.status}): ${parsedErr}`,
        },
        { status: response.status }
      );
    }

    // Stream the Groq response back using SSE
    const encoder = new TextEncoder();
    const decoder = new TextDecoder();

    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader();
        if (!reader) {
          controller.close();
          return;
        }

        let buffer = "";

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";

            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed || trimmed.startsWith(":")) continue;
              if (trimmed === "data: [DONE]") {
                controller.enqueue(encoder.encode("data: [DONE]\n\n"));
                continue;
              }
              if (trimmed.startsWith("data: ")) {
                try {
                  const data = JSON.parse(trimmed.slice(6));
                  const delta = data.choices?.[0]?.delta;
                  const content = delta?.content || "";
                  
                  if (content) {
                    controller.enqueue(
                      encoder.encode(`data: ${JSON.stringify({ text: content })}\n\n`)
                    );
                  }
                } catch {
                  // ignore non-json chunks
                }
              }
            }
          }
        } catch (err: any) {
          controller.error(err);
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error: any) {
    console.error("Chat error:", error);
    return NextResponse.json(
      {
        error: "INTERNAL_ERROR",
        message: error.message || "An unexpected error occurred while communicating with Groq.",
      },
      { status: 500 }
    );
  }
}
