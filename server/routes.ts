import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { db } from "./db";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.messages.list.path, async (req, res) => {
    try {
      if (!db) {
        // No database - return empty array
        return res.status(200).json([]);
      }
      const messagesList = await storage.getMessages();
      res.status(200).json(messagesList);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      
      if (!db) {
        // No database - just log to console
        console.log("\n📧 Message Received (No Database):");
        console.log("From:", input.fromEmail);
        console.log("Subject:", input.subject);
        console.log("Content:", input.content);
        console.log("───────────────────────────────\n");
        
        // Return mock message
        return res.status(201).json({
          id: Date.now(),
          fromEmail: input.fromEmail,
          subject: input.subject,
          content: input.content,
          createdAt: new Date(),
        });
      }
      
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}
