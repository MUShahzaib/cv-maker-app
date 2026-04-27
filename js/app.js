document.addEventListener('DOMContentLoaded', () => {
    // --- State ---
    let currentData = JSON.parse(JSON.stringify(window.defaultData));
    // let currentLayout = 'modern';
    // let currentColor = 'blue';
    let currentColor = 'rose';
    let currentLayout = 'minimalist';
    let currentFont = "'Inter', sans-serif";
    
    // Custom Theme State
    let isCustomTheme = false;
    let customThemeData = {
        layout: 'modern',
        primary: '#4b85bb',
        text: '#333333',
        bg: '#ffffff',
        side: '#edf2ff',
        css: ''
    };

    // Base CSS for layouts to inject into the text area
    const layoutCSSMap = {
        'classic': `/* Classic Layout CSS */
.cv-body-sec { flex-direction: column; }
.cv-side-sec { background: transparent; padding-top: 0; }
.cv-header-sec { border-bottom: 2px solid var(--cv-primary); }`,

        'modern': `/* Modern Layout CSS */
.cv-document { flex-direction: row; }
.cv-header-sec { display: none; }
.cv-side-sec { flex: 0 0 250px; }
.cv-main-sec { flex: 1; }`,

        'elegant': `/* Elegant Layout CSS */
.cv-document { flex-direction: row-reverse; }
.cv-header-sec { display: none; }
.cv-side-sec { flex: 0 0 280px; border-left: 2px solid var(--cv-primary); }
.cv-main-sec { flex: 1; }`,

        'minimalist': `/* Minimalist Layout CSS */
.cv-header-sec { text-align: center; padding: 50px 40px 20px; }
.cv-contact { justify-content: center; }
.cv-section-title { border-bottom: none; border-top: 2px solid var(--cv-primary); padding-top: 5px; text-align: center; }`,

        'creative': `/* Creative Layout CSS */
.cv-header-sec { background: var(--cv-header-bg); color: var(--cv-header-text); }
.cv-side-sec { background: transparent; border-right: 1px dashed #ccc; }`
    };
    
    // --- Elements ---
    const cvPreview = document.getElementById('cv-preview');
    const templateSelector = document.getElementById('template-selector');
    
    // Form Inputs
    const piName = document.getElementById('pi-name');
    const piTitle = document.getElementById('pi-title');
    const piSummary = document.getElementById('pi-summary');
    const piEmail = document.getElementById('pi-email');
    const piPhone = document.getElementById('pi-phone');
    const piAddress = document.getElementById('pi-address');

    // Containers
    const linksContainer = document.getElementById('links-container');
    const experienceContainer = document.getElementById('experience-container');
    const educationContainer = document.getElementById('education-container');
    const skillsContainer = document.getElementById('skills-container');
    const projectsContainer = document.getElementById('projects-container');
    const languagesContainer = document.getElementById('languages-container');

    // Settings
    const fontSizeInput = document.getElementById('setting-font-size');
    const fontTypeSelect = document.getElementById('setting-font-type');
    const fontSizeVal = document.getElementById('font-size-val');

    // Custom Builder Elements
    const btnCustomTheme = document.getElementById('btn-custom-theme');
    const customThemePanel = document.getElementById('custom-theme-panel');
    const customLayout = document.getElementById('custom-layout');
    const customColorPrimary = document.getElementById('custom-color-primary');
    const customColorText = document.getElementById('custom-color-text');
    const customColorBg = document.getElementById('custom-color-bg');
    const customColorSide = document.getElementById('custom-color-side');
    const customCssInput = document.getElementById('custom-css-input');
    const btnApplyCustom = document.getElementById('btn-apply-custom');

    // --- Menu & Panels ---
    document.getElementById('menu-toggle').addEventListener('click', () => {
        document.getElementById('main-menu').classList.remove('hidden');
    });
    document.getElementById('close-menu').addEventListener('click', () => {
        document.getElementById('main-menu').classList.add('hidden');
    });

    document.getElementById('settings-toggle').addEventListener('click', () => {
        document.getElementById('settings-panel').classList.toggle('hidden');
    });

    // Accordion Sections
    document.querySelectorAll('.section-header').forEach(header => {
        header.addEventListener('click', () => {
            header.parentElement.classList.toggle('open');
        });
    });

    // --- Init & Render ---
    function init() {
        populateTemplates();
        loadDataToForm();
        renderPreview();
        setupLiveInputListeners();
    }

    function renderPreview() {
        // Build data object from forms
        buildDataFromForm();
        
        // Generate HTML
        const layoutToUse = isCustomTheme ? customThemeData.layout : currentLayout;
        const html = window.generateCVHTML(currentData, layoutToUse);
        cvPreview.innerHTML = html;
        
        // Apply classes
        cvPreview.className = `cv-document template-${layoutToUse}`;
        if (!isCustomTheme) {
            cvPreview.classList.add(`color-${currentColor}`);
        }
        
        cvPreview.style.fontFamily = currentFont;
        cvPreview.style.fontSize = `${fontSizeInput.value}px`;

        // Inject Custom CSS if custom theme is active
        let customStyleEl = document.getElementById('custom-theme-style');
        if (!customStyleEl) {
            customStyleEl = document.createElement('style');
            customStyleEl.id = 'custom-theme-style';
            document.head.appendChild(customStyleEl);
        }

        if (isCustomTheme) {
            // Generate CSS variables based on custom theme colors
            const customCSS = `
                .cv-document {
                    --cv-primary: ${customThemeData.primary} !important;
                    --cv-secondary: ${customThemeData.primary} !important; /* Can add secondary picker if needed */
                    --cv-text: ${customThemeData.text} !important;
                    --cv-text-light: ${customThemeData.text} !important;
                    --cv-side-bg: ${customThemeData.side} !important;
                    --cv-header-bg: ${customThemeData.primary} !important;
                    --cv-header-text: #ffffff !important;
                    background-color: ${customThemeData.bg} !important;
                }
                ${customThemeData.css}
            `;
            customStyleEl.textContent = customCSS;
            
            // Unselect preset templates
            document.querySelectorAll('.template-card').forEach(c => c.classList.remove('active'));
        } else {
            customStyleEl.textContent = '';
        }
    }

    // --- Template Generation ---
    function populateTemplates() {
        templateSelector.innerHTML = '';
        window.templates.layouts.forEach(layout => {
            window.templates.colors.forEach(color => {
                const card = document.createElement('div');
                card.className = `template-card ${layout.id === currentLayout && color.id === currentColor ? 'active' : ''}`;
                card.innerHTML = `
                    <div>${layout.name}</div>
                    <div style="font-size:11px; color:#666;">${color.name}</div>
                `;
                card.addEventListener('click', () => {
                    isCustomTheme = false;
                    currentLayout = layout.id;
                    currentColor = color.id;
                    document.querySelectorAll('.template-card').forEach(c => c.classList.remove('active'));
                    card.classList.add('active');
                    renderPreview();
                });
                templateSelector.appendChild(card);
            });
        });
    }

    // --- Settings Listeners ---
    fontSizeInput.addEventListener('input', (e) => {
        fontSizeVal.textContent = `${e.target.value}px`;
        renderPreview();
    });
    fontTypeSelect.addEventListener('change', (e) => {
        currentFont = e.target.value;
        renderPreview();
    });

    // --- Custom Theme Listeners ---
    btnCustomTheme.addEventListener('click', () => {
        customThemePanel.classList.toggle('hidden');
        if (!customThemePanel.classList.contains('hidden') && !isCustomTheme) {
            // When opening for the first time, prefill with current base layout
            customLayout.value = currentLayout;
            customCssInput.value = layoutCSSMap[currentLayout] || '';
            updateCustomThemeData();
            isCustomTheme = true;
            renderPreview();
        }
    });

    function updateCustomThemeData() {
        customThemeData = {
            layout: customLayout.value,
            primary: customColorPrimary.value,
            text: customColorText.value,
            bg: customColorBg.value,
            side: customColorSide.value,
            css: customCssInput.value
        };
    }

    // Update CSS textarea when layout dropdown changes
    customLayout.addEventListener('change', (e) => {
        customCssInput.value = layoutCSSMap[e.target.value] || '';
        updateCustomThemeData();
        renderPreview();
    });

    // Make inputs live
    [customColorPrimary, customColorText, customColorBg, customColorSide, customCssInput].forEach(input => {
        input.addEventListener('input', () => {
            updateCustomThemeData();
            renderPreview();
        });
    });

    btnApplyCustom.addEventListener('click', () => {
        isCustomTheme = true;
        updateCustomThemeData();
        renderPreview();
        alert("Custom Theme Applied! You can now save your project.");
    });

    // --- Form to Data & Data to Form ---
    function loadDataToForm() {
        // Personal
        piName.value = currentData.personal.name || '';
        piTitle.value = currentData.personal.title || '';
        piSummary.value = currentData.personal.summary || '';
        piEmail.value = currentData.personal.email || '';
        piPhone.value = currentData.personal.phone || '';
        piAddress.value = currentData.personal.address || '';

        // Clear containers
        linksContainer.innerHTML = '';
        experienceContainer.innerHTML = '';
        educationContainer.innerHTML = '';
        skillsContainer.innerHTML = '';
        projectsContainer.innerHTML = '';
        languagesContainer.innerHTML = '';

        // Populate lists
        currentData.links.forEach(item => addLink(item));
        currentData.experience.forEach(item => addExperience(item));
        currentData.education.forEach(item => addEducation(item));
        currentData.skills.forEach(item => addSkill(item));
        currentData.projects.forEach(item => addProject(item));
        currentData.languages.forEach(item => addLanguage(item));
    }

    function buildDataFromForm() {
        currentData.personal = {
            name: piName.value,
            title: piTitle.value,
            summary: piSummary.value,
            email: piEmail.value,
            phone: piPhone.value,
            address: piAddress.value
        };

        // Links
        currentData.links = [];
        linksContainer.querySelectorAll('.dynamic-item').forEach(el => {
            const title = el.querySelector('.link-title').value;
            const url = el.querySelector('.link-url').value;
            if (title || url) currentData.links.push({ title, url });
        });

        // Experience
        currentData.experience = [];
        experienceContainer.querySelectorAll('.dynamic-item').forEach(el => {
            const title = el.querySelector('.exp-title').value;
            const company = el.querySelector('.exp-company').value;
            const start = el.querySelector('.exp-start').value;
            const current = el.querySelector('.exp-current').checked;
            const end = current ? '' : el.querySelector('.exp-end').value;
            const desc = el.querySelector('.exp-desc').value;
            const leaving = el.querySelector('.exp-leaving').value;
            
            if (title || company) currentData.experience.push({ title, company, start, end, current, desc, leaving });
        });

        // Education
        currentData.education = [];
        educationContainer.querySelectorAll('.dynamic-item').forEach(el => {
            const degree = el.querySelector('.edu-degree').value;
            const school = el.querySelector('.edu-school').value;
            const start = el.querySelector('.edu-start').value;
            const end = el.querySelector('.edu-end').value;
            const desc = el.querySelector('.edu-desc').value;
            
            if (degree || school) currentData.education.push({ degree, school, start, end, desc });
        });

        // Skills
        currentData.skills = [];
        skillsContainer.querySelectorAll('.dynamic-item').forEach(el => {
            const name = el.querySelector('.skill-name').value;
            const level = el.querySelector('.skill-level').value;
            if (name) currentData.skills.push({ name, level });
        });

        // Projects
        currentData.projects = [];
        projectsContainer.querySelectorAll('.dynamic-item').forEach(el => {
            const name = el.querySelector('.proj-name').value;
            const link = el.querySelector('.proj-link').value;
            const desc = el.querySelector('.proj-desc').value;
            if (name) currentData.projects.push({ name, link, desc });
        });

        // Languages
        currentData.languages = [];
        languagesContainer.querySelectorAll('.dynamic-item').forEach(el => {
            const name = el.querySelector('.lang-name').value;
            const level = el.querySelector('.lang-level').value;
            if (name) currentData.languages.push({ name, level });
        });
    }

    // Live update when typing
    function setupLiveInputListeners() {
        document.querySelector('.editor-panel').addEventListener('input', (e) => {
            if (e.target.classList.contains('live-input') || e.target.type === 'checkbox') {
                
                // Special handling for experience current checkbox
                if (e.target.classList.contains('exp-current')) {
                    const endInput = e.target.closest('.dynamic-item').querySelector('.exp-end');
                    if (e.target.checked) {
                        endInput.value = '';
                        endInput.disabled = true;
                    } else {
                        endInput.disabled = false;
                    }
                }

                // Debounce render if necessary, but simple rendering is fast enough usually
                renderPreview();
            }
        });
    }

    // --- Dynamic Items Management ---
    function attachDeleteListener(node) {
        const delBtn = node.querySelector('.btn-delete');
        if (delBtn) {
            delBtn.addEventListener('click', (e) => {
                e.preventDefault();
                node.remove();
                renderPreview();
            });
        }
    }

    function addLink(data = {}) {
        const template = document.getElementById('link-template').content.cloneNode(true);
        const node = template.querySelector('.dynamic-item');
        if (data.title) node.querySelector('.link-title').value = data.title;
        if (data.url) node.querySelector('.link-url').value = data.url;
        attachDeleteListener(node);
        linksContainer.appendChild(node);
    }
    document.getElementById('add-link').addEventListener('click', () => addLink());

    function addExperience(data = {}) {
        const template = document.getElementById('experience-template').content.cloneNode(true);
        const node = template.querySelector('.dynamic-item');
        if (data.title) node.querySelector('.exp-title').value = data.title;
        if (data.company) node.querySelector('.exp-company').value = data.company;
        if (data.start) node.querySelector('.exp-start').value = data.start;
        if (data.end) node.querySelector('.exp-end').value = data.end;
        if (data.desc) node.querySelector('.exp-desc').value = data.desc;
        if (data.leaving) node.querySelector('.exp-leaving').value = data.leaving;
        if (data.current) {
            node.querySelector('.exp-current').checked = true;
            node.querySelector('.exp-end').disabled = true;
        }
        attachDeleteListener(node);
        experienceContainer.appendChild(node);
    }
    document.getElementById('add-experience').addEventListener('click', () => addExperience());

    function addEducation(data = {}) {
        const template = document.getElementById('education-template').content.cloneNode(true);
        const node = template.querySelector('.dynamic-item');
        if (data.degree) node.querySelector('.edu-degree').value = data.degree;
        if (data.school) node.querySelector('.edu-school').value = data.school;
        if (data.start) node.querySelector('.edu-start').value = data.start;
        if (data.end) node.querySelector('.edu-end').value = data.end;
        if (data.desc) node.querySelector('.edu-desc').value = data.desc;
        attachDeleteListener(node);
        educationContainer.appendChild(node);
    }
    document.getElementById('add-education').addEventListener('click', () => addEducation());

    function addSkill(data = {}) {
        const template = document.getElementById('skill-template').content.cloneNode(true);
        const node = template.querySelector('.dynamic-item');
        if (data.name) node.querySelector('.skill-name').value = data.name;
        if (data.level) node.querySelector('.skill-level').value = data.level;
        attachDeleteListener(node);
        skillsContainer.appendChild(node);
    }
    document.getElementById('add-skill').addEventListener('click', () => addSkill());

    function addProject(data = {}) {
        const template = document.getElementById('project-template').content.cloneNode(true);
        const node = template.querySelector('.dynamic-item');
        if (data.name) node.querySelector('.proj-name').value = data.name;
        if (data.link) node.querySelector('.proj-link').value = data.link;
        if (data.desc) node.querySelector('.proj-desc').value = data.desc;
        attachDeleteListener(node);
        projectsContainer.appendChild(node);
    }
    document.getElementById('add-project').addEventListener('click', () => addProject());

    function addLanguage(data = {}) {
        const template = document.getElementById('language-template').content.cloneNode(true);
        const node = template.querySelector('.dynamic-item');
        if (data.name) node.querySelector('.lang-name').value = data.name;
        if (data.level) node.querySelector('.lang-level').value = data.level;
        attachDeleteListener(node);
        languagesContainer.appendChild(node);
    }
    document.getElementById('add-language').addEventListener('click', () => addLanguage());


    // --- Actions ---
    document.getElementById('menu-new').addEventListener('click', () => {
        if(confirm("Are you sure? Unsaved changes will be lost.")) {
            currentData = {
                personal: {}, links: [], experience: [], education: [], skills: [], projects: [], languages: []
            };
            loadDataToForm();
            renderPreview();
            document.getElementById('main-menu').classList.add('hidden');
        }
    });

    document.getElementById('menu-save').addEventListener('click', () => {
        buildDataFromForm();
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
            data: currentData,
            layout: currentLayout,
            color: currentColor,
            font: currentFont,
            fontSize: fontSizeInput.value,
            isCustomTheme,
            customThemeData
        }));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", "cv-project.json");
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
        document.getElementById('main-menu').classList.add('hidden');
    });

    const fileInput = document.getElementById('file-input');
    document.getElementById('menu-open').addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const parsed = JSON.parse(e.target.result);
                if (parsed.data) {
                    currentData = parsed.data;
                    if(parsed.layout) currentLayout = parsed.layout;
                    if(parsed.color) currentColor = parsed.color;
                    if(parsed.font) currentFont = parsed.font;
                    if(parsed.fontSize) {
                        fontSizeInput.value = parsed.fontSize;
                        fontSizeVal.textContent = `${parsed.fontSize}px`;
                    }
                    if(parsed.isCustomTheme !== undefined) isCustomTheme = parsed.isCustomTheme;
                    if(parsed.customThemeData) {
                        customThemeData = parsed.customThemeData;
                        customLayout.value = customThemeData.layout;
                        customColorPrimary.value = customThemeData.primary;
                        customColorText.value = customThemeData.text;
                        customColorBg.value = customThemeData.bg;
                        customColorSide.value = customThemeData.side;
                        customCssInput.value = customThemeData.css;
                    }
                    
                    loadDataToForm();
                    // Update template selector active state
                    document.querySelectorAll('.template-card').forEach(c => c.classList.remove('active'));
                    if (!isCustomTheme) {
                        document.querySelectorAll('.template-card').forEach(c => {
                            if(c.textContent.includes(window.templates.layouts.find(l=>l.id===currentLayout).name) && 
                               c.textContent.includes(window.templates.colors.find(col=>col.id===currentColor).name)) {
                                c.classList.add('active');
                            }
                        });
                        customThemePanel.classList.add('hidden');
                    } else {
                        customThemePanel.classList.remove('hidden');
                    }
                    renderPreview();
                    fontTypeSelect.value = currentFont;
                }
            } catch (err) {
                alert("Invalid project file.");
            }
        };
        reader.readAsText(file);
        document.getElementById('main-menu').classList.add('hidden');
        // Reset file input so same file can be loaded again if needed
        fileInput.value = '';
    });

    document.getElementById('menu-download').addEventListener('click', () => {
        const element = document.getElementById('cv-preview');
        const opt = {
            margin:       0,
            filename:     `${currentData.personal.name ? currentData.personal.name.replace(/\s+/g, '_') : 'my'}_cv.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true },
            jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        
        document.getElementById('main-menu').classList.add('hidden');
        
        // Add a temporary class to fix dimensions for PDF generation if needed
        // but html2pdf generally handles it well if the element is properly styled
        html2pdf().set(opt).from(element).save();
    });

    // --- Resizer Logic ---
    const resizer = document.getElementById('dragMe');
    const leftPanel = document.querySelector('.editor-panel');
    let startX = 0;
    let startWidth = 0;

    const mouseDownHandler = function (e) {
        startX = e.clientX;
        const styles = window.getComputedStyle(leftPanel);
        startWidth = parseInt(styles.width, 10);

        document.addEventListener('mousemove', mouseMoveHandler);
        document.addEventListener('mouseup', mouseUpHandler);
        
        resizer.classList.add('dragging');
        document.body.style.userSelect = 'none';
    };

    const mouseMoveHandler = function (e) {
        const dx = e.clientX - startX;
        const newWidth = startWidth + dx;
        
        // Minimum width 250px, Maximum width: Window width - 400px (to leave space for preview)
        if (newWidth >= 250 && newWidth <= document.body.clientWidth - 400) {
            document.documentElement.style.setProperty('--sidebar-width', `${newWidth}px`);
        }
    };

    const mouseUpHandler = function () {
        resizer.classList.remove('dragging');
        document.removeEventListener('mousemove', mouseMoveHandler);
        document.removeEventListener('mouseup', mouseUpHandler);
        document.body.style.userSelect = '';
    };

    if (resizer) {
        resizer.addEventListener('mousedown', mouseDownHandler);
    }

    // Start
    init();
});
