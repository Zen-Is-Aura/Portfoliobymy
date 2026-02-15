// GitHub Configuration
const GITHUB_USERNAME = 'Zen-Is-Aura';

// ===== Initialize Everything =====
document.addEventListener('DOMContentLoaded', function() {
    initLoadingScreen();
    initTyping();
    initNavbar();
    initSkillBars();
    loadGitHubProjects();
    setupContactLinks();
});

// ===== Loading Screen =====
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (!loadingScreen) return;
    
    setTimeout(function() {
        loadingScreen.classList.add('fade-out');
        setTimeout(function() {
            if (loadingScreen.parentNode) {
                loadingScreen.style.display = 'none';
            }
        }, 500);
    }, 2000);
}

// ===== Typing Animation =====
function initTyping() {
    const typingText = document.getElementById('typingText');
    if (!typingText) return;
    
    const words = ['web apps', 'cool stuff', 'with Python', 'in Java', 'for fun'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }
        
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(type, 1500);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(type, 500);
        } else {
            setTimeout(type, isDeleting ? 50 : 100);
        }
    }
    
    type();
}

// ===== Navbar Active Link =====
function initNavbar() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    // Smooth scroll
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ===== Skill Bars Animation =====
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width') || '0';
                bar.style.width = width + '%';
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => observer.observe(bar));
}

// ===== Load GitHub Projects =====
async function loadGitHubProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    const loadingEl = document.getElementById('projectsLoading');
    
    if (!projectsGrid) return;
    
    try {
        const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`);
        
        if (!response.ok) {
            throw new Error('GitHub API error');
        }
        
        const repos = await response.json();
        
        if (loadingEl) loadingEl.style.display = 'none';
        
        if (repos.length === 0) {
            projectsGrid.innerHTML = '<p class="no-projects">No projects yet 🌱</p>';
            return;
        }
        
        // Sort by updated date
        repos.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
        
        // Display top 6 repos
        projectsGrid.innerHTML = repos.slice(0, 6).map(repo => {
            const language = repo.language || 'Unknown';
            const langColor = getLanguageColor(language);
            
            return `
                <div class="project-card" onclick="window.open('${repo.html_url}', '_blank')">
                    <div class="project-header">
                        <i class="fab fa-github"></i>
                        <h3>${repo.name}</h3>
                    </div>
                    <p class="project-description">${repo.description || 'No description'}</p>
                    <div class="project-language">
                        <span class="lang-dot" style="background: ${langColor}"></span>
                        ${language}
                    </div>
                    <div class="project-stats">
                        <span><i class="far fa-star"></i> ${repo.stargazers_count}</span>
                        <span><i class="fas fa-code-branch"></i> ${repo.forks_count}</span>
                        <span><i class="far fa-calendar"></i> ${new Date(repo.updated_at).toLocaleDateString()}</span>
                    </div>
                </div>
            `;
        }).join('');
        
    } catch (error) {
        console.error('Error loading projects:', error);
        if (loadingEl) loadingEl.style.display = 'none';
        projectsGrid.innerHTML = '<p class="no-projects">Could not load projects 🌱</p>';
    }
}

// ===== Language Colors =====
function getLanguageColor(language) {
    const colors = {
        'Python': '#3572A5',
        'JavaScript': '#F7DF1E',
        'HTML': '#E34F26',
        'CSS': '#563D7C',
        'Java': '#B07219',
        'C++': '#F34B7D',
        'C': '#555555',
        'TypeScript': '#3178C6',
        'PHP': '#4F5D95',
        'Ruby': '#701516'
    };
    return colors[language] || '#6B8E4C';
}

// ===== Setup Contact Links =====
function setupContactLinks() {
    // All contact links already have href attributes in HTML
    // This function just ensures they open in new tabs where needed
    
    document.querySelectorAll('.contact-card').forEach(card => {
        card.addEventListener('click', function(e) {
            // Let the default link behavior work
            // But we can track clicks if needed
            console.log('Contact link clicked:', this.href);
        });
    });
    
    document.querySelectorAll('.contact-item').forEach(item => {
        item.addEventListener('click', function(e) {
            console.log('Contact item clicked:', this.href);
        });
    });
}

// ===== Mobile Menu Toggle (optional) =====
// Add this if you want mobile menu
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.classList.toggle('active');
    }
}

// Add menu toggle button in HTML if needed