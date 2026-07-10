/* --- Premium Dashboard Controller and Interactive Engine --- */

import gsap from 'gsap';

// Simulated database state that persists per session
let messagesDb = [
  { id: 'john', name: 'John Doe', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=80', status: 'online', unreads: 1, history: [
    { author: 'John Doe', text: 'Hey Yatin, absolutely loved the WebGL work on your portfolio!', time: 'Yesterday' },
    { author: 'John Doe', text: 'Do you have availability for a contract starting next month?', time: 'Yesterday' }
  ]},
  { id: 'emma', name: 'Emma Watson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&fit=crop&q=80', status: 'online', unreads: 0, history: [
    { author: 'Emma Watson', text: 'Let me know when the design specs are ready.', time: '2 days ago' },
    { author: 'me', text: 'Will do Emma, finalizing the Figma layouts today.', time: '2 days ago' }
  ]},
  { id: 'raj', name: 'Raj Patel', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&fit=crop&q=80', status: 'offline', unreads: 0, history: [
    { author: 'Raj Patel', text: 'Hey mate, can we jump on a call tomorrow at 10 AM?', time: '5 days ago' },
    { author: 'me', text: 'Perfect. Talk tomorrow!', time: '5 days ago' }
  ]}
];

let bookingsDb = [
  { id: 'b1', title: 'Interview Call', time: '9:00 AM', client: 'John - Senior Recruiter', status: 'done', period: 'today' },
  { id: 'b2', title: 'Client Sync meeting', time: '11:30 AM', client: 'Emma - Project Director', status: 'done', period: 'today' },
  { id: 'b3', title: 'Project Consultation', time: '2:15 PM', client: 'Raj - CEO, WebDev', status: 'pending', period: 'tomorrow' },
  { id: 'b4', title: 'Website Performance Audit', time: '4:00 PM', client: 'Hana - Tech Lead', status: 'pending', period: 'friday' }
];

let liveVisitorsCount = 7;
let liveCountriesDb = [
  { name: 'India', code: 'IN', count: 3 },
  { name: 'Germany', code: 'DE', count: 1 },
  { name: 'USA', code: 'US', count: 2 },
  { name: 'Japan', code: 'JP', count: 1 }
];

export function initDashboard() {
  const container = document.getElementById('dashboard-container');
  if (!container) return;

  // SPA Hash Routing Logic
  const handleRouting = () => {
    const hash = window.location.hash;
    const portfolioHero = document.querySelector('.hero');
    const mainSection = document.querySelector('main');
    const header = document.querySelector('.header');
    const marquee = document.querySelector('.marquee');

    if (hash === '#dashboard') {
      // Hide standard sections smoothly
      if (portfolioHero) portfolioHero.style.display = 'none';
      if (marquee) marquee.style.display = 'none';

      document.querySelectorAll('main > section').forEach(sec => {
        if (sec.id !== 'dashboard-container') {
          sec.style.display = 'none';
        }
      });

      // Show Dashboard
      container.classList.add('active');

      // Load interactive views
      bootstrapDashboard();
      triggerEntranceAnimations();
    } else {
      // Restore standard sections
      if (portfolioHero) portfolioHero.style.display = '';
      if (marquee) marquee.style.display = '';

      document.querySelectorAll('main > section').forEach(sec => {
        if (sec.id !== 'dashboard-container') {
          sec.style.display = '';
        }
      });
      container.classList.remove('active');
    }
  };

  window.addEventListener('hashchange', handleRouting);
  // Initial run
  handleRouting();
}

function bootstrapDashboard() {
  // Bind UI components
  initTabs();
  initCounters();
  renderSVGCharts();
  initLiveVisitors();
  initDragAndDropTimeline();
  initDiscordMessages();
  initCmdPalette();
  initAiAssistant();
  initMouseMoveGlows();
}

/* --- ENTRANCE ANIMATIONS --- */
function triggerEntranceAnimations() {
  // Staggered fade in and lift for cards
  gsap.from('.dash-kpi-card', {
    y: 30,
    opacity: 0,
    stagger: 0.08,
    duration: 0.8,
    ease: 'power4.out'
  });

  gsap.from('.dash-grid-main .dash-card', {
    y: 40,
    opacity: 0,
    stagger: 0.12,
    duration: 1,
    delay: 0.2,
    ease: 'power3.out'
  });
}

/* --- TABS SYSTEM --- */
function initTabs() {
  const tabButtons = document.querySelectorAll('.dash-tab-btn');
  const panels = document.querySelectorAll('.dash-panel');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');

      // Update active classes
      tabButtons.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = document.getElementById(`panel-${targetId}`);
      if (targetPanel) {
        targetPanel.classList.add('active');

        // Re-render chart metrics if moving to views
        if (targetId === 'home') {
          renderSVGCharts();
        }
      }
    });
  });
}

/* --- METRIC NUMBER COUNTERS --- */
function initCounters() {
  const animateCounter = (el, target, format = false) => {
    let currentObj = { val: 0 };
    gsap.to(currentObj, {
      val: target,
      duration: 2,
      ease: 'power3.out',
      onUpdate: () => {
        if (format) {
          el.textContent = '₹' + Math.round(currentObj.val).toLocaleString();
        } else {
          el.textContent = Math.round(currentObj.val).toLocaleString();
        }
      }
    });
  };

  const countViews = document.getElementById('cnt-views');
  const countMsgs = document.getElementById('cnt-msgs');
  const countBooks = document.getElementById('cnt-books');
  const countRev = document.getElementById('cnt-rev');

  if (countViews) animateCounter(countViews, 12482);
  if (countMsgs) animateCounter(countMsgs, 18);
  if (countBooks) animateCounter(countBooks, 7);
  if (countRev) animateCounter(countRev, 28400, true);
}

/* --- ANIMATED GRAPH CHARTS (SVG) --- */
function renderSVGCharts() {
  const container = document.getElementById('chart-views-container');
  if (!container) return;

  // Raw data views for last 7 days representation
  const viewsData = [
    { day: 'Jul 4', views: 2100, unique: 1200, bounce: '28%' },
    { day: 'Jul 5', views: 3200, unique: 1650, bounce: '32%' },
    { day: 'Jul 6', views: 4100, unique: 2300, bounce: '30%' },
    { day: 'Jul 7', views: 7800, unique: 4100, bounce: '25%' },
    { day: 'Jul 8', views: 12482, unique: 6850, bounce: '29%' }
  ];

  // Map coordinates to SVG bounding box (1000w x 250h)
  const maxViews = 15000;
  const paddingX = 80;
  const paddingY = 40;
  const svgWidth = 900;
  const svgHeight = 220;

  const getCoords = (index) => {
    const x = paddingX + (index / (viewsData.length - 1)) * (svgWidth - paddingX * 2);
    const y = svgHeight - paddingY - (viewsData[index].views / maxViews) * (svgHeight - paddingY * 2);
    return { x, y };
  };

  let pointsStr = '';
  let areaPointsStr = `${paddingX},${svgHeight - paddingY} `;

  for (let i = 0; i < viewsData.length; i++) {
    const { x, y } = getCoords(i);
    pointsStr += `${x},${y} `;
    areaPointsStr += `${x},${y} `;
  }
  areaPointsStr += `${svgWidth - paddingX},${svgHeight - paddingY}`;

  // Build the SVG layout
  let gridLines = '';
  // horizontal reference lines
  for (let h = 1; h <= 3; h++) {
    const ly = paddingY + (h / 4) * (svgHeight - paddingY * 2);
    const labelVal = Math.round(maxViews * (1 - h / 4));
    gridLines += `
      <line x1="${paddingX}" y1="${ly}" x2="${svgWidth - paddingX}" y2="${ly}" stroke="rgba(255,255,255,0.04)" stroke-dasharray="4"/>
      <text x="${paddingX - 15}" y="${ly + 4}" fill="var(--dash-muted)" font-size="10" text-anchor="end">${labelVal}</text>
    `;
  }

  // Draw data nodes
  let nodes = '';
  for (let i = 0; i < viewsData.length; i++) {
    const { x, y } = getCoords(i);
    nodes += `
      <circle class="chart-point" cx="${x}" cy="${y}" r="5" fill="var(--dash-accent)" stroke="var(--dash-bg)" stroke-width="2"
              data-index="${i}" data-views="${viewsData[i].views}" data-unique="${viewsData[i].unique}" data-bounce="${viewsData[i].bounce}" data-day="${viewsData[i].day}"/>
      <text x="${x}" y="${svgHeight - 15}" fill="var(--dash-muted)" font-size="10" text-anchor="middle">${viewsData[i].day}</text>
    `;
  }

  container.innerHTML = `
    <svg class="dash-svg-chart" viewBox="0 0 ${svgWidth} ${svgHeight}">
      <!-- Grid lines -->
      ${gridLines}
      <!-- Gradient definition -->
      <defs>
        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--dash-accent)" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="var(--dash-accent)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <!-- Filled Area -->
      <polygon class="chart-area" points="${areaPointsStr}" fill="url(#chartGradient)" />
      <!-- Stroke line -->
      <polyline class="chart-stroke" fill="none" stroke="var(--dash-accent)" stroke-width="3" points="${pointsStr}" />
      <!-- Data points and labels -->
      ${nodes}
    </svg>
    <div class="dash-glass-tooltip" id="chart-tooltip">
      <div class="tooltip-header" id="tooltip-header">Date</div>
      <div class="tooltip-val" id="tooltip-val">Views</div>
      <div class="tooltip-meta" id="tooltip-meta">Meta</div>
    </div>
  `;

  // Bind tooltip hover mechanics
  const tooltip = document.getElementById('chart-tooltip');
  const points = container.querySelectorAll('.chart-point');

  points.forEach(pt => {
    pt.addEventListener('mouseenter', (e) => {
      const views = e.target.getAttribute('data-views');
      const unique = e.target.getAttribute('data-unique');
      const bounce = e.target.getAttribute('data-bounce');
      const day = e.target.getAttribute('data-day');

      document.getElementById('tooltip-header').textContent = day;
      document.getElementById('tooltip-val').textContent = `👁 Views: ${Number(views).toLocaleString()}`;
      document.getElementById('tooltip-meta').innerHTML = `👥 Unique: ${Number(unique).toLocaleString()}<br>📉 Bounce: ${bounce}`;

      tooltip.classList.add('active');

      // Center tooltip above the point
      const rect = e.target.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      const x = rect.left - containerRect.left + rect.width / 2;
      const y = rect.top - containerRect.top - 10;

      tooltip.style.left = `${x}px`;
      tooltip.style.top = `${y}px`;
      tooltip.style.transform = `translate(-50%, -100%) scale(1)`;
    });

    pt.addEventListener('mouseleave', () => {
      tooltip.classList.remove('active');
    });
  });
}

/* --- LIVE VISITORS SIMULATED GLOBE & REALTIME UPDATES --- */
function initLiveVisitors() {
  const visitorsEl = document.getElementById('live-visitors-total');
  if (!visitorsEl) return;

  const updateInterval = () => {
    // Randomize visitor delta slightly to simulate live events
    const delta = Math.random() > 0.5 ? 1 : -1;
    liveVisitorsCount = Math.max(3, liveVisitorsCount + delta);
    visitorsEl.textContent = liveVisitorsCount;

    // Shift country counts dynamically
    const randCountryIdx = Math.floor(Math.random() * liveCountriesDb.length);
    liveCountriesDb[randCountryIdx].count = Math.max(1, liveCountriesDb[randCountryIdx].count + delta);

    // Re-render live country widgets
    renderLiveCountries();
  };

  // Run update pulse loop every 4.5 seconds
  setInterval(updateInterval, 4500);
  renderLiveCountries();
}

function renderLiveCountries() {
  const container = document.getElementById('live-countries-container');
  if (!container) return;

  // Sort by count descending
  const sorted = [...liveCountriesDb].sort((a, b) => b.count - a.count);

  container.innerHTML = sorted.map(c => `
    <div class="country-item">
      <span>📍 ${c.name}</span>
      <span class="country-count">${c.count}</span>
    </div>
  `).join('');
}

/* --- DRAG AND DROP BOOKINGS TIMELINE --- */
function initDragAndDropTimeline() {
  const cards = document.querySelectorAll('.booking-item-card');
  const targetZones = document.querySelectorAll('.timeline-group');

  cards.forEach(card => {
    card.addEventListener('dragstart', (e) => {
      card.classList.add('dragging');
      e.dataTransfer.setData('text/plain', card.id);
    });

    card.addEventListener('dragend', () => {
      card.classList.remove('dragging');
    });
  });

  targetZones.forEach(zone => {
    zone.addEventListener('dragover', (e) => {
      e.preventDefault(); // allow drops
      zone.style.background = 'rgba(255,255,255,0.02)';
    });

    zone.addEventListener('dragleave', () => {
      zone.style.background = '';
    });

    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      zone.style.background = '';
      const cardId = e.dataTransfer.getData('text/plain');
      const card = document.getElementById(cardId);
      if (card) {
        zone.appendChild(card);
        showToast('Booking moved successfully');
      }
    });
  });
}

/* --- DISCORD CLIENT MESSAGING CHAT --- */
let activeChannelId = 'john';

function initDiscordMessages() {
  const channelItems = document.querySelectorAll('.discord-channel-item');
  if (channelItems.length === 0) return;

  const chatHeaderName = document.getElementById('discord-active-name');
  const chatMessagesContainer = document.getElementById('discord-messages-container');
  const chatInput = document.getElementById('discord-msg-input');
  const sendBtn = document.getElementById('discord-send');

  const escapeHtml = (text) => {
    if (!text) return '';
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };

  const renderActiveChat = () => {
    const activeChannel = messagesDb.find(m => m.id === activeChannelId);
    if (!activeChannel) return;

    chatHeaderName.textContent = `# ${activeChannel.name}`;

    // Clear unreads badge
    activeChannel.unreads = 0;
    renderChannelsList();

    // Render conversations
    chatMessagesContainer.innerHTML = activeChannel.history.map(msg => `
      <div class="discord-msg">
        <div class="discord-avatar-container">
          <img class="discord-avatar" src="${msg.author === 'me' ? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&fit=crop&q=80' : activeChannel.avatar}" />
        </div>
        <div class="discord-msg-content">
          <div class="discord-msg-meta">
            <span class="discord-msg-author">${msg.author === 'me' ? 'Yatin (You)' : escapeHtml(msg.author)}</span>
            <span class="discord-msg-time">${escapeHtml(msg.time)}</span>
          </div>
          <p class="discord-msg-text">${escapeHtml(msg.text)}</p>
        </div>
      </div>
    `).join('');

    // scroll to bottom
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
  };

  const renderChannelsList = () => {
    const listContainer = document.getElementById('discord-channels-container');
    if (!listContainer) return;

    listContainer.innerHTML = messagesDb.map(m => `
      <div class="discord-channel-item ${m.id === activeChannelId ? 'active' : ''}" data-id="${m.id}">
        <div class="discord-avatar-container">
          <img class="discord-avatar" src="${m.avatar}" />
          <div class="discord-status-dot ${m.status === 'offline' ? 'offline' : ''}"></div>
        </div>
        <span>${m.name}</span>
        ${m.unreads > 0 ? `<span class="discord-unreads">${m.unreads}</span>` : ''}
      </div>
    `).join('');

    // Re-bind click events
    listContainer.querySelectorAll('.discord-channel-item').forEach(item => {
      item.addEventListener('click', () => {
        activeChannelId = item.getAttribute('data-id');
        renderActiveChat();
      });
    });
  };

  // Typing event and automated replies to make the chat feel real and interactive
  const handleMessageSend = () => {
    const text = chatInput.value.trim();
    if (!text) return;

    const activeChannel = messagesDb.find(m => m.id === activeChannelId);
    if (!activeChannel) return;

    activeChannel.history.push({
      author: 'me',
      text,
      time: 'Just now'
    });

    chatInput.value = '';
    renderActiveChat();

    // Simulated response with typing indicator
    const typingIndicator = document.getElementById('discord-typing');
    setTimeout(() => {
      typingIndicator.classList.add('active');
      typingIndicator.querySelector('span').textContent = `${activeChannel.name} is typing...`;
    }, 1000);

    setTimeout(() => {
      typingIndicator.classList.remove('active');
      activeChannel.history.push({
        author: activeChannel.name,
        text: `Thanks for the reply! Let's schedule a call to finalize the scope of work. Looking forward to it!`,
        time: 'Just now'
      });
      renderActiveChat();
      showToast(`New message from ${activeChannel.name}`);
    }, 4000);
  };

  sendBtn?.addEventListener('click', handleMessageSend);
  chatInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleMessageSend();
  });

  renderChannelsList();
  renderActiveChat();
}

/* --- COMMAND PALETTE (CMD + K) --- */
function initCmdPalette() {
  const overlay = document.getElementById('cmd-palette');
  const searchInput = document.getElementById('cmd-search-input');
  const list = document.getElementById('cmd-results-list');
  if (!overlay) return;

  const togglePalette = (show) => {
    if (show) {
      overlay.classList.add('active');
      searchInput.focus();
    } else {
      overlay.classList.remove('active');
    }
  };

  // Global hotkey binding (Cmd/Ctrl + K)
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      const isActive = overlay.classList.contains('active');
      togglePalette(!isActive);
    }
    if (e.key === 'Escape') {
      togglePalette(false);
    }
  });

  // Handle overlay background click to dismiss
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) togglePalette(false);
  });

  // Action links execution
  const results = list.querySelectorAll('.cmd-item');
  results.forEach(item => {
    item.addEventListener('click', () => {
      const action = item.getAttribute('data-action');
      togglePalette(false);

      if (action.startsWith('tab:')) {
        const tabName = action.replace('tab:', '');
        const btn = document.querySelector(`.dash-tab-btn[data-tab="${tabName}"]`);
        btn?.click();
      } else if (action === 'toast:help') {
        showToast('Command Palette opened. Try searching tabs!');
      }
    });
  });
}

/* --- INTELLIGENT AI PRODUCTIVITY AGENT --- */
function initAiAssistant() {
  const history = document.getElementById('ai-history');
  const input = document.getElementById('ai-input');
  const presetChips = document.querySelectorAll('.ai-preset-chip');

  const addMessage = (text, sender) => {
    const bubble = document.createElement('div');
    bubble.className = `ai-bubble ${sender}`;
    bubble.textContent = text;
    history.appendChild(bubble);
    history.scrollTop = history.scrollHeight;
  };

  const generateAiReply = (userPrompt) => {
    addMessage(userPrompt, 'user');
    input.value = '';

    // Simulated typing behavior
    setTimeout(() => {
      let reply = `I'm analyzing your request... `;

      const lower = userPrompt.toLowerCase();
      if (lower.includes('message') || lower.includes('summarize')) {
        reply = `Here is a summary of your inbox: You have 1 unread message from John Doe looking for contract support. Emma and Raj are currently offline, with no outstanding action items.`;
      } else if (lower.includes('blog') || lower.includes('generate')) {
        reply = `Draft blog generated! "Unleashing WebGL in 2026: Enhancing UX with Three.js". I recommend utilizing custom shader materials to keep draw calls low. Saved to your draft panel.`;
      } else if (lower.includes('seo') || lower.includes('keyword')) {
        reply = `Suggested high-performance SEO Keywords for Yatin's Portfolio: 'Creative Web Developer', 'Three.js Portfolio', 'Interactive UI Designer India', 'Supabase animations showcase'.`;
      } else {
        reply = `Insight analyzed! Your portfolio is seeing a 12% boost in traffic this week, mostly driven by organic clicks on Project One. Keep updating your selected case studies!`;
      }

      addMessage(reply, 'bot');
    }, 1500);
  };

  presetChips.forEach(chip => {
    chip.addEventListener('click', () => {
      generateAiReply(chip.textContent);
    });
  });

  input?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const text = input.value.trim();
      if (text) generateAiReply(text);
    }
  });
}

/* --- MOUSE GLOW COORDINATES & 3D HOVERS --- */
function initMouseMoveGlows() {
  const cards = document.querySelectorAll('.dash-kpi-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/* --- TOAST NOTIFICATIONS TRIGGER --- */
export function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const item = document.createElement('div');
  item.className = 'toast-item';
  item.innerHTML = `
    <span class="toast-icon">✦</span>
    <span>${message}</span>
  `;

  container.appendChild(item);

  // Trigger entering animation
  setTimeout(() => {
    item.classList.add('active');
  }, 10);

  // Remove toast after 3 seconds
  setTimeout(() => {
    item.classList.remove('active');
    setTimeout(() => {
      item.remove();
    }, 300);
  }, 3000);
}
