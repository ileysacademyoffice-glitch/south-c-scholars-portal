import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const listPublished = createServerFn({ method: "GET" })
  .validator(z.object({ kinds: z.array(z.enum(["news", "staff", "achievement", "testimonial", "photo"])).max(5) }))
  .handler(async ({ data, context }) => {
    const { data: rows, error } = await context
      .getSupabase()
      .from("Content")
      .select("*")
      .eq("status", "published")
      .in("kind", data.kinds)
      .order("created_date", { ascending: false })
      .limit(60);
    if (error) {
      // A data outage should not take the whole public page down: show the page without the extras.
      console.error("listPublished failed:", error.message);
      return [];
    }
    return rows;
  });

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator(z.object({
    type: z.enum(["admission", "visit", "general"]),
    parent_name: z.string().min(2).max(120),
    phone: z.string().min(7).max(30),
    email: z.string().email().max(120).or(z.literal("")),
    child_grade: z.string().max(40),
    preferred_date: z.string().max(20),
    message: z.string().max(2000),
    // Spam traps: "company" is a hidden field humans never fill; elapsed_ms is how long the form was open.
    company: z.string().max(200).optional(),
    elapsed_ms: z.number().int().min(0).max(86400000).optional(),
  }))
  .handler(async ({ data, context }) => {
    const { company, elapsed_ms, ...fields } = data;
    // Bots: pretend it worked, save nothing.
    if (company || (elapsed_ms !== undefined && elapsed_ms < 1500)) return { ok: true };
    const clean = Object.fromEntries(Object.entries(fields).filter(([, v]) => v !== ""));
    const { error } = await context.getSupabase().from("Enquiry").insert({ ...clean, status: "new" });
    if (error) {
      console.error("submitEnquiry failed:", error.message);
      throw new Error(error.message.includes("too_many_enquiries") ? "TOO_MANY" : "SAVE_FAILED");
    }
    return { ok: true };
  });
