import { DurableObject } from "cloudflare:workers";
import { Hono } from "hono";

export class App extends DurableObject {
  private app = new Hono()
    .get("/api/health", (c) => c.json({ status: "ok" }))
    .post("/api/book", async (c) => {
      const body = await c.req.json();
      
      this.ctx.storage.sql.exec(`
        CREATE TABLE IF NOT EXISTS bookings (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT,
          email TEXT,
          service TEXT,
          date TEXT,
          message TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      this.ctx.storage.sql.exec(
        `INSERT INTO bookings (name, email, service, date, message) VALUES (?, ?, ?, ?, ?)`,
        body.name, body.email, body.service, body.date, body.message
      );

      return c.json({ success: true, message: "Booking received" });
    });

  async fetch(request: Request) {
    return this.app.fetch(request);
  }
}
