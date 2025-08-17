// Simple TMS Skeleton
const TMS = {
  rules: [],

  // Register a new rule
  registerRule: function(rule) {
    this.rules.push(rule);
  },

  // Fire all rules
  fireRules: function() {
    this.rules.forEach(r => r());
  }
};

// --- Example: Register tags ---

// Google Analytics - fires on Home page
TMS.registerRule(() => {
  if (window.location.pathname.endsWith("index.html")) {
    console.log("GA tag fired for Home page");
    // Insert GA snippet here if needed
  }
});

// Facebook Pixel - fires on Health Insurance page
TMS.registerRule(() => {
  if (window.location.pathname.endsWith("health.html")) {
    console.log("FB Pixel fired on Health page");
    // Insert FB snippet here if needed
  }
});

// TikTok Pixel - fires on Contact page
TMS.registerRule(() => {
  if (window.location.pathname.endsWith("contact.html")) {
    console.log("TikTok Pixel fired on Contact page");
    // Insert TikTok snippet here if needed
  }
});

// Fire rules when page loads
window.onload = () => TMS.fireRules();
