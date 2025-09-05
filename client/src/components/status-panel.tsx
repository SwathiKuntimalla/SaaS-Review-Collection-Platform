import React from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";

export function StatusPanel() {
  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
    queryFn: api.getStats,
    refetchInterval: 5000, // Refresh every 5 seconds
  });

  const { data: jobs } = useQuery({
    queryKey: ["/api/jobs"],
    queryFn: api.getAllJobs,
    refetchInterval: 2000, // Refresh every 2 seconds
  });

  // Get the most recent running job for progress display
  const runningJob = jobs?.find(job => job.status === "running");
  const progress = runningJob?.progress || 0;

  // Calculate progress ring offset
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (progress / 100) * circumference;

  const formatTimeAgo = (date: string | Date) => {
    const now = new Date();
    const past = new Date(date);
    const diffInHours = Math.floor((now.getTime() - past.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours === 1) return "1 hour ago";
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    const days = Math.floor(diffInHours / 24);
    return days === 1 ? "1 day ago" : `${days} days ago`;
  };

  const getStatusColor = () => {
    if (runningJob) return "bg-warning/10 text-warning";
    return "bg-success/10 text-success";
  };

  const getStatusText = () => {
    if (runningJob) return "Running";
    return "Ready";
  };

  return (
    <div className="space-y-6">
      {/* Current Status Card */}
      <div className="material-card bg-card rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-card-foreground">Scraping Status</h3>
          <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor()}`}>
            {getStatusText()}
          </span>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-center">
            <div className="relative w-24 h-24">
              <svg className="progress-ring w-24 h-24" viewBox="0 0 84 84">
                <circle
                  className="text-muted stroke-current"
                  strokeWidth="4"
                  fill="transparent"
                  r="40"
                  cx="42"
                  cy="42"
                />
                <circle
                  className="progress-ring__circle text-primary stroke-current"
                  strokeWidth="4"
                  fill="transparent"
                  r="40"
                  cx="42"
                  cy="42"
                  style={{ strokeDashoffset: offset }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-foreground" data-testid="text-progress">
                  {Math.round(progress)}%
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Reviews Collected</span>
              <span className="font-medium text-foreground" data-testid="text-reviews-collected">
                {runningJob?.reviewsCollected || 0}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Pages Processed</span>
              <span className="font-medium text-foreground" data-testid="text-pages-processed">
                {runningJob?.pagesProcessed || 0}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Estimated Time</span>
              <span className="font-medium text-foreground" data-testid="text-estimated-time">
                {runningJob ? "In Progress" : "--"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Database Stats Card */}
      <div className="material-card bg-card rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <span className="material-icons text-primary">storage</span>
          <h3 className="text-lg font-medium text-card-foreground">Database Statistics</h3>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Total Reviews</span>
            <span className="text-lg font-bold text-foreground" data-testid="text-total-reviews">
              {stats?.totalReviews?.toLocaleString() || 0}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Companies</span>
            <span className="text-lg font-bold text-foreground" data-testid="text-companies">
              {stats?.companies || 0}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Last Updated</span>
            <span className="text-sm text-foreground" data-testid="text-last-updated">
              {stats?.lastUpdated ? formatTimeAgo(stats.lastUpdated) : "Never"}
            </span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="text-lg font-bold text-success" data-testid="text-g2-count">
                {stats?.reviewsBySource?.g2 || 0}
              </div>
              <div className="text-xs text-muted-foreground">G2</div>
            </div>
            <div>
              <div className="text-lg font-bold text-warning" data-testid="text-capterra-count">
                {stats?.reviewsBySource?.capterra || 0}
              </div>
              <div className="text-xs text-muted-foreground">Capterra</div>
            </div>
            <div>
              <div className="text-lg font-bold text-error" data-testid="text-trustradius-count">
                {stats?.reviewsBySource?.trustradius || 0}
              </div>
              <div className="text-xs text-muted-foreground">TrustRadius</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Card */}
      <QuickActions />
    </div>
  );
}

function QuickActions() {
  const handleExportJSON = async () => {
    try {
      const blob = await api.exportReviews();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `reviews-${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  const handleClearData = async () => {
    if (window.confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      try {
        await api.clearAllData();
        window.location.reload(); // Refresh to update the UI
      } catch (error) {
        console.error('Clear data failed:', error);
      }
    }
  };

  return (
    <div className="material-card bg-card rounded-lg p-6">
      <h3 className="text-lg font-medium text-card-foreground mb-4">Quick Actions</h3>
      <div className="space-y-3">
        <Button
          variant="ghost"
          className="w-full justify-start space-x-3"
          onClick={handleExportJSON}
          data-testid="button-export-json"
        >
          <span className="material-icons text-primary">download</span>
          <span className="text-foreground">Export as JSON</span>
        </Button>
        
        <Button
          variant="ghost"
          className="w-full justify-start space-x-3"
          data-testid="button-view-database"
        >
          <span className="material-icons text-primary">table_view</span>
          <span className="text-foreground">View Database</span>
        </Button>
        
        <Button
          variant="ghost"
          className="w-full justify-start space-x-3"
          onClick={handleClearData}
          data-testid="button-clear-data"
        >
          <span className="material-icons text-error">delete</span>
          <span className="text-foreground">Clear All Data</span>
        </Button>
      </div>
    </div>
  );
}
