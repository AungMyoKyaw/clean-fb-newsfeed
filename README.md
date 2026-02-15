<div align="center">
  <h1 align="center">Clean Facebook Newsfeed</h1>
  <img src="release/clean-fb-newsfeed.icon.png" align="center" width="200">
  <br>
  <p><strong>A userscript to declutter your Facebook experience</strong></p>
</div>

---

## Overview

Clean Facebook Newsfeed is a browser userscript designed for users who want to:

- Stay logged into Facebook without the distraction of the newsfeed
- Avoid viewing posts from others
- Focus on their own content only
- Use Safari as their primary browser

## Features

- Hides the Facebook newsfeed
- Hides Stories section
- Hides Messenger panel (keeps icon visible but transparent)
- Hides Video Chat Rooms
- Hides the Create Post section
- Displays a placeholder for error states

## Installation

### Prerequisites

1. Install a userscript manager extension for your browser:

   | Browser | Extension |
   |---------|-----------|
   | Safari | [Userscripts](https://apps.apple.com/us/app/userscripts/id1463298887) |
   | Chrome | [Tampermonkey](https://www.tampermonkey.net/) |
   | Firefox | [Tampermonkey](https://www.tampermonkey.net/) |
   | Edge | [Tampermonkey](https://www.tampermonkey.net/) |

### Install the Script

Click the link below to install the userscript:

[Install Clean Facebook Newsfeed](https://raw.githubusercontent.com/AungMyoKyaw/clean-fb-newsfeed/master/release/clean-fb-newsfeed.user.js)

## Development

### Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn

### Setup

```bash
cd webpack
npm install
```

### Build

```bash
npm run build
```

The built userscript will be output to `webpack/dist/clean-fb-newsfeed.user.js`.

### Project Structure

```
clean-fb-newsfeed/
  webpack/
    src/
      clean-fb-newsfeed.js  # Main source code
    webpack.config.js       # Webpack configuration
    package.json            # Dependencies
  release/
    clean-fb-newsfeed.user.js  # Production userscript
    clean-fb-newsfeed.meta.js  # Userscript metadata
    clean-fb-newsfeed.icon.png # Script icon
  legacy/
    clean-fb-newsfeed.js    # Legacy version (no build step)
```

## How It Works

The script uses a `MutationObserver` to watch for DOM changes on Facebook and applies hiding rules to specific elements:

- `div[role=feed]` - Main newsfeed
- `div[aria-label=Stories]` - Stories section
- `div[aria-label=Messenger]` - Messenger panel
- `div[aria-label='video chats that people can join']` - Video chat rooms
- `div[aria-label='Create a post']` - Post creation area

## Screenshot

<img src="./assets/clean-newsfeed.png" align="center" alt="Clean newsfeed demo">

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see the [LICENSE](LICENSE) file for details.

## Author

[Aung Myo Kyaw](https://github.com/AungMyoKyaw)
