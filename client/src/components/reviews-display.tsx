import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Review } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

export function ReviewsDisplay() {
  const [filters, setFilters] = useState({
    companyName: "",
    source: "",
    limit: 20,
    offset: 0,
  });

  const { data: reviewsData, isLoading, refetch } = useQuery({
    queryKey: ["/api/reviews", filters],
    queryFn: () => api.getReviews(filters),
  });

  const reviews = reviewsData?.reviews || [];
  const totalCount = reviewsData?.totalCount || 0;

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value === "all" ? "" : value,
      offset: 0, // Reset to first page when filtering
    }));
  };

  const loadMore = () => {
    setFilters(prev => ({
      ...prev,
      offset: prev.offset + prev.limit,
    }));
  };

  const getSourceColor = (source: string) => {
    const colors: Record<string, string> = {
      g2: "bg-success/10 text-success",
      capterra: "bg-warning/10 text-warning",
      trustradius: "bg-error/10 text-error",
    };
    return colors[source] || colors.g2;
  };

  const getSourceLabel = (source: string) => {
    const labels: Record<string, string> = {
      g2: "G2",
      capterra: "Capterra",
      trustradius: "TrustRadius",
    };
    return labels[source] || source;
  };

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const renderStars = (rating: string) => {
    const numRating = parseFloat(rating || "0");
    const fullStars = Math.floor(numRating);
    const hasHalfStar = numRating % 1 !== 0;
    
    return (
      <div className="flex items-center space-x-1">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={`material-icons text-sm ${
              i < fullStars
                ? "text-warning"
                : i === fullStars && hasHalfStar
                ? "text-warning"
                : "text-muted"
            }`}
          >
            {i < fullStars ? "star" : i === fullStars && hasHalfStar ? "star_half" : "star_border"}
          </span>
        ))}
        <span className="text-sm text-muted-foreground ml-1">({numRating})</span>
      </div>
    );
  };

  if (isLoading && reviews.length === 0) {
    return (
      <div className="mt-12">
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <span className="material-icons text-primary text-2xl">rate_review</span>
              <CardTitle>Extracted Reviews</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-4 w-1/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mt-12">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="material-icons text-primary text-2xl">rate_review</span>
              <CardTitle>Extracted Reviews ({totalCount})</CardTitle>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              data-testid="button-refresh-reviews"
            >
              <span className="material-icons text-sm mr-1">refresh</span>
              Refresh
            </Button>
          </div>
          
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Input
              placeholder="Filter by company name..."
              value={filters.companyName}
              onChange={(e) => handleFilterChange("companyName", e.target.value)}
              className="sm:max-w-xs"
              data-testid="input-filter-company"
            />
            <Select
              value={filters.source}
              onValueChange={(value) => handleFilterChange("source", value)}
            >
              <SelectTrigger className="sm:max-w-xs" data-testid="select-filter-source">
                <SelectValue placeholder="Filter by source..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sources</SelectItem>
                <SelectItem value="g2">G2</SelectItem>
                <SelectItem value="capterra">Capterra</SelectItem>
                <SelectItem value="trustradius">TrustRadius</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        
        <CardContent>
          {reviews.length === 0 ? (
            <div className="text-center py-8">
              <span className="material-icons text-muted-foreground text-4xl mb-2">inbox</span>
              <p className="text-muted-foreground">
                No reviews found. Start a scraping job to collect reviews!
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {reviews.map((review: Review) => (
                <div
                  key={review.id}
                  className="border border-border rounded-lg p-6 hover:shadow-md transition-shadow"
                  data-testid={`review-${review.id}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {review.title}
                      </h3>
                      <div className="flex items-center space-x-4 mb-3">
                        <Badge className={getSourceColor(review.source)}>
                          {getSourceLabel(review.source)}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {review.companyName}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {formatDate(review.datePosted)}
                        </span>
                      </div>
                      {review.rating && renderStars(review.rating)}
                    </div>
                  </div>
                  
                  <p className="text-foreground mb-4 leading-relaxed">
                    {review.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-4">
                      {review.reviewerName && (
                        <span>
                          <span className="material-icons text-xs mr-1">person</span>
                          {review.reviewerName}
                          {review.reviewerTitle && ` - ${review.reviewerTitle}`}
                        </span>
                      )}
                      {review.companySize && (
                        <span>
                          <span className="material-icons text-xs mr-1">business</span>
                          {review.companySize}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {review.verified && (
                        <Badge className="bg-success/10 text-success text-xs">
                          <span className="material-icons text-xs mr-1">verified</span>
                          Verified
                        </Badge>
                      )}
                      {review.helpfulCount && review.helpfulCount > 0 && (
                        <span className="flex items-center">
                          <span className="material-icons text-xs mr-1">thumb_up</span>
                          {review.helpfulCount}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {review.tags && Array.isArray(review.tags) && review.tags.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-border">
                      <div className="flex flex-wrap gap-2">
                        {review.tags.map((tag: string, index: number) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              
              {reviewsData?.hasMore && (
                <div className="text-center">
                  <Button
                    variant="outline"
                    onClick={loadMore}
                    disabled={isLoading}
                    data-testid="button-load-more"
                  >
                    {isLoading ? "Loading..." : "Load More Reviews"}
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}