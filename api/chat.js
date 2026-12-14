
const CHAT_MODEL = "gemini-3.5-flash-lite";

const requests = new Map();
const CHAT_LIMIT = 10;
const CHAT_WINDOW_MS = 60000;

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed."
        });
    }

    const now = Date.now();
const ip = req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || "unknown";

for (const [key, entry] of requests) {
    if (now - entry.startedAt >= CHAT_WINDOW_MS) {
        requests.delete(key);
    }
}

const entry = requests.get(ip) || {
    startedAt: now,
    count: 0
};

if (entry.count >= CHAT_LIMIT) {
    return res.status(429).json({
        error: "Too many requests. Please wait a minute."
    });
}

entry.count++;
requests.set(ip, entry);

    const { message, history = [] } = req.body || {};

    if (
        typeof message !== "string" ||
        !message.trim() ||
        message.length > 2000
    ) {
        return res.status(400).json({
            error: "Please enter a valid message."
        });
    }

    if (
        !Array.isArray(history) ||
        history.length > 12 ||
        !history.every(item =>
            item &&
            ["user", "model"].includes(item.role) &&
            typeof item.text === "string" &&
            item.text.length <= 2000
        )
    ) {
        return res.status(400).json({
            error: "Invalid chat history."
        });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        return res.status(503).json({
            error: "The support assistant is not configured."
        });
    }

    const contents = history.map(item => ({
        role: item.role,
        parts: [{ text: item.text }]
    }));

    contents.push({
        role: "user",
        parts: [{ text: message.trim() }]
    });

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${CHAT_MODEL}:generateContent`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": apiKey
                },
                body: JSON.stringify({
                    systemInstruction: {
                        parts: [{
                            text: "You are the CivicPulse Support Assistant. Help users register, sign in, report civic issues, track complaints, manage notifications and use the portal. Give concise and practical instructions. Never request passwords or sensitive personal information. Do not claim access to actual complaint records or government systems. Politely redirect unrelated questions to CivicPulse support topics."
                        }]
                    },
                    contents,
                    generationConfig: {
                        temperature: 0.4,
                        maxOutputTokens: 512
                    }
                })
            }
        );

        if (!response.ok) {
            console.error("Gemini API error:", response.status);

            return res.status(502).json({
                error: "The assistant could not respond right now."
            });
        }

        const result = await response.json();

        const reply = result.candidates?.[0]?.content?.parts
            ?.map(part => part.text || "")
            .join("")
            .trim();

        if (!reply) {
            return res.status(502).json({
                error: "The assistant returned an empty response."
            });
        }

        return res.status(200).json({ reply });

    } catch (error) {
        console.error("Chat error:", error.message);

        return res.status(502).json({
            error: "Could not connect to the assistant."
        });
    }
}
