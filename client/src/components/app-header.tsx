import React from "react";

export function AppHeader() {
  return (
    <header className="bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="material-icons text-primary-foreground text-lg">analytics</span>
              </div>
              <h1 className="text-xl font-medium text-foreground">SaaS Review Scraper</h1>
            </div>
            {/* <span className="px-2 py-1 bg-success/10 text-success text-xs font-medium rounded-full">
              Production Ready
            </span> */}
          </div>
        </div>
      </div>
    </header>
  );
}
