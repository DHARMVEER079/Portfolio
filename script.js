// Initialize Lucide Icons
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  createParticles();
  setupNavigation();
  setupContactForm();
});

// Mobile Navigation and Scroll Active Links
function setupNavigation() {
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinksContainer = document.querySelector('.nav-links');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section');

  // Toggle mobile menu
  mobileToggle.addEventListener('click', () => {
    navLinksContainer.classList.toggle('active');
    const icon = mobileToggle.querySelector('i');
    if (navLinksContainer.classList.contains('active')) {
      icon.setAttribute('data-lucide', 'x');
    } else {
      icon.setAttribute('data-lucide', 'menu');
    }
    lucide.createIcons();
  });

  // Close mobile menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinksContainer.classList.remove('active');
      const icon = mobileToggle.querySelector('i');
      icon.setAttribute('data-lucide', 'menu');
      lucide.createIcons();
    });
  });

  // Active link scroll spy
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 150; // offset

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });
}

// Background Particle Effects
function createParticles() {
  const container = document.getElementById('particles-js');
  if (!container) return;
  
  const particleCount = 40;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random sizes, positions and delays
    const size = Math.random() * 4 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.opacity = Math.random() * 0.3 + 0.1;
    particle.style.animation = `floatUp ${Math.random() * 15 + 10}s linear infinite`;
    particle.style.animationDelay = `${Math.random() * -20}s`;
    
    container.appendChild(particle);
  }
}

// Add CSS keyframes for floating particles dynamically
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  .particles-container {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    z-index: 1;
    pointer-events: none;
  }
  .particle {
    position: absolute;
    background-color: var(--primary);
    border-radius: 50%;
    box-shadow: 0 0 10px var(--primary);
  }
  @keyframes floatUp {
    0% {
      transform: translateY(100vh) scale(1);
      opacity: 0;
    }
    10% {
      opacity: 0.3;
    }
    90% {
      opacity: 0.3;
    }
    100% {
      transform: translateY(-10vh) scale(0.5);
      opacity: 0;
    }
  }
`;
document.head.appendChild(styleSheet);

// Project Architecture Dictionary
const projectData = {
  recall: {
    title: 'Recall — AI Personal Memory',
    headline: 'Universal "Save & Find Later" Platform & Private Search Engine',
    desc: 'Recall functions as an offline-first private catalog for your digital footprint. Users can scrape external URLs, upload snapshots or documents, write notes, and search through it using vector embeddings and semantic search.',
    sections: [
      {
        title: 'Core Architecture',
        points: [
          '<strong>Secure Scraper (SSRF Protection)</strong>: Ingestion resolving code evaluates and verifies target domains against standard loopback boundaries (like 127.0.0.1, 192.168.0.0/16, or AWS metadata 169.254.169.254) before establishing outbound queries.',
          '<strong>Local Hybrid Search</strong>: Blends 768-dimensional AI vector embeddings matching (in-memory cosine similarity) with local Fuse.js fuzzy text matches for extremely fast, typo-tolerant search results.',
          '<strong>Offline Mock Fallback</strong>: Automatic checks switch embedding calculations to a semantic fallback library if a valid Gemini API key is missing, making the app highly portable.',
          '<strong>Compliance Privacy Control</strong>: Simple UI settings to review databases, download records as JSON, delete specific searches, or purge accounts.'
        ]
      },
      {
        title: 'Tech Stack Summary',
        points: [
          '<strong>Frontend</strong>: Next.js (App Router, Server Actions), Tailwind CSS, Lucide.',
          '<strong>Backend & Search</strong>: SQLite DB, Prisma ORM, Fuse.js, @google/genai SDK.',
          '<strong>Mobile Integration</strong>: PWA (manifest, service worker registration, Web Share target support).'
        ]
      }
    ],
    live: 'https://recall-rho-kohl.vercel.app/'
  },
  timemachine: {
    title: 'Chronos Digital Time Machine',
    headline: 'Local-First Background Indexing Daemon & Interactive Timeline',
    desc: 'Chronos logs window titles, console paths, tabs, text clippings, and git branches, allowing you to reconstruct your workspace state and retrieve logs using a natural-language search bar.',
    sections: [
      {
        title: 'Core Architecture',
        points: [
          '<strong>Background Indexing Daemon</strong>: Runs as a low-overhead process querying active tasks and terminals to log development context.',
          '<strong>Context State Recovery</strong>: Saves environment details (current directory, git checkout branch, open browser tabs) and enables a one-click session restore.',
          '<strong>Local-First Encription</strong>: Entire SQL database is encrypted locally. Zero telemetries are uploaded, preserving developer privacy.',
          '<strong>Auto-Tech Tagging</strong>: Auto-classifies snippets and logs by project tag names based on file directory structures.'
        ]
      },
      {
        title: 'Tech Stack Summary',
        points: [
          '<strong>Framework</strong>: Next.js (App Router), React, Tailwind CSS.',
          '<strong>Storage</strong>: Local SQLite Database.',
          '<strong>Libraries</strong>: Lucide, Custom CSS Timeline rendering.'
        ]
      }
    ],
    live: 'https://digital-time-machine.vercel.app/'
  },
  assessment: {
    title: 'Digital Assessment Portal',
    headline: 'MERN Examination Platform with AI evaluations & Anti-Cheat',
    desc: 'A full-stack, secure examination suite developed to allow teachers to build quizzes, monitor exam takers, and automate the grading of descriptive essay answers using generative AI.',
    sections: [
      {
        title: 'Core Architecture',
        points: [
          '<strong>AI Evaluator & Question Creator</strong>: Connects with Gemini to create relevant topic questions, and evaluates long-form essay submissions with line-item grade feedback.',
          '<strong>Anti-Cheat Visibility Monitor</strong>: Employs visibilitychange and window focus listeners. Captures instances where users change browser tabs, triggers warnings, and automatically submits exams on the 3rd breach.',
          '<strong>Secure Exam Console</strong>: Keeps exams local and submissions secure. Implements auto-submit timers linked to the server context.',
          '<strong>Three-Tier Auth Model</strong>: Distinct dashboard portals and credentials for Admins, Teachers, and Students.'
        ]
      },
      {
        title: 'Tech Stack Summary',
        points: [
          '<strong>Database</strong>: MongoDB Atlas (NoSQL DB).',
          '<strong>Backend</strong>: Node.js, Express.js API, JSON Web Token (JWT) auth.',
          '<strong>Frontend</strong>: React.js, Glassmorphic CSS design system, Lucide.'
        ]
      }
    ],
    live: 'https://vercel.com/onestopsolutions1/digital-assement-portal'
  },
  converter: {
    title: 'DocumentConvert (DC)',
    headline: '100% Client-Side File & Media Converter Suite',
    desc: 'A collection of client-side web tools that converts and optimizes media files natively in the browser, avoiding standard web server uploads to protect user data.',
    sections: [
      {
        title: 'Core Architecture',
        points: [
          '<strong>In-Browser Canvas Conversions</strong>: Renders, adjusts, and compresses images locally using the browser canvas rendering context, reducing sizes by up to 90%.',
          '<strong>Client-Side PDF Compiler</strong>: Merges, splits, and reorders PDF files locally. Converts document pages directly to image archives.',
          '<strong>Structured Data Formatters</strong>: Converts CSV datasets to JSON trees or Markdown grids entirely in-browser.',
          '<strong>Markdown Workspace</strong>: Integrated editor with live preview compiling down to HTML and PDF templates.'
        ]
      },
      {
        title: 'Tech Stack Summary',
        points: [
          '<strong>Framework</strong>: React.js, Vite, TypeScript.',
          '<strong>Styling</strong>: Custom Tailwind CSS elements.',
          '<strong>Validation</strong>: Oxlint configuration rules.'
        ]
      }
    ],
    live: 'https://document-convert-mocha.vercel.app/'
  },
  equisplit: {
    title: 'EquiSplit',
    headline: 'Collaborative Event Expense Manager & Settlement Engine',
    desc: 'A web application built to facilitate tracking shared event budgets, listing transactions, and settling group debts with simple, clear transaction guides.',
    sections: [
      {
        title: 'Core Architecture',
        points: [
          '<strong>Optimized Settlement Algorithm</strong>: Computes minimal debt clearance transfers by compiling total balances and resolving transactions in a greed-based minimization flow.',
          '<strong>Group Budget Ledger</strong>: Features modular groups, transaction category tags, and responsive breakdown graphs.',
          '<strong>Secure User Portals</strong>: Stores user info securely with BcryptJS hashing, and issues session tokens using JWT.',
          '<strong>Email Invitations</strong>: Automated Nodemailer integration to dispatch event links and budget tallies.'
        ]
      },
      {
        title: 'Tech Stack Summary',
        points: [
          '<strong>Framework</strong>: Next.js (App Router, Server Actions), TypeScript.',
          '<strong>Database</strong>: SQLite database, Prisma ORM.',
          '<strong>Security</strong>: BcryptJS, JSON Web Token (JWT).'
        ]
      }
    ],
    live: 'https://equi-split-rose.vercel.app/'
  },
  keepalive: {
    title: 'KeepAlive Auth — Automated Project Login Keeper',
    headline: 'Encrypted Credential Vault & Scheduled Browser Auto-Login Runner',
    desc: 'Designed specifically to keep free Vercel and hobby auth deployments active without manual logins. Combines an AES-256-GCM encrypted credential vault with scheduled headless Playwright browser login automation.',
    sections: [
      {
        title: 'Core Architecture',
        points: [
          '<strong>AES-256-GCM Encrypted Vault</strong>: Each user gets an isolated vault where passwords and custom form credentials are encrypted at rest and never returned in plaintext to the browser UI.',
          '<strong>Dynamic Form Field Detection</strong>: Supports reorderable fields (Email, Password, Full Name, Username, Workspace ID, Dropdowns, PINs) with automatic label/placeholder detection or optional CSS selectors.',
          '<strong>Headless Playwright Automation</strong>: Runs real Chromium browser logins on 1, 2, 3, 5, or 7-day intervals (or custom hours) with optional auto-logout and post-login URL verification.',
          '<strong>GitHub Actions Cron & Batch Runs</strong>: Includes a keep-alive.yml cron workflow running every 6 hours, plus one-click Run Login Now, Run All Due, and Self Keep-Alive triggers with step-by-step execution logs.'
        ]
      },
      {
        title: 'Tech Stack Summary',
        points: [
          '<strong>Frontend</strong>: Next.js (App Router), TypeScript, Tailwind CSS, Lucide Icons.',
          '<strong>Automation & Security</strong>: Playwright (Headless Chromium), Node.js AES-256-GCM crypto.',
          '<strong>Database & Scheduling</strong>: PostgreSQL, GitHub Actions Cron, Vercel.'
        ]
      }
    ],
    live: 'https://keepalive-auth.vercel.app/'
  },
  cinetogether: {
    title: 'CineTogether — Synchronized Watch Party',
    headline: 'Frame-Synced Movie Streaming with WebRTC Video & Voice Chat',
    desc: 'A real-time collaborative watch party web app where a host creates a 6-character room for up to 40 participants to watch YouTube links, direct video URLs, or local video uploads (up to 4 GB) together in perfect sync.',
    sections: [
      {
        title: 'Core Architecture',
        points: [
          '<strong>Real-Time Playback Synchronization</strong>: Socket.IO synchronizes play, pause, timeline seeks, playback speed (up to 2x YouTube / 16x video), and watch queues across all connected viewers.',
          '<strong>WebRTC Camera & Voice Chat</strong>: Supports peer-to-peer live video/audio feeds with pin/float camera layouts, local selective mute without echo, and draggable panel resizing.',
          '<strong>Multi-Source Media & Large Uploads</strong>: Streams YouTube embeds, direct media URLs, and server-hosted local video uploads up to 4 GB via Multer with automatic orphan cleanup.',
          '<strong>Room Moderation & Interactive Chat</strong>: Provides host lock controls, configurable participant limits (2–40), keyboard shortcuts, and clickable timestamp jumps (e.g. 12:34) in chat.'
        ]
      },
      {
        title: 'Tech Stack Summary',
        points: [
          '<strong>Backend</strong>: Node.js, Express.js, Socket.IO, Multer.',
          '<strong>Real-Time Media</strong>: WebRTC Peer-to-Peer Audio/Video, YouTube IFrame API.',
          '<strong>Frontend & Hosting</strong>: Vanilla HTML5/CSS3/JavaScript, Render Cloud.'
        ]
      }
    ],
    live: 'https://cinetogether-gxt6.onrender.com/'
  },
  lexgrid: {
    title: 'LexGrid — Multiplayer Word Strategy Game',
    headline: 'Real-Time Crossword Grid Arena with ~80K Word Trie Engine',
    desc: 'A competitive multiplayer word strategy game where players take turns placing letters on a shared grid (6×6 to 30×30) to form valid English words and climb the live scoreboard.',
    sections: [
      {
        title: 'Core Architecture',
        points: [
          '<strong>Trie Dictionary & Porter Stemmer</strong>: Validates moves against an offline ~80,000-word Trie dictionary and filters out duplicate/inflected forms (-s, -es, -ed, -ing) while awarding points for the largest newly formed word per turn.',
          '<strong>Custom Rooms & Public Arenas</strong>: Features an alphabetically sorted Public Arenas Directory with search, private rooms with host join-approval notifications, and configurable grid sizes and turn timers (5s–300s).',
          '<strong>Real-Time Socket.IO Synchronization</strong>: Synchronizes tile placements, turn timers, pause/resume controls, and expandable per-player word logs with definitions.',
          '<strong>Session Persistence & Recovery</strong>: Preserves player identities, grids, turns, and scores across browser refreshes via backend session validation.'
        ]
      },
      {
        title: 'Tech Stack Summary',
        points: [
          '<strong>Frontend</strong>: Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, Canvas Confetti.',
          '<strong>Backend</strong>: NestJS, Socket.IO, Prisma ORM, SQLite, Jest test suite.',
          '<strong>Deployment</strong>: Vercel (Frontend) & Render (Backend).'
        ]
      }
    ],
    live: 'https://frontend-sigma-five-uolgy0op8m.vercel.app/'
  },
  voiceforge: {
    title: 'VoiceForge AI — Multilingual Voice Cloning Studio',
    headline: 'Local Neural Voice Cloning, Hinglish Transliteration & Storytelling Suite',
    desc: 'A zero-cost neural voice synthesis and cloning studio supporting 59 AI voice personas across 18 languages, with guided mic voice cloning, semantic Hinglish-to-Indic transliteration, and studio-grade audio mastering.',
    sections: [
      {
        title: 'Core Architecture',
        points: [
          '<strong>Multi-Engine Local Neural TTS</strong>: Integrates Kokoro-82M Local Neural ONNX (54 voices), Chatterbox Multilingual V3 with LTAS spectral voice matching, and AI4Bharat IndicF5 for Indian and global language synthesis.',
          '<strong>3-Step Semantic Transliteration</strong>: Converts natural Hinglish, English, or Hindi inputs into Natural, Professional, Casual, or Literal target scripts across 18 languages with live editable previews and emphasis/pause tags.',
          '<strong>Guided Voice Cloning &amp; Dialogue Mode</strong>: Captures 3 microphone calibration samples (with live mic level and noise indicators) or WAV/MP3/M4A uploads, plus multi-voice Host/Guest dialogue auto-casting.',
          '<strong>FFmpeg &amp; Scipy Prosody Mastering</strong>: Features 19 speaking styles and emotions, speed/pitch/cadence controls, auto-ducked background music beds, precision pause splicing, and stateless HMAC-SHA256 PWA auth.'
        ]
      },
      {
        title: 'Tech Stack Summary',
        points: [
          '<strong>Backend &amp; AI Engines</strong>: Python, FastAPI / Uvicorn, ONNX Runtime, Kokoro-82M, Chatterbox V3, IndicF5, Scipy, FFmpeg 8.1.',
          '<strong>Security &amp; Mobile</strong>: Stateless HMAC-SHA256 token auth, Installable Mobile PWA.',
          '<strong>Hosting</strong>: Render Cloud.'
        ]
      }
    ],
    live: 'https://voiceforgeai.onrender.com/login'
  },
  echosync: {
    title: 'EchoSync — Real-Time Speech Translator & Audiodub',
    headline: 'Live Voice & Text Translation Across 20 Indian & 12 Global Languages',
    desc: 'A real-time speech translation and audiodub companion built for instant cross-language conversations with spoken playback, phonetic "Sounds Like" pronunciation guides, and a floating Mini Captions overlay.',
    sections: [
      {
        title: 'Core Architecture',
        points: [
          '<strong>Chrome Keyless + Gemini AI Auto-Fallback</strong>: Runs free out of the box via multi-provider keyless translation (Google GTX, clients5, and MyMemory with bounded caching) and seamlessly supports Gemini 2.0/2.5 Flash for Device/Tab Audio.',
          '<strong>32 Languages &amp; 17 Phonetic Scripts</strong>: Translates live microphone audio or typed phrases across 20 Indian and 12 global languages with transliterated Sounds Like guides, quick pairs, and Alt+S live language swapping.',
          '<strong>Earbuds Fast Mode &amp; Chunked MP3 Proxy</strong>: Full-duplex listening eliminates mic-pause lag with earbuds, while an in-memory cached /api/tts MP3 proxy and browser SpeechSynthesis provide male/female voice dubbing.',
          '<strong>Mini Captions &amp; Stateless Auth</strong>: Includes a pop-out floating subtitle window over YouTube/Zoom/Meet, scrypt + HMAC-SHA256 session authentication (/api/auth/login, /api/health), and installable Mobile PWA support.'
        ]
      },
      {
        title: 'Tech Stack Summary',
        points: [
          '<strong>Frontend</strong>: React 18, Vite, Web Speech API, Lucide Icons, PWA.',
          '<strong>Backend</strong>: Node.js, Express.js, Multer, @google/genai SDK, scrypt + HMAC-SHA256 auth.',
          '<strong>Hosting</strong>: Render Cloud.'
        ]
      }
    ],
    live: 'https://realtimeaudiotranslator.onrender.com/login'
  }
};

// Modal Control Functions
function openProjectModal(projectId) {
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const data = projectData[projectId];

  if (!data) return;

  let sectionsHTML = '';
  data.sections.forEach(sec => {
    let listItems = '';
    sec.points.forEach(pt => {
      listItems += `<li>${pt}</li>`;
    });
    
    sectionsHTML += `
      <h4 class="modal-section-title">${sec.title}</h4>
      <ul class="modal-features-list">
        ${listItems}
      </ul>
    `;
  });

  modalBody.innerHTML = `
    <h3 class="modal-project-title">${data.title}</h3>
    <p class="modal-project-headline">${data.headline}</p>
    <p class="modal-project-desc">${data.desc}</p>
    
    ${sectionsHTML}
    
    <div style="margin-top: 30px; display: flex; gap: 12px;">
      <a href="${data.live}" target="_blank" class="btn btn-primary btn-sm">
        Visit Live Site <i data-lucide="external-link" style="width: 14px; height: 14px; margin-left: 8px;"></i>
      </a>
      <button onclick="closeProjectModal()" class="btn btn-secondary btn-sm">
        Close Window
      </button>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  lucide.createIcons();
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal on click outside container
document.getElementById('projectModal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('projectModal')) {
    closeProjectModal();
  }
});

// Setup Contact Form Submissions (Real Email via Web3Forms)
function setupContactForm() {
  const form = document.getElementById('portfolioForm');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  const toastIconWrap = document.getElementById('toastIconWrap');

  if (!form) return;

  let toastTimer = null;
  function showToast(message, isError = false) {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.classList.toggle('error', isError);
    if (toastIconWrap) {
      const iconName = isError ? 'alert-circle' : 'check-circle';
      toastIconWrap.innerHTML = `<i data-lucide="${iconName}"></i>`;
      lucide.createIcons();
    }
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 5500);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const honeypot = document.getElementById('honeypot');
    if (honeypot && honeypot.checked) {
      form.reset();
      showToast('Message sent successfully!');
      return;
    }

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    const formData = new FormData(form);
    formData.set('access_key', '25ef9e42-b319-47aa-90fa-31e324bdece8');
    formData.set('subject', `Portfolio Inquiry from ${name}`);
    formData.set('replyto', email);

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending Message... <i data-lucide="loader" class="btn-icon animate-spin"></i>';
    lucide.createIcons();

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        form.reset();
        showToast("Message sent! I'll reply to your email shortly.");
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch (err) {
      console.error('Contact form error:', err);
      showToast('Could not send via form. Please email dharmveerchauhan079@gmail.com directly.', true);
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      lucide.createIcons();
    }
  });
}
