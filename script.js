const teamMembers = [
    {
        name: "Edzle Weize Guzon",
        role: "Team Leader",
        image: "edz.jpg", 
        description: "A highly accomplished and strategic IT executive with over 15 years of extensive experience across the Philippine technology sector. Recognized for strong leadership in managing high-performing teams and executing digital transformation initiatives. Skilled in implementing large-scale technology solutions that enhance efficiency, security, and organizational growth. A decision-maker with a passion for innovation, capable of guiding teams through complex challenges.",
        skills: ["HTML", "CSS", "JavaScript", "Python", "Java"],
        talents: ["Programming & Scripting", "Networking & Systems", "Data Management", "Cybersecurity Fundamentals"],
        email: "guzonedzle@gmail.com",
        phone: "+63 975 194 0915"
    },
    {
        name: "Ma. Juelle Lagmay",
        role: "Frontend Developer",
        image: "elle.jpg", 
        description: "Frontend Developer with over 3 years of experience building responsive, user-friendly, and visually appealing web interfaces. Skilled in translating design concepts into functional, clean, and efficient code using modern frontend technologies. Dedicated to creating seamless user experiences, optimizing performance, and maintaining consistent design across all devices. Always eager to learn new tools and frameworks to deliver high-quality, scalable, and interactive web applications.",
        skills: ["HTML", "CSS", "Javascript", "React","Tailwind"],
        talents: [ "Frontend Development","Virtualization Environments", "Responsive Design","Performance Optimization"],
        email: "mariajuellelagmay@gmail.com",
        phone: "+63 965 891 0683"
    },
    {
        name: "Jilian Labasan",
        role: "Backend Developer",
        image: "jill.jpg",
        description: "A motivated and detail-oriented Software Developer with a Master’s Degree in Information Technology and hands-on experience in web and software development. Skilled in building scalable backend systems, integrating APIs, and managing databases. Known for innovation and recognized by the Oracle Java Foundation for contributions in software development. Strong problem-solving abilities with a focus on reliable, maintainable, and efficient systems.",
        skills: ["Java", "Python", "JavaScript", "PHP", "MySQL"],
        talents: ["Web Application Development", "Network Documentation", "API Integration", "Debugging", "Problem-Solving"],
        email: " jilianlabasan05@gmail.com",
        phone: "+63 908 452 1789"
    },
    {
        name: "Earl Justin Feliciano",
        role: "Full Stack Developer",
        image: "jae.jpg", 
        description: "Full-StackDeveloper specializing in building responsive, user-friendly, and efficient web applications using modern technologies. Passionate about solving real-world problems through innovative design, and smart systems integration. Dedicated to continuous learning with the goal of becoming a professional developer capable of delivering innovative and scalable solutions. Committed to collaborating with teams to turn ideas into functional, high-quality digital products.",
        skills: ["JavaScript", "PHP", "SQL", "React", "Laravel"],
        talents: ["Full-Stack Development", "Programming & Development","Cloud Computing", "DevOps", "AI Automation"],
        email: "yrrl00@gmail.com",
        phone: "+63 936 637 3672"
    },
    {
        name: "Leah Manuel",
        role: "UI/UX Designer",
        image: "leah.png", 
        description: "A creative and highly motivated UI/UX Designer with a strong passion for transforming ideas into visually appealing and user-centered digital designs. Skilled in creating wireframes, mockups, and interactive prototypes using modern design tools. Has a solid understanding of layout, color theory, typography, and responsive design to ensure seamless user experiences across different devices.Experienced in working with development teams to ensure accurate design implementation.",
        skills: ["Figma", "Adobe XD", "Sketch", "Photoshop"],
        talents: ["UI/UX Design", "Prototyping", "User Research", "Information Architecture", "Visual Design"],
        email: "leahm5444@gmail.com",
        phone: "+63 985 137 2966"
    },
    {
        name: "Hazel Juliano",
        role: "Systems & Platform Support Specialist",
        image: "hazel.jpg", 
        description: "Systems & Platform Support Specialist Description: Systems & Platform Support Specialist experienced in system operations, server administration, and platform maintenance. Handles routine system checks, service monitoring, log reviews, and issue diagnostics. Works with server configurations, user access management, basic scripting, and deployment of minor updates or patches. Supports network stability, assists in cloud or on-premise environment tasks.",
        skills: ["Python", "Bash", "Swift", "Kotlin", "Java"],
        talents: ["System Administration", "Database Management","Platform Support", "Scripting", "Automation"],
        email: "julianohazel355@gmail.com",
        phone: "+63 926 743 7071"
    },
    {
        name: "Jojo Gumpal",
        role: "Network Security Specialist",
        image: "jo.jpg", 
        description: "Dedicated Network Security Specialist focused on protecting organizational systems and data from cyber threats. Experienced in implementing security protocols, monitoring network activity, and identifying vulnerabilities. Skilled in applying best practices in cybersecurity, performing risk assessments, and ensuring the reliability and integrity of network infrastructure. Committed to continuous learning and staying updated on emerging threats and security technologies.",
        skills: ["Python","PowerShell", "JavaScript", "Bash"],
        talents: ["Programming & Scripting", "Performance Testing","Security Testing & Automation", "Cloud Security", ],
        email: "gumpaljojo13@gmail.com",
        phone: "+63 951 445 0955"
    }
];

let currentMemberIndex = 0;

// DOM Elements
const prevBtn = document.getElementById('prevMember');
const nextBtn = document.getElementById('nextMember');
const currentMemberSpan = document.getElementById('currentMember');
const totalMembersSpan = document.getElementById('totalMembers');
const memberAvatar = document.getElementById('memberAvatar');

// Update member display
function updateMemberDisplay() {
    const member = teamMembers[currentMemberIndex];
    
    // Add fade effect
    const memberContent = document.querySelector('.member-content');
    memberContent.style.opacity = '0';
    
    setTimeout(() => {
        document.getElementById('memberName').textContent = member.name;
        document.getElementById('memberRole').textContent = member.role;
        document.getElementById('memberDescription').textContent = member.description;
        document.getElementById('memberDetail').textContent = member.detail;
        
        // Update avatar with image or default icon
        if (member.image) {
            memberAvatar.innerHTML = `<img src="${member.image}" alt="${member.name}" class="member-avatar-img">`;
        } else {
            memberAvatar.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                </svg>
            `;
        }
        
        document.getElementById('skillsSubtitle').textContent = member.skillsSubtitle;
        const skillsContainer = document.getElementById('skillsTags');
        skillsContainer.innerHTML = '';
        member.skills.forEach(skill => {
            const tag = document.createElement('span');
            tag.className = 'tag tag-skill';
            tag.textContent = skill;
            skillsContainer.appendChild(tag);
        });
        
        document.getElementById('talentsSubtitle').textContent = member.talentsSubtitle;
        const talentsContainer = document.getElementById('talentsTags');
        talentsContainer.innerHTML = '';
        member.talents.forEach(talent => {
            const tag = document.createElement('span');
            tag.className = 'tag tag-talent';
            tag.textContent = talent;
            talentsContainer.appendChild(tag);
        });
        
        document.getElementById('memberEmail').textContent = member.email;
        document.getElementById('memberPhone').textContent = member.phone;
        
        currentMemberSpan.textContent = currentMemberIndex + 1;
        
        memberContent.style.opacity = '1';
    }, 200);
}

// Navigation handlers
prevBtn.addEventListener('click', () => {
    currentMemberIndex = (currentMemberIndex - 1 + teamMembers.length) % teamMembers.length;
    updateMemberDisplay();
});

nextBtn.addEventListener('click', () => {
    currentMemberIndex = (currentMemberIndex + 1) % teamMembers.length;
    updateMemberDisplay();
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevBtn.click();
    } else if (e.key === 'ArrowRight') {
        nextBtn.click();
    }
});

// Set total members count
totalMembersSpan.textContent = teamMembers.length;

// Smooth scrolling for navigation
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            link.classList.add('active');
            
            const offsetTop = targetSection.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Contact Form Validation
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const successMessage = document.getElementById('successMessage');

// Email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Clear error
function clearError(input, errorElement) {
    input.classList.remove('error');
    errorElement.classList.remove('show');
    errorElement.textContent = '';
}

// Input listeners
nameInput.addEventListener('input', () => clearError(nameInput, nameError));
emailInput.addEventListener('input', () => clearError(emailInput, emailError));
messageInput.addEventListener('input', () => clearError(messageInput, messageError));

// Form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Reset errors
    clearError(nameInput, nameError);
    clearError(emailInput, emailError);
    clearError(messageInput, messageError);
    
    let isValid = true;
    
    // Validate name
    if (nameInput.value.trim() === '') {
        nameInput.classList.add('error');
        nameError.textContent = 'Name is required';
        nameError.classList.add('show');
        isValid = false;
    }
    
    // Validate email
    if (emailInput.value.trim() === '') {
        emailInput.classList.add('error');
        emailError.textContent = 'Email is required';
        emailError.classList.add('show');
        isValid = false;
    } else if (!validateEmail(emailInput.value.trim())) {
        emailInput.classList.add('error');
        emailError.textContent = 'Please enter a valid email address';
        emailError.classList.add('show');
        isValid = false;
    }
    
    // Validate message
    if (messageInput.value.trim() === '') {
        messageInput.classList.add('error');
        messageError.textContent = 'Message is required';
        messageError.classList.add('show');
        isValid = false;
    } else if (messageInput.value.trim().length < 10) {
        messageInput.classList.add('error');
        messageError.textContent = 'Message must be at least 10 characters';
        messageError.classList.add('show');
        isValid = false;
    }
    
    // Submit if valid
    if (isValid) {
        const formData = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            message: messageInput.value.trim(),
            timestamp: new Date().toISOString(),
            date: new Date().toLocaleString()
        };
        
        console.log('📧 Form submitted:', formData);
        
        // Store in localStorage (temporary - will be MySQL later)
        const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
        submissions.push(formData);
        localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
        
        console.log('💾 Total submissions stored:', submissions.length);
        
        // Show success message
        successMessage.style.display = 'flex';
        
        // Reset form
        contactForm.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 5000);
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
});

// Add transition to member content
const memberContent = document.querySelector('.member-content');
memberContent.style.transition = 'opacity 0.3s ease';

// Initialize
updateMemberDisplay();

// Console log
console.log('%c🎓 Student Portfolio Project', 'font-size: 20px; color: #4a90e2; font-weight: bold;');
console.log('%c✨ Built with pure HTML, CSS, and JavaScript', 'font-size: 14px; color: #ff8400;');
console.log('%c📸 Photos added! Edit script.js to change member photos', 'font-size: 14px; color: #9333ea; font-weight: bold;');
console.log('%c💡 Tip: Use arrow keys to navigate between team members', 'font-size: 12px; color: #06b6d4;');

// Function to view all stored submissions (for testing)
window.viewSubmissions = function() {
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    console.table(submissions);
    return submissions;
};

console.log('%c📊 Run viewSubmissions() to see all form submissions', 'font-size: 12px; color: #5f6368; font-style: italic;');
