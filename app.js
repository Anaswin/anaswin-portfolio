/* ==========================================================================
   INTERACTIVE LOGIC: K Anaswin Raj Portfolio
   ========================================================================== */

// Web3Forms Access Key (Get a free key from https://web3forms.com/ to activate the contact form)
const WEB3FORMS_ACCESS_KEY = "YOUR_ACCESS_KEY_HERE";

// HTML Escaping Utility to prevent XSS
function escapeHTML(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/[&<>"']/g, (match) => {
    const escapeMap = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return escapeMap[match];
  });
}

document.addEventListener('DOMContentLoaded', () => {
  
  // Theme Helper
  function setTheme(themeName) {
    document.body.classList.remove(
      'matrix-theme', 
      'cyberpunk-theme', 
      'amber-theme',
      'synthwave-theme',
      'blizzard-theme',
      'crimson-theme',
      'solarized-light-theme',
      'space-theme',
      'forest-theme',
      'gameboy-theme',
      'cafe-theme'
    );
    if (themeName !== 'default') {
      document.body.classList.add(`${themeName}-theme`);
    }
  }

  // ==========================================================================
  // NAVIGATION: Active link highlights & Smooth Scroll
  // ==========================================================================
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Hamburger Menu Drawer Logic
  const navToggle = document.getElementById('nav-toggle');
  const navLinksContainer = document.getElementById('nav-links');
  
  if (navToggle && navLinksContainer) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !expanded);
      navLinksContainer.classList.toggle('open');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (navLinksContainer.classList.contains('open') && !navLinksContainer.contains(e.target) && e.target !== navToggle) {
        navToggle.setAttribute('aria-expanded', 'false');
        navLinksContainer.classList.remove('open');
      }
    });

    // Close menu when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navLinksContainer.classList.remove('open');
      });
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinksContainer.classList.contains('open')) {
        navToggle.setAttribute('aria-expanded', 'false');
        navLinksContainer.classList.remove('open');
        navToggle.focus();
      }
    });
  }
  
  const observerOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px', // Trigger when section occupies the middle of viewport
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // ==========================================================================
  // TERMINAL EMULATOR LOGIC
  // ==========================================================================
  const terminalBody = document.getElementById('terminal-body');
  const terminalInput = document.getElementById('terminal-input');
  
  // Click anywhere on terminal card to focus input
  document.querySelector('.terminal-card').addEventListener('click', () => {
    terminalInput.focus();
  });

  const commandHistory = [];
  let historyIndex = -1;

  const commands = {
    help: () => `
<div class="terminal-help">
  <div class="terminal-help-group">
    <strong class="terminal-help-title">Portfolio</strong>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">about</span><span>Professional summary</span></div>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">contact</span><span>Contact and social links</span></div>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">github</span><span>GitHub profile</span></div>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">projects</span><span>Featured projects</span></div>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">resume</span><span>Download resume</span></div>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">skills</span><span>Technical stack</span></div>
  </div>
  <div class="terminal-help-group">
    <strong class="terminal-help-title">Terminal</strong>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">clear</span><span>Clear the screen</span></div>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">help</span><span>Show this command list</span></div>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">history</span><span>Show command history</span></div>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">neofetch</span><span>Show system details</span></div>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">secret</span><span>Discover a system secret</span></div>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">timeline</span><span>View the project timeline</span></div>
  </div>
  <div class="terminal-help-group">
    <strong class="terminal-help-title">Tools &amp; Games</strong>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">game</span><span>Play retro Snake</span></div>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">joke</span><span>Get a developer joke</span></div>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">snake</span><span>Play retro Snake</span></div>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">speed</span><span>Set animation speed</span></div>
    <div class="terminal-help-detail">Use <span class="terminal-help-example">speed fast</span>, <span class="terminal-help-example">speed slow</span>, <span class="terminal-help-example">speed normal</span>, or <span class="terminal-help-example">speed &lt;5-500&gt;</span>.</div>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">theme</span><span>Switch the page theme</span></div>
  </div>
  <div class="terminal-help-group">
    <strong class="terminal-help-title">Music</strong>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">music</span><span>Show radio controls</span></div>
    <div class="terminal-help-detail">Try <span class="terminal-help-example">music play</span>, <span class="terminal-help-example">music pause</span>, <span class="terminal-help-example">music stop</span>, <span class="terminal-help-example">music next</span>, or <span class="terminal-help-example">music prev</span>.</div>
    <div class="terminal-help-detail">Set volume with <span class="terminal-help-example">music vol &lt;0-100&gt;</span>.</div>
    <div class="terminal-help-command"><span class="code-hl command-shortcut" tabindex="0" role="button">radio</span><span>Radio controls alias</span></div>
  </div>
  <div class="terminal-help-note">Click a command to run it. Type <span class="terminal-help-example">sudo hack</span> for a harmless terminal easter egg.</div>
</div>
    `,
    about: () => `
<strong>K Anaswin Raj</strong> - Final-year MCA student.
Core Focus: Software development, automated backends, & developer utilities.
Philosophy: "Prefer building practical scripts over typing endless boilerplate."
    `,
    skills: () => `
<strong>Technical Stack:</strong>
  - <strong>Languages:</strong> Python, Java, JavaScript, MySQL, HTML/CSS
  - <strong>Frameworks:</strong> Django REST, React, Flask, FastAPI
  - <strong>APIs/Tools:</strong> Leaflet, OSRM, Open-Meteo, SQLAlchemy, Pytest
    `,
    projects: () => `
<strong>Featured Projects:</strong>
  1. <strong>Spotter Trip Planner</strong> (Weather-Aware Truck Routing)
     - 3-route OSRM comparison, Open-Meteo checkpoint ETA risk scoring, React + Django REST.
  2. <strong>Cloud File Storage</strong> (Flask / Python API)
     - SHA256 deduplication, file versioning, time-limited share links & soft-delete trash.
  3. <strong>Smart Street Light Web Dashboard</strong> (IoT Django/React App)
     - Manage sensor nodes, time-series power consumption metrics.
    `,
    resume: () => {
      setTimeout(() => {
        const link = document.createElement('a');
        link.href = 'resume.pdf';
        link.download = 'K_Anaswin_Raj_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }, 1200);
      return `
<strong>[GET] /assets/resume.pdf...</strong>
  <span class="text-muted">File Size: 1.2 MB | MIME-Type: application/pdf</span>
  <span class="text-success">✔ Handshake verified. Fetching payload...</span>
  <span class="code-hl">Initializing secure download. Please check your downloads folder.</span>
      `;
    },
    joke: () => {
      const jokes = [
        "Why do programmers wear glasses? Because they can't C#.",
        "There are 10 types of people in this world: Those who understand binary, and those who don't.",
        "How many programmers does it take to change a light bulb? None, that's a hardware problem.",
        "A SQL query goes into a bar, walks up to two tables and asks: 'Can I join you?'",
        "Why did the database administrator leave his wife? She had one-to-many relationships.",
        "['hip', 'hip'] (hip hip array!)",
        "Why do programmers prefer dark mode? Because light attracts bugs.",
        "To understand what recursion is, you must first understand recursion.",
        "An optimist says: 'The glass is half full.' A pessimist says: 'The glass is half empty.' A programmer says: 'The glass is twice as large as it needs to be.'",
        "What's the object-oriented way to become wealthy? Inheritance.",
        "What do you call a programmer from Finland? Nerdic.",
        "A programmer's spouse asks: 'Go to the store and buy a loaf of bread. If they have eggs, get a dozen.' The programmer returns with 12 loaves of bread.",
        "What is the best thing about UDP? I'd tell you a joke, but you might not get it.",
        "What is a database administrator's favorite song? 'No SQL, No Cry'.",
        "Debugging is like being the detective in a crime movie where you are also the murderer.",
        "There are two hard things in computer science: cache invalidation, naming things, and off-by-one errors."
      ];
      const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
      return `<span class="text-success">${randomJoke}</span>`;
    },
    secret: () => `
<span class="text-gradient"><strong>*** CLASSIFIED: ACCESS GRANTED ***</strong></span>
Anaswin's Secret Specs:
- Coffee consumed per lines of code: 1.2 cups/100 LOC.
- Favorite text editor: JetBrains / VS Code (obviously).
- Superpower: Automating Excel sheets into Web dashboards.
- Hidden Talent: Solving 3x3 Rubik's cube in under 40 seconds.
    `,
    theme: () => `
<strong class="terminal-theme-heading">Select a theme <span>(click a number or type it)</span></strong>
<div class="terminal-theme-list">
  <div class="terminal-theme-option"><span class="terminal-theme-number command-shortcut" tabindex="0" role="button">1</span><span class="terminal-theme-name">Slate Dark</span><span class="terminal-theme-description">Original</span></div>
  <div class="terminal-theme-option"><span class="terminal-theme-number command-shortcut" tabindex="0" role="button">2</span><span class="terminal-theme-name">Matrix Digital Rain</span><span class="terminal-theme-description">Green</span></div>
  <div class="terminal-theme-option"><span class="terminal-theme-number command-shortcut" tabindex="0" role="button">3</span><span class="terminal-theme-name">Cyberpunk Neon</span><span class="terminal-theme-description">Pink and cyan</span></div>
  <div class="terminal-theme-option"><span class="terminal-theme-number command-shortcut" tabindex="0" role="button">4</span><span class="terminal-theme-name">Retro Monochrome</span><span class="terminal-theme-description">Orange CRT</span></div>
  <div class="terminal-theme-option"><span class="terminal-theme-number command-shortcut" tabindex="0" role="button">5</span><span class="terminal-theme-name">Synthwave Sunset</span><span class="terminal-theme-description">Sunset gradients</span></div>
  <div class="terminal-theme-option"><span class="terminal-theme-number command-shortcut" tabindex="0" role="button">6</span><span class="terminal-theme-name">Digital Blizzard</span><span class="terminal-theme-description">Snow cascade</span></div>
  <div class="terminal-theme-option"><span class="terminal-theme-number command-shortcut" tabindex="0" role="button">7</span><span class="terminal-theme-name">Crimson Red Alert</span><span class="terminal-theme-description">Crimson grid</span></div>
  <div class="terminal-theme-option"><span class="terminal-theme-number command-shortcut" tabindex="0" role="button">8</span><span class="terminal-theme-name">Solarized Light</span><span class="terminal-theme-description">Cream high contrast</span></div>
  <div class="terminal-theme-option"><span class="terminal-theme-number command-shortcut" tabindex="0" role="button">9</span><span class="terminal-theme-name">Hyperspace Warp</span><span class="terminal-theme-description">3D starfield</span></div>
  <div class="terminal-theme-option"><span class="terminal-theme-number command-shortcut" tabindex="0" role="button">10</span><span class="terminal-theme-name">Zen Forest</span><span class="terminal-theme-description">Serif and leaf drift</span></div>
  <div class="terminal-theme-option"><span class="terminal-theme-number command-shortcut" tabindex="0" role="button">11</span><span class="terminal-theme-name">8-Bit LCD</span><span class="terminal-theme-description">Gameboy green-yellow</span></div>
  <div class="terminal-theme-option"><span class="terminal-theme-number command-shortcut" tabindex="0" role="button">12</span><span class="terminal-theme-name">Cozy Cafe</span><span class="terminal-theme-description">Espresso and steam</span></div>
</div>
    `,
    'theme default': () => {
      setTheme('default');
      return '<span class="text-success">[SYSTEM] Global theme reset to Slate Dark.</span>';
    },
    'theme 1': () => commands['theme default'](),
    'theme matrix': () => {
      setTheme('matrix');
      return '<span class="text-success">[SYSTEM] Matrix Digital Rain Overlay Override Initiated. Theme set to MATRIX GREEN.</span>';
    },
    'theme 2': () => commands['theme matrix'](),
    'theme cyberpunk': () => {
      setTheme('cyberpunk');
      return '<span style="color:#ff0055; font-weight:bold;">[SYSTEM] Cyberpunk Neon Mode Engaged. Theme set to NEON MAGENTA/CYAN.</span>';
    },
    'theme 3': () => commands['theme cyberpunk'](),
    'theme amber': () => {
      setTheme('amber');
      return '<span style="color:#ffaa00; font-weight:bold;">[SYSTEM] Fallout Retro Pip-Boy Console Activated. Theme set to AMBER MONOCHROME.</span>';
    },
    'theme 4': () => commands['theme amber'](),
    'theme retro': () => commands['theme amber'](),
    'theme synthwave': () => {
      setTheme('synthwave');
      return '<span style="color:#ff007f; font-weight:bold;">[SYSTEM] Synthwave Sunset Grid Overlay Enabled. Theme set to SUNSET GRADIENT.</span>';
    },
    'theme 5': () => commands['theme synthwave'](),
    'theme blizzard': () => {
      setTheme('blizzard');
      return '<span style="color:#38bdf8; font-weight:bold;">[SYSTEM] Digital Blizzard Cascade Initiated. Theme set to FROSTY WHITE/BLUE.</span>';
    },
    'theme 6': () => commands['theme blizzard'](),
    'theme crimson': () => {
      setTheme('crimson');
      return '<span style="color:#ff2a2a; font-weight:bold;">[SYSTEM] CRITICAL: System Security Breach. Theme set to CRIMSON RED ALERT.</span>';
    },
    'theme 7': () => commands['theme crimson'](),
    'theme solarized': () => {
      setTheme('solarized-light');
      return '<span style="color:#073642; font-weight:bold;">[SYSTEM] Solarized Light Reading Contrast Applied. Theme set to SOLARIZED LIGHT.</span>';
    },
    'theme solarized-light': () => commands['theme solarized'](),
    'theme light': () => commands['theme solarized'](),
    'theme 8': () => commands['theme solarized'](),
    'theme space': () => {
      setTheme('space');
      return '<span style="color:#a855f7; font-weight:bold;">[SYSTEM] Warp Drive Activated. Entering Hyperspace at Warp 9. Theme set to SPACE WARP.</span>';
    },
    'theme 9': () => commands['theme space'](),
    'theme forest': () => {
      setTheme('forest');
      return '<span style="color:#22c55e; font-weight:bold;">[SYSTEM] Zen Forest mode engaged. Tranquility settings applied. Theme set to FOREST SERIF.</span>';
    },
    'theme 10': () => commands['theme forest'](),
    'theme gameboy': () => {
      setTheme('gameboy');
      return '<span style="color:#0f380f; font-weight:bold;">[SYSTEM] LCD Screen Boot Rom Loaded. Theme set to 8-BIT GAMEBOY.</span>';
    },
    'theme 11': () => commands['theme gameboy'](),
    'theme cafe': () => {
      setTheme('cafe');
      return '<span style="color:#dbc1ac; font-weight:bold;">[SYSTEM] Espresso machines preheated. Cozy background music enabled. Theme set to COZY CAFE.</span>';
    },
    'theme cozy': () => commands['theme cafe'](),
    'theme 12': () => commands['theme cafe'](),

    // Direct number mapping for quick selection
    '1': () => commands['theme default'](),
    '2': () => commands['theme matrix'](),
    '3': () => commands['theme cyberpunk'](),
    '4': () => commands['theme amber'](),
    '5': () => commands['theme synthwave'](),
    '6': () => commands['theme blizzard'](),
    '7': () => commands['theme crimson'](),
    '8': () => commands['theme solarized'](),
    '9': () => commands['theme space'](),
    '10': () => commands['theme forest'](),
    '11': () => commands['theme gameboy'](),
    '12': () => commands['theme cafe'](),

    // Legacy/direct fallback commands
    matrix: () => commands['theme matrix'](),
    cyberpunk: () => commands['theme cyberpunk'](),
    amber: () => commands['theme amber'](),
    retro: () => commands['theme amber'](),
    synthwave: () => commands['theme synthwave'](),
    blizzard: () => commands['theme blizzard'](),
    crimson: () => commands['theme crimson'](),
    solarized: () => commands['theme solarized'](),
    light: () => commands['theme solarized'](),
    space: () => commands['theme space'](),
    forest: () => commands['theme forest'](),
    gameboy: () => commands['theme gameboy'](),
    cafe: () => commands['theme cafe'](),
    cozy: () => commands['theme cafe'](),
    history: () => {
      if (commandHistory.length === 0) return '<span class="text-muted">No commands in session history.</span>';
      return commandHistory
        .map((cmd, idx) => `  ${idx + 1}  <span class="code-hl command-shortcut" tabindex="0" role="button">${escapeHTML(cmd)}</span>`)
        .join('<br>');
    },
    timeline: () => `
<span class="text-gradient"><strong>--- ANASWIN'S SYSTEM LOGS (GIT GRAPH) ---</strong></span><br>
<span style="color:#ff5f56; font-weight:bold;">*</span>  <span style="color:var(--accent-teal); font-weight:bold;">[main]</span> <span class="text-success">MCA-2026: Master of Computer Applications (Final Year)</span>
<span style="color:#ff5f56; font-weight:bold;">|</span>  <span class="text-secondary">Core specs: Python automation scripts, React dashboards, async APIs.</span>
<span style="color:#ff5f56; font-weight:bold;">|</span>
<span style="color:#ff5f56; font-weight:bold;">*</span>  <span style="color:var(--accent-violet); font-weight:bold;">[feature/routing]</span> <span class="text-success">2026: Spotter Trip Planner weather-aware routing built</span>
<span style="color:#ff5f56; font-weight:bold;">|</span>  <span class="text-secondary">Compared 3 OSRM truck routes with Open-Meteo wind, rain, and snow risk scoring.</span>
<span style="color:#ff5f56; font-weight:bold;">|</span>
<span style="color:#ff5f56; font-weight:bold;">*</span>  <span style="color:var(--accent-violet); font-weight:bold;">[feature/iot]</span> <span class="text-success">2024: Street Light Web dashboard dashboard deployed</span>
<span style="color:#ff5f56; font-weight:bold;">|</span>  <span class="text-secondary">Linked React time-series graphics, Django REST controllers, sensor relays.</span>
<span style="color:#ff5f56; font-weight:bold;">|</span>
<span style="color:#ff5f56; font-weight:bold;">*</span>  <span style="color:var(--accent-teal); font-weight:bold;">[main]</span> <span class="text-success">GRAD-2024: Completed Bachelor of Computer Applications (BCA)</span>
<span style="color:var(--text-muted); font-weight:bold;">&nbsp;  Focused on SQL optimization, core Java, and database schemas.</span>
    `,
    contact: () => `
<strong>Connect with Anaswin:</strong>
  - Email: <a href="mailto:anaswinot@gmail.com" style="color: var(--accent-teal);">anaswinot@gmail.com</a>
  - LinkedIn: <a href="https://www.linkedin.com/in/anaswin-raj" target="_blank" rel="noopener noreferrer" style="color: var(--accent-teal);">linkedin.com/in/anaswin-raj</a>
  - GitHub: <a href="https://github.com/Anaswin" target="_blank" rel="noopener noreferrer" style="color: var(--accent-teal);">github.com/Anaswin</a>
    `,
    github: () => {
      setTimeout(() => {
        window.open('https://github.com/Anaswin', '_blank', 'noopener,noreferrer');
      }, 500);
      return "Opening github.com/Anaswin in a new tab...";
    },
    neofetch: () => {
      const ua = navigator.userAgent;
      let os = 'Unknown OS';
      let browser = 'Unknown Browser';
      if (ua.indexOf('Win') !== -1) os = 'Windows';
      else if (ua.indexOf('Mac') !== -1) os = 'macOS';
      else if (ua.indexOf('Linux') !== -1) os = 'Linux';
      else if (ua.indexOf('Android') !== -1) os = 'Android';
      else if (ua.indexOf('like Mac') !== -1) os = 'iOS';

      if (ua.indexOf('Chrome') !== -1 && ua.indexOf('Edge') === -1) browser = 'Chrome';
      else if (ua.indexOf('Safari') !== -1 && ua.indexOf('Chrome') === -1) browser = 'Safari';
      else if (ua.indexOf('Firefox') !== -1) browser = 'Firefox';
      else if (ua.indexOf('Edge') !== -1) browser = 'Edge';
      else if (ua.indexOf('Opera') !== -1 || ua.indexOf('OPR') !== -1) browser = 'Opera';

      const activeThemeClass = Array.from(document.body.classList).find(c => c.endsWith('-theme')) || 'slate-dark';
      const activeThemeName = activeThemeClass.replace('-theme', '').toUpperCase();

      const screenRes = `${window.screen.width}x${window.screen.height}`;
      const uptimeStr = document.getElementById('metrics-uptime')?.textContent || '00:00:00';
      const localTimeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

      return `
<div style="display: flex; gap: 20px; font-family: var(--font-mono); font-size: 0.7rem; line-height: 1.35; margin: 8px 0;">
  <div style="color: var(--accent-teal); font-weight: bold; white-space: pre; font-family: monospace;">
    &lt;anaswin.dev&gt;
     _..--""\`\`""--.._
   .'                 '.
  /    /\`\`-._   _.-'\\   \\
 |    |   (o) | (o)  |   |
 |    |      / \\     |   |
  \\    \\_.-'\`   \`'-._/   /
   '.                 .'
     \`'--.._____..--'\`
  </div>
  <div>
    <span style="color: var(--accent-violet); font-weight: bold;">anaswin@dev-shell</span><br>
    --------------------<br>
    <span style="color: var(--accent-teal);">OS:</span> ${os}<br>
    <span style="color: var(--accent-teal);">Browser:</span> ${browser}<br>
    <span style="color: var(--accent-teal);">Resolution:</span> ${screenRes}<br>
    <span style="color: var(--accent-teal);">Active Theme:</span> ${activeThemeName}<br>
    <span style="color: var(--accent-teal);">Local Time:</span> ${localTimeStr}<br>
    <span style="color: var(--accent-teal);">Uptime:</span> ${uptimeStr}<br>
    <span style="color: var(--accent-teal);">Shell:</span> anaswin-sh v1.0.2<br>
    <span style="color: var(--accent-teal);">Main Stack:</span> React / Django / FastAPI<br>
    <span style="color: var(--accent-teal);">Coffee Status:</span> Fully Fueled ☕<br>
  </div>
</div>
      `;
    },
    snake: () => {
      // Defer execution slightly to let return message render first
      setTimeout(() => startSnakeGame(), 100);
      return 'Loading retro Snake game canvas...';
    },
    game: () => commands.snake(),
    clear: () => {
      terminalBody.innerHTML = '';
      return '';
    }
  };

  // Process input command
  function processCommand(cmdText) {
    const trimmed = cmdText.trim().toLowerCase();
    
    // Add input log line
    const inputLine = document.createElement('div');
    inputLine.className = 'terminal-line';
    inputLine.innerHTML = `<span class="term-prompt">guest@anaswin.dev:~$</span> <span>${escapeHTML(cmdText)}</span>`;
    terminalBody.appendChild(inputLine);

    if (trimmed) {
      commandHistory.push(cmdText);
      historyIndex = commandHistory.length;
      
      const responseLine = document.createElement('div');
      responseLine.className = 'terminal-line';

      // Parameterized command interception
      if (trimmed.startsWith('speed ') || trimmed === 'speed') {
        const arg = trimmed.substring(5).trim();
        let msg = '';
        if (arg === 'fast') {
          startMatrixLoop(20);
          msg = 'Matrix rain speed set to FAST (20ms).';
        } else if (arg === 'slow') {
          startMatrixLoop(85);
          msg = 'Matrix rain speed set to SLOW (85ms).';
        } else if (arg === 'normal' || arg === 'default' || !arg) {
          startMatrixLoop(40);
          msg = 'Matrix rain speed set to NORMAL (40ms).';
        } else {
          const num = parseInt(arg);
          if (!isNaN(num) && num >= 5 && num <= 500) {
            startMatrixLoop(num);
            msg = `Matrix rain speed set to ${num}ms per frame.`;
          } else {
            msg = 'Invalid speed. Use: <span class="code-hl">speed fast/slow/normal</span> or a value between 5 and 500.';
          }
        }
        responseLine.innerHTML = `<span class="text-success">${msg}</span>`;
        terminalBody.appendChild(responseLine);
      } else if (trimmed.startsWith('music ') || trimmed === 'music' || trimmed.startsWith('radio ') || trimmed === 'radio') {
        const parts = trimmed.split(' ');
        const action = parts[1] ? parts[1].trim() : '';
        let msg = '';
        if (action === 'play') {
          if (!synthPlaying) {
            togglePlay();
            msg = 'Lofi radio synth stream started.';
          } else {
            msg = 'Lofi radio synth is already playing.';
          }
        } else if (action === 'pause') {
          if (synthPlaying) {
            togglePlay();
            msg = 'Lofi radio synth stream paused.';
          } else {
            msg = 'Lofi radio synth is already paused.';
          }
        } else if (action === 'stop') {
          stopSynthLoop();
          updateRadioUI();
          msg = 'Lofi radio synth stream stopped.';
        } else if (action === 'next') {
          nextTrack();
          msg = 'Swapped to next procedural track...';
        } else if (action === 'prev') {
          prevTrack();
          msg = 'Swapped to previous procedural track...';
        } else if (action === 'vol' || action === 'volume') {
          const volVal = parseInt(parts[2]);
          if (!isNaN(volVal) && volVal >= 0 && volVal <= 100) {
            if (radioVolume) radioVolume.value = volVal;
            if (synthGain && synthCtx) {
              synthGain.gain.setValueAtTime((volVal / 100) * 0.3, synthCtx.currentTime);
            }
            msg = `Volume adjusted to ${volVal}%.`;
          } else {
            msg = 'Usage: <span class="code-hl">music vol &lt;0-100&gt;</span>';
          }
        } else {
          msg = `
<strong>Lofi Radio CLI Controls:</strong><br>
  - <span class="code-hl command-shortcut" tabindex="0" role="button">music play</span>  - Start playing radio stream<br>
  - <span class="code-hl command-shortcut" tabindex="0" role="button">music pause</span> - Pause the radio stream<br>
  - <span class="code-hl command-shortcut" tabindex="0" role="button">music stop</span>  - Stop and reset radio stream<br>
  - <span class="code-hl command-shortcut" tabindex="0" role="button">music next</span>  - Play next music track<br>
  - <span class="code-hl command-shortcut" tabindex="0" role="button">music prev</span>  - Play previous music track<br>
  - <span class="code-hl">music vol &lt;0-100&gt;</span> - Set volume percentage
          `;
        }
        responseLine.innerHTML = msg;
        terminalBody.appendChild(responseLine);
      } else if (commands[trimmed]) {
        const output = commands[trimmed]();
        if (output !== '') {
          responseLine.innerHTML = output;
          terminalBody.appendChild(responseLine);
        }
      } else if (trimmed.startsWith('sudo')) {
        if (trimmed === 'sudo hack') {
          responseLine.innerHTML = '<span class="code-hl">[DAEMON] Bypassing security firewalls...</span>';
          terminalBody.appendChild(responseLine);
          
          const hackSteps = [
            'Connecting to remote proxy relay... [OK]',
            'Cracking root SSH key exchange... [PENDING]',
            'Injecting system buffer overflow payload... [SUCCESS]',
            'Extracting core credentials: /etc/shadow... [WARNING]',
            '<span class="text-alert">❌ DETECTED: Intrusion Countermeasures Electronics (ICE) triggered.</span>',
            '<span class="text-alert">🔒 Connection Terminated: Guest identity locked. Nice try!</span>'
          ];

          hackSteps.forEach((step, idx) => {
            setTimeout(() => {
              const logLine = document.createElement('div');
              logLine.className = 'terminal-line';
              logLine.innerHTML = step;
              terminalBody.appendChild(logLine);
              terminalBody.scrollTop = terminalBody.scrollHeight;
            }, (idx + 1) * 500);
          });
        } else {
          responseLine.innerHTML = `<span class="text-alert">Error: guest does not have root privileges. This incident will be reported.</span>`;
          terminalBody.appendChild(responseLine);
        }
      } else {
        responseLine.innerHTML = `command not found: <span class="text-alert">${escapeHTML(trimmed)}</span>. Type <span class="code-hl command-shortcut" tabindex="0" role="button">help</span> to list commands.`;
        terminalBody.appendChild(responseLine);
      }
    }
    
    // Scroll terminal to bottom
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  // Keyboard controls for Terminal
  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const command = terminalInput.value;
      processCommand(command);
      terminalInput.value = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        terminalInput.value = commandHistory[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        terminalInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        terminalInput.value = '';
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const inputVal = terminalInput.value.trim().toLowerCase();
      if (inputVal) {
        const matchingCmd = Object.keys(commands).find(cmd => cmd.startsWith(inputVal));
        if (matchingCmd) {
          terminalInput.value = matchingCmd;
        }
      }
    }
  });

  // Command Click/Keyboard Shortcut Delegation
  function executeShortcut(target) {
    const command = target.textContent.trim().replace(/['"]/g, '');
    const isParameterizedCommand = ['music', 'radio', 'speed'].includes(command);
    if (command && (commands[command] || isParameterizedCommand)) {
      terminalInput.value = command;
      processCommand(command);
      terminalInput.value = '';
      terminalInput.focus();
    }
  }

  terminalBody.addEventListener('click', (e) => {
    const target = e.target;
    if (target.classList.contains('code-hl') || target.classList.contains('command-shortcut')) {
      executeShortcut(target);
    }
  });

  terminalBody.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const target = e.target;
      if (target.classList.contains('code-hl') || target.classList.contains('command-shortcut')) {
        e.preventDefault();
        executeShortcut(target);
      }
    }
  });

  // ==========================================================================
  // WIDGET 1: Spotter Trip Planner Weather-Aware Route Simulator
  // ==========================================================================
  const routePathsLayer = document.getElementById('route-paths-layer');
  const routeMarkersLayer = document.getElementById('route-markers-layer');
  const routeRankingList = document.getElementById('route-ranking-list');
  const routeSummaryFooter = document.getElementById('route-summary-footer');
  const loadChips = document.querySelectorAll('.route-chip');
  const hourBtns = document.querySelectorAll('.route-hour-btn');

  if (routePathsLayer && routeMarkersLayer && routeRankingList) {
    let activeLoadLb = 25000;
    let activeHourOffset = 0;
    let selectedRouteId = null;

    const RISK_LEVELS = {
      1: { key: 'low', label: 'Low', color: '#10b981' },
      2: { key: 'moderate', label: 'Mod', color: '#f59e0b' },
      3: { key: 'high', label: 'High', color: '#f97316' },
      4: { key: 'severe', label: 'Severe', color: '#ef4444' },
      5: { key: 'notravel', label: 'No Travel', color: '#dc2626' }
    };

    const routeDefinitions = [
      {
        id: 'central-i80',
        name: 'I-80 Direct (Central Plains)',
        miles: 1004,
        durationHours: 14.8,
        points: [
          [32, 70], [122, 68], [212, 72], [302, 66], [388, 70]
        ],
        weatherByHour: {
          0: [
            { wind: 16, rain: 0.0, snow: 0.0 },
            { wind: 29, rain: 0.04, snow: 0.0 },
            { wind: 47, rain: 0.0, snow: 0.0 },
            { wind: 38, rain: 0.08, snow: 0.0 },
            { wind: 18, rain: 0.0, snow: 0.0 }
          ],
          12: [
            { wind: 18, rain: 0.0, snow: 0.0 },
            { wind: 33, rain: 0.12, snow: 0.0 },
            { wind: 56, rain: 0.15, snow: 0.0 },
            { wind: 41, rain: 0.05, snow: 0.0 },
            { wind: 22, rain: 0.0, snow: 0.0 }
          ],
          24: [
            { wind: 14, rain: 0.0, snow: 0.0 },
            { wind: 21, rain: 0.0, snow: 0.0 },
            { wind: 28, rain: 0.05, snow: 0.0 },
            { wind: 24, rain: 0.0, snow: 0.0 },
            { wind: 15, rain: 0.0, snow: 0.0 }
          ]
        }
      },
      {
        id: 'south-i70',
        name: 'I-70 South Corridor',
        miles: 1048,
        durationHours: 15.6,
        points: [
          [32, 70], [116, 98], [210, 114], [304, 102], [388, 70]
        ],
        weatherByHour: {
          0: [
            { wind: 15, rain: 0.0, snow: 0.0 },
            { wind: 22, rain: 0.06, snow: 0.0 },
            { wind: 26, rain: 0.12, snow: 0.0 },
            { wind: 20, rain: 0.02, snow: 0.0 },
            { wind: 17, rain: 0.0, snow: 0.0 }
          ],
          12: [
            { wind: 16, rain: 0.0, snow: 0.0 },
            { wind: 24, rain: 0.08, snow: 0.0 },
            { wind: 36, rain: 0.18, snow: 0.0 },
            { wind: 28, rain: 0.09, snow: 0.0 },
            { wind: 19, rain: 0.0, snow: 0.0 }
          ],
          24: [
            { wind: 18, rain: 0.05, snow: 0.0 },
            { wind: 31, rain: 0.34, snow: 0.0 },
            { wind: 42, rain: 0.56, snow: 0.0 },
            { wind: 30, rain: 0.14, snow: 0.0 },
            { wind: 19, rain: 0.0, snow: 0.0 }
          ]
        }
      },
      {
        id: 'north-i90',
        name: 'I-90 North Corridor',
        miles: 1112,
        durationHours: 16.4,
        points: [
          [32, 70], [118, 38], [214, 24], [306, 36], [388, 70]
        ],
        weatherByHour: {
          0: [
            { wind: 17, rain: 0.0, snow: 0.0 },
            { wind: 28, rain: 0.0, snow: 0.6 },
            { wind: 37, rain: 0.0, snow: 1.3 },
            { wind: 26, rain: 0.0, snow: 0.4 },
            { wind: 16, rain: 0.0, snow: 0.0 }
          ],
          12: [
            { wind: 15, rain: 0.0, snow: 0.0 },
            { wind: 21, rain: 0.0, snow: 0.2 },
            { wind: 24, rain: 0.0, snow: 0.3 },
            { wind: 19, rain: 0.0, snow: 0.0 },
            { wind: 15, rain: 0.0, snow: 0.0 }
          ],
          24: [
            { wind: 16, rain: 0.0, snow: 0.0 },
            { wind: 39, rain: 0.0, snow: 2.3 },
            { wind: 48, rain: 0.0, snow: 3.2 },
            { wind: 32, rain: 0.0, snow: 1.1 },
            { wind: 18, rain: 0.0, snow: 0.0 }
          ]
        }
      }
    ];

    function classifyCheckpoint(sample, loadLb) {
      let windRisk = 1;
      if (sample.wind >= 55) windRisk = 5;
      else if (sample.wind >= 45) windRisk = loadLb > 30000 ? 5 : 4;
      else if (sample.wind >= 35) windRisk = loadLb > 40000 ? 4 : 3;
      else if (sample.wind >= 25) windRisk = 2;

      let rainRisk = 1;
      if (sample.rain > 1.0) rainRisk = 5;
      else if (sample.rain >= 0.5) rainRisk = 4;
      else if (sample.rain >= 0.25) rainRisk = 3;
      else if (sample.rain >= 0.1) rainRisk = 2;

      let snowRisk = 1;
      if (sample.snow > 3.0) snowRisk = 5;
      else if (sample.snow >= 2.0) snowRisk = 4;
      else if (sample.snow >= 1.0) snowRisk = 3;
      else if (sample.snow >= 0.5) snowRisk = 2;

      return Math.max(windRisk, rainRisk, snowRisk);
    }

    function evaluateRoutes() {
      const evaluated = routeDefinitions.map(route => {
        const samples = route.weatherByHour[activeHourOffset];
        const cpRisks = samples.map(s => classifyCheckpoint(s, activeLoadLb));
        const segCount = cpRisks.length - 1;
        const segMiles = route.miles / segCount;
        const segments = [];

        let noTravelMiles = 0;
        let severeMiles = 0;
        let highMiles = 0;
        let weightedSum = 0;

        for (let i = 0; i < segCount; i++) {
          const segRisk = Math.max(cpRisks[i], cpRisks[i + 1]);
          segments.push(segRisk);
          weightedSum += segRisk * segMiles;
          if (segRisk === 5) noTravelMiles += segMiles;
          else if (segRisk === 4) severeMiles += segMiles;
          else if (segRisk === 3) highMiles += segMiles;
        }

        const maxRisk = Math.max(...cpRisks);
        const peakWind = Math.max(...samples.map(s => s.wind));
        const peakPrecip = Math.max(...samples.map(s => Math.max(s.rain, s.snow)));
        const avgRisk = weightedSum / route.miles;

        return {
          ...route,
          cpRisks,
          segments,
          maxRisk,
          peakWind,
          peakPrecip,
          noTravelMiles: Math.round(noTravelMiles),
          severeMiles: Math.round(severeMiles),
          highMiles: Math.round(highMiles),
          avgRisk
        };
      });

      evaluated.sort((a, b) =>
        a.noTravelMiles - b.noTravelMiles ||
        a.severeMiles - b.severeMiles ||
        a.highMiles - b.highMiles ||
        a.avgRisk - b.avgRisk ||
        a.durationHours - b.durationHours
      );

      return evaluated;
    }

    function renderRouteSimulator() {
      const ranked = evaluateRoutes();
      if (!selectedRouteId || !ranked.some(r => r.id === selectedRouteId)) {
        selectedRouteId = ranked[0].id;
      }

      const svgNS = 'http://www.w3.org/2000/svg';
      routePathsLayer.innerHTML = '';
      routeMarkersLayer.innerHTML = '';

      // Draw unselected routes first, selected route on top
      const drawOrder = [...ranked].sort((a, b) =>
        a.id === selectedRouteId ? 1 : b.id === selectedRouteId ? -1 : 0
      );

      drawOrder.forEach(route => {
        const isSelected = route.id === selectedRouteId;
        for (let i = 0; i < route.segments.length; i++) {
          const p1 = route.points[i];
          const p2 = route.points[i + 1];
          const riskInfo = RISK_LEVELS[route.segments[i]];
          const line = document.createElementNS(svgNS, 'line');
          line.setAttribute('x1', p1[0]);
          line.setAttribute('y1', p1[1]);
          line.setAttribute('x2', p2[0]);
          line.setAttribute('y2', p2[1]);
          line.setAttribute('stroke', riskInfo.color);
          line.setAttribute('stroke-width', isSelected ? '4.5' : '2');
          line.setAttribute('stroke-linecap', 'round');
          line.setAttribute('opacity', isSelected ? '0.95' : '0.32');
          if (!isSelected) line.setAttribute('stroke-dasharray', '4 3');
          routePathsLayer.appendChild(line);
        }

        if (isSelected) {
          route.points.forEach((pt, idx) => {
            const cpRisk = RISK_LEVELS[route.cpRisks[idx]];
            const circle = document.createElementNS(svgNS, 'circle');
            circle.setAttribute('cx', pt[0]);
            circle.setAttribute('cy', pt[1]);
            circle.setAttribute('r', idx === 0 || idx === route.points.length - 1 ? '5' : '3.8');
            circle.setAttribute('fill', idx === 0 || idx === route.points.length - 1 ? '#ffffff' : cpRisk.color);
            circle.setAttribute('stroke', '#0b0e14');
            circle.setAttribute('stroke-width', '1.5');
            routeMarkersLayer.appendChild(circle);
          });
        }
      });

      // Endpoint city labels
      const labels = [
        { x: 32, y: 88, text: 'CHI', anchor: 'start' },
        { x: 388, y: 88, text: 'DEN', anchor: 'end' }
      ];
      labels.forEach(lbl => {
        const textEl = document.createElementNS(svgNS, 'text');
        textEl.setAttribute('x', lbl.x);
        textEl.setAttribute('y', lbl.y);
        textEl.setAttribute('fill', '#94a3b8');
        textEl.setAttribute('font-size', '9');
        textEl.setAttribute('font-family', 'JetBrains Mono, monospace');
        textEl.setAttribute('font-weight', '700');
        textEl.setAttribute('text-anchor', lbl.anchor);
        textEl.textContent = lbl.text;
        routeMarkersLayer.appendChild(textEl);
      });

      // Render ranked route cards
      routeRankingList.innerHTML = ranked.map((route, index) => {
        const isBest = index === 0;
        const isSelected = route.id === selectedRouteId;
        const maxInfo = RISK_LEVELS[route.maxRisk];
        const hazardSummary = route.noTravelMiles > 0
          ? `${route.noTravelMiles} mi no-travel`
          : route.severeMiles > 0
            ? `${route.severeMiles} mi severe`
            : route.highMiles > 0
              ? `${route.highMiles} mi high`
              : '0 hazardous mi';

        return `
          <button type="button" class="route-card ${isSelected ? 'selected' : ''}" data-route-id="${route.id}">
            <div class="route-card-left">
              <span class="route-rank-badge ${isBest ? 'recommended' : ''}">${isBest ? 'BEST #1' : `#${index + 1}`}</span>
              <div class="route-card-info">
                <span class="route-card-name">${escapeHTML(route.name)}</span>
                <span class="route-card-meta">${route.miles} mi &bull; ${route.durationHours}h &bull; ${hazardSummary} &bull; Peak ${route.peakWind} mph</span>
              </div>
            </div>
            <div class="route-card-right">
              <span class="route-risk-pill ${maxInfo.key}">${maxInfo.label}</span>
              <span class="route-avg-score">${route.avgRisk.toFixed(2)} avg</span>
            </div>
          </button>
        `;
      }).join('');

      routeRankingList.querySelectorAll('.route-card').forEach(card => {
        card.addEventListener('click', () => {
          selectedRouteId = card.getAttribute('data-route-id');
          renderRouteSimulator();
        });
      });

      const bestRoute = ranked[0];
      const loadRuleNote = activeLoadLb > 40000
        ? 'Load >40k lb: 35–44 mph wind = Severe, 45+ = No Travel'
        : activeLoadLb > 30000
          ? 'Load >30k lb: 45–54 mph wind escalated to No Travel'
          : 'Standard wind thresholds active (<30k lb)';
      if (routeSummaryFooter) {
        routeSummaryFooter.textContent = `Recommended: ${bestRoute.name} (${bestRoute.avgRisk.toFixed(2)} avg risk) • ${loadRuleNote}`;
      }
    }

    loadChips.forEach(chip => {
      chip.addEventListener('click', () => {
        loadChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        activeLoadLb = Number(chip.getAttribute('data-load'));
        renderRouteSimulator();
      });
    });

    hourBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        hourBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeHourOffset = Number(btn.getAttribute('data-hour'));
        renderRouteSimulator();
      });
    });

    renderRouteSimulator();
  }

  // ==========================================================================
  // WIDGET 2: Smart Street Light IoT Chart (Canvas implementation)
  // ==========================================================================
  const ecoToggle = document.getElementById('eco-mode-toggle');
  const valLoad = document.getElementById('val-load');
  const valSavings = document.getElementById('val-savings');
  const canvas = document.getElementById('iot-chart');
  const ctx = canvas.getContext('2d');

  let ecoMode = false;
  let chartData = Array.from({length: 12}, () => Math.random() * 15 + 35); // Initial load 35-50W

  // Dynamic values
  ecoToggle.addEventListener('change', (e) => {
    ecoMode = e.target.checked;
    if (ecoMode) {
      valSavings.textContent = '2.4x';
      valSavings.className = 'card-val text-success';
    } else {
      valSavings.textContent = '1.0x';
      valSavings.className = 'card-val';
    }
  });

  // Resize canvas internally to prevent blurriness (High DPI support)
  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.resetTransform();
    ctx.scale(dpr, dpr);
  }
  
  resizeCanvas();
  window.addEventListener('resize', () => {
    resizeCanvas();
    drawChart(); // Redraw immediately on resize
  });

  // Time-series update loop
  setInterval(() => {
    chartData.shift(); // Remove oldest
    
    let nextVal;
    if (ecoMode) {
      // Eco mode: load around 15W-22W
      nextVal = Math.random() * 7 + 15;
    } else {
      // Normal mode: load around 38W-48W
      nextVal = Math.random() * 10 + 38;
    }
    
    chartData.push(nextVal);
    valLoad.textContent = `${nextVal.toFixed(1)} W`;
    drawChart();
  }, 1200);

  function drawChart() {
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.width / dpr;
    const height = canvas.height / dpr;
    
    ctx.clearRect(0, 0, width, height);
    
    const padding = 20;
    const chartHeight = height - padding * 2;
    const chartWidth = width - padding * 2;
    
    // Draw subtle grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 3; i++) {
      const y = padding + (chartHeight / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }
    
    // Convert power values to chart points
    const maxVal = 60; // Max load range 60W
    const points = chartData.map((val, idx) => {
      const x = padding + (chartWidth / (chartData.length - 1)) * idx;
      const y = padding + chartHeight - (val / maxVal) * chartHeight;
      return { x, y };
    });
    
    // Set dynamic gradient for stroke & fill (Green for Eco, Teal-Violet for Normal)
    const lineGrad = ctx.createLinearGradient(0, 0, width, 0);
    const fillGrad = ctx.createLinearGradient(0, 0, 0, height);
    
    if (ecoMode) {
      lineGrad.addColorStop(0, '#00e676');
      lineGrad.addColorStop(1, '#00b0ff');
      fillGrad.addColorStop(0, 'rgba(0, 230, 118, 0.15)');
      fillGrad.addColorStop(1, 'rgba(0, 230, 118, 0)');
      ctx.strokeStyle = '#00e676';
    } else {
      lineGrad.addColorStop(0, '#00f2fe');
      lineGrad.addColorStop(1, '#9b51e0');
      fillGrad.addColorStop(0, 'rgba(0, 242, 254, 0.15)');
      fillGrad.addColorStop(1, 'rgba(155, 81, 224, 0)');
      ctx.strokeStyle = lineGrad;
    }
    
    // Draw the chart fill area
    ctx.beginPath();
    ctx.moveTo(points[0].x, height - padding);
    
    // Smooth bezier curve connections
    for (let i = 0; i < points.length - 1; i++) {
      const xc = (points[i].x + points[i + 1].x) / 2;
      const yc = (points[i].y + points[i + 1].y) / 2;
      ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
    }
    ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);
    ctx.lineTo(width - padding, height - padding);
    ctx.closePath();
    ctx.fillStyle = fillGrad;
    ctx.fill();

    // Draw the main line
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 0; i < points.length - 1; i++) {
      const xc = (points[i].x + points[i + 1].x) / 2;
      const yc = (points[i].y + points[i + 1].y) / 2;
      ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
    }
    ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);
    ctx.lineWidth = 2.5;
    ctx.shadowBlur = 8;
    ctx.shadowColor = ecoMode ? 'rgba(0, 230, 118, 0.3)' : 'rgba(0, 242, 254, 0.3)';
    ctx.stroke();
    
    // Clean shadow properties for other assets
    ctx.shadowBlur = 0;
    
    // Draw glowing data point at the end
    const lastPt = points[points.length - 1];
    ctx.beginPath();
    ctx.arc(lastPt.x, lastPt.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = ecoMode ? '#00e676' : '#00f2fe';
    ctx.fill();
    ctx.strokeStyle = '#090b10';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Initial render
  setTimeout(drawChart, 200);

  // ==========================================================================
  // WIDGET 3: Cloud Vault Simulator (Flask Cloud Storage Mockup)
  // ==========================================================================
  
  // State variables
  let activeFiles = [
    { id: 1, name: "K_Anaswin_Raj_Resume.pdf", size: "1.2 MB", rawSize: 1.2, type: "pdf", icon: "📄" },
    { id: 2, name: "backup_data.zip", size: "34.2 MB", rawSize: 34.2, type: "zip", icon: "📦" },
    { id: 3, name: "portfolio_draft.png", size: "10.4 MB", rawSize: 10.4, type: "png", icon: "🖼️" }
  ];
  let trashFiles = [
    { id: 4, name: "old_temp_draft.txt", size: "0.1 MB", rawSize: 0.1, type: "txt", icon: "📝", daysLeft: 28 }
  ];
  let selectedFileToShare = null;
  let fileIdCounter = 5;

  // DOM references
  const btnVaultFilesTab = document.getElementById('btn-vault-files');
  const btnVaultTrashTab = document.getElementById('btn-vault-trash');
  const btnVaultUpload = document.getElementById('btn-vault-upload');
  const vaultActiveList = document.getElementById('vault-active-list');
  const vaultTrashList = document.getElementById('vault-trash-list');
  const vaultTrashCount = document.getElementById('vault-trash-count');
  const vaultStorageUsed = document.getElementById('vault-storage-used');
  const vaultStorageFill = document.getElementById('vault-storage-fill');
  const vaultConsoleLog = document.getElementById('vault-console-log');
  
  // Share Modal DOM
  const vaultShareModal = document.getElementById('vault-share-modal');
  const shareExpiry = document.getElementById('share-expiry');
  const sharePassword = document.getElementById('share-password');
  const shareResultContainer = document.getElementById('share-result-container');
  const shareResultUrl = document.getElementById('share-result-url');
  const btnCopyShare = document.getElementById('btn-copy-share');
  const btnShareCancel = document.getElementById('btn-share-cancel');
  const btnShareGenerate = document.getElementById('btn-share-generate');

  // Logs utility
  function addVaultLog(message, type = 'normal') {
    const line = document.createElement('div');
    line.className = 'vault-log-line';
    if (type === 'success') line.classList.add('text-success');
    if (type === 'alert') line.classList.add('text-alert');
    if (type === 'warning') line.classList.add('text-muted');
    
    const timestamp = new Date().toLocaleTimeString();
    line.innerHTML = `<span class="text-muted">[${timestamp}]</span> ${message}`;
    vaultConsoleLog.appendChild(line);
    vaultConsoleLog.scrollTop = vaultConsoleLog.scrollHeight;
  }

  // Render file system lists
  function renderVault() {
    // 1. Render Active Files
    vaultActiveList.innerHTML = '';
    if (activeFiles.length === 0) {
      vaultActiveList.innerHTML = '<div class="text-muted" style="font-size: 0.8rem; padding: 12px; text-align: center;">No files uploaded yet.</div>';
    } else {
      activeFiles.forEach(file => {
        const row = document.createElement('div');
        row.className = 'file-row';
        row.innerHTML = `
          <div class="file-info-col">
            <span class="file-icon" aria-hidden="true">${file.icon}</span>
            <div class="file-name-meta">
              <span class="file-name">${escapeHTML(file.name)}</span>
              <span class="file-size">${file.size}</span>
            </div>
          </div>
          <div class="file-actions-col">
            <button class="btn btn-outline btn-xs btn-file-share" data-id="${file.id}">Share</button>
            <button class="btn btn-secondary btn-xs btn-file-delete" data-id="${file.id}">Delete</button>
          </div>
        `;
        vaultActiveList.appendChild(row);
      });
    }

    // 2. Render Trash Bin Files
    vaultTrashList.innerHTML = '';
    if (trashFiles.length === 0) {
      vaultTrashList.innerHTML = '<div class="text-muted" style="font-size: 0.8rem; padding: 12px; text-align: center;">Trash is empty.</div>';
    } else {
      trashFiles.forEach(file => {
        const row = document.createElement('div');
        row.className = 'file-row';
        row.innerHTML = `
          <div class="file-info-col">
            <span class="file-icon" aria-hidden="true">🗑️</span>
            <div class="file-name-meta">
              <span class="file-name">${escapeHTML(file.name)}</span>
              <span class="text-alert" style="font-size: 0.65rem;">Expires in ${file.daysLeft} days</span>
            </div>
          </div>
          <div class="file-actions-col">
            <button class="btn btn-outline btn-xs btn-file-restore" data-id="${file.id}">Restore</button>
            <button class="btn btn-secondary btn-xs btn-file-purge" data-id="${file.id}">Purge</button>
          </div>
        `;
        vaultTrashList.appendChild(row);
      });
    }

    // 3. Update storage limits
    const totalActiveSize = activeFiles.reduce((acc, f) => acc + f.rawSize, 0);
    const totalTrashSize = trashFiles.reduce((acc, f) => acc + f.rawSize, 0);
    const combinedSize = totalActiveSize + totalTrashSize;
    
    vaultStorageUsed.textContent = `${combinedSize.toFixed(1)} MB`;
    
    const percentage = Math.min((combinedSize / 512) * 100, 100);
    vaultStorageFill.style.width = `${percentage}%`;
    vaultTrashCount.textContent = trashFiles.length;
  }

  // Active files button clicks delegation
  vaultActiveList.addEventListener('click', (e) => {
    const target = e.target;
    const fileId = parseInt(target.getAttribute('data-id'), 10);
    
    if (target.classList.contains('btn-file-delete')) {
      const index = activeFiles.findIndex(f => f.id === fileId);
      if (index !== -1) {
        const file = activeFiles.splice(index, 1)[0];
        file.daysLeft = 30; // 30-day grace period
        trashFiles.push(file);
        
        addVaultLog(`[TRASH] Moved "${file.name}" to Trash. Auto-purge in 30 days.`, 'warning');
        renderVault();
      }
    } else if (target.classList.contains('btn-file-share')) {
      const file = activeFiles.find(f => f.id === fileId);
      if (file) {
        selectedFileToShare = file;
        
        // Reset share modal fields
        shareResultContainer.classList.add('hide');
        shareResultUrl.textContent = '';
        btnShareGenerate.disabled = false;
        
        // Show modal overlay
        vaultShareModal.classList.remove('hide');
        addVaultLog(`[SHARE] Configuring temporary parameters for "${file.name}"...`);
      }
    }
  });

  // Trash bin buttons click delegation
  vaultTrashList.addEventListener('click', (e) => {
    const target = e.target;
    const fileId = parseInt(target.getAttribute('data-id'), 10);

    if (target.classList.contains('btn-file-restore')) {
      const index = trashFiles.findIndex(f => f.id === fileId);
      if (index !== -1) {
        const file = trashFiles.splice(index, 1)[0];
        delete file.daysLeft;
        activeFiles.push(file);
        
        addVaultLog(`[RECOVERY] File "${file.name}" restored to Active Storage successfully.`, 'success');
        renderVault();
      }
    } else if (target.classList.contains('btn-file-purge')) {
      const index = trashFiles.findIndex(f => f.id === fileId);
      if (index !== -1) {
        const file = trashFiles.splice(index, 1)[0];
        
        addVaultLog(`[SHREDDER] Permanently shredded file blocks of "${file.name}" from disk.`, 'alert');
        renderVault();
      }
    }
  });

  // Tab buttons
  btnVaultFilesTab.addEventListener('click', () => {
    btnVaultFilesTab.classList.add('active');
    btnVaultTrashTab.classList.remove('active');
    vaultActiveList.classList.remove('hide');
    vaultTrashList.classList.add('hide');
  });

  btnVaultTrashTab.addEventListener('click', () => {
    btnVaultTrashTab.classList.add('active');
    btnVaultFilesTab.classList.remove('active');
    vaultTrashList.classList.remove('hide');
    vaultActiveList.classList.add('hide');
  });

  // Simulate File Upload
  const uploadCandidates = [
    { name: "analytics_dashboard.json", size: "4.8 MB", rawSize: 4.8, type: "json", icon: "📊" },
    { name: "server_config.yml", size: "0.2 MB", rawSize: 0.2, type: "yaml", icon: "⚙️" },
    { name: "header_bg.jpg", size: "2.1 MB", rawSize: 2.1, type: "jpg", icon: "🖼️" },
    { name: "avatar_vector.svg", size: "0.5 MB", rawSize: 0.5, type: "svg", icon: "🎨" }
  ];

  btnVaultUpload.addEventListener('click', () => {
    btnVaultUpload.disabled = true;
    
    // Choose a random candidate file
    const candidate = uploadCandidates[Math.floor(Math.random() * uploadCandidates.length)];
    const uniqueName = candidate.name;
    
    addVaultLog(`[HTTP] POST /api/v1/files/upload - multipart/form-data [${uniqueName}]`);
    
    setTimeout(() => {
      // Step 1: Duplicate check (SHA256)
      addVaultLog(`[SECURITY] Calculating SHA256 duplicate scanning index...`);
      
      setTimeout(() => {
        // If file already exists in active storage, block it
        const exists = activeFiles.some(f => f.name === uniqueName);
        if (exists) {
          addVaultLog(`[ABORT] SHA256 match found! Duplicate file "${uniqueName}" rejected.`, 'alert');
          btnVaultUpload.disabled = false;
          return;
        }

        // Pushing new simulated file
        const newFile = {
          id: fileIdCounter++,
          name: uniqueName,
          size: candidate.size,
          rawSize: candidate.rawSize,
          type: candidate.type,
          icon: candidate.icon
        };
        
        activeFiles.push(newFile);
        addVaultLog(`[DATABASE] Added metadata descriptors to local database.`, 'success');
        
        setTimeout(() => {
          addVaultLog(`[DAEMON] File upload completed successfully. Storage sync ok.`, 'success');
          renderVault();
          btnVaultUpload.disabled = false;
        }, 300);

      }, 600);

    }, 400);
  });

  // Share Modal controls
  btnShareCancel.addEventListener('click', () => {
    vaultShareModal.classList.add('hide');
    selectedFileToShare = null;
  });

  btnShareGenerate.addEventListener('click', () => {
    btnShareGenerate.disabled = true;
    const expiry = shareExpiry.value;
    const isPassword = sharePassword.checked;
    
    addVaultLog(`[API-CALL] POST /api/v1/share/create - { expiry: ${expiry}, password: ${isPassword} }`);
    
    setTimeout(() => {
      const randomHash = Math.random().toString(36).substr(2, 6);
      const generatedLink = `anaswin.dev/s/${randomHash}`;
      
      shareResultUrl.textContent = generatedLink;
      shareResultContainer.classList.remove('hide');
      
      addVaultLog(`[SHARE] Generated secure link: "${generatedLink}" for "${selectedFileToShare.name}"`, 'success');
    }, 600);
  });

  btnCopyShare.addEventListener('click', () => {
    const textToCopy = shareResultUrl.textContent;
    navigator.clipboard.writeText(textToCopy).then(() => {
      const originalText = btnCopyShare.textContent;
      btnCopyShare.textContent = 'Copied!';
      btnCopyShare.classList.add('text-success');
      
      setTimeout(() => {
        btnCopyShare.textContent = originalText;
        btnCopyShare.classList.remove('text-success');
      }, 1500);
    });
  });

  // Close share modal clicking on overlay
  vaultShareModal.addEventListener('click', (e) => {
    if (e.target === vaultShareModal) {
      vaultShareModal.classList.add('hide');
      selectedFileToShare = null;
    }
  });

  // Initial Vault rendering
  renderVault();

  // ==========================================================================
  // CONTACT FORM LOGIC (SMTP Daemon Simulation Output)
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');
  const formConsoleBody = document.getElementById('form-console-body');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('form-name').value;
    const email = document.getElementById('form-email').value;
    const message = document.getElementById('form-message').value;
    
    // Initial submission printout
    formConsoleBody.innerHTML = `
      <div class="console-log-line">[PAYLOAD] Packaging form values... [OK]</div>
      <div class="console-log-line">[SMTP] Handshaking: mail.anaswin.dev:465...</div>
    `;

    // Step 1: Handshake log
    setTimeout(() => {
      const line = document.createElement('div');
      line.className = 'console-log-line';
      line.textContent = '[SMTP] TLS 1.3 secured socket channel established.';
      formConsoleBody.appendChild(line);
    }, 400);

    // Step 2: Transmission log & Fetch start
    setTimeout(() => {
      const line = document.createElement('div');
      line.className = 'console-log-line';
      line.innerHTML = `[DAEMON] Transmitting content body for <span style="color:var(--accent-teal);">${escapeHTML(name)}</span> (${escapeHTML(email)})...`;
      formConsoleBody.appendChild(line);

      // Honeypot spam filter check
      const isBot = document.getElementById('contact-honeypot').checked;
      if (isBot) {
        setTimeout(() => {
          const errLine = document.createElement('div');
          errLine.className = 'console-log-line text-alert';
          errLine.innerHTML = '✖ ERROR: Spam transmission detected. Payload discarded.';
          formConsoleBody.appendChild(errLine);
        }, 500);
        return;
      }

      // Check if access key is configured
      if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY_HERE") {
        setTimeout(() => {
          const errLine = document.createElement('div');
          errLine.className = 'console-log-line text-alert';
          errLine.innerHTML = '✖ ERROR: Transmission failed. Web3Forms access key is not configured. Please add your key to app.js.';
          formConsoleBody.appendChild(errLine);
        }, 600);
        return;
      }

      // Perform real email submission via fetch
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: name,
          email: email,
          message: message,
          subject: `New Portfolio Message from ${name}`,
          botcheck: isBot
        })
      })
      .then(async (response) => {
        const json = await response.json();
        if (response.status === 200) {
          const succLine = document.createElement('div');
          succLine.className = 'console-log-line text-success';
          succLine.textContent = `✔ SUCCESS: Transmission completed. Message delivered to inbox. ID: ${json.id || 'smtp_msg_ok'}`;
          formConsoleBody.appendChild(succLine);
          contactForm.reset();
        } else {
          throw new Error(json.message || 'Server error');
        }
      })
      .catch((error) => {
        const errLine = document.createElement('div');
        errLine.className = 'console-log-line text-alert';
        errLine.innerHTML = `✖ ERROR: Transmission failed: ${escapeHTML(error.message)}`;
        formConsoleBody.appendChild(errLine);
      });

    }, 800);
  });

  // ==========================================================================
  // HERO MATRIX BACKGROUND ANIMATION
  // ==========================================================================
  const mCanvas = document.getElementById('hero-canvas');
  if (mCanvas) {
    const mCtx = mCanvas.getContext('2d');
    
    let mWidth = (mCanvas.width = mCanvas.offsetWidth || window.innerWidth);
    let mHeight = (mCanvas.height = mCanvas.offsetHeight || window.innerHeight);

    window.addEventListener('resize', () => {
      mWidth = (mCanvas.width = window.innerWidth);
      mHeight = (mCanvas.height = window.innerHeight);
    });

    const mColumns = Math.floor(mWidth / 20) + 1;
    const mYPositions = Array(mColumns).fill(0).map(() => Math.floor(Math.random() * -100));

    const mCharacters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}[];:';
    
    // Space Theme (3D Starfield Warp) Initialization
    const numStars = 150;
    const stars = Array(numStars).fill(0).map(() => ({
      x: (Math.random() - 0.5) * 1000,
      y: (Math.random() - 0.5) * 1000,
      z: Math.random() * 1000
    }));

    function drawMatrix() {
      // 1. Space Warp Theme (3D Starfield simulation)
      if (document.body.classList.contains('space-theme')) {
        mCtx.fillStyle = 'rgba(2, 2, 5, 0.18)'; // Deep space trail fade
        mCtx.fillRect(0, 0, mWidth, mHeight);

        for (let i = 0; i < stars.length; i++) {
          const star = stars[i];
          star.z -= 15; // Speed of travel

          if (star.z <= 0) {
            star.x = (Math.random() - 0.5) * 1000;
            star.y = (Math.random() - 0.5) * 1000;
            star.z = 1000;
          }

          // 3D projection
          const px = (star.x / star.z) * mWidth + mWidth / 2;
          const py = (star.y / star.z) * mHeight + mHeight / 2;

          if (px < 0 || px > mWidth || py < 0 || py > mHeight) {
            star.x = (Math.random() - 0.5) * 1000;
            star.y = (Math.random() - 0.5) * 1000;
            star.z = 1000;
            continue;
          }

          const relativeZ = 1 - star.z / 1000;
          const size = relativeZ * 3.5;
          const alpha = 0.3 + relativeZ * 0.7;

          mCtx.beginPath();
          if (i % 3 === 0) {
            mCtx.fillStyle = `rgba(192, 132, 252, ${alpha})`; // Purple star
          } else {
            mCtx.fillStyle = `rgba(255, 255, 255, ${alpha})`; // White star
          }
          mCtx.arc(px, py, size, 0, Math.PI * 2);
          mCtx.fill();
        }
        return; // Skip matrix rain logic
      }

      // 2. Standard Rain Themes
      // Dynamic fade background based on active theme
      if (document.body.classList.contains('matrix-theme')) {
        mCtx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      } else if (document.body.classList.contains('cyberpunk-theme')) {
        mCtx.fillStyle = 'rgba(15, 5, 29, 0.05)';
      } else if (document.body.classList.contains('amber-theme')) {
        mCtx.fillStyle = 'rgba(7, 4, 0, 0.05)';
      } else if (document.body.classList.contains('synthwave-theme')) {
        mCtx.fillStyle = 'rgba(18, 1, 36, 0.05)';
      } else if (document.body.classList.contains('blizzard-theme')) {
        mCtx.fillStyle = 'rgba(10, 17, 40, 0.05)';
      } else if (document.body.classList.contains('crimson-theme')) {
        mCtx.fillStyle = 'rgba(16, 2, 4, 0.05)';
      } else if (document.body.classList.contains('solarized-light-theme')) {
        mCtx.fillStyle = 'rgba(253, 246, 227, 0.07)';
      } else if (document.body.classList.contains('forest-theme')) {
        mCtx.fillStyle = 'rgba(17, 29, 19, 0.05)';
      } else if (document.body.classList.contains('gameboy-theme')) {
        mCtx.fillStyle = 'rgba(139, 172, 15, 0.07)';
      } else if (document.body.classList.contains('cafe-theme')) {
        mCtx.fillStyle = 'rgba(18, 12, 10, 0.06)';
      } else {
        mCtx.fillStyle = 'rgba(9, 11, 16, 0.05)';
      }
      mCtx.fillRect(0, 0, mWidth, mHeight);

      const isMatrix = document.body.classList.contains('matrix-theme');
      const isCyberpunk = document.body.classList.contains('cyberpunk-theme');
      const isAmber = document.body.classList.contains('amber-theme');
      const isSynthwave = document.body.classList.contains('synthwave-theme');
      const isBlizzard = document.body.classList.contains('blizzard-theme');
      const isCrimson = document.body.classList.contains('crimson-theme');
      const isSolarizedLight = document.body.classList.contains('solarized-light-theme');
      const isForest = document.body.classList.contains('forest-theme');
      const isGameboy = document.body.classList.contains('gameboy-theme');
      const isCafe = document.body.classList.contains('cafe-theme');

      const snowChars = '*x+o❄. °*';
      const forestChars = '🍃🍂🍁🌿🍀';
      const gameboyChars = '👾🕹️🎮🧱👾';
      const cafeChars = '☕🍩🍪✨🥐☕';

      let activeCharset = mCharacters;
      if (isBlizzard) activeCharset = snowChars;
      else if (isForest) activeCharset = forestChars;
      else if (isGameboy) activeCharset = gameboyChars;
      else if (isCafe) activeCharset = cafeChars;

      // Dynamic Font adjust for Forest (Serif-looking emoji fall) or standard
      mCtx.font = isForest ? '15px "Georgia", serif' : '13px "JetBrains Mono", monospace';

      for (let i = 0; i < mYPositions.length; i++) {
        const char = activeCharset[Math.floor(Math.random() * activeCharset.length)];
        const x = i * 20;
        const y = mYPositions[i];

        // Dynamic character colors based on active theme
        if (isMatrix) {
          mCtx.fillStyle = 'rgba(0, 255, 0, 0.5)';
        } else if (isCyberpunk) {
          if (i % 2 === 0) {
            mCtx.fillStyle = 'rgba(0, 240, 255, 0.55)'; // Neon Cyan
          } else {
            mCtx.fillStyle = 'rgba(255, 0, 85, 0.55)'; // Neon Magenta
          }
        } else if (isAmber) {
          mCtx.fillStyle = 'rgba(255, 170, 0, 0.55)'; // Retro Amber
        } else if (isSynthwave) {
          if (i % 2 === 0) {
            mCtx.fillStyle = 'rgba(255, 0, 127, 0.55)'; // Sunset Pink
          } else {
            mCtx.fillStyle = 'rgba(255, 170, 0, 0.55)'; // Sunset Orange
          }
        } else if (isBlizzard) {
          if (i % 2 === 0) {
            mCtx.fillStyle = 'rgba(255, 255, 255, 0.6)'; // Snow White
          } else {
            mCtx.fillStyle = 'rgba(56, 189, 248, 0.5)'; // Ice Blue
          }
        } else if (isCrimson) {
          mCtx.fillStyle = 'rgba(255, 42, 42, 0.5)'; // Crimson
        } else if (isSolarizedLight) {
          mCtx.fillStyle = 'rgba(88, 110, 117, 0.35)'; // Dark Charcoal
        } else if (isForest) {
          if (i % 2 === 0) {
            mCtx.fillStyle = 'rgba(34, 197, 94, 0.65)'; // Leaf Green
          } else {
            mCtx.fillStyle = 'rgba(217, 119, 6, 0.65)'; // Leaf Gold/Autumn
          }
        } else if (isGameboy) {
          mCtx.fillStyle = 'rgba(15, 56, 15, 0.65)'; // Gameboy Dark Green
        } else if (isCafe) {
          if (i % 2 === 0) {
            mCtx.fillStyle = 'rgba(236, 224, 209, 0.55)'; // Espresso Cream
          } else {
            mCtx.fillStyle = 'rgba(219, 193, 172, 0.5)'; // Mocha Caramel
          }
        } else {
          // Default theme: alternate accent teal and violet
          if (i % 2 === 0) {
            mCtx.fillStyle = 'rgba(0, 242, 254, 0.45)';
          } else {
            mCtx.fillStyle = 'rgba(155, 81, 224, 0.45)';
          }
        }

        mCtx.fillText(char, x, y);

        // Customize particle physics: speeds and directions
        let fallSpeed = 16;
        if (isBlizzard) fallSpeed = 8;
        else if (isForest) fallSpeed = 5; // Slow drifting leaves
        else if (isGameboy) fallSpeed = 12; // Retro blocky
        else if (isCafe) fallSpeed = -6; // UPWARD motion (rising steam)

        const resetChance = (isBlizzard || isForest || isCafe) ? 0.99 : 0.98;
        const nextY = y + fallSpeed;

        if (fallSpeed < 0) {
          // Rising particles (Cozy Cafe)
          if (nextY < 0 && Math.random() > resetChance) {
            mYPositions[i] = mHeight;
          } else {
            mYPositions[i] = nextY < 0 ? mHeight : nextY;
          }
        } else {
          // Falling particles (Standard / leaf / snow / LCD)
          if (nextY > mHeight && Math.random() > resetChance) {
            mYPositions[i] = 0;
          } else {
            mYPositions[i] = nextY > mHeight ? 0 : nextY;
          }
        }
      }
    }

    let matrixInterval;
    let matrixSpeed = 40;
    function startMatrixLoop(speed) {
      if (matrixInterval) clearInterval(matrixInterval);
      matrixSpeed = speed;
      matrixInterval = setInterval(drawMatrix, matrixSpeed);
    }
    window.startMatrixLoop = startMatrixLoop; // expose if needed
    startMatrixLoop(40);
  }

  // ==========================================================================
  // LIVE SYSTEM METRICS LOGIC
  // ==========================================================================
  const metricsStatus = document.getElementById('metrics-status');
  const metricsPing = document.getElementById('metrics-ping');
  const metricsUptime = document.getElementById('metrics-uptime');
  const metricsBrowser = document.getElementById('metrics-browser');

  if (metricsStatus && metricsPing && metricsUptime && metricsBrowser) {
    // 1. Session Uptime Clock
    let uptimeSeconds = 0;
    setInterval(() => {
      uptimeSeconds++;
      const hrs = String(Math.floor(uptimeSeconds / 3600)).padStart(2, '0');
      const mins = String(Math.floor((uptimeSeconds % 3600) / 60)).padStart(2, '0');
      const secs = String(uptimeSeconds % 60).padStart(2, '0');
      metricsUptime.textContent = `${hrs}:${mins}:${secs}`;
    }, 1000);

    // 2. Simulated Network Latency (Ping)
    setInterval(() => {
      if (navigator.onLine) {
        const simulatedPing = Math.floor(Math.random() * 19) + 10; // 10ms to 28ms
        metricsPing.textContent = `${simulatedPing} ms`;
      } else {
        metricsPing.textContent = '-- ms';
      }
    }, 2500);

    // 3. Online/Offline Connection Status
    function updateConnectionStatus() {
      if (navigator.onLine) {
        metricsStatus.textContent = 'ONLINE';
        metricsStatus.className = 'metric-value text-success';
      } else {
        metricsStatus.textContent = 'OFFLINE';
        metricsStatus.className = 'metric-value text-alert';
        metricsPing.textContent = '-- ms';
      }
    }
    window.addEventListener('online', updateConnectionStatus);
    window.addEventListener('offline', updateConnectionStatus);
    updateConnectionStatus(); // Initial run

    // 4. Visitor Browser & OS Information
    function detectVisitorDetails() {
      const ua = navigator.userAgent;
      let osName = 'Unknown OS';
      let browserName = 'Unknown Browser';

      // Simple OS Detection
      if (ua.indexOf('Win') !== -1) osName = 'Win';
      else if (ua.indexOf('Mac') !== -1) osName = 'Mac';
      else if (ua.indexOf('Linux') !== -1) osName = 'Linux';
      else if (ua.indexOf('Android') !== -1) osName = 'Android';
      else if (ua.indexOf('like Mac') !== -1) osName = 'iOS';

      // Simple Browser Detection
      if (ua.indexOf('Chrome') !== -1 && ua.indexOf('Edge') === -1) browserName = 'Chrome';
      else if (ua.indexOf('Safari') !== -1 && ua.indexOf('Chrome') === -1) browserName = 'Safari';
      else if (ua.indexOf('Firefox') !== -1) browserName = 'Firefox';
      else if (ua.indexOf('Edge') !== -1) browserName = 'Edge';
      else if (ua.indexOf('Opera') !== -1 || ua.indexOf('OPR') !== -1) browserName = 'Opera';

      metricsBrowser.textContent = `${browserName}/${osName}`;
    }
    detectVisitorDetails();
  }

  // ==========================================================================
  // INTERACTIVE PROJECT FILTER
  // ==========================================================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectWrappers = document.querySelectorAll('.project-wrapper');
  const separators = document.querySelectorAll('.project-separator');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active classes on buttons
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectWrappers.forEach(wrapper => {
        const categories = wrapper.getAttribute('data-category').split(' ');
        
        // Show/hide wrappers
        if (filterValue === 'all' || categories.includes(filterValue)) {
          wrapper.classList.remove('hide');
        } else {
          wrapper.classList.add('hide');
        }
      });

      // Handle separators: hide them if filtering is active, or show them if "all" is active
      separators.forEach(sep => {
        if (filterValue === 'all') {
          sep.classList.remove('hide');
        } else {
          sep.classList.add('hide');
        }
      });
    });
  });

  // ==========================================================================
  // RETRO AUDIO PROCEDURAL SYNTH ENGINE
  // ==========================================================================
  const tracks = [
    { name: "Cozy Code Chords ☕", chords: [
      [110.00, 220.00, 261.63, 329.63, 392.00], // Am7
      [87.31, 174.61, 220.00, 261.63, 329.63], // Fmaj7
      [130.81, 196.00, 261.63, 329.63, 493.88], // Cmaj7
      [98.00, 196.00, 246.94, 293.66, 392.00]  // G6
    ]},
    { name: "Retro Sunset Arcade 🌅", chords: [
      [164.81, 246.94, 293.66, 349.23, 392.00], // Em7
      [130.81, 196.00, 261.63, 329.63], // Cmaj7
      [110.00, 220.00, 261.63, 329.63], // Am7
      [123.47, 246.94, 293.66, 369.99] // Bm7
    ]},
    { name: "Deep Study Ambient 💤", chords: [
      [65.41, 130.81, 196.00, 261.63], // C3, C4, G4, C5
      [87.31, 174.61, 261.63, 349.23], // F3, F4, C5, F5
      [98.00, 196.00, 293.66, 392.00], // G3, G4, D5, G5
      [65.41, 130.81, 196.00, 261.63]
    ]}
  ];
  const pentatonicMelody = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
  let currentTrackIndex = 0;
  let currentChord = 0;
  
  let synthCtx = null;
  let chordInterval = null;
  let melodyInterval = null;
  let synthGain = null;
  let synthPlaying = false;

  const radioPlayBtn = document.getElementById('radio-play-btn');
  const radioPrevBtn = document.getElementById('radio-prev-btn');
  const radioNextBtn = document.getElementById('radio-next-btn');
  const radioTrack = document.getElementById('radio-track');
  const radioVisualizer = document.getElementById('radio-visualizer');
  const radioVolume = document.getElementById('radio-volume');
  const radioStatusDot = document.querySelector('.radio-status-dot');

  // Sync volume UI initially
  if (radioTrack) {
    radioTrack.textContent = "LOFI RADIO: Click Play to start Synth";
  }

  function initSynth() {
    if (synthCtx) return;
    synthCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    // Main volume gain
    synthGain = synthCtx.createGain();
    const initialVol = radioVolume ? radioVolume.value / 100 : 0.5;
    synthGain.gain.setValueAtTime(initialVol * 0.3, synthCtx.currentTime);
    
    // Low-pass filter for warm lofi sound
    const lofiFilter = synthCtx.createBiquadFilter();
    lofiFilter.type = 'lowpass';
    lofiFilter.frequency.setValueAtTime(750, synthCtx.currentTime);
    
    // Connect gain to filter, filter to destination
    synthGain.connect(lofiFilter);
    lofiFilter.connect(synthCtx.destination);
  }

  function playChordNote(freq, time, duration) {
    if (!synthCtx) return;
    const osc = synthCtx.createOscillator();
    const gainNode = synthCtx.createGain();
    
    osc.type = 'triangle'; // Warm retro sound
    osc.frequency.setValueAtTime(freq, time);
    
    // Wow & flutter (subtle pitch wobble)
    const lfo = synthCtx.createOscillator();
    const lfoGain = synthCtx.createGain();
    lfo.frequency.setValueAtTime(3.5, time); // 3.5 Hz wobble
    lfoGain.gain.setValueAtTime(1.8, time); // subtle pitch detune
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    
    osc.connect(gainNode);
    gainNode.connect(synthGain);
    
    // Muted chord envelope
    gainNode.gain.setValueAtTime(0, time);
    gainNode.gain.linearRampToValueAtTime(0.08, time + 0.5); // slow attack
    gainNode.gain.setValueAtTime(0.08, time + duration - 0.5);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, time + duration); // release
    
    lfo.start(time);
    osc.start(time);
    osc.stop(time + duration);
    lfo.stop(time + duration);
  }

  function playMelodyNote(freq, time) {
    if (!synthCtx) return;
    const osc = synthCtx.createOscillator();
    const gainNode = synthCtx.createGain();
    
    // Delay/reverb simulation using a feedback loop
    const delay = synthCtx.createDelay(1.0);
    const delayGain = synthCtx.createGain();
    delay.delayTime.setValueAtTime(0.35, time); // 350ms delay
    delayGain.gain.setValueAtTime(0.45, time); // feedback
    
    osc.type = 'sine'; // Pure bell-like sound
    osc.frequency.setValueAtTime(freq, time);
    
    osc.connect(gainNode);
    gainNode.connect(synthGain);
    
    // Feed into delay
    gainNode.connect(delay);
    delay.connect(delayGain);
    delayGain.connect(delay); // feedback loop
    delayGain.connect(synthGain);
    
    gainNode.gain.setValueAtTime(0, time);
    gainNode.gain.linearRampToValueAtTime(0.05, time + 0.05); // sharp attack
    gainNode.gain.exponentialRampToValueAtTime(0.0001, time + 1.2); // long release
    
    osc.start(time);
    osc.stop(time + 1.5);
  }

  function startSynthLoop() {
    if (synthPlaying) return;
    initSynth();
    if (synthCtx && synthCtx.state === 'suspended') {
      synthCtx.resume();
    }
    synthPlaying = true;
    
    // Play chords loop
    const chordTick = () => {
      if (!synthPlaying || !synthCtx) return;
      const now = synthCtx.currentTime;
      const notes = tracks[currentTrackIndex].chords[currentChord];
      notes.forEach(note => {
        playChordNote(note, now, 3.8); // play notes for 3.8 seconds
      });
      currentChord = (currentChord + 1) % tracks[currentTrackIndex].chords.length;
    };
    
    chordTick(); // Initial chord
    chordInterval = setInterval(chordTick, 4000);
    
    // Play random melody keys loop
    melodyInterval = setInterval(() => {
      if (!synthPlaying || !synthCtx) return;
      if (Math.random() > 0.4) { // 60% chance to play note
        const now = synthCtx.currentTime;
        const noteIdx = Math.floor(Math.random() * pentatonicMelody.length);
        playMelodyNote(pentatonicMelody[noteIdx], now);
      }
    }, 1000);
  }

  function stopSynthLoop() {
    if (!synthPlaying) return;
    clearInterval(chordInterval);
    clearInterval(melodyInterval);
    synthPlaying = false;
    currentChord = 0;
  }

  function updateRadioUI() {
    if (synthPlaying) {
      radioPlayBtn.querySelector('.play-icon').style.display = 'none';
      radioPlayBtn.querySelector('.pause-icon').style.display = 'block';
      radioVisualizer.classList.add('playing');
      radioStatusDot.classList.add('playing');
      radioTrack.classList.add('playing');
      radioTrack.textContent = `LOFI RADIO: Playing - ${tracks[currentTrackIndex].name}`;
    } else {
      radioPlayBtn.querySelector('.play-icon').style.display = 'block';
      radioPlayBtn.querySelector('.pause-icon').style.display = 'none';
      radioVisualizer.classList.remove('playing');
      radioStatusDot.classList.remove('playing');
      radioTrack.classList.remove('playing');
      radioTrack.textContent = `LOFI RADIO: Paused - ${tracks[currentTrackIndex].name}`;
    }
  }

  function togglePlay() {
    if (!synthPlaying) {
      startSynthLoop();
      updateRadioUI();
    } else {
      stopSynthLoop();
      updateRadioUI();
    }
  }

  function nextTrack() {
    const wasPlaying = synthPlaying;
    stopSynthLoop();
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    if (wasPlaying) {
      startSynthLoop();
    }
    updateRadioUI();
  }

  function prevTrack() {
    const wasPlaying = synthPlaying;
    stopSynthLoop();
    currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    if (wasPlaying) {
      startSynthLoop();
    }
    updateRadioUI();
  }

  if (radioPlayBtn) radioPlayBtn.addEventListener('click', togglePlay);
  if (radioNextBtn) radioNextBtn.addEventListener('click', nextTrack);
  if (radioPrevBtn) radioPrevBtn.addEventListener('click', prevTrack);
  if (radioVolume) {
    radioVolume.addEventListener('input', (e) => {
      const volVal = e.target.value;
      if (synthGain && synthCtx) {
        synthGain.gain.setValueAtTime((volVal / 100) * 0.3, synthCtx.currentTime);
      }
    });
  }

  // ==========================================================================
  // PLAYABLE RETRO TERMINAL SNAKE GAME
  // ==========================================================================
  let snakeGameInterval;
  let isSnakeActive = false;

  // Intercept arrow keys to prevent browser scroll when playing snake
  window.addEventListener('keydown', (e) => {
    if (isSnakeActive && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
      e.preventDefault();
    }
  });

  function startSnakeGame() {
    if (isSnakeActive) return;
    isSnakeActive = true;
    
    // Clear other intervals
    if (snakeGameInterval) clearInterval(snakeGameInterval);
    
    const container = document.createElement('div');
    container.className = 'snake-game-container';
    container.innerHTML = `
      <div class="snake-game-header">
        <div class="snake-game-score">Score: <span id="snake-score">0</span></div>
        <div class="snake-game-highscore">High Score: <span id="snake-highscore">${localStorage.getItem('snake-high') || 0}</span></div>
      </div>
      <canvas id="snake-canvas" width="300" height="180"></canvas>
      <div style="font-size:0.65rem; color:var(--text-muted); margin-top:8px;">
        Use Arrow Keys or WASD to steer. Press ESC to quit.
      </div>
    `;
    terminalBody.appendChild(container);
    terminalBody.scrollTop = terminalBody.scrollHeight;

    const canvas = container.querySelector('#snake-canvas');
    const ctx = canvas.getContext('2d');
    const scoreSpan = container.querySelector('#snake-score');
    const highscoreSpan = container.querySelector('#snake-highscore');
    
    const grid = 10;
    const cols = canvas.width / grid; // 30
    const rows = canvas.height / grid; // 18
    
    let snake = [
      { x: 12, y: 8 },
      { x: 11, y: 8 },
      { x: 10, y: 8 }
    ];
    let dir = { x: 1, y: 0 };
    let score = 0;
    let highscore = parseInt(localStorage.getItem('snake-high') || '0');
    let food = getRandomFood();

    function getRandomFood() {
      let f;
      while (true) {
        f = {
          x: Math.floor(Math.random() * cols),
          y: Math.floor(Math.random() * rows)
        };
        // Check if food spawns inside snake
        if (!snake.some(cell => cell.x === f.x && cell.y === f.y)) break;
      }
      return f;
    }

    function handleKeyDown(e) {
      if (!isSnakeActive) return;
      const key = e.key.toLowerCase();
      
      if (e.key === 'Escape') {
        endGame(false);
        return;
      }
      
      if ((key === 'arrowup' || key === 'w') && dir.y === 0) {
        dir = { x: 0, y: -1 };
      } else if ((key === 'arrowdown' || key === 's') && dir.y === 0) {
        dir = { x: 0, y: 1 };
      } else if ((key === 'arrowleft' || key === 'a') && dir.x === 0) {
        dir = { x: -1, y: 0 };
      } else if ((key === 'arrowright' || key === 'd') && dir.x === 0) {
        dir = { x: 1, y: 0 };
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    function update() {
      // Move snake
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
      
      // Collision check with walls or self
      if (head.x < 0 || head.x >= cols || head.y < 0 || head.y >= rows ||
          snake.some(cell => cell.x === head.x && cell.y === head.y)) {
        endGame(true);
        return;
      }
      
      snake.unshift(head);
      
      // Check if food eaten
      if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreSpan.textContent = score;
        if (score > highscore) {
          highscore = score;
          highscoreSpan.textContent = highscore;
          localStorage.setItem('snake-high', highscore);
        }
        food = getRandomFood();
      } else {
        snake.pop();
      }
      
      draw();
    }

    function draw() {
      // Background styled dynamically via computed styles of body variables
      const computed = getComputedStyle(document.body);
      const accentTeal = computed.getPropertyValue('--accent-teal').trim() || '#00f2fe';
      const accentViolet = computed.getPropertyValue('--accent-violet').trim() || '#9b51e0';
      const bgDeep = computed.getPropertyValue('--bg-deep').trim() || '#0e1118';
      
      // Clear board
      ctx.fillStyle = bgDeep;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw grid lines subtly
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
      for(let x = 0; x < canvas.width; x += grid) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for(let y = 0; y < canvas.height; y += grid) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw food
      ctx.fillStyle = accentViolet;
      ctx.beginPath();
      ctx.arc(food.x * grid + grid/2, food.y * grid + grid/2, grid/2 - 1, 0, Math.PI * 2);
      ctx.fill();
      
      // Draw snake
      snake.forEach((cell, idx) => {
        // Bright head, fading tail
        const opacity = idx === 0 ? 1 : 0.8 - (idx / snake.length) * 0.4;
        ctx.fillStyle = accentTeal;
        ctx.globalAlpha = opacity;
        
        ctx.fillRect(cell.x * grid + 1, cell.y * grid + 1, grid - 2, grid - 2);
      });
      ctx.globalAlpha = 1;
    }

    function endGame(died) {
      clearInterval(snakeGameInterval);
      isSnakeActive = false;
      window.removeEventListener('keydown', handleKeyDown);
      
      const statusLine = document.createElement('div');
      statusLine.className = 'terminal-line';
      if (died) {
        statusLine.innerHTML = `<span class="text-alert">[GAME OVER] Snake crashed! Final Score: ${score}</span>`;
      } else {
        statusLine.innerHTML = `<span class="text-muted">[GAME] Snake terminated. Score: ${score}</span>`;
      }
      terminalBody.appendChild(statusLine);
      
      // Restore cursor focus
      terminalInput.focus();
      terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    // Start tick
    snakeGameInterval = setInterval(update, 100);
    draw();
  }

});
