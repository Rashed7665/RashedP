import { messages, type InsertMessage, type Message } from "@shared/schema";
import { db } from "./db";

export interface IStorage {
  getMessages(): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
}

export class DatabaseStorage implements IStorage {
  async getMessages(): Promise<Message[]> {
    if (!db) {
      console.log("ℹ️  No database - returning empty messages array");
      return [];
    }
    return await db.select().from(messages);
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    if (!db) {
      // Return mock message when no database
      return {
        id: Date.now(),
        fromEmail: insertMessage.fromEmail,
        subject: insertMessage.subject,
        content: insertMessage.content,
        createdAt: new Date(),
      } as Message;
    }
    
    const [message] = await db
      .insert(messages)
      .values(insertMessage)
      .returning();
    return message;
  }
}

export const storage = new DatabaseStorage();
