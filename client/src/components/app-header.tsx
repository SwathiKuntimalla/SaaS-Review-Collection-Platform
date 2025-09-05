import React from "react";

export function AppHeader() {
  return (
    <header className="bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="material-icons text-primary-foreground text-lg">analytics</span>
              </div>
              <h1 className="text-xl font-medium text-foreground">SaaS Review Scraper</h1>
            </div>
            <span className="px-2 py-1 bg-success/10 text-success text-xs font-medium rounded-full">
              Production Ready
            </span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#dashboard" className="text-foreground hover:text-primary transition-colors">Dashboard</a>
            <a href="#scraper" className="text-foreground hover:text-primary transition-colors">Scraper</a>
            <a href="#database" className="text-foreground hover:text-primary transition-colors">Database</a>
            <a href="#export" className="text-foreground hover:text-primary transition-colors">Export</a>
          </nav>
          <button className="md:hidden p-2 rounded-md hover:bg-accent transition-colors" data-testid="button-menu">
            <span className="material-icons">menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}
