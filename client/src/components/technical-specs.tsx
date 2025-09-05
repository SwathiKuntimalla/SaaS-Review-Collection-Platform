import React from "react";
import { Badge } from "@/components/ui/badge";

export function TechnicalSpecs() {
  return (
    <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="material-card bg-card rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <span className="material-icons text-primary text-2xl">code</span>
          <h3 className="text-2xl font-medium text-card-foreground">Technical Implementation</h3>
        </div>

        <div className="space-y-4">
          <div className="bg-muted rounded-lg p-4">
            <h4 className="font-medium text-foreground mb-2">Frontend Stack</h4>
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-primary/10 text-primary">React</Badge>
              <Badge className="bg-primary/10 text-primary">TypeScript</Badge>
              <Badge className="bg-primary/10 text-primary">Tailwind CSS</Badge>
              <Badge className="bg-primary/10 text-primary">Shadcn/ui</Badge>
            </div>
          </div>

          <div className="bg-muted rounded-lg p-4">
            <h4 className="font-medium text-foreground mb-2">Backend Stack</h4>
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-success/10 text-success">Node.js</Badge>
              <Badge className="bg-success/10 text-success">Express</Badge>
              <Badge className="bg-success/10 text-success">In-Memory Storage</Badge>
              <Badge className="bg-success/10 text-success">Web Scraping</Badge>
            </div>
          </div>

          <div className="bg-muted rounded-lg p-4">
            <h4 className="font-medium text-foreground mb-2">Key Features</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Rate limiting and retry mechanisms</li>
              <li>• Real-time progress tracking</li>
              <li>• Data validation and sanitization</li>
              <li>• Responsive design with dark mode</li>
              <li>• RESTful API with proper error handling</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="material-card bg-card rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <span className="material-icons text-primary text-2xl">api</span>
          <h3 className="text-2xl font-medium text-card-foreground">API Endpoints</h3>
        </div>

        <div className="space-y-4">
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Badge className="bg-success/10 text-success font-mono text-xs">POST</Badge>
              <span className="text-sm font-mono text-muted-foreground">/api/scrape</span>
            </div>
            <p className="text-sm text-muted-foreground">Start a new scraping job</p>
          </div>

          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Badge className="bg-primary/10 text-primary font-mono text-xs">GET</Badge>
              <span className="text-sm font-mono text-muted-foreground">/api/status/:jobId</span>
            </div>
            <p className="text-sm text-muted-foreground">Get scraping job status</p>
          </div>

          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Badge className="bg-primary/10 text-primary font-mono text-xs">GET</Badge>
              <span className="text-sm font-mono text-muted-foreground">/api/reviews</span>
            </div>
            <p className="text-sm text-muted-foreground">Fetch stored reviews with filters</p>
          </div>

          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Badge className="bg-warning/10 text-warning font-mono text-xs">GET</Badge>
              <span className="text-sm font-mono text-muted-foreground">/api/export</span>
            </div>
            <p className="text-sm text-muted-foreground">Export reviews as JSON</p>
          </div>

          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Badge className="bg-error/10 text-error font-mono text-xs">DELETE</Badge>
              <span className="text-sm font-mono text-muted-foreground">/api/reviews/:id</span>
            </div>
            <p className="text-sm text-muted-foreground">Delete specific review</p>
          </div>
        </div>
      </div>
    </div>
  );
}
