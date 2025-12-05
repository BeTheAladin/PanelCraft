/**
 * PanelCraft - Builder Logic
 * Handles the panel builder interface and user interactions
 */

document.addEventListener('DOMContentLoaded', async () => {
    // State management
    const state = {
        currentStep: 1,
        selectedTemplate: null,
        panels: [],
        activePanelIndex: null,
        globalOptions: {
            primaryColor: '#8B5CF6',
            secondaryColor: '#EC4899',
            font: 'inter'
        }
    };

    // Font mapping
    const fontMap = {
        'inter': 'Inter',
        'space-grotesk': 'Space Grotesk',
        'orbitron': 'Orbitron',
        'press-start': 'Press Start 2P'
    };

    // Default panel types
    const panelTypes = {
        about: { title: 'About Me', icon: 'user' },
        schedule: { title: 'Schedule', icon: 'calendar' },
        discord: { title: 'Discord', icon: 'discord' },
        donate: { title: 'Support', icon: 'heart' },
        social: { title: 'Social', icon: 'link' },
        rules: { title: 'Rules', icon: 'star' },
        commands: { title: 'Commands', icon: 'gamepad' },
        specs: { title: 'PC Specs', icon: 'gamepad' },
        contact: { title: 'Contact', icon: 'link' },
        custom: { title: 'Custom', icon: 'none' }
    };

    // DOM Elements
    const elements = {
        // Navigation
        btnBack: document.getElementById('btn-back'),
        btnNext: document.getElementById('btn-next'),
        progressSteps: document.querySelectorAll('.progress-step'),

        // Steps
        steps: document.querySelectorAll('.builder-step'),
        stepTemplate: document.getElementById('step-template'),
        stepCustomize: document.getElementById('step-customize'),
        stepDownload: document.getElementById('step-download'),

        // Template selection
        templateOptions: document.querySelectorAll('.template-option'),

        // Customization
        panelsList: document.getElementById('panels-list'),
        btnAddPanel: document.getElementById('btn-add-panel'),
        editorContent: document.getElementById('editor-content'),
        editorPanelTitle: document.getElementById('editor-panel-title'),
        btnDeletePanel: document.getElementById('btn-delete-panel'),
        previewContainer: document.getElementById('preview-container'),

        // Editor form
        editorForm: document.querySelector('.editor-form'),
        editorPlaceholder: document.querySelector('.editor-placeholder'),
        panelType: document.getElementById('panel-type'),
        panelTitle: document.getElementById('panel-title'),
        panelText: document.getElementById('panel-text'),
        titleCount: document.getElementById('title-count'),
        textCount: document.getElementById('text-count'),
        iconSelector: document.getElementById('icon-selector'),

        // Global options
        colorPrimary: document.getElementById('color-primary'),
        colorSecondary: document.getElementById('color-secondary'),
        fontStyle: document.getElementById('font-style'),

        // Download
        finalPreview: document.getElementById('final-preview'),
        panelCount: document.getElementById('panel-count'),
        summaryTemplate: document.getElementById('summary-template'),
        btnCheckout: document.getElementById('btn-checkout'),
        btnDemoDownload: document.getElementById('btn-demo-download'),

        // Modal
        modalAddPanel: document.getElementById('modal-add-panel'),
        panelTypeBtns: document.querySelectorAll('.panel-type-btn')
    };

    // Initialize
    async function init() {
        await PanelGenerator.preloadFonts();
        setupEventListeners();
        loadFromLocalStorage();
    }

    // Setup event listeners
    function setupEventListeners() {
        // Navigation
        elements.btnBack.addEventListener('click', goBack);
        elements.btnNext.addEventListener('click', goNext);

        // Template selection
        elements.templateOptions.forEach(option => {
            option.addEventListener('click', () => selectTemplate(option.dataset.template));
        });

        // Panel management
        elements.btnAddPanel.addEventListener('click', openAddPanelModal);
        elements.btnDeletePanel.addEventListener('click', deleteActivePanel);

        // Modal
        elements.modalAddPanel.querySelector('.modal-backdrop').addEventListener('click', closeModal);
        elements.modalAddPanel.querySelector('.modal-close').addEventListener('click', closeModal);
        elements.panelTypeBtns.forEach(btn => {
            btn.addEventListener('click', () => addPanel(btn.dataset.type));
        });

        // Editor form
        elements.panelType.addEventListener('change', updatePanelType);
        elements.panelTitle.addEventListener('input', updatePanelTitle);
        elements.panelText.addEventListener('input', updatePanelText);
        elements.iconSelector.querySelectorAll('.icon-option').forEach(btn => {
            btn.addEventListener('click', () => updatePanelIcon(btn.dataset.icon));
        });

        // Global options
        elements.colorPrimary.addEventListener('input', updateGlobalColor);
        elements.colorSecondary.addEventListener('input', updateGlobalColor);
        elements.fontStyle.addEventListener('change', updateGlobalFont);

        // Update color values display
        elements.colorPrimary.addEventListener('input', (e) => {
            e.target.parentElement.querySelector('.color-value').textContent = e.target.value.toUpperCase();
        });
        elements.colorSecondary.addEventListener('input', (e) => {
            e.target.parentElement.querySelector('.color-value').textContent = e.target.value.toUpperCase();
        });

        // Download
        elements.btnCheckout.addEventListener('click', handleCheckout);
        elements.btnDemoDownload.addEventListener('click', handleDemoDownload);
    }

    // Navigation functions
    function goBack() {
        if (state.currentStep > 1) {
            setStep(state.currentStep - 1);
        }
    }

    function goNext() {
        if (state.currentStep === 1 && !state.selectedTemplate) {
            alert('Please select a template first');
            return;
        }
        if (state.currentStep === 2 && state.panels.length === 0) {
            alert('Please add at least one panel');
            return;
        }
        if (state.currentStep < 3) {
            setStep(state.currentStep + 1);
        }
    }

    function setStep(step) {
        state.currentStep = step;

        // Update step visibility
        elements.steps.forEach((s, i) => {
            s.classList.toggle('active', i + 1 === step);
        });

        // Update progress indicators
        elements.progressSteps.forEach((s, i) => {
            s.classList.remove('active', 'completed');
            if (i + 1 === step) s.classList.add('active');
            if (i + 1 < step) s.classList.add('completed');
        });

        // Update buttons
        elements.btnBack.disabled = step === 1;
        elements.btnNext.textContent = step === 2 ? 'Review & Download' : 'Next Step';
        elements.btnNext.style.display = step === 3 ? 'none' : 'flex';

        // Step-specific initialization
        if (step === 2) {
            initCustomizeStep();
        } else if (step === 3) {
            initDownloadStep();
        }

        saveToLocalStorage();
    }

    // Template selection
    function selectTemplate(templateId) {
        state.selectedTemplate = templateId;

        // Update UI
        elements.templateOptions.forEach(option => {
            option.classList.toggle('selected', option.dataset.template === templateId);
        });

        // Update global colors based on template
        const config = PanelTemplates.config[templateId];
        if (config) {
            state.globalOptions.primaryColor = config.accentColor;
            state.globalOptions.secondaryColor = config.gradientEnd || config.secondaryColor;
            elements.colorPrimary.value = config.accentColor;
            elements.colorSecondary.value = config.gradientEnd || config.secondaryColor;
            elements.colorPrimary.parentElement.querySelector('.color-value').textContent = config.accentColor.toUpperCase();
            elements.colorSecondary.parentElement.querySelector('.color-value').textContent = (config.gradientEnd || config.secondaryColor).toUpperCase();
        }

        saveToLocalStorage();
    }

    // Customize step initialization
    function initCustomizeStep() {
        if (state.panels.length === 0) {
            // Add default panels
            addPanel('about', false);
            addPanel('schedule', false);
            addPanel('discord', false);
            addPanel('donate', false);
            addPanel('rules', false);
        }
        renderPanelsList();
        renderPreviews();
    }

    // Panel management
    function addPanel(type, openEditor = true) {
        const panelType = panelTypes[type];
        const panel = {
            id: Date.now() + Math.random(),
            type,
            title: panelType.title,
            text: '',
            icon: panelType.icon
        };

        state.panels.push(panel);
        closeModal();

        if (openEditor) {
            renderPanelsList();
            renderPreviews();
            selectPanel(state.panels.length - 1);
        }

        saveToLocalStorage();
    }

    function deleteActivePanel() {
        if (state.activePanelIndex === null) return;

        state.panels.splice(state.activePanelIndex, 1);
        state.activePanelIndex = null;

        renderPanelsList();
        renderPreviews();
        hideEditor();
        saveToLocalStorage();
    }

    function selectPanel(index) {
        state.activePanelIndex = index;
        const panel = state.panels[index];

        // Update panels list
        document.querySelectorAll('.panel-item').forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });

        // Update preview
        document.querySelectorAll('.preview-item').forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });

        // Show editor
        showEditor(panel);
    }

    function renderPanelsList() {
        elements.panelsList.innerHTML = state.panels.map((panel, index) => `
            <div class="panel-item ${index === state.activePanelIndex ? 'active' : ''}" data-index="${index}">
                <div class="panel-item-icon">
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                        <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" stroke-width="2"/>
                    </svg>
                </div>
                <div class="panel-item-info">
                    <div class="panel-item-name">${panel.title}</div>
                    <div class="panel-item-type">${panelTypes[panel.type]?.title || 'Custom'}</div>
                </div>
            </div>
        `).join('');

        // Add click handlers
        elements.panelsList.querySelectorAll('.panel-item').forEach((item, index) => {
            item.addEventListener('click', () => selectPanel(index));
        });
    }

    // Editor functions
    function showEditor(panel) {
        elements.editorPlaceholder.style.display = 'none';
        elements.editorForm.style.display = 'block';
        elements.btnDeletePanel.disabled = false;
        elements.editorPanelTitle.textContent = `Edit: ${panel.title}`;

        // Populate form
        elements.panelType.value = panel.type;
        elements.panelTitle.value = panel.title;
        elements.panelText.value = panel.text || '';
        elements.titleCount.textContent = panel.title.length;
        elements.textCount.textContent = (panel.text || '').length;

        // Update icon selection
        elements.iconSelector.querySelectorAll('.icon-option').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.icon === panel.icon);
        });
    }

    function hideEditor() {
        elements.editorPlaceholder.style.display = 'flex';
        elements.editorForm.style.display = 'none';
        elements.btnDeletePanel.disabled = true;
        elements.editorPanelTitle.textContent = 'Select a panel to edit';
    }

    function updatePanelType(e) {
        if (state.activePanelIndex === null) return;
        const type = e.target.value;
        const panel = state.panels[state.activePanelIndex];
        panel.type = type;

        // Update title and icon if it's a default type
        const defaults = panelTypes[type];
        if (defaults && panel.title === panelTypes[panel.type]?.title) {
            panel.title = defaults.title;
            panel.icon = defaults.icon;
            elements.panelTitle.value = panel.title;
            elements.iconSelector.querySelectorAll('.icon-option').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.icon === panel.icon);
            });
        }

        renderPanelsList();
        updatePreview(state.activePanelIndex);
        saveToLocalStorage();
    }

    function updatePanelTitle(e) {
        if (state.activePanelIndex === null) return;
        const panel = state.panels[state.activePanelIndex];
        panel.title = e.target.value;
        elements.titleCount.textContent = e.target.value.length;
        elements.editorPanelTitle.textContent = `Edit: ${panel.title || 'Untitled'}`;

        renderPanelsList();
        updatePreview(state.activePanelIndex);
        saveToLocalStorage();
    }

    function updatePanelText(e) {
        if (state.activePanelIndex === null) return;
        const panel = state.panels[state.activePanelIndex];
        panel.text = e.target.value;
        elements.textCount.textContent = e.target.value.length;

        updatePreview(state.activePanelIndex);
        saveToLocalStorage();
    }

    function updatePanelIcon(icon) {
        if (state.activePanelIndex === null) return;
        const panel = state.panels[state.activePanelIndex];
        panel.icon = icon;

        elements.iconSelector.querySelectorAll('.icon-option').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.icon === icon);
        });

        updatePreview(state.activePanelIndex);
        saveToLocalStorage();
    }

    // Global options
    function updateGlobalColor() {
        state.globalOptions.primaryColor = elements.colorPrimary.value;
        state.globalOptions.secondaryColor = elements.colorSecondary.value;
        renderPreviews();
        saveToLocalStorage();
    }

    function updateGlobalFont() {
        state.globalOptions.font = elements.fontStyle.value;
        renderPreviews();
        saveToLocalStorage();
    }

    // Preview rendering
    function renderPreviews() {
        elements.previewContainer.innerHTML = '';

        state.panels.forEach((panel, index) => {
            const canvas = PanelGenerator.createPreview(
                state.selectedTemplate,
                panel,
                {
                    ...state.globalOptions,
                    font: fontMap[state.globalOptions.font]
                }
            );

            const wrapper = document.createElement('div');
            wrapper.className = `preview-item ${index === state.activePanelIndex ? 'active' : ''}`;
            wrapper.innerHTML = `
                <div class="preview-item-label">${panel.title}</div>
            `;
            wrapper.insertBefore(canvas, wrapper.firstChild);
            wrapper.addEventListener('click', () => selectPanel(index));

            elements.previewContainer.appendChild(wrapper);
        });
    }

    function updatePreview(index) {
        const previewItems = elements.previewContainer.querySelectorAll('.preview-item');
        if (!previewItems[index]) return;

        const canvas = previewItems[index].querySelector('canvas');
        if (canvas) {
            PanelGenerator.updatePreview(
                canvas,
                state.selectedTemplate,
                state.panels[index],
                {
                    ...state.globalOptions,
                    font: fontMap[state.globalOptions.font]
                }
            );
        }

        // Update label
        const label = previewItems[index].querySelector('.preview-item-label');
        if (label) {
            label.textContent = state.panels[index].title;
        }
    }

    // Download step
    function initDownloadStep() {
        elements.panelCount.textContent = state.panels.length;
        elements.summaryTemplate.textContent = PanelTemplates.config[state.selectedTemplate]?.name || state.selectedTemplate;

        // Render final preview
        elements.finalPreview.innerHTML = '';
        state.panels.forEach((panel) => {
            const canvas = PanelGenerator.createPreview(
                state.selectedTemplate,
                panel,
                {
                    ...state.globalOptions,
                    font: fontMap[state.globalOptions.font]
                }
            );

            const wrapper = document.createElement('div');
            wrapper.className = 'final-preview-item';
            wrapper.appendChild(canvas);

            elements.finalPreview.appendChild(wrapper);
        });
    }

    // Payment & Download
    async function handleCheckout() {
        // In production, this would redirect to Stripe Checkout
        alert('Stripe Checkout would open here.\nFor demo purposes, use the "Download (Demo)" button below.');
    }

    async function handleDemoDownload() {
        try {
            elements.btnDemoDownload.textContent = 'Generating...';
            elements.btnDemoDownload.disabled = true;

            const zipBlob = await PanelGenerator.generateZip(
                state.selectedTemplate,
                state.panels,
                {
                    ...state.globalOptions,
                    font: fontMap[state.globalOptions.font]
                }
            );

            const templateName = state.selectedTemplate.replace(/-/g, '_');
            PanelGenerator.downloadZip(zipBlob, `panelcraft_${templateName}.zip`);

            elements.btnDemoDownload.textContent = 'Downloaded!';
            setTimeout(() => {
                elements.btnDemoDownload.textContent = 'Download (Demo)';
                elements.btnDemoDownload.disabled = false;
            }, 2000);
        } catch (error) {
            console.error('Download error:', error);
            alert('Error generating panels. Please try again.');
            elements.btnDemoDownload.textContent = 'Download (Demo)';
            elements.btnDemoDownload.disabled = false;
        }
    }

    // Modal functions
    function openAddPanelModal() {
        elements.modalAddPanel.classList.add('open');
    }

    function closeModal() {
        elements.modalAddPanel.classList.remove('open');
    }

    // Local storage
    function saveToLocalStorage() {
        const data = {
            selectedTemplate: state.selectedTemplate,
            panels: state.panels,
            globalOptions: state.globalOptions
        };
        localStorage.setItem('panelcraft_state', JSON.stringify(data));
    }

    function loadFromLocalStorage() {
        try {
            const saved = localStorage.getItem('panelcraft_state');
            if (saved) {
                const data = JSON.parse(saved);
                if (data.selectedTemplate) {
                    state.selectedTemplate = data.selectedTemplate;
                    selectTemplate(data.selectedTemplate);
                }
                if (data.panels && data.panels.length > 0) {
                    state.panels = data.panels;
                }
                if (data.globalOptions) {
                    state.globalOptions = { ...state.globalOptions, ...data.globalOptions };
                    elements.colorPrimary.value = state.globalOptions.primaryColor;
                    elements.colorSecondary.value = state.globalOptions.secondaryColor;
                    elements.fontStyle.value = state.globalOptions.font;
                }
            }
        } catch (e) {
            console.warn('Could not load saved state:', e);
        }
    }

    // Initialize the app
    init();
});
