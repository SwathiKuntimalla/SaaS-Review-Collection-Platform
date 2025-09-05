import { apiRequest } from "./queryClient";
import type { ScrapingFormData, ScrapingJob, Review } from "@shared/schema";

export const api = {
  // Scraping operations
  async startScraping(data: ScrapingFormData) {
    const response = await apiRequest("POST", "/api/scrape", data);
    return response.json();
  },

  async getJobStatus(jobId: string): Promise<ScrapingJob> {
    const response = await apiRequest("GET", `/api/status/${jobId}`);
    return response.json();
  },

  async getAllJobs(): Promise<ScrapingJob[]> {
    const response = await apiRequest("GET", "/api/jobs");
    return response.json();
  },

  async pauseJob(jobId: string) {
    const response = await apiRequest("POST", `/api/jobs/${jobId}/pause`);
    return response.json();
  },

  // Review operations
  async getReviews(params?: {
    companyName?: string;
    source?: string;
    startDate?: string;
    endDate?: string;
    limit?: number;
    offset?: number;
  }) {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const url = `/api/reviews${queryParams.toString() ? `?${queryParams.toString()}` : ""}`;
    const response = await apiRequest("GET", url);
    return response.json();
  },

  async exportReviews(params?: {
    companyName?: string;
    source?: string;
    startDate?: string;
    endDate?: string;
  }) {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const url = `/api/export${queryParams.toString() ? `?${queryParams.toString()}` : ""}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Export failed: ${response.statusText}`);
    }
    
    return response.blob();
  },

  async deleteReview(id: string) {
    const response = await apiRequest("DELETE", `/api/reviews/${id}`);
    return response.json();
  },

  // Statistics
  async getStats() {
    const response = await apiRequest("GET", "/api/stats");
    return response.json();
  },

  async clearAllData() {
    const response = await apiRequest("DELETE", "/api/clear");
    return response.json();
  },
};
