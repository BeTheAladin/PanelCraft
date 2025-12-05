# PanelCraft

> Professional Twitch panels in 2 minutes - $7

PanelCraft is a web-based tool that lets streamers create beautiful, professional Twitch panels without design skills. Choose a template, customize your text, and download — all for just $7.

## Features

- **10 Premium Templates** - From Neon Gaming to Minimal Dark
- **Real-Time Preview** - See your panels as you create them
- **Instant Download** - Get your .zip file immediately after purchase
- **Twitch-Ready** - Perfect 320x100px specs, transparent background
- **No Design Skills Needed** - Simple interface, professional results

## Templates

| Template | Style |
|----------|-------|
| Minimal Dark | Clean black & white |
| Neon Gaming | Purple & pink neon glow |
| Cyberpunk | Electric blue & red |
| Kawaii Cute | Pink & pastel vibes |
| Nature Green | Forest & organic tones |
| Retro Arcade | 8-bit pixel art style |
| Pro Clean | Corporate blue |
| Fire Red | Hot red & orange flames |
| Ocean Blue | Cool blue gradient |
| Purple Galaxy | Space & cosmic vibes |

## Project Structure

```
/PanelCraft
├── index.html              # Landing page
├── /app
│   ├── builder.html        # Panel editor (3-step workflow)
│   └── download.html       # Post-purchase download page
├── /css
│   ├── styles.css          # Main styles
│   └── builder.css         # Builder-specific styles
├── /js
│   ├── main.js             # Landing page logic
│   ├── builder.js          # Builder UI logic
│   ├── templates.js        # 10 Canvas templates
│   └── canvas-generator.js # PNG & ZIP generation
├── /config
│   └── config.js           # Stripe configuration
└── /assets
    └── /icons              # SVG icons (optional)
```

## Quick Start

```bash
# Clone the repo
git clone https://github.com/BeTheAladin/PanelCraft.git

# Open in browser
open index.html

# Or serve locally
npx serve .

# Deploy to Vercel
vercel deploy
```

## Tech Stack

- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Panel Generation**: Canvas API
- **ZIP Creation**: JSZip
- **Payments**: Stripe Checkout
- **Hosting**: Vercel / Netlify

## How It Works

1. **Choose Template** - Pick from 10 professionally designed styles
2. **Customize** - Add your titles, text, and pick colors
3. **Download** - Pay $7 and get your panels as a ZIP file

## Configuration

### Stripe Setup

Edit `config/config.js` with your Stripe keys:

```javascript
stripe: {
    publicKey: 'pk_live_YOUR_KEY',
    priceId: 'price_YOUR_PRICE_ID',
}
```

### Deployment

```bash
# Vercel
vercel deploy --prod

# Netlify
netlify deploy --prod
```

## Roadmap

- [x] MVP with 10 templates
- [x] Real-time Canvas preview
- [x] ZIP download
- [x] Responsive design
- [ ] Custom font uploads
- [ ] Animated panels (GIF)
- [ ] Bulk discount (3 sets for $15)
- [ ] Integration with StreamKit bundle

## Pricing

**$7 per panel set** - Includes up to 10 customized panels

Compare: Custom panels on Fiverr cost $25-50+

## Part of StreamKit

PanelCraft is part of the StreamKit ecosystem:

- **ChatSpark** - Chat engagement bot
- **PanelCraft** - Panel generator (you are here)
- **EmoteLab** - Emote creator (coming soon)
- **ClipWorks** - Clip generator (coming soon)

## License

MIT

---

Made by Aladin
