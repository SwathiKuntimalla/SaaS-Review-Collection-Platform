import { type InsertReview, type ScrapingJob } from "@shared/schema";
import { storage } from "../storage";

interface ScrapingOptions {
  includeTags: boolean;
  includeRatings: boolean;
  validateData: boolean;
  autoRetry: boolean;
}

interface ScrapingProgress {
  progress: number;
  reviewsCollected: number;
  pagesProcessed: number;
  status: string;
  errorMessage?: string;
}

class ScraperService {
  private runningJobs = new Map<string, boolean>();

  async startScraping(jobId: string): Promise<void> {
    const job = await storage.getScrapingJob(jobId);
    if (!job) {
      throw new Error("Job not found");
    }

    if (this.runningJobs.get(jobId)) {
      throw new Error("Job is already running");
    }

    this.runningJobs.set(jobId, true);

    try {
      await storage.updateScrapingJob(jobId, { status: "running" });
      
      // Start scraping process
      await this.scrapeReviews(job);
      
      await storage.updateScrapingJob(jobId, { status: "completed" });
    } catch (error) {
      await storage.updateScrapingJob(jobId, { 
        status: "failed", 
        errorMessage: error instanceof Error ? error.message : "Unknown error"
      });
    } finally {
      this.runningJobs.delete(jobId);
    }
  }

  private async scrapeReviews(job: ScrapingJob): Promise<void> {
    const { companyName, source, startDate, endDate, options } = job;
    const scrapingOptions = options as ScrapingOptions || {};

    switch (source) {
      case "g2":
        await this.scrapeG2(job, scrapingOptions);
        break;
      case "capterra":
        await this.scrapeCapterra(job, scrapingOptions);
        break;
      case "trustradius":
        await this.scrapeTrustRadius(job, scrapingOptions);
        break;
      default:
        throw new Error(`Unsupported source: ${source}`);
    }
  }

  private async scrapeG2(job: ScrapingJob, options: ScrapingOptions): Promise<void> {
    // Simulated G2 scraping logic
    // In a real implementation, this would use Puppeteer to scrape G2.com
    
    const mockReviews: InsertReview[] = [
      {
        title: "Great CRM solution",
        description: "Excellent features and user-friendly interface. Highly recommended for sales teams.",
        rating: "4.5",
        reviewerName: "John D.",
        reviewerTitle: "Sales Manager",
        companyName: job.companyName,
        source: "g2",
        datePosted: new Date("2024-06-15"),
        verified: true,
        helpfulCount: 12,
        productCategory: "CRM",
        companySize: "51-200 employees",
        tags: options.includeTags ? ["easy-to-use", "great-support"] : null,
      },
      {
        title: "Solid platform with room for improvement",
        description: "The platform does what it promises but the UI could be more intuitive.",
        rating: "3.5",
        reviewerName: "Sarah M.",
        reviewerTitle: "Marketing Director",
        companyName: job.companyName,
        source: "g2",
        datePosted: new Date("2024-05-20"),
        verified: true,
        helpfulCount: 8,
        productCategory: "CRM",
        companySize: "11-50 employees",
        tags: options.includeTags ? ["functional", "needs-improvement"] : null,
      },
    ];

    // Simulate progress updates
    for (let i = 0; i < mockReviews.length; i++) {
      const progress = Math.round(((i + 1) / mockReviews.length) * 100);
      await storage.updateScrapingJob(job.id, {
        progress,
        reviewsCollected: i + 1,
        pagesProcessed: Math.ceil((i + 1) / 10),
      });

      // Simulate delay
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    // Save reviews to storage
    await storage.createReviews(mockReviews);
  }

  private async scrapeCapterra(job: ScrapingJob, options: ScrapingOptions): Promise<void> {
    // Simulated Capterra scraping logic
    
    const mockReviews: InsertReview[] = [
      {
        title: "Excellent value for money",
        description: "Perfect for small businesses. Easy setup and great customer support.",
        rating: "4.0",
        reviewerName: "Mike R.",
        reviewerTitle: "CEO",
        companyName: job.companyName,
        source: "capterra",
        datePosted: new Date("2024-07-10"),
        verified: true,
        helpfulCount: 15,
        productCategory: "CRM",
        companySize: "1-10 employees",
        tags: options.includeTags ? ["affordable", "good-support"] : null,
      },
    ];

    await storage.updateScrapingJob(job.id, {
      progress: 100,
      reviewsCollected: mockReviews.length,
      pagesProcessed: 1,
    });

    await storage.createReviews(mockReviews);
  }

  private async scrapeTrustRadius(job: ScrapingJob, options: ScrapingOptions): Promise<void> {
    // Simulated TrustRadius scraping logic
    
    const mockReviews: InsertReview[] = [
      {
        title: "Comprehensive enterprise solution",
        description: "Robust feature set perfect for large organizations. Integration capabilities are outstanding.",
        rating: "4.8",
        reviewerName: "Amanda K.",
        reviewerTitle: "IT Director",
        companyName: job.companyName,
        source: "trustradius",
        datePosted: new Date("2024-08-05"),
        verified: true,
        helpfulCount: 22,
        productCategory: "CRM",
        companySize: "1001+ employees",
        tags: options.includeTags ? ["enterprise", "integrations", "robust"] : null,
      },
    ];

    await storage.updateScrapingJob(job.id, {
      progress: 100,
      reviewsCollected: mockReviews.length,
      pagesProcessed: 1,
    });

    await storage.createReviews(mockReviews);
  }

  async pauseJob(jobId: string): Promise<void> {
    const job = await storage.getScrapingJob(jobId);
    if (!job) {
      throw new Error("Job not found");
    }

    await storage.updateScrapingJob(jobId, { status: "paused" });
    this.runningJobs.delete(jobId);
  }

  async getJobStatus(jobId: string): Promise<ScrapingJob | undefined> {
    return await storage.getScrapingJob(jobId);
  }
}

export const scraperService = new ScraperService();
