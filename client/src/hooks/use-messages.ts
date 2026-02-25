import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type MessageInput } from "@shared/routes";
import { z } from "zod";

/** Safely parse zod with explicit console logging. */
function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

/** Fetch all messages (admin-ish endpoint; used for optional window). */
export function useMessages() {
  return useQuery({
    queryKey: [api.messages.list.path],
    queryFn: async () => {
      const res = await fetch(api.messages.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch messages");
      const json = await res.json();
      return parseWithLogging(api.messages.list.responses[200], json, "messages.list");
    },
  });
}

/** Create a message from Contact.exe. */
export function useCreateMessage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: MessageInput) => {
      const validated = api.messages.create.input.parse(input);
      const res = await fetch(api.messages.create.path, {
        method: api.messages.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const errJson = await res.json();
          const parsed = parseWithLogging(api.messages.create.responses[400], errJson, "messages.create 400");
          throw new Error(parsed.message);
        }
        throw new Error("Failed to send message");
      }

      const json = await res.json();
      return parseWithLogging(api.messages.create.responses[201], json, "messages.create 201");
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: [api.messages.list.path] });
    },
  });
}
