import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const listPublished = createServerFn({ method: "GET" })
  .validator(z.object({ kinds: z.array(z.enum(["news", "staff", "achievement", "testimonial", "photo"])).max(5) }))
  .handler(async ({ data, context }) => {
    const page = await context.getBase44().entities.Content.filter(
      { status: "published", kind: { $in: data.kinds } },
      { sort: "-created_date", limit: 60 }
    );
    return page.items;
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
  }))
  .handler(async ({ data, context }) => {
    const clean = Object.fromEntries(Object.entries(data).filter(([, v]) => v !== ""));
    await context.getBase44().entities.Enquiry.create({ ...clean, status: "new" });
    return { ok: true };
  });