import { NextResponse } from "next/server";

type IncomingMessage = {
  role?: string;
  content?: string;
};

type ChatPayload = {
  messages?: IncomingMessage[];
};

const systemPrompt =
  "You are BuildSpace AI, a concise workspace copilot for creators. Help with launch planning, tasks, notes, finance, portfolio, files, and integrations. Use concrete next actions.";

function normalizeMessages(messages: IncomingMessage[] = []) {
  return messages
    .map((message) => {
      const role =
        message.role === "assistant" || message.role === "system"
          ? message.role
          : "user";

      if (!message.content?.trim()) {
        return null;
      }

      return {
        role,
        content: message.content,
      };
    })
    .filter(
      (message): message is { role: "user" | "assistant" | "system"; content: string } =>
        Boolean(message),
    );
}

function streamText(text: string) {
  const encoder = new TextEncoder();
  const chunks = text.match(/.{1,42}(\s|$)/g) ?? [text];

  return new ReadableStream({
    async start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(encoder.encode(chunk));
        await new Promise((resolve) => setTimeout(resolve, 18));
      }

      controller.close();
    },
  });
}

function localWorkspaceAnswer(messages: IncomingMessage[]) {
  const latest =
    [...messages].reverse().find((message) => message.role !== "assistant")
      ?.content ?? "Help me plan the next move.";

  return `I can work in local mode right now. For "${latest}", I would start with three concrete moves:

1. Identify the creator objective and the deadline.
2. Pull related tasks, notes, files, calendar events, and finance constraints into one brief.
3. Ship the smallest visible artifact, then measure it in the analytics window.

Add OPENAI_API_KEY to enable live model responses from this same streaming endpoint.`;
}

export async function POST(request: Request) {
  let payload: ChatPayload;

  try {
    payload = (await request.json()) as ChatPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  const messages = normalizeMessages(payload.messages);

  if (!apiKey) {
    return new Response(streamText(localWorkspaceAnswer(payload.messages ?? [])), {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      temperature: 0.6,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    return NextResponse.json(
      { error: "OpenAI request failed.", detail },
      { status: response.status },
    );
  }

  const data = (await response.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const text =
    data.choices?.[0]?.message?.content ??
    "I could not produce a response from the model.";

  return new Response(streamText(text), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
