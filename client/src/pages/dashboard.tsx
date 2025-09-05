import React from "react";
import { AppHeader } from "@/components/app-header";
import { ScrapingForm } from "@/components/scraping-form";
import { StatusPanel } from "@/components/status-panel";
import { RecentActivity } from "@/components/recent-activity";
import { ReviewsDisplay } from "@/components/reviews-display";
// import { TechnicalSpecs } from "@/components/technical-specs";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Professional SaaS Review Collection Platform
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Advanced web scraping solution for collecting and analyzing SaaS product reviews from G2, Capterra, and TrustRadius. Built with TypeScript, MERN stack, and enterprise-grade architecture.
          </p>
        </div>

        {/* Main Content Grid */}
        <div id="scraper" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <ScrapingForm />
          <StatusPanel />
        </div>

        <RecentActivity />
        <div id="database">
          <ReviewsDisplay />
        </div>
        <div id="export">
          {/* <TechnicalSpecs /> */}
        </div>

        {/* Footer */}
        <footer className="bg-card border-t border-border mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <p className="text-muted-foreground">
                Built with MERN stack + TypeScript for professional SaaS review collection and analysis
              </p>
              <div className="flex justify-center space-x-6 mt-4">
                <span className="text-sm text-muted-foreground">MongoDB</span>
                <span className="text-sm text-muted-foreground">Express.js</span>
                <span className="text-sm text-muted-foreground">React</span>
                <span className="text-sm text-muted-foreground">Node.js</span>
                <span className="text-sm text-muted-foreground">TypeScript</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
