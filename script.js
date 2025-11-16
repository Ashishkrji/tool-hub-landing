// ToolHub Landing Page JavaScript - Enhanced for Black & White Theme

// Sample tool data
const toolsData = [
  { id: 1, name: "Text Formatter", category: "text", description: "Format and clean your text with various options", icon: "bi-text-center" },
  { id: 2, name: "JSON Formatter", category: "format", description: "Format and validate your JSON data", icon: "bi-filetype-json" },
  { id: 3, name: "Base64 Encoder", category: "convert", description: "Encode and decode Base64 strings", icon: "bi-code" },
  { id: 4, name: "Password Generator", category: "text", description: "Generate secure passwords with custom options", icon: "bi-shield-lock" },
  { id: 5, name: "Unit Converter", category: "convert", description: "Convert between various units of measurement", icon: "bi-arrow-left-right" },
  { id: 6, name: "Color Picker", category: "convert", description: "Pick colors and convert between formats", icon: "bi-eyedropper" },
  { id: 7, name: "QR Code Generator", category: "convert", description: "Generate QR codes from text or URLs", icon: "bi-qr-code" },
  { id: 8, name: "Lorem Ipsum Generator", category: "text", description: "Generate placeholder text for designs", icon: "bi-fonts" },
  { id: 9, name: "URL Encoder", category: "convert", description: "Encode and decode URLs", icon: "bi-link-45deg" },
  { id: 10, name: "Regex Tester", category: "text", description: "Test and validate regular expressions", icon: "bi-search" },
  { id: 11, name: "Markdown Editor", category: "text", description: "Write and preview Markdown documents", icon: "bi-markdown" },
  { id: 12, name: "Image Compressor", category: "convert", description: "Compress images without losing quality", icon: "bi-file-image" },
  { id: 13, name: "CSS Minifier", category: "format", description: "Minify CSS code to reduce file size", icon: "bi-filetype-css" },
  { id: 14, name: "JS Minifier", category: "format", description: "Minify JavaScript code to reduce file size", icon: "bi-filetype-js" },
  { id: 15, name: "HTML Encoder", category: "convert", description: "Encode and decode HTML entities", icon: "bi-filetype-html" },
  { id: 16, name: "Word Counter", category: "text", description: "Count words, characters, and sentences", icon: "bi-fonts" },
  { id: 17, name: "Case Converter", category: "text", description: "Convert text between different cases", icon: "bi-text-uppercase" },
  { id: 18, name: "String Hasher", category: "convert", description: "Generate hash values for strings", icon: "bi-hash" },
  { id: 19, name: "Time Zone Converter", category: "convert", description: "Convert time between different time zones", icon: "bi-clock" },
  { id: 20, name: "IP Address Lookup", category: "text", description: "Lookup geographical information for IP addresses", icon: "bi-globe" },
  { id: 21, name: "Percentage Calculator", category: "calc", description: "Calculate percentages quickly", icon: "bi-percent" },
  { id: 22, name: "BMI Calculator", category: "calc", description: "Calculate Body Mass Index", icon: "bi-calculator" },
  { id: 23, name: "Loan Calculator", category: "calc", description: "Calculate loan payments and interest", icon: "bi-currency-dollar" },
  { id: 24, name: "Date Calculator", category: "calc", description: "Calculate difference between dates", icon: "bi-calendar-date" },
  { id: 25, name: "GPA Calculator", category: "calc", description: "Calculate Grade Point Average", icon: "bi-award" },
  { id: 26, name: "Currency Converter", category: "convert", description: "Convert between world currencies", icon: "bi-currency-exchange" },
  { id: 27, name: "Temperature Converter", category: "convert", description: "Convert between temperature units", icon: "bi-thermometer" },
  { id: 28, name: "Mortgage Calculator", category: "calc", description: "Calculate mortgage payments", icon: "bi-house" },
  { id: 29, name: "Tip Calculator", category: "calc", description: "Calculate tips and split bills", icon: "bi-wallet2" },
  { id: 30, name: "Age Calculator", category: "calc", description: "Calculate exact age from birth date", icon: "bi-calendar" },
  { id: 31, name: "Hex Color Converter", category: "convert", description: "Convert between hex and RGB color values", icon: "bi-palette" },
  { id: 32, name: "Text to Speech", category: "text", description: "Convert text to speech audio", icon: "bi-volume-up" },
  { id: 33, name: "Speech to Text", category: "text", description: "Convert speech to text", icon: "bi-mic" },
  { id: 34, name: "Diff Checker", category: "text", description: "Compare text differences between two texts", icon: "bi-layout-text-window" },
  { id: 35, name: "Random Number Generator", category: "calc", description: "Generate random numbers within a range", icon: "bi-dice-5" },
  { id: 36, name: "UUID Generator", category: "text", description: "Generate universally unique identifiers", icon: "bi-hash" },
  { id: 37, name: "Text Reverser", category: "text", description: "Reverse text characters or words", icon: "bi-arrow-repeat" },
  { id: 38, name: "Line Sorter", category: "text", description: "Sort lines of text alphabetically", icon: "bi-sort-down" },
  { id: 39, name: "Duplicate Remover", category: "text", description: "Remove duplicate lines from text", icon: "bi-copy" },
  { id: 40, name: "Character Counter", category: "text", description: "Count characters with detailed statistics", icon: "bi-fonts" },
  { id: 41, name: "Binary Converter", category: "convert", description: "Convert between binary, decimal, and hex", icon: "bi-0-circle" },
  { id: 42, name: "Roman Numeral Converter", category: "convert", description: "Convert between Roman and Arabic numerals", icon: "bi-sort-numeric-down" },
  { id: 43, name: "JSON to CSV", category: "convert", description: "Convert JSON data to CSV format", icon: "bi-table" },
  { id: 44, name: "CSV to JSON", category: "convert", description: "Convert CSV data to JSON format", icon: "bi-filetype-json" },
  { id: 45, name: "YAML Formatter", category: "format", description: "Format and validate YAML data", icon: "bi-filetype-yml" },
  { id: 46, name: "XML Formatter", category: "format", description: "Format and validate XML data", icon: "bi-filetype-xml" },
  { id: 47, name: "SQL Formatter", category: "format", description: "Format and beautify SQL queries", icon: "bi-filetype-sql" },
  { id: 48, name: "User Agent Parser", category: "text", description: "Parse browser user agent strings", icon: "bi-browser-chrome" },
  { id: 49, name: "HTTP Header Parser", category: "text", description: "Parse and analyze HTTP headers", icon: "bi-code-slash" },
  { id: 50, name: "Cron Expression Generator", category: "text", description: "Generate cron expressions visually", icon: "bi-clock-history" }
];

// Popular tools (IDs)
const popularTools = [2, 21, 16, 1, 35, 17, 6, 23];

// Recently added tools (IDs)
const recentTools = [50, 49, 48, 47, 46, 45];

// Recommended tools (IDs)
const recommendedTools = [2, 16, 21, 23, 35, 1, 17, 6];

// Function to create a tool card
function createToolCard(tool) {
  return `
    <div class="col-lg-3 col-md-4 col-sm-6 mb-4">
      <div class="card tool-card shadow-sm">
        <div class="card-body">
          <div class="tool-icon">
            <i class="bi ${tool.icon}"></i>
          </div>
          <h5 class="card-title">${tool.name}</h5>
          <p class="card-text">${tool.description}</p>
          <a href="#" class="btn btn-tool">Open Tool</a>
        </div>
      </div>
    </div>
  `;
}

// Function to render tools in a container
function renderTools(containerId, toolIds) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  let toolsHtml = '';
  
  if (toolIds && toolIds.length > 0) {
    // Render specific tools by IDs
    toolIds.forEach(id => {
      const tool = toolsData.find(t => t.id === id);
      if (tool) {
        toolsHtml += createToolCard(tool);
      }
    });
  } else {
    // Render all tools
    toolsData.forEach(tool => {
      toolsHtml += createToolCard(tool);
    });
  }
  
  container.innerHTML = toolsHtml;
}

// Function to filter tools
function filterTools(category) {
  const container = document.getElementById('allToolsContainer');
  if (!container) return;
  
  let filteredTools = toolsData;
  
  if (category !== 'all') {
    filteredTools = toolsData.filter(tool => tool.category === category);
  }
  
  let toolsHtml = '';
  filteredTools.forEach(tool => {
    toolsHtml += createToolCard(tool);
  });
  
  container.innerHTML = toolsHtml;
}

// Function to search tools
function searchTools(query) {
  const container = document.getElementById('allToolsContainer');
  if (!container) return;
  
  const searchTerm = query.toLowerCase();
  const filteredTools = toolsData.filter(tool => 
    tool.name.toLowerCase().includes(searchTerm) || 
    tool.description.toLowerCase().includes(searchTerm) ||
    tool.category.toLowerCase().includes(searchTerm)
  );
  
  let toolsHtml = '';
  filteredTools.forEach(tool => {
    toolsHtml += createToolCard(tool);
  });
  
  container.innerHTML = toolsHtml;
  
  // Update tool count
  document.getElementById('toolCount').textContent = filteredTools.length;
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
  // Render popular tools
  renderTools('popularToolsContainer', popularTools);
  
  // Render all tools
  renderTools('allToolsContainer');
  
  // Render recent tools
  renderTools('recentToolsContainer', recentTools);
  
  // Render recommended tools
  renderTools('recommendedToolsContainer', recommendedTools);
  
  // Set up filter buttons
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Update active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      
      // Filter tools
      const category = this.getAttribute('data-filter');
      filterTools(category);
    });
  });
  
  // Set up search input
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      const query = this.value.trim();
      if (query.length > 0) {
        searchTools(query);
      } else {
        renderTools('allToolsContainer');
        document.getElementById('toolCount').textContent = toolsData.length;
      }
    });
  }
  
  // Set up contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Simple form validation
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value;
      
      if (name && email && subject && message) {
        // In a real application, you would send the form data to a server here
        document.getElementById('formMessage').innerHTML = 
          '<div class="alert alert-success">Thank you for your message! We\'ll get back to you soon.</div>';
        
        // Reset form
        contactForm.reset();
        
        // Hide message after 5 seconds
        setTimeout(() => {
          document.getElementById('formMessage').innerHTML = '';
        }, 5000);
      } else {
        document.getElementById('formMessage').innerHTML = 
          '<div class="alert alert-danger">Please fill in all fields.</div>';
      }
    });
  }
  
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 70, // Account for fixed navbar
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Add visual feedback for tool cards on hover
  document.addEventListener('mouseover', function(e) {
    if (e.target.closest('.tool-card')) {
      const card = e.target.closest('.tool-card');
      card.style.transform = 'translateY(-5px)';
    }
  });
  
  document.addEventListener('mouseout', function(e) {
    if (e.target.closest('.tool-card')) {
      const card = e.target.closest('.tool-card');
      card.style.transform = 'translateY(0)';
    }
  });
});

// Simple scroll animation
document.addEventListener('scroll', function() {
  const elements = document.querySelectorAll('.tool-card, .card, .col-lg-4');
  elements.forEach(element => {
    const elementPosition = element.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;
    
    if (elementPosition < screenPosition) {
      element.classList.add('fadeInUp');
    }
  });
});