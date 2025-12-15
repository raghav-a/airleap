import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

const contactFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().min(10, "Message must be at least 10 characters")
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const data = contactFormSchema.parse(req.body);
      
      // Log the contact form submission
      console.log("Contact form submission received:", {
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        message: data.message,
        timestamp: new Date().toISOString()
      });

      // Here you can integrate with email services like:
      // - SendGrid
      // - AWS SES
      // - Mailgun
      // - Resend
      // For now, we'll just log it and return success

      res.json({ 
        success: true, 
        message: "Thank you for contacting us! We'll get back to you soon." 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          errors: error.errors 
        });
      } else {
        console.error("Contact form error:", error);
        res.status(500).json({ 
          success: false, 
          message: "Failed to send message. Please try again." 
        });
      }
    }
  });

  return httpServer;
}
