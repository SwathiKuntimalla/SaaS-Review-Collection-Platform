import React, { useState } from "react";

export function AppHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80; // Account for header height
      const elementPosition = element.offsetTop - headerHeight;
      window.scrollTo({ 
        top: elementPosition, 
        behavior: 'smooth' 
      });
    } else if (sectionId === 'dashboard') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setMobileMenuOpen(false); // Close mobile menu after navigation
  };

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
            <button 
              onClick={() => scrollToSection('dashboard')} 
              className="text-foreground hover:text-primary transition-colors"
              data-testid="nav-dashboard"
            >
              Dashboard
            </button>
            <button 
              onClick={() => scrollToSection('scraper')} 
              className="text-foreground hover:text-primary transition-colors"
              data-testid="nav-scraper"
            >
              Scraper
            </button>
            <button 
              onClick={() => scrollToSection('database')} 
              className="text-foreground hover:text-primary transition-colors"
              data-testid="nav-database"
            >
              Database
            </button>
            <button 
              onClick={() => scrollToSection('export')} 
              className="text-foreground hover:text-primary transition-colors"
              data-testid="nav-export"
            >
              Export
            </button>
          </nav>
          <button 
            className="md:hidden p-2 rounded-md hover:bg-accent transition-colors" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-menu"
          >
            <span className="material-icons">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-card">
            <div className="px-4 py-2 space-y-1">
              <button 
                onClick={() => scrollToSection('dashboard')} 
                className="block w-full text-left px-3 py-2 rounded-md text-foreground hover:bg-accent transition-colors"
                data-testid="mobile-nav-dashboard"
              >
                Dashboard
              </button>
              <button 
                onClick={() => scrollToSection('scraper')} 
                className="block w-full text-left px-3 py-2 rounded-md text-foreground hover:bg-accent transition-colors"
                data-testid="mobile-nav-scraper"
              >
                Scraper
              </button>
              <button 
                onClick={() => scrollToSection('database')} 
                className="block w-full text-left px-3 py-2 rounded-md text-foreground hover:bg-accent transition-colors"
                data-testid="mobile-nav-database"
              >
                Database
              </button>
              <button 
                onClick={() => scrollToSection('export')} 
                className="block w-full text-left px-3 py-2 rounded-md text-foreground hover:bg-accent transition-colors"
                data-testid="mobile-nav-export"
              >
                Export
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
