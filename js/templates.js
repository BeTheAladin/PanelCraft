/**
 * PanelCraft - Templates
 * Each template is a function that draws on a Canvas context
 * All panels are 320x100px with transparent background
 */

const PanelTemplates = {
    // Template configurations with default colors
    config: {
        'minimal-dark': {
            name: 'Minimal Dark',
            primaryColor: '#FFFFFF',
            secondaryColor: '#71717A',
            bgColor: '#18181B',
            accentColor: '#3F3F46',
            font: 'Inter'
        },
        'neon-gaming': {
            name: 'Neon Gaming',
            primaryColor: '#FFFFFF',
            secondaryColor: '#A78BFA',
            bgColor: '#1A1025',
            accentColor: '#8B5CF6',
            gradientStart: '#8B5CF6',
            gradientEnd: '#EC4899',
            font: 'Space Grotesk'
        },
        'cyberpunk': {
            name: 'Cyberpunk',
            primaryColor: '#00F5FF',
            secondaryColor: '#FF0055',
            bgColor: '#0A0A0F',
            accentColor: '#00F5FF',
            gradientStart: '#0EA5E9',
            gradientEnd: '#EF4444',
            font: 'Orbitron'
        },
        'kawaii-cute': {
            name: 'Kawaii Cute',
            primaryColor: '#FFFFFF',
            secondaryColor: '#F9A8D4',
            bgColor: '#FDF2F8',
            accentColor: '#EC4899',
            gradientStart: '#F472B6',
            gradientEnd: '#FBBF24',
            font: 'Inter'
        },
        'nature-green': {
            name: 'Nature Green',
            primaryColor: '#FFFFFF',
            secondaryColor: '#86EFAC',
            bgColor: '#14532D',
            accentColor: '#22C55E',
            gradientStart: '#22C55E',
            gradientEnd: '#166534',
            font: 'Inter'
        },
        'retro-arcade': {
            name: 'Retro Arcade',
            primaryColor: '#FFFFFF',
            secondaryColor: '#FBBF24',
            bgColor: '#1F1F1F',
            accentColor: '#F97316',
            gradientStart: '#FBBF24',
            gradientEnd: '#F97316',
            font: 'Press Start 2P'
        },
        'pro-clean': {
            name: 'Pro Clean',
            primaryColor: '#FFFFFF',
            secondaryColor: '#93C5FD',
            bgColor: '#1E3A5F',
            accentColor: '#3B82F6',
            gradientStart: '#3B82F6',
            gradientEnd: '#1E40AF',
            font: 'Inter'
        },
        'fire-red': {
            name: 'Fire Red',
            primaryColor: '#FFFFFF',
            secondaryColor: '#FCA5A5',
            bgColor: '#450A0A',
            accentColor: '#EF4444',
            gradientStart: '#EF4444',
            gradientEnd: '#F97316',
            font: 'Space Grotesk'
        },
        'ocean-blue': {
            name: 'Ocean Blue',
            primaryColor: '#FFFFFF',
            secondaryColor: '#67E8F9',
            bgColor: '#0C4A6E',
            accentColor: '#06B6D4',
            gradientStart: '#06B6D4',
            gradientEnd: '#3B82F6',
            font: 'Inter'
        },
        'purple-galaxy': {
            name: 'Purple Galaxy',
            primaryColor: '#FFFFFF',
            secondaryColor: '#C4B5FD',
            bgColor: '#1E1033',
            accentColor: '#7C3AED',
            gradientStart: '#7C3AED',
            gradientEnd: '#4C1D95',
            font: 'Space Grotesk'
        }
    },

    // Icon paths (simplified SVG path data)
    icons: {
        user: (ctx, x, y, size, color) => {
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(x + size/2, y + size/3, size/4, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(x + size/2, y + size * 1.2, size/2, Math.PI, 0, true);
            ctx.stroke();
        },
        calendar: (ctx, x, y, size, color) => {
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.strokeRect(x + 2, y + size/4, size - 4, size * 0.7);
            ctx.beginPath();
            ctx.moveTo(x + 2, y + size/2);
            ctx.lineTo(x + size - 2, y + size/2);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x + size/4, y);
            ctx.lineTo(x + size/4, y + size/3);
            ctx.moveTo(x + size * 0.75, y);
            ctx.lineTo(x + size * 0.75, y + size/3);
            ctx.stroke();
        },
        discord: (ctx, x, y, size, color) => {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(x + size/3, y + size/2, size/6, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x + size * 2/3, y + size/2, size/6, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x + size/6, y + size/4);
            ctx.quadraticCurveTo(x + size/2, y, x + size * 5/6, y + size/4);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x + size/6, y + size * 0.75);
            ctx.quadraticCurveTo(x + size/2, y + size, x + size * 5/6, y + size * 0.75);
            ctx.stroke();
        },
        heart: (ctx, x, y, size, color) => {
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x + size/2, y + size * 0.85);
            ctx.bezierCurveTo(x, y + size/2, x, y + size/5, x + size/2, y + size/3);
            ctx.bezierCurveTo(x + size, y + size/5, x + size, y + size/2, x + size/2, y + size * 0.85);
            ctx.stroke();
        },
        star: (ctx, x, y, size, color) => {
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            for (let i = 0; i < 5; i++) {
                const angle = (i * 4 * Math.PI / 5) - Math.PI / 2;
                const px = x + size/2 + (size/2 - 2) * Math.cos(angle);
                const py = y + size/2 + (size/2 - 2) * Math.sin(angle);
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        },
        gamepad: (ctx, x, y, size, color) => {
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(x + 2, y + size/4, size - 4, size/2, 4);
            ctx.stroke();
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(x + size/4, y + size/2, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x + size * 3/4, y + size/2, 2, 0, Math.PI * 2);
            ctx.fill();
        },
        link: (ctx, x, y, size, color) => {
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x + size/3, y + size * 2/3);
            ctx.lineTo(x + size * 2/3, y + size/3);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(x + size/4, y + size * 3/4, size/4, Math.PI * 0.75, Math.PI * 1.75);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(x + size * 3/4, y + size/4, size/4, Math.PI * 1.75, Math.PI * 0.75);
            ctx.stroke();
        },
        none: () => {}
    },

    /**
     * Render a panel with the specified template
     * @param {CanvasRenderingContext2D} ctx - Canvas context
     * @param {string} templateId - Template identifier
     * @param {Object} options - Panel options
     */
    render(ctx, templateId, options = {}) {
        const template = this.config[templateId];
        if (!template) {
            console.error(`Template "${templateId}" not found`);
            return;
        }

        // Merge options with template defaults
        const opts = {
            title: options.title || 'Panel',
            text: options.text || '',
            icon: options.icon || 'none',
            primaryColor: options.primaryColor || template.accentColor,
            secondaryColor: options.secondaryColor || template.gradientEnd || template.secondaryColor,
            font: options.font || template.font,
            ...options
        };

        // Clear canvas
        ctx.clearRect(0, 0, 320, 100);

        // Call appropriate template renderer
        const renderer = this.renderers[templateId];
        if (renderer) {
            renderer.call(this, ctx, template, opts);
        } else {
            this.renderers['minimal-dark'].call(this, ctx, this.config['minimal-dark'], opts);
        }
    },

    // Template-specific renderers
    renderers: {
        'minimal-dark': function(ctx, template, opts) {
            // Background
            ctx.fillStyle = template.bgColor;
            this.roundRect(ctx, 0, 0, 320, 100, 8);
            ctx.fill();

            // Subtle border
            ctx.strokeStyle = template.accentColor;
            ctx.lineWidth = 1;
            this.roundRect(ctx, 0.5, 0.5, 319, 99, 8);
            ctx.stroke();

            // Left accent line
            ctx.fillStyle = opts.primaryColor;
            this.roundRect(ctx, 0, 0, 4, 100, [8, 0, 0, 8]);
            ctx.fill();

            // Icon
            if (opts.icon !== 'none' && this.icons[opts.icon]) {
                this.icons[opts.icon](ctx, 20, 30, 24, template.primaryColor);
            }

            // Title
            const titleX = opts.icon !== 'none' ? 56 : 20;
            ctx.fillStyle = template.primaryColor;
            ctx.font = `bold 18px ${opts.font}, sans-serif`;
            ctx.textBaseline = 'middle';
            ctx.fillText(opts.title, titleX, opts.text ? 35 : 50);

            // Description text
            if (opts.text) {
                ctx.fillStyle = template.secondaryColor;
                ctx.font = `14px ${opts.font}, sans-serif`;
                this.wrapText(ctx, opts.text, titleX, 58, 250, 16);
            }
        },

        'neon-gaming': function(ctx, template, opts) {
            // Gradient background
            const gradient = ctx.createLinearGradient(0, 0, 320, 100);
            gradient.addColorStop(0, opts.primaryColor || template.gradientStart);
            gradient.addColorStop(1, opts.secondaryColor || template.gradientEnd);
            ctx.fillStyle = gradient;
            this.roundRect(ctx, 0, 0, 320, 100, 8);
            ctx.fill();

            // Glow effect overlay
            const glowGradient = ctx.createRadialGradient(160, 50, 0, 160, 50, 200);
            glowGradient.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
            glowGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = glowGradient;
            ctx.fillRect(0, 0, 320, 100);

            // Icon
            if (opts.icon !== 'none' && this.icons[opts.icon]) {
                this.icons[opts.icon](ctx, 20, 30, 24, 'rgba(255,255,255,0.9)');
            }

            // Title with shadow
            const titleX = opts.icon !== 'none' ? 56 : 20;
            ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
            ctx.shadowBlur = 4;
            ctx.shadowOffsetY = 2;
            ctx.fillStyle = '#FFFFFF';
            ctx.font = `bold 20px ${opts.font}, sans-serif`;
            ctx.textBaseline = 'middle';
            ctx.fillText(opts.title, titleX, opts.text ? 35 : 50);

            // Description
            if (opts.text) {
                ctx.shadowBlur = 0;
                ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
                ctx.font = `14px ${opts.font}, sans-serif`;
                this.wrapText(ctx, opts.text, titleX, 58, 250, 16);
            }
            ctx.shadowColor = 'transparent';
        },

        'cyberpunk': function(ctx, template, opts) {
            // Dark background
            ctx.fillStyle = template.bgColor;
            this.roundRect(ctx, 0, 0, 320, 100, 0);
            ctx.fill();

            // Scan lines effect
            ctx.fillStyle = 'rgba(0, 245, 255, 0.03)';
            for (let i = 0; i < 100; i += 4) {
                ctx.fillRect(0, i, 320, 2);
            }

            // Glitch accent bars
            ctx.fillStyle = opts.primaryColor || template.primaryColor;
            ctx.fillRect(0, 0, 6, 100);
            ctx.fillStyle = opts.secondaryColor || template.secondaryColor;
            ctx.fillRect(314, 0, 6, 100);

            // Corner cuts (cyberpunk style)
            ctx.fillStyle = template.bgColor;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(15, 0);
            ctx.lineTo(0, 15);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(320, 100);
            ctx.lineTo(305, 100);
            ctx.lineTo(320, 85);
            ctx.closePath();
            ctx.fill();

            // Icon
            if (opts.icon !== 'none' && this.icons[opts.icon]) {
                this.icons[opts.icon](ctx, 22, 30, 24, template.primaryColor);
            }

            // Title
            const titleX = opts.icon !== 'none' ? 58 : 22;
            ctx.fillStyle = template.primaryColor;
            ctx.font = `bold 16px ${opts.font}, sans-serif`;
            ctx.textBaseline = 'middle';
            ctx.fillText(opts.title.toUpperCase(), titleX, opts.text ? 35 : 50);

            // Description
            if (opts.text) {
                ctx.fillStyle = 'rgba(0, 245, 255, 0.7)';
                ctx.font = `12px ${opts.font}, sans-serif`;
                this.wrapText(ctx, opts.text, titleX, 56, 230, 14);
            }
        },

        'kawaii-cute': function(ctx, template, opts) {
            // Soft gradient background
            const gradient = ctx.createLinearGradient(0, 0, 320, 100);
            gradient.addColorStop(0, '#FDF2F8');
            gradient.addColorStop(1, '#FCE7F3');
            ctx.fillStyle = gradient;
            this.roundRect(ctx, 0, 0, 320, 100, 16);
            ctx.fill();

            // Cute decorative elements
            ctx.fillStyle = 'rgba(244, 114, 182, 0.15)';
            ctx.beginPath();
            ctx.arc(280, 20, 40, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(40, 80, 30, 0, Math.PI * 2);
            ctx.fill();

            // Border
            ctx.strokeStyle = template.accentColor;
            ctx.lineWidth = 2;
            this.roundRect(ctx, 1, 1, 318, 98, 16);
            ctx.stroke();

            // Icon
            if (opts.icon !== 'none' && this.icons[opts.icon]) {
                this.icons[opts.icon](ctx, 20, 30, 24, template.accentColor);
            }

            // Title
            const titleX = opts.icon !== 'none' ? 56 : 24;
            ctx.fillStyle = '#BE185D';
            ctx.font = `bold 18px ${opts.font}, sans-serif`;
            ctx.textBaseline = 'middle';
            ctx.fillText(opts.title, titleX, opts.text ? 35 : 50);

            // Description
            if (opts.text) {
                ctx.fillStyle = '#9D174D';
                ctx.font = `14px ${opts.font}, sans-serif`;
                this.wrapText(ctx, opts.text, titleX, 58, 250, 16);
            }
        },

        'nature-green': function(ctx, template, opts) {
            // Forest gradient
            const gradient = ctx.createLinearGradient(0, 0, 0, 100);
            gradient.addColorStop(0, '#166534');
            gradient.addColorStop(1, '#14532D');
            ctx.fillStyle = gradient;
            this.roundRect(ctx, 0, 0, 320, 100, 8);
            ctx.fill();

            // Leaf pattern overlay
            ctx.fillStyle = 'rgba(34, 197, 94, 0.1)';
            for (let i = 0; i < 5; i++) {
                ctx.beginPath();
                ctx.ellipse(60 + i * 70, 80, 30, 15, Math.PI / 4, 0, Math.PI * 2);
                ctx.fill();
            }

            // Left accent
            ctx.fillStyle = template.accentColor;
            this.roundRect(ctx, 0, 0, 5, 100, [8, 0, 0, 8]);
            ctx.fill();

            // Icon
            if (opts.icon !== 'none' && this.icons[opts.icon]) {
                this.icons[opts.icon](ctx, 20, 30, 24, template.secondaryColor);
            }

            // Title
            const titleX = opts.icon !== 'none' ? 56 : 20;
            ctx.fillStyle = template.primaryColor;
            ctx.font = `bold 18px ${opts.font}, sans-serif`;
            ctx.textBaseline = 'middle';
            ctx.fillText(opts.title, titleX, opts.text ? 35 : 50);

            // Description
            if (opts.text) {
                ctx.fillStyle = template.secondaryColor;
                ctx.font = `14px ${opts.font}, sans-serif`;
                this.wrapText(ctx, opts.text, titleX, 58, 250, 16);
            }
        },

        'retro-arcade': function(ctx, template, opts) {
            // Pixel-perfect black background
            ctx.fillStyle = '#1A1A1A';
            ctx.fillRect(0, 0, 320, 100);

            // Pixel border
            ctx.fillStyle = template.accentColor;
            // Top and bottom
            for (let x = 0; x < 320; x += 8) {
                ctx.fillRect(x, 0, 6, 6);
                ctx.fillRect(x, 94, 6, 6);
            }
            // Left and right
            for (let y = 0; y < 100; y += 8) {
                ctx.fillRect(0, y, 6, 6);
                ctx.fillRect(314, y, 6, 6);
            }

            // Inner gradient
            const gradient = ctx.createLinearGradient(0, 0, 320, 0);
            gradient.addColorStop(0, 'rgba(251, 191, 36, 0.1)');
            gradient.addColorStop(0.5, 'rgba(249, 115, 22, 0.15)');
            gradient.addColorStop(1, 'rgba(251, 191, 36, 0.1)');
            ctx.fillStyle = gradient;
            ctx.fillRect(8, 8, 304, 84);

            // Icon (pixelated style)
            if (opts.icon !== 'none' && this.icons[opts.icon]) {
                ctx.imageSmoothingEnabled = false;
                this.icons[opts.icon](ctx, 20, 32, 24, template.secondaryColor);
            }

            // Title (retro font)
            const titleX = opts.icon !== 'none' ? 56 : 20;
            ctx.fillStyle = template.primaryColor;
            ctx.font = `10px "Press Start 2P", monospace`;
            ctx.textBaseline = 'middle';
            const title = opts.title.substring(0, 12).toUpperCase();
            ctx.fillText(title, titleX, opts.text ? 35 : 50);

            // Description
            if (opts.text) {
                ctx.fillStyle = template.secondaryColor;
                ctx.font = `8px "Press Start 2P", monospace`;
                const shortText = opts.text.substring(0, 30);
                ctx.fillText(shortText, titleX, 60);
            }
        },

        'pro-clean': function(ctx, template, opts) {
            // Clean blue gradient
            const gradient = ctx.createLinearGradient(0, 0, 320, 100);
            gradient.addColorStop(0, '#1E40AF');
            gradient.addColorStop(1, '#1E3A8A');
            ctx.fillStyle = gradient;
            this.roundRect(ctx, 0, 0, 320, 100, 6);
            ctx.fill();

            // Subtle pattern
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
            ctx.lineWidth = 1;
            for (let i = -100; i < 420; i += 20) {
                ctx.beginPath();
                ctx.moveTo(i, 0);
                ctx.lineTo(i + 100, 100);
                ctx.stroke();
            }

            // Accent bar
            ctx.fillStyle = template.accentColor;
            ctx.fillRect(0, 90, 320, 10);

            // Icon
            if (opts.icon !== 'none' && this.icons[opts.icon]) {
                this.icons[opts.icon](ctx, 20, 25, 24, 'rgba(255,255,255,0.9)');
            }

            // Title
            const titleX = opts.icon !== 'none' ? 56 : 20;
            ctx.fillStyle = template.primaryColor;
            ctx.font = `600 18px ${opts.font}, sans-serif`;
            ctx.textBaseline = 'middle';
            ctx.fillText(opts.title, titleX, opts.text ? 32 : 42);

            // Description
            if (opts.text) {
                ctx.fillStyle = template.secondaryColor;
                ctx.font = `14px ${opts.font}, sans-serif`;
                this.wrapText(ctx, opts.text, titleX, 54, 250, 16);
            }
        },

        'fire-red': function(ctx, template, opts) {
            // Fiery gradient
            const gradient = ctx.createLinearGradient(0, 100, 0, 0);
            gradient.addColorStop(0, '#7F1D1D');
            gradient.addColorStop(0.5, '#991B1B');
            gradient.addColorStop(1, '#450A0A');
            ctx.fillStyle = gradient;
            this.roundRect(ctx, 0, 0, 320, 100, 8);
            ctx.fill();

            // Flame effect
            const flameGradient = ctx.createLinearGradient(0, 100, 0, 0);
            flameGradient.addColorStop(0, 'rgba(249, 115, 22, 0.4)');
            flameGradient.addColorStop(0.3, 'rgba(239, 68, 68, 0.2)');
            flameGradient.addColorStop(1, 'rgba(239, 68, 68, 0)');
            ctx.fillStyle = flameGradient;
            ctx.fillRect(0, 0, 320, 100);

            // Ember particles
            ctx.fillStyle = 'rgba(251, 191, 36, 0.3)';
            for (let i = 0; i < 8; i++) {
                const x = 30 + i * 40;
                const y = 70 + Math.sin(i) * 20;
                ctx.beginPath();
                ctx.arc(x, y, 2 + Math.random() * 2, 0, Math.PI * 2);
                ctx.fill();
            }

            // Icon
            if (opts.icon !== 'none' && this.icons[opts.icon]) {
                this.icons[opts.icon](ctx, 20, 30, 24, template.secondaryColor);
            }

            // Title
            const titleX = opts.icon !== 'none' ? 56 : 20;
            ctx.fillStyle = template.primaryColor;
            ctx.font = `bold 18px ${opts.font}, sans-serif`;
            ctx.textBaseline = 'middle';
            ctx.fillText(opts.title, titleX, opts.text ? 35 : 50);

            // Description
            if (opts.text) {
                ctx.fillStyle = template.secondaryColor;
                ctx.font = `14px ${opts.font}, sans-serif`;
                this.wrapText(ctx, opts.text, titleX, 58, 250, 16);
            }
        },

        'ocean-blue': function(ctx, template, opts) {
            // Ocean gradient
            const gradient = ctx.createLinearGradient(0, 0, 320, 100);
            gradient.addColorStop(0, '#0C4A6E');
            gradient.addColorStop(1, '#075985');
            ctx.fillStyle = gradient;
            this.roundRect(ctx, 0, 0, 320, 100, 12);
            ctx.fill();

            // Wave effect
            ctx.fillStyle = 'rgba(6, 182, 212, 0.15)';
            ctx.beginPath();
            ctx.moveTo(0, 60);
            for (let x = 0; x <= 320; x += 20) {
                ctx.quadraticCurveTo(x + 10, 50, x + 20, 60);
            }
            ctx.lineTo(320, 100);
            ctx.lineTo(0, 100);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = 'rgba(6, 182, 212, 0.1)';
            ctx.beginPath();
            ctx.moveTo(0, 70);
            for (let x = 0; x <= 320; x += 30) {
                ctx.quadraticCurveTo(x + 15, 60, x + 30, 70);
            }
            ctx.lineTo(320, 100);
            ctx.lineTo(0, 100);
            ctx.closePath();
            ctx.fill();

            // Icon
            if (opts.icon !== 'none' && this.icons[opts.icon]) {
                this.icons[opts.icon](ctx, 20, 28, 24, template.secondaryColor);
            }

            // Title
            const titleX = opts.icon !== 'none' ? 56 : 20;
            ctx.fillStyle = template.primaryColor;
            ctx.font = `bold 18px ${opts.font}, sans-serif`;
            ctx.textBaseline = 'middle';
            ctx.fillText(opts.title, titleX, opts.text ? 33 : 45);

            // Description
            if (opts.text) {
                ctx.fillStyle = template.secondaryColor;
                ctx.font = `14px ${opts.font}, sans-serif`;
                this.wrapText(ctx, opts.text, titleX, 56, 250, 16);
            }
        },

        'purple-galaxy': function(ctx, template, opts) {
            // Space gradient
            const gradient = ctx.createRadialGradient(160, 50, 0, 160, 50, 200);
            gradient.addColorStop(0, '#4C1D95');
            gradient.addColorStop(1, '#1E1033');
            ctx.fillStyle = gradient;
            this.roundRect(ctx, 0, 0, 320, 100, 8);
            ctx.fill();

            // Stars
            ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
            const starPositions = [
                [30, 20], [80, 15], [150, 25], [200, 12], [260, 22], [290, 18],
                [45, 75], [120, 80], [180, 85], [240, 78], [300, 82]
            ];
            starPositions.forEach(([x, y]) => {
                ctx.beginPath();
                ctx.arc(x, y, 1 + Math.random(), 0, Math.PI * 2);
                ctx.fill();
            });

            // Nebula effect
            const nebulaGradient = ctx.createRadialGradient(250, 30, 0, 250, 30, 80);
            nebulaGradient.addColorStop(0, 'rgba(124, 58, 237, 0.3)');
            nebulaGradient.addColorStop(1, 'rgba(124, 58, 237, 0)');
            ctx.fillStyle = nebulaGradient;
            ctx.fillRect(0, 0, 320, 100);

            // Icon
            if (opts.icon !== 'none' && this.icons[opts.icon]) {
                this.icons[opts.icon](ctx, 20, 30, 24, template.secondaryColor);
            }

            // Title with glow
            const titleX = opts.icon !== 'none' ? 56 : 20;
            ctx.shadowColor = 'rgba(167, 139, 250, 0.5)';
            ctx.shadowBlur = 10;
            ctx.fillStyle = template.primaryColor;
            ctx.font = `bold 18px ${opts.font}, sans-serif`;
            ctx.textBaseline = 'middle';
            ctx.fillText(opts.title, titleX, opts.text ? 35 : 50);
            ctx.shadowBlur = 0;

            // Description
            if (opts.text) {
                ctx.fillStyle = template.secondaryColor;
                ctx.font = `14px ${opts.font}, sans-serif`;
                this.wrapText(ctx, opts.text, titleX, 58, 250, 16);
            }
        }
    },

    // Helper: Draw rounded rectangle
    roundRect(ctx, x, y, width, height, radius) {
        if (typeof radius === 'number') {
            radius = [radius, radius, radius, radius];
        }
        ctx.beginPath();
        ctx.moveTo(x + radius[0], y);
        ctx.lineTo(x + width - radius[1], y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius[1]);
        ctx.lineTo(x + width, y + height - radius[2]);
        ctx.quadraticCurveTo(x + width, y + height, x + width - radius[2], y + height);
        ctx.lineTo(x + radius[3], y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + height - radius[3]);
        ctx.lineTo(x, y + radius[0]);
        ctx.quadraticCurveTo(x, y, x + radius[0], y);
        ctx.closePath();
    },

    // Helper: Wrap text
    wrapText(ctx, text, x, y, maxWidth, lineHeight) {
        const words = text.split(' ');
        let line = '';
        let lineCount = 0;
        const maxLines = 2;

        for (let i = 0; i < words.length; i++) {
            const testLine = line + words[i] + ' ';
            const metrics = ctx.measureText(testLine);
            if (metrics.width > maxWidth && i > 0) {
                ctx.fillText(line.trim(), x, y + lineCount * lineHeight);
                line = words[i] + ' ';
                lineCount++;
                if (lineCount >= maxLines) break;
            } else {
                line = testLine;
            }
        }
        if (lineCount < maxLines) {
            ctx.fillText(line.trim(), x, y + lineCount * lineHeight);
        }
    }
};

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PanelTemplates;
}
