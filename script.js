document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId) return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add fade-in animations when elements come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements that should animate
    const elementsToAnimate = document.querySelectorAll(
        '.overview-content, .problem-content, .solution-content, .market-content, ' +
        '.tech-content, .business-content, .roadmap-visualization, .analysis-content, ' +
        '.stakeholders-grid, .strategy-content, .risks-content, .framework-content'
    );
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });

    // Add hover effects to diagrams
    const diagrams = document.querySelectorAll(
        '.diagram, .flow-diagram, .architecture-diagram, .pie-chart, ' +
        '.growth-chart, .system-architecture, .motivation-diagram, ' +
        '.ecosystem-diagram, .alignment-diagram, .risk-matrix'
    );
    diagrams.forEach(diagram => {
        diagram.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s ease';
        });

        diagram.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Add scroll progress indicator
    function updateScrollProgress() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        // Create or update progress bar
        let progressBar = document.querySelector('.scroll-progress');
        if (!progressBar) {
            progressBar = document.createElement('div');
            progressBar.className = 'scroll-progress';
            progressBar.style.position = 'fixed';
            progressBar.style.top = '0';
            progressBar.style.left = '0';
            progressBar.style.width = scrolled + '%';
            progressBar.style.height = '3px';
            progressBar.style.backgroundColor = '#1976d2';
            progressBar.style.zIndex = '1000';
            progressBar.style.transition = 'width 0.3s ease';
            document.body.appendChild(progressBar);
        } else {
            progressBar.style.width = scrolled + '%';
        }
    }

    window.onscroll = function() {
        updateScrollProgress();
    };

    // Initialize scroll progress on load
    updateScrollProgress();

    // Add interactive elements to SVG diagrams
    // For example, make the architecture diagram more interactive
    const architectureDiagrams = document.querySelectorAll('.system-architecture, .architecture-diagram');
    architectureDiagrams.forEach(diagram => {
        // Add tooltips to key components
        const components = [
            { selector: '[fill="#e3f2fd"]', tooltip: 'AI Agent - Initiates requests to web applications' },
            { selector: '[fill="#f3e5f5"]', tooltip: 'AI Access Proxy - Manages authentication and routing' },
            { selector: '[fill="#e8f5e8"]', tooltip: 'Web App AI Mode - Special mode for AI agent access' },
            { selector: '[fill="#ffebee"]', tooltip: 'Security Layer - Authentication and permission controls' }
        ];

        components.forEach(comp => {
            const elements = diagram.querySelectorAll(comp.selector);
            elements.forEach(element => {
                element.style.cursor = 'pointer';
                
                // Create tooltip
                const tooltip = document.createElementNS('http://www.w3.org/2000/svg', 'title');
                tooltip.textContent = comp.tooltip;
                element.appendChild(tooltip);
            });
        });
    });

    // Add animation to stats in hero section
    const statNumbers = document.querySelectorAll('.number');
    statNumbers.forEach(stat => {
        const originalText = stat.textContent;
        const duration = 2000; // ms
        const increment = parseInt(originalText) / (duration / 16); // assuming ~60fps
        let current = 0;
        const isPercentage = originalText.includes('%');
        const isDollar = originalText.startsWith('$');
        
        const targetValue = parseInt(originalText.replace(/[^0-9]/g, ''));
        
        const animateValue = () => {
            current += increment;
            if (current >= targetValue) {
                current = targetValue;
                stat.textContent = (isDollar ? '$' : '') + Math.floor(current) + (isPercentage ? '%' : '');
                return;
            }
            stat.textContent = (isDollar ? '$' : '') + Math.floor(current) + (isPercentage ? '%' : '');
            requestAnimationFrame(animateValue);
        };
        
        // Start animation when element comes into view
        const statObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateValue();
                    statObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statObserver.observe(stat);
    });

    // Add click handlers for the roadmap phase details
    const priorityPhases = document.querySelectorAll('.priority-phase');
    priorityPhases.forEach(phase => {
        phase.addEventListener('click', function() {
            this.classList.toggle('expanded');
        });
    });

    // Add interactive tooltips to roadmap diagram
    const roadmapDiagram = document.querySelector('.roadmap-diagram');
    if (roadmapDiagram) {
        // Add event listeners to roadmap elements
        const roadmapElements = roadmapDiagram.querySelectorAll('rect, circle');
        roadmapElements.forEach(element => {
            element.style.cursor = 'pointer';
            
            element.addEventListener('mouseenter', function() {
                this.style.opacity = '0.8';
            });
            
            element.addEventListener('mouseleave', function() {
                this.style.opacity = '1';
            });
        });
    });
});