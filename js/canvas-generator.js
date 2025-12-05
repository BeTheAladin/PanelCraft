/**
 * PanelCraft - Canvas Generator
 * Handles panel generation and export functionality
 */

const PanelGenerator = {
    // Canvas dimensions (Twitch specs)
    WIDTH: 320,
    HEIGHT: 100,

    /**
     * Create a new canvas for panel generation
     * @returns {HTMLCanvasElement}
     */
    createCanvas() {
        const canvas = document.createElement('canvas');
        canvas.width = this.WIDTH;
        canvas.height = this.HEIGHT;
        return canvas;
    },

    /**
     * Generate a single panel
     * @param {string} templateId - Template identifier
     * @param {Object} panelData - Panel data (title, text, icon, etc.)
     * @param {Object} globalOptions - Global settings (colors, font)
     * @returns {HTMLCanvasElement}
     */
    generatePanel(templateId, panelData, globalOptions = {}) {
        const canvas = this.createCanvas();
        const ctx = canvas.getContext('2d');

        // Merge panel data with global options
        const options = {
            ...panelData,
            primaryColor: globalOptions.primaryColor,
            secondaryColor: globalOptions.secondaryColor,
            font: globalOptions.font
        };

        // Render the template
        PanelTemplates.render(ctx, templateId, options);

        return canvas;
    },

    /**
     * Generate all panels and return as array of canvas elements
     * @param {string} templateId - Template identifier
     * @param {Array} panels - Array of panel data objects
     * @param {Object} globalOptions - Global settings
     * @returns {Array<{canvas: HTMLCanvasElement, name: string}>}
     */
    generateAllPanels(templateId, panels, globalOptions = {}) {
        return panels.map((panel, index) => {
            const canvas = this.generatePanel(templateId, panel, globalOptions);
            return {
                canvas,
                name: this.sanitizeFilename(panel.title || `panel-${index + 1}`),
                title: panel.title
            };
        });
    },

    /**
     * Export canvas as PNG blob
     * @param {HTMLCanvasElement} canvas
     * @returns {Promise<Blob>}
     */
    async canvasToBlob(canvas) {
        return new Promise((resolve) => {
            canvas.toBlob((blob) => {
                resolve(blob);
            }, 'image/png');
        });
    },

    /**
     * Export canvas as data URL
     * @param {HTMLCanvasElement} canvas
     * @returns {string}
     */
    canvasToDataURL(canvas) {
        return canvas.toDataURL('image/png');
    },

    /**
     * Generate ZIP file with all panels
     * @param {string} templateId - Template identifier
     * @param {Array} panels - Array of panel data
     * @param {Object} globalOptions - Global settings
     * @returns {Promise<Blob>}
     */
    async generateZip(templateId, panels, globalOptions = {}) {
        const zip = new JSZip();
        const generatedPanels = this.generateAllPanels(templateId, panels, globalOptions);

        // Add each panel to the ZIP
        for (let i = 0; i < generatedPanels.length; i++) {
            const { canvas, name } = generatedPanels[i];
            const blob = await this.canvasToBlob(canvas);
            zip.file(`${i + 1}-${name}.png`, blob);
        }

        // Add README with installation instructions
        const readme = this.generateReadme(templateId, panels.length);
        zip.file('README.txt', readme);

        // Generate ZIP blob
        return await zip.generateAsync({
            type: 'blob',
            compression: 'DEFLATE',
            compressionOptions: { level: 6 }
        });
    },

    /**
     * Download the generated ZIP file
     * @param {Blob} zipBlob
     * @param {string} filename
     */
    downloadZip(zipBlob, filename = 'panelcraft-panels.zip') {
        const url = URL.createObjectURL(zipBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    },

    /**
     * Generate README content
     * @param {string} templateId
     * @param {number} panelCount
     * @returns {string}
     */
    generateReadme(templateId, panelCount) {
        const templateName = PanelTemplates.config[templateId]?.name || templateId;
        return `
========================================
   PanelCraft - Your Twitch Panels
========================================

Template: ${templateName}
Panels: ${panelCount}
Format: PNG (320x100px, transparent background)

----------------------------------------
   HOW TO ADD PANELS TO TWITCH
----------------------------------------

1. Go to your Twitch channel page
2. Click on your profile icon > Channel
3. Scroll down to "About" section
4. Click "Edit Panels" button
5. Click the "+" to add a new panel
6. In the panel settings:
   - Upload your PNG image
   - Add a title (optional)
   - Add a link (optional, e.g., Discord invite)
7. Click "Done" and save

----------------------------------------
   TIPS
----------------------------------------

- Panels are displayed in order from top to bottom
- You can drag panels to reorder them
- Each panel can link to a different URL
- Use clear, descriptive titles

----------------------------------------
   NEED HELP?
----------------------------------------

Visit: panelcraft.io/help
Discord: discord.gg/panelcraft

Thank you for using PanelCraft!
Made with love for streamers.

========================================
`.trim();
    },

    /**
     * Sanitize filename
     * @param {string} name
     * @returns {string}
     */
    sanitizeFilename(name) {
        return name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '')
            .substring(0, 30) || 'panel';
    },

    /**
     * Preload required fonts
     * @returns {Promise<void>}
     */
    async preloadFonts() {
        const fonts = [
            { family: 'Inter', weight: '400' },
            { family: 'Inter', weight: '700' },
            { family: 'Space Grotesk', weight: '500' },
            { family: 'Space Grotesk', weight: '700' },
            { family: 'Orbitron', weight: '500' },
            { family: 'Orbitron', weight: '700' },
            { family: 'Press Start 2P', weight: '400' }
        ];

        const promises = fonts.map(async (font) => {
            try {
                await document.fonts.load(`${font.weight} 16px "${font.family}"`);
            } catch (e) {
                console.warn(`Font ${font.family} not loaded:`, e);
            }
        });

        await Promise.all(promises);
    },

    /**
     * Create preview canvas for a panel
     * @param {string} templateId
     * @param {Object} panelData
     * @param {Object} globalOptions
     * @returns {HTMLCanvasElement}
     */
    createPreview(templateId, panelData, globalOptions = {}) {
        return this.generatePanel(templateId, panelData, globalOptions);
    },

    /**
     * Update existing canvas with new panel data
     * @param {HTMLCanvasElement} canvas
     * @param {string} templateId
     * @param {Object} panelData
     * @param {Object} globalOptions
     */
    updatePreview(canvas, templateId, panelData, globalOptions = {}) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, this.WIDTH, this.HEIGHT);

        const options = {
            ...panelData,
            primaryColor: globalOptions.primaryColor,
            secondaryColor: globalOptions.secondaryColor,
            font: globalOptions.font
        };

        PanelTemplates.render(ctx, templateId, options);
    }
};

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PanelGenerator;
}
