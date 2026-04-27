const templates = {
    layouts: [
        { id: 'classic', name: 'Classic' },
        { id: 'modern', name: 'Modern' },
        { id: 'elegant', name: 'Elegant' },
        { id: 'minimalist', name: 'Minimalist' },
        { id: 'creative', name: 'Creative' }
    ],
    colors: [
        { id: 'blue', name: 'Ocean Blue' },
        { id: 'dark', name: 'Executive Dark' },
        { id: 'emerald', name: 'Emerald Green' },
        { id: 'rose', name: 'Rose Red' }
    ]
};

function generateCVHTML(data, layoutId) {
    const { personal, links, experience, education, skills, projects, languages } = data;

    // Contact info HTML
    let contactHTML = '';
    if (personal.email) contactHTML += `<span><i class="fas fa-envelope"></i> ${personal.email}</span>`;
    if (personal.phone) contactHTML += `<span><i class="fas fa-phone"></i> ${personal.phone}</span>`;
    if (personal.address) contactHTML += `<span><i class="fas fa-map-marker-alt"></i> ${personal.address}</span>`;

    // Header HTML block
    const headerHTML = `
        <div class="cv-name">${personal.name || 'Your Name'}</div>
        <div class="cv-title">${personal.title || 'Professional Title'}</div>
        <div class="cv-contact">${contactHTML}</div>
    `;

    // Sidebar Content (Links, Skills, Languages)
    let sidebarHTML = '';
    
    // Header in sidebar for Modern/Elegant layouts
    if (layoutId === 'modern' || layoutId === 'elegant') {
        sidebarHTML += `<div class="cv-header-in-side">${headerHTML}</div>`;
    }

    if (personal.summary && (layoutId === 'modern' || layoutId === 'elegant')) {
        sidebarHTML += `
            <div class="cv-section">
                <div class="cv-section-title">Profile</div>
                <div class="cv-item-desc">${personal.summary}</div>
            </div>
        `;
    }

    if (links.length > 0) {
        sidebarHTML += `
            <div class="cv-section" style="margin-top: 20px;">
                <div class="cv-section-title">Links</div>
                ${links.map(link => `
                    <div class="cv-link-item">
                        <a href="${link.url}" target="_blank">${link.title}</a>
                    </div>
                `).join('')}
            </div>
        `;
    }

    if (skills.length > 0) {
        sidebarHTML += `
            <div class="cv-section" style="margin-top: 20px;">
                <div class="cv-section-title">Skills</div>
                ${skills.map(skill => `
                    <div class="cv-skill-item">
                        <span class="cv-skill-name">${skill.name}</span>
                        <span class="cv-skill-level">${skill.level}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }

    if (languages.length > 0) {
        sidebarHTML += `
            <div class="cv-section" style="margin-top: 20px;">
                <div class="cv-section-title">Languages</div>
                ${languages.map(lang => `
                    <div class="cv-skill-item">
                        <span class="cv-skill-name">${lang.name}</span>
                        <span class="cv-skill-level">${lang.level}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }

    // Main Content (Summary, Experience, Education, Projects)
    let mainHTML = '';

    if (personal.summary && (layoutId !== 'modern' && layoutId !== 'elegant')) {
        mainHTML += `
            <div class="cv-section">
                <div class="cv-section-title">Professional Summary</div>
                <div class="cv-item-desc">${personal.summary}</div>
            </div>
        `;
    }

    if (experience.length > 0) {
        mainHTML += `
            <div class="cv-section" style="margin-top: 20px;">
                <div class="cv-section-title">Experience</div>
                ${experience.map(exp => `
                    <div class="cv-item">
                        <div class="cv-item-header">
                            <span class="cv-item-title">${exp.title}</span>
                            <span class="cv-item-date">${exp.start} - ${exp.current ? 'Present' : exp.end}</span>
                        </div>
                        <div class="cv-item-subtitle">${exp.company}</div>
                        ${exp.desc ? `<div class="cv-item-desc" style="margin-top: 5px;">${exp.desc}</div>` : ''}
                        ${exp.leaving ? `<div class="cv-item-desc" style="margin-top: 5px; font-style: italic; color: var(--cv-secondary);">Reason for leaving: ${exp.leaving}</div>` : ''}
                    </div>
                `).join('')}
            </div>
        `;
    }

    if (education.length > 0) {
        mainHTML += `
            <div class="cv-section" style="margin-top: 20px;">
                <div class="cv-section-title">Education</div>
                ${education.map(edu => `
                    <div class="cv-item">
                        <div class="cv-item-header">
                            <span class="cv-item-title">${edu.degree}</span>
                            <span class="cv-item-date">${edu.start} - ${edu.end}</span>
                        </div>
                        <div class="cv-item-subtitle">${edu.school}</div>
                        ${edu.desc ? `<div class="cv-item-desc" style="margin-top: 5px;">${edu.desc}</div>` : ''}
                    </div>
                `).join('')}
            </div>
        `;
    }

    if (projects.length > 0) {
        mainHTML += `
            <div class="cv-section" style="margin-top: 20px;">
                <div class="cv-section-title">Projects</div>
                ${projects.map(proj => `
                    <div class="cv-item">
                        <div class="cv-item-header">
                            <span class="cv-item-title">${proj.name}</span>
                            ${proj.link ? `<a href="${proj.link}" target="_blank" class="cv-item-date">View Project</a>` : ''}
                        </div>
                        ${proj.desc ? `<div class="cv-item-desc" style="margin-top: 5px;">${proj.desc}</div>` : ''}
                    </div>
                `).join('')}
            </div>
        `;
    }

    // Combine based on layout
    let html = '';

    if (layoutId === 'classic' || layoutId === 'minimalist' || layoutId === 'creative') {
        html += `<div class="cv-header-sec">${headerHTML}</div>`;
        html += `
            <div class="cv-body-sec">
                <div class="cv-main-sec">${mainHTML}</div>
                <div class="cv-side-sec">${sidebarHTML}</div>
            </div>
        `;
    } else if (layoutId === 'modern' || layoutId === 'elegant') {
        // Header is inside sidebar
        html += `
            <div class="cv-side-sec">${sidebarHTML}</div>
            <div class="cv-main-sec">${mainHTML}</div>
        `;
    }

    return html;
}

// Ensure globally available
window.templates = templates;
window.generateCVHTML = generateCVHTML;
