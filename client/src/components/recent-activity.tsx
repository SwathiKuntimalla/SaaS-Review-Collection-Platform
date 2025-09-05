import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export function RecentActivity() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: jobs, isLoading } = useQuery({
    queryKey: ["/api/jobs"],
    queryFn: api.getAllJobs,
    refetchInterval: 5000,
  });

  const pauseJobMutation = useMutation({
    mutationFn: api.pauseJob,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      toast({
        title: "Job Paused",
        description: "The scraping job has been paused successfully.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to pause job",
        variant: "destructive",
      });
    },
  });

  const handleDownloadData = async (job: any) => {
    try {
      const blob = await api.exportReviews({
        companyName: job.companyName,
        source: job.source,
      });
      
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `${job.companyName}-${job.source}-reviews.json`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to download data",
        variant: "destructive",
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      completed: "bg-success/10 text-success",
      running: "bg-warning/10 text-warning",
      processing: "bg-warning/10 text-warning",
      pending: "bg-muted/10 text-muted-foreground",
      failed: "bg-error/10 text-error",
      paused: "bg-muted/10 text-muted-foreground",
    };

    return (
      <Badge className={variants[status] || variants.pending}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const getSourceBadge = (source: string) => {
    const variants: Record<string, any> = {
      g2: "bg-success/10 text-success",
      capterra: "bg-warning/10 text-warning",
      trustradius: "bg-error/10 text-error",
    };

    const labels: Record<string, string> = {
      g2: "G2",
      capterra: "Capterra",
      trustradius: "TrustRadius",
    };

    return (
      <Badge className={variants[source] || variants.g2}>
        {labels[source] || source}
      </Badge>
    );
  };

  const formatDateRange = (startDate: string | Date, endDate: string | Date) => {
    const start = new Date(startDate).toLocaleDateString();
    const end = new Date(endDate).toLocaleDateString();
    return `${start} to ${end}`;
  };

  if (isLoading) {
    return (
      <div className="mt-12">
        <div className="material-card bg-card rounded-lg p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-6 bg-muted rounded w-1/3"></div>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-12 bg-muted rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-12">
      <div className="material-card bg-card rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <span className="material-icons text-primary text-2xl">history</span>
            <h3 className="text-2xl font-medium text-card-foreground">Recent Scraping Activity</h3>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => queryClient.invalidateQueries({ queryKey: ["/api/jobs"] })}
            data-testid="button-refresh-activity"
          >
            <span className="material-icons text-sm mr-1">refresh</span>
            Refresh
          </Button>
        </div>

        {!jobs || jobs.length === 0 ? (
          <div className="text-center py-8">
            <span className="material-icons text-muted-foreground text-4xl mb-2">inbox</span>
            <p className="text-muted-foreground">No scraping jobs found. Start your first job above!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Company</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Source</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Reviews</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Date Range</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr
                    key={job.id}
                    className="border-b border-border hover:bg-accent/50 transition-colors"
                    data-testid={`row-job-${job.id}`}
                  >
                    <td className="py-3 px-4">
                      <div className="font-medium text-foreground">{job.companyName}</div>
                      <div className="text-sm text-muted-foreground">
                        {job.progress}% complete
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {getSourceBadge(job.source)}
                    </td>
                    <td className="py-3 px-4 font-medium text-foreground">
                      {job.reviewsCollected}
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {formatDateRange(job.startDate, job.endDate)}
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(job.status)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex space-x-2">
                        {job.status === "completed" && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDownloadData(job)}
                            data-testid={`button-download-${job.id}`}
                          >
                            <span className="material-icons text-sm text-muted-foreground">download</span>
                          </Button>
                        )}
                        
                        {job.status === "running" && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => pauseJobMutation.mutate(job.id)}
                            disabled={pauseJobMutation.isPending}
                            data-testid={`button-pause-${job.id}`}
                          >
                            <span className="material-icons text-sm text-muted-foreground">pause</span>
                          </Button>
                        )}
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          data-testid={`button-view-${job.id}`}
                        >
                          <span className="material-icons text-sm text-muted-foreground">visibility</span>
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
