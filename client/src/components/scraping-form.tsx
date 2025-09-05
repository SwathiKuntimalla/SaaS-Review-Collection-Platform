import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { scrapingFormSchema, type ScrapingFormData } from "@shared/schema";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

export function ScrapingForm() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<ScrapingFormData>({
    resolver: zodResolver(scrapingFormSchema),
    defaultValues: {
      companyName: "",
      source: "g2",
      startDate: "2024-01-01",
      endDate: "2024-12-31",
      includeTags: false,
      includeRatings: true,
      validateData: true,
      autoRetry: true,
    },
  });

  const startScrapingMutation = useMutation({
    mutationFn: api.startScraping,
    onSuccess: (data) => {
      toast({
        title: "Scraping Started",
        description: `Job ${data.jobId} has been started successfully.`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to start scraping job",
        variant: "destructive",
      });
    },
  });

  const validateFormMutation = useMutation({
    mutationFn: async (data: ScrapingFormData) => {
      // Client-side validation
      const result = scrapingFormSchema.safeParse(data);
      if (!result.success) {
        throw new Error("Form validation failed");
      }
      return { valid: true };
    },
    onSuccess: () => {
      toast({
        title: "Validation Successful",
        description: "All form fields are valid.",
      });
    },
    onError: () => {
      toast({
        title: "Validation Failed",
        description: "Please check your form inputs.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ScrapingFormData) => {
    startScrapingMutation.mutate(data);
  };

  const onValidate = () => {
    const data = form.getValues();
    validateFormMutation.mutate(data);
  };

  return (
    <div className="lg:col-span-2">
      <div className="material-card bg-card rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <span className="material-icons text-primary text-2xl">cloud_download</span>
          <h3 className="text-2xl font-medium text-card-foreground">Review Scraping Configuration</h3>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="companyName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Name</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Enter company name" 
                        {...field} 
                        data-testid="input-company-name"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="source"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Review Source</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-source">
                          <SelectValue placeholder="Select a source" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="g2">G2.com</SelectItem>
                        <SelectItem value="capterra">Capterra</SelectItem>
                        <SelectItem value="trustradius">TrustRadius (Bonus)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="startDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Start Date</FormLabel>
                    <FormControl>
                      <Input 
                        type="date" 
                        {...field} 
                        data-testid="input-start-date"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="endDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>End Date</FormLabel>
                    <FormControl>
                      <Input 
                        type="date" 
                        {...field} 
                        data-testid="input-end-date"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="bg-muted rounded-lg p-4">
              <h4 className="font-medium text-foreground mb-2">Advanced Options</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="includeTags"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          data-testid="checkbox-include-tags"
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="text-sm text-muted-foreground">
                          Include Review Tags
                        </FormLabel>
                      </div>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="includeRatings"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          data-testid="checkbox-include-ratings"
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="text-sm text-muted-foreground">
                          Include Ratings
                        </FormLabel>
                      </div>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="validateData"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          data-testid="checkbox-validate-data"
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="text-sm text-muted-foreground">
                          Validate Data Quality
                        </FormLabel>
                      </div>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="autoRetry"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          data-testid="checkbox-auto-retry"
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="text-sm text-muted-foreground">
                          Auto-retry Failed Requests
                        </FormLabel>
                      </div>
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                type="submit" 
                className="ripple flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={startScrapingMutation.isPending}
                data-testid="button-start-scraping"
              >
                <span className="material-icons mr-2">play_arrow</span>
                {startScrapingMutation.isPending ? "Starting..." : "Start Scraping"}
              </Button>
              
              <Button 
                type="button" 
                variant="outline"
                onClick={onValidate}
                disabled={validateFormMutation.isPending}
                data-testid="button-validate"
              >
                <span className="material-icons mr-2">check_circle</span>
                {validateFormMutation.isPending ? "Validating..." : "Validate"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
