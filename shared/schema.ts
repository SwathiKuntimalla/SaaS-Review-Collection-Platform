import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, decimal, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const reviews = pgTable("reviews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  rating: decimal("rating", { precision: 3, scale: 1 }),
  reviewerName: text("reviewer_name"),
  reviewerTitle: text("reviewer_title"),
  companyName: text("company_name").notNull(),
  source: text("source").notNull(), // 'g2', 'capterra', 'trustradius'
  datePosted: timestamp("date_posted").notNull(),
  dateScraped: timestamp("date_scraped").defaultNow().notNull(),
  tags: jsonb("tags"), // array of review tags
  verified: boolean("verified").default(false),
  helpfulCount: integer("helpful_count").default(0),
  productCategory: text("product_category"),
  companySize: text("company_size"),
  additionalData: jsonb("additional_data"), // flexible field for extra data
});

export const scrapingJobs = pgTable("scraping_jobs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  companyName: text("company_name").notNull(),
  source: text("source").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  status: text("status").notNull().default("pending"), // 'pending', 'running', 'completed', 'failed', 'paused'
  progress: integer("progress").default(0), // 0-100
  reviewsCollected: integer("reviews_collected").default(0),
  pagesProcessed: integer("pages_processed").default(0),
  errorMessage: text("error_message"),
  options: jsonb("options"), // scraping options like includeTags, includeRatings, etc.
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertReviewSchema = createInsertSchema(reviews).omit({
  id: true,
  dateScraped: true,
});

export const insertScrapingJobSchema = createInsertSchema(scrapingJobs).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const scrapingFormSchema = z.object({
  companyName: z.string().min(1, "Company name is required"),
  source: z.enum(["g2", "capterra", "trustradius"]),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  includeTags: z.boolean().default(false),
  includeRatings: z.boolean().default(true),
  validateData: z.boolean().default(true),
  autoRetry: z.boolean().default(true),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;
export type Review = typeof reviews.$inferSelect;
export type InsertScrapingJob = z.infer<typeof insertScrapingJobSchema>;
export type ScrapingJob = typeof scrapingJobs.$inferSelect;
export type ScrapingFormData = z.infer<typeof scrapingFormSchema>;
