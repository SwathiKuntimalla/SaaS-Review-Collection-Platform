import { type User, type InsertUser, type Review, type InsertReview, type ScrapingJob, type InsertScrapingJob } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Review methods
  getReviews(filters?: {
    companyName?: string;
    source?: string;
    startDate?: Date;
    endDate?: Date;
    limit?: number;
    offset?: number;
  }): Promise<Review[]>;
  getReview(id: string): Promise<Review | undefined>;
  createReview(review: InsertReview): Promise<Review>;
  createReviews(reviews: InsertReview[]): Promise<Review[]>;
  deleteReview(id: string): Promise<boolean>;
  getReviewCount(): Promise<number>;
  getReviewCountBySource(): Promise<Record<string, number>>;
  
  // Scraping job methods
  getScrapingJobs(): Promise<ScrapingJob[]>;
  getScrapingJob(id: string): Promise<ScrapingJob | undefined>;
  createScrapingJob(job: InsertScrapingJob): Promise<ScrapingJob>;
  updateScrapingJob(id: string, updates: Partial<ScrapingJob>): Promise<ScrapingJob | undefined>;
  deleteScrapingJob(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private reviews: Map<string, Review>;
  private scrapingJobs: Map<string, ScrapingJob>;

  constructor() {
    this.users = new Map();
    this.reviews = new Map();
    this.scrapingJobs = new Map();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Review methods
  async getReviews(filters: {
    companyName?: string;
    source?: string;
    startDate?: Date;
    endDate?: Date;
    limit?: number;
    offset?: number;
  } = {}): Promise<Review[]> {
    let reviews = Array.from(this.reviews.values());

    if (filters.companyName) {
      reviews = reviews.filter(r => 
        r.companyName.toLowerCase().includes(filters.companyName!.toLowerCase())
      );
    }

    if (filters.source) {
      reviews = reviews.filter(r => r.source === filters.source);
    }

    if (filters.startDate) {
      reviews = reviews.filter(r => new Date(r.datePosted) >= filters.startDate!);
    }

    if (filters.endDate) {
      reviews = reviews.filter(r => new Date(r.datePosted) <= filters.endDate!);
    }

    // Sort by date posted (newest first)
    reviews.sort((a, b) => new Date(b.datePosted).getTime() - new Date(a.datePosted).getTime());

    if (filters.offset) {
      reviews = reviews.slice(filters.offset);
    }

    if (filters.limit) {
      reviews = reviews.slice(0, filters.limit);
    }

    return reviews;
  }

  async getReview(id: string): Promise<Review | undefined> {
    return this.reviews.get(id);
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const id = randomUUID();
    const review: Review = {
      ...insertReview,
      id,
      dateScraped: new Date(),
    };
    this.reviews.set(id, review);
    return review;
  }

  async createReviews(insertReviews: InsertReview[]): Promise<Review[]> {
    const reviews = insertReviews.map(insertReview => {
      const id = randomUUID();
      const review: Review = {
        ...insertReview,
        id,
        dateScraped: new Date(),
      };
      this.reviews.set(id, review);
      return review;
    });
    return reviews;
  }

  async deleteReview(id: string): Promise<boolean> {
    return this.reviews.delete(id);
  }

  async getReviewCount(): Promise<number> {
    return this.reviews.size;
  }

  async getReviewCountBySource(): Promise<Record<string, number>> {
    const counts: Record<string, number> = { g2: 0, capterra: 0, trustradius: 0 };
    
    for (const review of this.reviews.values()) {
      if (counts[review.source] !== undefined) {
        counts[review.source]++;
      }
    }
    
    return counts;
  }

  // Scraping job methods
  async getScrapingJobs(): Promise<ScrapingJob[]> {
    return Array.from(this.scrapingJobs.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getScrapingJob(id: string): Promise<ScrapingJob | undefined> {
    return this.scrapingJobs.get(id);
  }

  async createScrapingJob(insertJob: InsertScrapingJob): Promise<ScrapingJob> {
    const id = randomUUID();
    const now = new Date();
    const job: ScrapingJob = {
      ...insertJob,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.scrapingJobs.set(id, job);
    return job;
  }

  async updateScrapingJob(id: string, updates: Partial<ScrapingJob>): Promise<ScrapingJob | undefined> {
    const job = this.scrapingJobs.get(id);
    if (!job) return undefined;

    const updatedJob = {
      ...job,
      ...updates,
      updatedAt: new Date(),
    };
    
    this.scrapingJobs.set(id, updatedJob);
    return updatedJob;
  }

  async deleteScrapingJob(id: string): Promise<boolean> {
    return this.scrapingJobs.delete(id);
  }
}

export const storage = new MemStorage();
