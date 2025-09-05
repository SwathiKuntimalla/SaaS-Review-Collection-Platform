import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { scraperService } from "./services/scraper";
import { scrapingFormSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Start scraping job
  app.post("/api/scrape", async (req, res) => {
    try {
      const validatedData = scrapingFormSchema.parse(req.body);
      
      const job = await storage.createScrapingJob({
        companyName: validatedData.companyName,
        source: validatedData.source,
        startDate: new Date(validatedData.startDate),
        endDate: new Date(validatedData.endDate),
        status: "pending",
        progress: 0,
        reviewsCollected: 0,
        pagesProcessed: 0,
        options: {
          includeTags: validatedData.includeTags,
          includeRatings: validatedData.includeRatings,
          validateData: validatedData.validateData,
          autoRetry: validatedData.autoRetry,
        },
      });

      // Start scraping in background
      scraperService.startScraping(job.id).catch(console.error);

      res.json({ jobId: job.id, message: "Scraping job started successfully" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Internal server error" 
      });
    }
  });

  // Get job status
  app.get("/api/status/:jobId", async (req, res) => {
    try {
      const job = await scraperService.getJobStatus(req.params.jobId);
      
      if (!job) {
        return res.status(404).json({ message: "Job not found" });
      }

      res.json(job);
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Internal server error" 
      });
    }
  });

  // Get all scraping jobs
  app.get("/api/jobs", async (req, res) => {
    try {
      const jobs = await storage.getScrapingJobs();
      res.json(jobs);
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Internal server error" 
      });
    }
  });

  // Pause job
  app.post("/api/jobs/:jobId/pause", async (req, res) => {
    try {
      await scraperService.pauseJob(req.params.jobId);
      res.json({ message: "Job paused successfully" });
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Internal server error" 
      });
    }
  });

  // Get reviews with filters
  app.get("/api/reviews", async (req, res) => {
    try {
      const { companyName, source, startDate, endDate, limit, offset } = req.query;
      
      const filters: any = {};
      
      if (companyName) filters.companyName = companyName as string;
      if (source) filters.source = source as string;
      if (startDate) filters.startDate = new Date(startDate as string);
      if (endDate) filters.endDate = new Date(endDate as string);
      if (limit) filters.limit = parseInt(limit as string, 10);
      if (offset) filters.offset = parseInt(offset as string, 10);

      const reviews = await storage.getReviews(filters);
      const totalCount = await storage.getReviewCount();
      
      res.json({ 
        reviews, 
        totalCount,
        hasMore: filters.offset ? (filters.offset + reviews.length) < totalCount : reviews.length < totalCount
      });
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Internal server error" 
      });
    }
  });

  // Export reviews as JSON
  app.get("/api/export", async (req, res) => {
    try {
      const { companyName, source, startDate, endDate } = req.query;
      
      const filters: any = {};
      
      if (companyName) filters.companyName = companyName as string;
      if (source) filters.source = source as string;
      if (startDate) filters.startDate = new Date(startDate as string);
      if (endDate) filters.endDate = new Date(endDate as string);

      const reviews = await storage.getReviews(filters);
      
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', `attachment; filename="reviews-${Date.now()}.json"`);
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Internal server error" 
      });
    }
  });

  // Delete review
  app.delete("/api/reviews/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteReview(req.params.id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Review not found" });
      }

      res.json({ message: "Review deleted successfully" });
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Internal server error" 
      });
    }
  });

  // Get database statistics
  app.get("/api/stats", async (req, res) => {
    try {
      const totalReviews = await storage.getReviewCount();
      const reviewsBySource = await storage.getReviewCountBySource();
      const recentJobs = await storage.getScrapingJobs();
      
      // Count unique companies
      const reviews = await storage.getReviews();
      const companies = new Set(reviews.map(r => r.companyName)).size;

      res.json({
        totalReviews,
        companies,
        reviewsBySource,
        lastUpdated: recentJobs.length > 0 ? recentJobs[0].updatedAt : null,
      });
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Internal server error" 
      });
    }
  });

  // Clear all data
  app.delete("/api/clear", async (req, res) => {
    try {
      // Get all reviews and jobs to delete
      const reviews = await storage.getReviews();
      const jobs = await storage.getScrapingJobs();
      
      // Delete all reviews
      for (const review of reviews) {
        await storage.deleteReview(review.id);
      }
      
      // Delete all jobs
      for (const job of jobs) {
        await storage.deleteScrapingJob(job.id);
      }

      res.json({ message: "All data cleared successfully" });
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Internal server error" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
