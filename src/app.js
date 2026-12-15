
import './app.css';
import {
  auth,
  db,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  getDoc,
  getDocs,
  collection,
  doc,
  setDoc,
  addDoc,
  updateDoc,
query,
where,
  serverTimestamp
} from './firebase.js';

const appRoot = document.querySelector('#app');

if (!appRoot) {
  throw new Error('App root (#app) পাওয়া যায়নি!');
}
// ===============================
// APP STATE
// ===============================

let currentPage = 'home';
let currentPlayerData = null;
let currentAdminData = null;

// ===============================
// NAVIGATION
// ===============================

const navItems = [
  { id: 'home', icon: '🏠', label: 'Home' },
  { id: 'ranking', icon: '🏆', label: 'Ranking' },
  { id: 'profile', icon: '👤', label: 'Profile' },
  { id: 'tournament', icon: '⚽', label: 'Tournament' },
  { id: 'live', icon: '🔴', label: 'Live' },
  { id: 'settings', icon: '⚙️', label: 'Settings' }
];

// ===============================
// APP PAGES
// ===============================

const pages = {

  home: `
    <section class="welcome">
      <p class="eyebrow">WELCOME TO THE CLUB</p>
      <h1>MGB <span>ROYAL FC</span></h1>
      <p class="welcome-text">Your Club. Your Glory. Your Legacy.</p>

      <div class="hero-actions">
        <button class="gold-btn" data-page="ranking">View Ranking</button>
        <button class="outline-btn" data-page="tournament">Tournament</button>
      </div>
    </section>

    <section class="stats-grid">
      <div class="stat-card">
        <span>👑</span>
        <small>Club Members</small>
        <strong>--</strong>
      </div>

      <div class="stat-card">
        <span>🏆</span>
        <small>Club Ranking</small>
        <strong>--</strong>
      </div>

      <div class="stat-card">
        <span>⚽</span>
        <small>Matches Played</small>
        <strong>--</strong>
      </div>
    </section>

    <section class="panel">
      <div class="section-heading">
        <h2>Royal Club</h2>
        <span class="gold-label">OFFICIAL</span>
      </div>

      <p class="muted">
        Welcome to MGB Royal FC. Track your performance,
        compete with club members and build your legacy.
      </p>
    </section>

    <section class="panel">
      <div class="section-heading">
        <h2>Latest Updates</h2>
        <span>📢</span>
      </div>

      <div class="empty-state">Club updates will appear here.</div>
    </section>

    <section class="panel">
      <div class="section-heading">
        <h2>Quick Access</h2>
      </div>

      <div class="quick-grid">
        <button data-page="members">👥 Member List</button>
        <button data-page="history">📜 Match History</button>
        <button data-page="search">🔎 Player ID Search</button>
        <button data-page="live">🔴 Live Updates</button>
      </div>
    </section>
  `,

  ranking: `
    <div class="page-heading">
      <p class="eyebrow">THE BEST OF THE CLUB</p>
      <h1>Club <span>Ranking</span></h1>
    </div>

    <section class="panel">
      <div class="section-heading">
        <h2>Top Players</h2>
        <span class="gold-label">SEASON</span>
      </div>

      <div class="empty-state">
        Player rankings will load from Firebase.
      </div>
    </section>
  `,

  profile: `
    <div class="page-heading">
      <p class="eyebrow">YOUR ROYAL IDENTITY</p>
      <h1>My <span>Profile</span></h1>
    </div>

    <section class="panel">
      <h2>Player Login</h2>

      <form id="playerLoginForm">
        <label>Email Address</label>
        <input
          id="playerEmail"
          type="email"
          placeholder="Enter your email"
          required
        >

        <label>Password</label>
        <input
          id="playerPassword"
          type="password"
          placeholder="Enter your password"
          required
        >

        <button class="gold-btn" type="submit">
          PLAYER LOGIN
        </button>
      </form>

      <p id="playerLoginMessage" class="muted"></p>

      <div id="playerProfile" hidden>
        <div class="profile-card">
          <div class="profile-avatar">👤</div>
          <h2 id="profilePlayerName">Player Name</h2>
          <p class="muted" id="profileGameId"></p>
          <span class="gold-label">APPROVED PLAYER</span>
        </div>

        <button class="outline-btn" id="playerLogoutBtn">
          Logout
        </button>
      </div>
    </section>
  `,

  tournament: `
    <div class="page-heading">
      <p class="eyebrow">COMPETE FOR GLORY</p>
      <h1>Royal <span>Tournament</span></h1>
    </div>

    <section class="panel">
      <div class="section-heading">
        <h2>Active Tournament</h2>
        <span class="gold-label">32 PLAYERS</span>
      </div>

      <div class="empty-state">
        Tournament information and player slots will appear here.
      </div>
    </section>

    <section class="panel">
      <h2>Tournament Champions</h2>
      <div class="empty-state">
        Hall of Champions will appear here.
      </div>
    </section>
  `,

  live: `
    <div class="page-heading">
      <p class="eyebrow">WATCH THE ACTION</p>
      <h1>Live <span>Updates</span></h1>
    </div>

    <section class="panel">
      <div class="section-heading">
        <h2>Live Match</h2>
        <span class="live-indicator">● LIVE</span>
      </div>

      <div class="empty-state">
        No live match at the moment.
      </div>
    </section>

    <section class="panel">
      <h2>Upcoming Live Schedule</h2>
      <div class="empty-state">
        Upcoming YouTube live schedules will appear here.
      </div>
    </section>
  `,

  settings: `
    <div class="page-heading">
      <p class="eyebrow">CLUB CONTROL CENTER</p>
      <h1>App <span>Settings</span></h1>
    </div>

    <section class="panel">
      <h2>Club Menu</h2>

      <div class="menu-list">
        <button data-page="history">
          📜 Match History <span>›</span>
        </button>

        <button data-page="members">
          👥 Member List <span>›</span>
        </button>

        <button data-page="search">
          🔎 Player ID Search <span>›</span>
        </button>

        <button data-page="admin">
          🛡️ Admin Panel <span>›</span>
        </button>
      </div>
    </section>

    <section class="panel">
      <h2>About MGB Royal FC</h2>
      <p class="muted">Your Club. Your Glory. Your Legacy.</p>
      <p class="muted">Official Club App</p>
    </section>
  `,

  history: `
    <div class="page-heading">
      <p class="eyebrow">YOUR PAST PERFORMANCES</p>
      <h1>Match <span>History</span></h1>
    </div>

    <section class="panel">
      <div class="empty-state">
        Match history will load from Firebase.
      </div>
    </section>
  `,

  members: `
    <div class="page-heading">
      <p class="eyebrow">THE ROYAL FAMILY</p>
      <h1>Club <span>Members</span></h1>
    </div>

    <section class="panel">
      <div class="section-heading">
        <h2>Member Directory</h2>
      </div>

      <div class="empty-state">
        Active, Left Club and Removed members will appear here.
      </div>
    </section>
  `,

  search: `
    <div class="page-heading">
      <p class="eyebrow">FIND A PLAYER</p>
      <h1>Player ID <span>Search</span></h1>
    </div>

    <section class="panel">
      <label for="playerSearch">
        Enter Player ID or Game ID
      </label>

      <input
        id="playerSearch"
        type="search"
        placeholder="Example: MGB-001"
      >

      <button class="gold-btn" id="searchPlayerBtn">
        Search Player
      </button>

      <div class="empty-state" id="playerSearchResult">
        Search results will appear here.
      </div>
    </section>
  `,

  admin: `
    <div class="page-heading">
      <p class="eyebrow">AUTHORIZED ACCESS</p>
      <h1>Admin <span>Panel</span></h1>
    </div>

    <section class="panel">
      <h2>🛡️ Admin Login</h2>

      <form id="adminLoginForm">
        <label>Email Address</label>

        <input
          id="adminEmail"
          type="email"
          placeholder="Enter Admin Email"
          required
        >

        <label>Password</label>

        <input
          id="adminPassword"
          type="password"
          placeholder="Enter Admin Password"
          required
        >

        <button class="gold-btn" type="submit">
          ADMIN LOGIN
        </button>
      </form>

      <p id="adminLoginMessage" class="muted"></p>


<div id="adminDashboard" hidden>

<div class="page-heading">
  <p class="eyebrow">MGB ROYAL FC MANAGEMENT</p>
  <h2>Welcome, Admin! 👑</h2>
  <p>Manage Your Club From One Place</p>
</div>

<section class="panel">
  <h2>📊 Admin Dashboard</h2>

  <div class="admin-menu-grid">

    <button class="outline-btn" type="button" data-admin-menu="accounts">
      👤 Player Account Management
    </button>

    <button class="outline-btn" type="button" data-admin-menu="members">
      🛡️ Club Member Management
    </button>

    <button class="outline-btn" type="button" data-admin-menu="ranking">
      🏆 Club Ranking Management
    </button>

    <button class="outline-btn" type="button" data-admin-menu="tournament">
      ⚽ Tournament Management
    </button>

    <button class="outline-btn" type="button" data-admin-menu="matches">
      📋 Match Results Management
    </button>

    <button class="outline-btn" type="button" data-admin-menu="live">
      🔴 Live Schedule Management
    </button>

    <button class="outline-btn" type="button" data-admin-menu="search">
      🔎 Player ID Search
    </button>

  </div>

  <button class="outline-btn" id="adminLogoutBtn" type="button">
    Logout
  </button>

</section>
</div>

    </section>
  `
};

// ===============================
// RENDER APP
// ===============================

function render(page) {
  if (!pages[page]) {
    page = 'home';
  }

  currentPage = page;

  const showBottomNav = navItems.some(
    item => item.id === page
  );

  appRoot.innerHTML = `
    <div class="app-shell">

      <header class="app-header">
        <div class="brand-mark">
          <div class="brand-crown">👑</div>

          <div>
            <strong>MGB <span>ROYAL FC</span></strong>
            <small>OFFICIAL CLUB APP</small>
          </div>
        </div>

        <div class="header-status">● ONLINE</div>
      </header>

      <main class="app-content">
        ${pages[page]}
      </main>

      ${
        showBottomNav
          ? `
            <nav class="bottom-nav">
              ${navItems.map(item => `
                <button
                  class="nav-item ${currentPage === item.id ? 'active' : ''}"
                  data-page="${item.id}"
                  aria-label="${item.label}"
                >
                  <span>${item.icon}</span>
                  <small>${item.label}</small>
                </button>
              `).join('')}
            </nav>
          `
          : `
            <div class="back-area">
              <button class="outline-btn" data-page="settings">
                ← Back to Settings
              </button>
            </div>
          `
      }

    </div>
  `;

  // Restore approved player profile on profile page
  if (page === 'profile' && currentPlayerData) {
    showPlayerProfile();
  }

  // Restore verified admin dashboard on admin page
  if (page === 'admin' && currentAdminData) {
    showAdminDashboard();
  }
}

// ===============================
// PLAYER PROFILE DISPLAY
// ===============================

function showPlayerProfile() {
  const form = appRoot.querySelector('#playerLoginForm');
  const profile = appRoot.querySelector('#playerProfile');

  if (!form || !profile || !currentPlayerData) return;

  form.hidden = true;
  profile.hidden = false;

  appRoot.querySelector('#profilePlayerName').textContent =
    currentPlayerData.playerName || 'Player';

  appRoot.querySelector('#profileGameId').textContent =
    'Game ID: ' + (currentPlayerData.gameId || 'Not available');
}

// ===============================
// ADMIN DASHBOARD DISPLAY
// ===============================

function showAdminDashboard() {
  const form = appRoot.querySelector('#adminLoginForm');
  const dashboard = appRoot.querySelector('#adminDashboard');

  if (!form || !dashboard || !currentAdminData) return;

  form.hidden = true;
  dashboard.hidden = false;

  const message = appRoot.querySelector('#adminLoginMessage');

  if (message) {
    message.textContent = 'Admin Login সফল হয়েছে!';
  }
}

// ===============================
// ADMIN LOGIN
// ===============================

appRoot.addEventListener('submit', async event => {

  if (event.target.id === 'adminLoginForm') {
    event.preventDefault();

    const email = appRoot.querySelector('#adminEmail').value.trim();
    const password = appRoot.querySelector('#adminPassword').value;
    const message = appRoot.querySelector('#adminLoginMessage');

    message.textContent = 'Admin Login হচ্ছে...';

    try {
      const credential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = credential.user;

      const adminDoc = await getDoc(
        doc(db, 'admins', user.uid)
      );

      if (
        !adminDoc.exists() ||
        adminDoc.data().role !== 'admin'
      ) {
        currentAdminData = null;
        await signOut(auth);
      
        message.textContent =
          'এই অ্যাকাউন্টের Admin Permission নেই!';
      
        return;
      }

      currentAdminData = adminDoc.data();
      currentPlayerData = null;

      showAdminDashboard();

    } catch (error) {
      console.error('Admin Login Error:', error);

      message.textContent =
  'Firebase Error: ' + error.code + ' — ' + error.message;
    }
  }

  // =============================
  // PLAYER LOGIN
  // =============================

  if (event.target.id === 'playerLoginForm') {
    event.preventDefault();

    const email = appRoot.querySelector('#playerEmail').value.trim();
    const password = appRoot.querySelector('#playerPassword').value;
    const message = appRoot.querySelector('#playerLoginMessage');

    message.textContent = 'Player Login হচ্ছে...';

    try {
      const credential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = credential.user;

      const playerDoc = await getDoc(
        doc(db, 'PlayerAccounts', user.uid)
      );

      if (
        !playerDoc.exists() ||
        playerDoc.data().status !== 'approved'
      ) {
        currentPlayerData = null;

        await signOut(auth);

        message.textContent =
          'তোমার Player Account এখনো Admin দ্বারা Approved হয়নি।';

        return;
      }

      currentPlayerData = playerDoc.data();
      currentAdminData = null;

      showPlayerProfile();

    } catch (error) {
      console.error('Player Login Error:', error);

      message.textContent =
  'Firebase Error: ' + error.code + ' — ' + error.message;
    }
  }
});

// ===============================
// BUTTON CLICKS
// ===============================

appRoot.addEventListener('click', async event => {

  const pageButton = event.target.closest('[data-page]');

  if (pageButton) {
    render(pageButton.dataset.page);
    return;
  }

  // Player Logout
  if (event.target.closest('#playerLogoutBtn')) {
    try {
      await signOut(auth);

      currentPlayerData = null;
      render('profile');

    } catch (error) {
      console.error('Player Logout Error:', error);
    }

    return;
  }

  // Admin Logout
  if (event.target.closest('#adminLogoutBtn')) {
    try {
      await signOut(auth);

      currentAdminData = null;
      render('admin');

    } catch (error) {
      console.error('Admin Logout Error:', error);
    }

    return;
  }


  // =============================
  // ADMIN MENU - PLAYER ACCOUNTS
  // =============================

  if (event.target.closest('[data-admin-menu="accounts"]')) {

    if (!currentAdminData) {
      alert('Admin permission required!');
      return;
    }

    const dashboard = appRoot.querySelector('#adminDashboard');
    let panel = appRoot.querySelector('#adminAccountManagementPanel');

    if (!panel) {
      panel = document.createElement('section');
      panel.id = 'adminAccountManagementPanel';
      panel.className = 'panel';

      const menu = dashboard.querySelector('.admin-menu-grid');
      menu.insertAdjacentElement('afterend', panel);
    }

    panel.innerHTML = '<h2>👤 Player Account Management</h2><p>Loading...</p>';

    try {
      const snapshot = await getDocs(
        collection(db, 'Registrations')
      );

      panel.innerHTML = `
        <h2>👤 Player Account Management</h2>
        <p>Total Applications: ${snapshot.size}</p>
        <div id="adminAccountRequestList"></div>
      `;

      const list = panel.querySelector('#adminAccountRequestList');

      if (snapshot.empty) {
        list.textContent = 'কোনো Player Account Application পাওয়া যায়নি।';
        return;
      }

      snapshot.forEach(requestDoc => {
        const data = requestDoc.data();

        const card = document.createElement('div');
        card.className = 'panel';

        const name = document.createElement('h3');
        name.textContent = data.playerName || 'Unknown Player';

        const email = document.createElement('p');
        email.textContent = 'Email: ' + (data.email || 'Not available');

        const gameId = document.createElement('p');
        const status = document.createElement('p');
status.textContent = 'Status: ' + (data.status || 'Not Set');
        gameId.textContent = 'Game ID: ' + (data.gameId || 'Not available');

        const requestId = document.createElement('p');
        requestId.textContent = 'Request ID: ' + requestDoc.id;

        card.append(name, email, gameId, status, requestId);
        list.appendChild(card);
      });

    } catch (error) {
      console.error('Player Account Management Error:', error);

      panel.textContent =
        'আবেদন লোড করা যায়নি: ' + error.message;
    }

    return;
  }


// =============================
// ADMIN MENU - CLUB MEMBERS
// =============================

if (event.target.closest('[data-admin-menu="members"]')) {

  if (!currentAdminData) {
    alert('Admin permission required!');
    return;
  }

  const dashboard = appRoot.querySelector('#adminDashboard');
  let panel = appRoot.querySelector('#adminMemberManagementPanel');

  if (!panel) {
    panel = document.createElement('section');
    panel.id = 'adminMemberManagementPanel';
    panel.className = 'panel';

    dashboard.querySelector('.admin-menu-grid')
      .insertAdjacentElement('afterend', panel);
  }

  panel.innerHTML = `
    <h2>🛡️ Club Member Management</h2>
    <p>Loading Members...</p>
  `;

  try {
    const snapshot = await getDocs(
      collection(db, 'Registrations')
    );

    const members = snapshot.docs.filter(member =>
      member.data().status === 'approved'
    );

    panel.innerHTML = `
      <h2>🛡️ Club Member Management</h2>
      <p>Total Approved Members: ${members.length}</p>
      <div id="adminMemberList"></div>
    `;

    const list = panel.querySelector('#adminMemberList');

    if (members.length === 0) {
      list.textContent = 'কোনো Approved Member পাওয়া যায়নি।';
      return;
    }


members.forEach(member => {
  const data = member.data();

  const card = document.createElement('div');
  card.className = 'panel';

  const name = document.createElement('h3');
  name.textContent = data.playerName || 'Unknown Player';

  const gameId = document.createElement('p');
  gameId.textContent = 'Game ID: ' + (data.gameId || 'N/A');

  const statusText = document.createElement('p');
  statusText.textContent = 'Member Status: Loading...';

  const select = document.createElement('select');
  select.innerHTML = `
    <option value="Active">Active</option>
    <option value="Left Club">Left Club</option>
    <option value="Removed">Removed</option>
  `;

  const saveBtn = document.createElement('button');
  saveBtn.type = 'button';
  saveBtn.textContent = 'Save Status';

  saveBtn.addEventListener('click', async () => {
    try {
      await setDoc(
        doc(db, 'ClubMembers', member.id),
        {
          playerName: data.playerName || 'Unknown Player',
          gameId: data.gameId || '',
          registrationId: member.id,
          status: select.value,
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );

      statusText.textContent = 'Member Status: ' + select.value;
      alert('Member Status Updated!');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  });

  card.append(name, gameId, statusText, select, saveBtn);
  list.appendChild(card);

  getDoc(doc(db, 'ClubMembers', member.id)).then(memberSnap => {
    if (memberSnap.exists()) {
      const savedStatus = memberSnap.data().status || 'Active';
      select.value = savedStatus;
      statusText.textContent = 'Member Status: ' + savedStatus;
    } else {
      select.value = 'Active';
      statusText.textContent = 'Member Status: Active (Not Saved Yet)';
    }
  });
});


  } catch (error) {
    console.error(error);
    panel.textContent = 'Member লোড করা যায়নি: ' + error.message;
  }

  return;
}


// =============================
// ADMIN MENU - CLUB RANKING
// =============================

if (event.target.closest('[data-admin-menu="ranking"]')) {

  if (!currentAdminData) {
    alert('Admin permission required!');
    return;
  }

  const dashboard = appRoot.querySelector('#adminDashboard');
  let panel = appRoot.querySelector('#adminRankingPanel');

  if (!panel) {
    panel = document.createElement('section');
    panel.id = 'adminRankingPanel';
    panel.className = 'panel';

    dashboard.querySelector('.admin-menu-grid')
      .insertAdjacentElement('afterend', panel);
  }

  panel.innerHTML = `
    <h2>🏆 Club Ranking Management</h2>
    <p>Loading Ranking...</p>
  `;

  try {
    const snapshot = await getDocs(collection(db, 'ClubMembers'));

    const members = snapshot.docs
      .map(item => item.data())
      .filter(item => item.status === 'Active');

    members.sort((a, b) =>
      (b.points || 0) - (a.points || 0)
    );

    panel.innerHTML = `
      <h2>🏆 Club Ranking Management</h2>
      <p>Active Members: ${members.length}</p>
      <div id="adminRankingList"></div>
    `;

    const list = panel.querySelector('#adminRankingList');

    members.forEach((member, index) => {
      const row = document.createElement('div');
      row.className = 'panel';

      const name = document.createElement('h3');
      name.textContent = `${index + 1}. ${member.playerName}`;

      const gameId = document.createElement('p');
      gameId.textContent = 'Game ID: ' + member.gameId;

      const points = document.createElement('p');
      points.textContent = 'Points: ' + (member.points || 0);

      row.append(name, gameId, points);
      list.appendChild(row);
    });

    if (members.length === 0) {
      list.textContent = 'Active Member পাওয়া যায়নি।';
    }

  } catch (error) {
    panel.textContent = 'Ranking Error: ' + error.message;
  }

  return;
}


 // =============================
 // ADMIN MENU - MATCH RESULTS
 // =============================

 if (event.target.closest('[data-admin-menu="matches"]')) {

  if (!currentAdminData) {
    alert('Admin permission required!');
    return;
  }

  const dashboard = appRoot.querySelector('#adminDashboard');
  let panel = appRoot.querySelector('#adminMatchResultsPanel');

  if (!panel) {
    panel = document.createElement('section');
    panel.id = 'adminMatchResultsPanel';
    panel.className = 'panel';
    dashboard.querySelector('.admin-menu-grid')
      .insertAdjacentElement('afterend', panel);
  }

  panel.innerHTML = `
    <h2>⚽ Match Results Management</h2>

    <label>Match Type</label>
    <select id="matchType">
      <option value="club">Club Match</option>
      <option value="tournament">Tournament Match</option>
    </select>

    <div id="tournamentBox" hidden>
      <label>Tournament ID</label>
      <input id="tournamentId" placeholder="Tournament ID">
      <button type="button" id="loadTournamentBtn">Load Tournament</button>

      <label>Select Match</label>
      <select id="tournamentMatchSelect">
        <option value="">Load Tournament first</option>
      </select>
    </div>

    <div class="match-input-grid">
      <div>
        <label>Player 1 Game ID</label>
        <input id="matchPlayer1">
      </div>
      <div>
        <label>Player 2 Game ID</label>
        <input id="matchPlayer2">
      </div>
      <div>
        <label>Player 1 Score</label>
        <input id="matchScore1" type="number" min="0">
      </div>
      <div>
        <label>Player 2 Score</label>
        <input id="matchScore2" type="number" min="0">
      </div>
    </div>

    <button type="button" id="saveMatchResultBtn">
      💾 Save Match Result
    </button>

    <p id="adminMatchMessage"></p>
  `;

  const typeSelect = panel.querySelector('#matchType');
  const tournamentBox = panel.querySelector('#tournamentBox');
  const tournamentIdInput = panel.querySelector('#tournamentId');
  const matchSelect = panel.querySelector('#tournamentMatchSelect');
  const message = panel.querySelector('#adminMatchMessage');

  let loadedTournament = null;
  let loadedTournamentId = '';

  typeSelect.addEventListener('change', () => {
    tournamentBox.hidden = typeSelect.value !== 'tournament';
    message.textContent = '';
  });

  panel.querySelector('#loadTournamentBtn').addEventListener('click', async () => {
    try {
      const tournamentId = tournamentIdInput.value.trim();

      if (!tournamentId) {
        message.textContent = 'Tournament ID লিখুন!';
        return;
      }

      const tournamentRef = doc(db, 'Tournaments', tournamentId);
      const tournamentSnap = await getDoc(tournamentRef);

      if (!tournamentSnap.exists()) {
        message.textContent = 'Tournament পাওয়া যায়নি!';
        return;
      }

      loadedTournament = tournamentSnap.data();
      loadedTournamentId = tournamentId;

      if (!Array.isArray(loadedTournament.bracket)) {
        message.textContent = 'Tournament Draw পাওয়া যায়নি!';
        return;
      }

      const pending = loadedTournament.bracket
        .map((match, index) => ({ ...match, _index: index }))
        .filter(match => match.status === 'pending');

      matchSelect.innerHTML = '<option value="">Select Pending Match</option>';

      pending.forEach(match => {
        const option = document.createElement('option');
        option.value = String(match._index);
        option.textContent =
          `${match.round} | ${match.side} | Match ${match.matchNumber} | ` +
          `${match.player1?.gameId || '?'} vs ${match.player2?.gameId || '?'}`;
        matchSelect.appendChild(option);
      });

      if (!pending.length) {
        message.textContent = 'কোনো Pending Match নেই।';
      } else {
        message.textContent =
          `${loadedTournament.name || 'Tournament'} লোড হয়েছে। Pending: ${pending.length}`;
      }

    } catch (error) {
      message.textContent = 'Load Error: ' + error.message;
    }
  });

  matchSelect.addEventListener('change', () => {
    if (!loadedTournament || matchSelect.value === '') return;

    const match = loadedTournament.bracket[Number(matchSelect.value)];

    panel.querySelector('#matchPlayer1').value =
      match.player1?.gameId || '';

    panel.querySelector('#matchPlayer2').value =
      match.player2?.gameId || '';
  });

  panel.querySelector('#saveMatchResultBtn').addEventListener('click', async () => {
    const player1 = panel.querySelector('#matchPlayer1').value.trim();
    const player2 = panel.querySelector('#matchPlayer2').value.trim();
    const score1Text = panel.querySelector('#matchScore1').value;
    const score2Text = panel.querySelector('#matchScore2').value;
    const score1 = Number(score1Text);
    const score2 = Number(score2Text);

    try {
      if (!player1 || !player2 || score1Text === '' || score2Text === '') {
        message.textContent = 'সব তথ্য পূরণ করুন!';
        return;
      }

      if (player1.toLowerCase() === player2.toLowerCase()) {
        message.textContent = 'একই Player দুইবার দেওয়া যাবে না!';
        return;
      }

      if (!Number.isInteger(score1) || !Number.isInteger(score2) ||
          score1 < 0 || score2 < 0) {
        message.textContent = 'সঠিক Score দিন!';
        return;
      }

      if (typeSelect.value === 'club') {
        if (score1 === score2) {
          message.textContent = 'Club Match-এ Draw অনুমোদিত নয়!';
          return;
        }

        const members = await getDocs(collection(db, 'ClubMembers'));
        const activeIds = members.docs
          .filter(item => item.data().status === 'Active')
          .map(item => String(item.data().gameId || '').trim().toLowerCase());

        if (!activeIds.includes(player1.toLowerCase()) ||
            !activeIds.includes(player2.toLowerCase())) {
          message.textContent = 'দুইজনকেই Active Club Member হতে হবে!';
          return;
        }

        await addDoc(collection(db, 'Matches'), {
          matchType: 'club',
          player1,
          player2,
          score1,
          score2,
          winner: score1 > score2 ? player1 : player2,
          createdAt: serverTimestamp(),
          createdBy: auth.currentUser.uid
        });

        message.textContent = 'Club Match Result Saved!';
        return;
      }

      if (!loadedTournament || !loadedTournamentId) {
        message.textContent = 'আগে Tournament Load করুন!';
        return;
      }

      if (matchSelect.value === '') {
        message.textContent = 'একটি Pending Match নির্বাচন করুন!';
        return;
      }

      if (score1 === score2) {
        message.textContent = 'Tournament Match-এ Draw দেওয়া যাবে না!';
        return;
      }

      const tournamentRef = doc(db, 'Tournaments', loadedTournamentId);
      const latestSnap = await getDoc(tournamentRef);

      if (!latestSnap.exists()) {
        throw new Error('Tournament পাওয়া যায়নি!');
      }

      const latest = latestSnap.data();

      if (latest.status !== 'live') {
        throw new Error('Tournament status live নয়। আগে Tournament Start করুন!');
      }

      const bracket = Array.isArray(latest.bracket) ? [...latest.bracket] : [];
      const index = Number(matchSelect.value);
      const current = bracket[index];

      if (!current || current.status !== 'pending') {
        throw new Error('এই Match আর Pending নেই। আবার Tournament Load করুন!');
      }

      const p1 = String(current.player1?.gameId || '').trim();
      const p2 = String(current.player2?.gameId || '').trim();

      if (
        p1.toLowerCase() !== player1.toLowerCase() ||
        p2.toLowerCase() !== player2.toLowerCase()
      ) {
        throw new Error('নির্বাচিত Match-এর Player ID পরিবর্তিত হয়েছে!');
      }

      const winner = score1 > score2 ? current.player1 : current.player2;
      const loser = score1 > score2 ? current.player2 : current.player1;
      const s1 = score1;
      const s2 = score2;

      bracket[index] = {
        ...current,
        score1: s1,
        score2: s2,
        winner,
        loser,
        status: 'completed'
      };

      const bracketMatchId =
        loadedTournamentId + '_' + current.matchNumber;

      const existingMatch = await getDocs(
        query(
          collection(db, 'Matches'),
          where('bracketMatchId', '==', bracketMatchId)
        )
      );

      const matchData = {
        matchType: 'tournament',
        tournamentId: loadedTournamentId,
        bracketMatchId,
        bracketMatchNumber: current.matchNumber,
        round: current.round,
        side: current.side || 'final',
        player1GameId: p1,
        player2GameId: p2,
        score1: s1,
        score2: s2,
        result: s1 > s2 ? 'player1' : 'player2',
        winnerGameId: winner.gameId,
        loserGameId: loser.gameId,
        createdBy: auth.currentUser.uid,
        updatedAt: serverTimestamp()
      };

      if (existingMatch.empty) {
        await addDoc(collection(db, 'Matches'), {
          ...matchData,
          createdAt: serverTimestamp()
        });
      } else {
        for (const item of existingMatch.docs) {
          await updateDoc(item.ref, matchData);
        }
      }

      const roundOrder = [
        'Round of 32',
        'Round of 16',
        'Quarter Final',
        'Semi Final',
        'Final'
      ];

      const nextMatchNumber = () =>
        Math.max(0, ...bracket.map(m => Number(m.matchNumber) || 0)) + 1;


        if (current.round === 'Final') {
          const rankingRows = buildTournamentFinalRanking(bracket);
        
          await updateDoc(tournamentRef, {
            bracket,
            champion: winner,
            runnerUp: loser,
            status: 'finished',
            finalRanking: rankingRows,
            finishedAt: serverTimestamp()
          });
        
          // ===== SAVE OFFICIAL LIFETIME CHAMPION =====
        
          if (latest.tournamentType === 'official') {
            const championsSnapshot = await getDocs(
              collection(db, 'TournamentChampions')
            );
        
            // একই Tournament-এর Champion দ্বিতীয়বার Save হবে না
            const alreadySaved = championsSnapshot.docs.some(
              item => item.data().tournamentId === loadedTournamentId
            );
        
            if (!alreadySaved) {
              const officialRecords = championsSnapshot.docs
                .map(item => item.data())
                .filter(item => item.tournamentType === 'official');
        
              const sessionNumber =
                Math.max(0, ...officialRecords.map(item =>
                  Number(item.sessionNumber) || 0
                )) + 1;
        
              await addDoc(collection(db, 'TournamentChampions'), {
                tournamentId: loadedTournamentId,
                tournamentName: latest.name || 'MGB Royal FC Tournament',
                tournamentType: 'official',
                sessionNumber,
                championName: winner.playerName || winner.name || winner.gameId,
                championGameId: winner.gameId,
                runnerUpName: loser.playerName || loser.name || loser.gameId,
                runnerUpGameId: loser.gameId,
                finalRanking: rankingRows,
                createdAt: serverTimestamp()
              });
            }
          }
        
          // Test Tournament হলে Lifetime Champion Save হবে না।
        }
        
      
      else {
        const side = current.side;

        if (!['left', 'right'].includes(side)) {
          throw new Error('Match-এর side সঠিক নয়!');
        }

        const sameSideRoundMatches = bracket
          .filter(m => m.round === current.round && m.side === side)
          .sort((a, b) => a.matchNumber - b.matchNumber);

        const completed =
          sameSideRoundMatches.length > 0 &&
          sameSideRoundMatches.every(m =>
            m.status === 'completed' && m.winner
          );

        if (completed && current.round !== 'Semi Final') {
          const roundIndex = roundOrder.indexOf(current.round);

          if (roundIndex < 0 || roundIndex >= roundOrder.length - 2) {
            throw new Error('Round Progression সঠিক নয়!');
          }

          const nextRound = roundOrder[roundIndex + 1];

          const alreadyCreated = bracket.some(m =>
            m.round === nextRound && m.side === side
          );

          if (!alreadyCreated) {
            const winners = sameSideRoundMatches.map(m => m.winner);

            if (![2, 4, 8].includes(winners.length)) {
              throw new Error('পরবর্তী রাউন্ডের Match সংখ্যা সঠিক নয়!');
            }

            if (winners.some(w => !w || !w.gameId)) {
              throw new Error('পরবর্তী রাউন্ডের Winner পাওয়া যায়নি!');
            }

            for (let i = 0; i < winners.length; i += 2) {
              bracket.push({
                matchNumber: nextMatchNumber(),
                round: nextRound,
                side,
                player1: winners[i],
                player2: winners[i + 1],
                score1: null,
                score2: null,
                winner: null,
                loser: null,
                status: 'pending'
              });
            }
          }
        }

        if (current.round === 'Semi Final') {
          const leftSemi = bracket.find(m =>
            m.round === 'Semi Final' && m.side === 'left'
          );

          const rightSemi = bracket.find(m =>
            m.round === 'Semi Final' && m.side === 'right'
          );

          const finalMatches = bracket.filter(m => m.round === 'Final');

          if (
            leftSemi?.status === 'completed' &&
            rightSemi?.status === 'completed' &&
            leftSemi.winner?.gameId &&
            rightSemi.winner?.gameId
          ) {
            if (finalMatches.length === 0) {
              bracket.push({
                matchNumber: nextMatchNumber(),
                round: 'Final',
                side: 'final',
                player1: leftSemi.winner,
                player2: rightSemi.winner,
                score1: null,
                score2: null,
                winner: null,
                loser: null,
                status: 'pending'
              });
            } else if (
              finalMatches.length === 1 &&
              finalMatches[0].status === 'pending'
            ) {
              const finalIndex = bracket.findIndex(m => m.round === 'Final');
              bracket[finalIndex] = {
                ...bracket[finalIndex],
                player1: leftSemi.winner,
                player2: rightSemi.winner
              };
            } else if (finalMatches.length > 1) {
              throw new Error('একাধিক Final Match পাওয়া গেছে!');
            }
          }
        }

        await updateDoc(tournamentRef, { bracket });
      }

      loadedTournament = {
        ...latest,
        bracket
      };

      message.textContent =
        `Tournament Result Saved! Winner: ${winner.gameId}`;

      panel.querySelector('#matchScore1').value = '';
      panel.querySelector('#matchScore2').value = '';

      const loadButton = panel.querySelector('#loadTournamentBtn');
      loadButton.click();

    } catch (error) {
      console.error('Match Result Error:', error);
      message.textContent = 'Error: ' + error.message;
    }
  });

  return;
}


// =============================
// ADMIN MENU - MATCH RESULTS
// =============================

if (event.target.closest('[data-admin-menu="match-results"]')) {
  if (!currentAdminData) {
    alert('Admin permission required!');
    return;
  }

  const dashboard = appRoot.querySelector('#adminDashboard');

  dashboard.innerHTML = `
    <section class="admin-panel">
      <h2>⚽ Match Results Management</h2>

      <label>Match Type</label>
      <select id="matchType">
        <option value="club">Club Match</option>
        <option value="tournament">Tournament Match</option>
      </select>

      <div id="tournamentControls" style="display:none;">
        <label>Tournament ID</label>
        <input id="tournamentId" placeholder="Enter Tournament ID">
        <button id="loadTournamentBtn">Load Tournament</button>

        <label>Select Pending Match</label>
        <select id="tournamentMatchSelect">
          <option value="">Load tournament first</option>
        </select>
      </div>

      <div class="match-input-grid">
        <div>
          <label>Player 1 Game ID</label>
          <input id="matchPlayer1" placeholder="Player 1 Game ID">
          <label>Score 1</label>
          <input id="matchScore1" type="number" min="0">
        </div>
        <div>
          <label>Player 2 Game ID</label>
          <input id="matchPlayer2" placeholder="Player 2 Game ID">
          <label>Score 2</label>
          <input id="matchScore2" type="number" min="0">
        </div>
      </div>

      <button id="saveMatchResultBtn">Save Match Result</button>
      <p id="matchResultMessage"></p>
    </section>
  `;

  const matchType = dashboard.querySelector('#matchType');
  const tournamentControls = dashboard.querySelector('#tournamentControls');
  const tournamentIdInput = dashboard.querySelector('#tournamentId');
  const matchSelect = dashboard.querySelector('#tournamentMatchSelect');
  const message = dashboard.querySelector('#matchResultMessage');

  let loadedTournament = null;

  matchType.addEventListener('change', () => {
    tournamentControls.style.display =
      matchType.value === 'tournament' ? 'block' : 'none';
    loadedTournament = null;
    matchSelect.innerHTML = '<option value="">Load tournament first</option>';
  });

  dashboard.querySelector('#loadTournamentBtn').addEventListener('click', async () => {
    try {
      const tournamentId = tournamentIdInput.value.trim();
      if (!tournamentId) {
        alert('Tournament ID দিন!');
        return;
      }

      const tournamentRef = doc(db, 'Tournaments', tournamentId);
      const tournamentSnap = await getDoc(tournamentRef);

      if (!tournamentSnap.exists()) {
        alert('Tournament পাওয়া যায়নি!');
        return;
      }

      loadedTournament = {
        id: tournamentSnap.id,
        ...tournamentSnap.data()
      };

      const pendingMatches = (loadedTournament.bracket || [])
        .filter(match => match.status === 'pending');

      matchSelect.innerHTML = pendingMatches.length
        ? pendingMatches.map(match => `
            <option value="${match.matchNumber}">
              Match ${match.matchNumber} - ${match.round}
            </option>
          `).join('')
        : '<option value="">No pending matches</option>';

      message.textContent =
        `Tournament loaded. Status: ${loadedTournament.status}`;
    } catch (error) {
      console.error(error);
      alert('Tournament load failed: ' + error.message);
    }
  });

  matchSelect.addEventListener('change', () => {
    if (!loadedTournament) return;

    const selected = (loadedTournament.bracket || []).find(
      match => String(match.matchNumber) === matchSelect.value
    );

    if (selected) {
      dashboard.querySelector('#matchPlayer1').value =
        selected.player1?.gameId || '';
      dashboard.querySelector('#matchPlayer2').value =
        selected.player2?.gameId || '';
    }
  });

  dashboard.querySelector('#saveMatchResultBtn').addEventListener('click', async () => {
    try {
      const gameId1 = dashboard.querySelector('#matchPlayer1').value.trim();
      const gameId2 = dashboard.querySelector('#matchPlayer2').value.trim();
      const score1Text = dashboard.querySelector('#matchScore1').value;
      const score2Text = dashboard.querySelector('#matchScore2').value;

      if (!gameId1 || !gameId2 || score1Text === '' || score2Text === '') {
        alert('সব তথ্য পূরণ করুন!');
        return;
      }

      const score1 = Number(score1Text);
      const score2 = Number(score2Text);

      if (!Number.isInteger(score1) || !Number.isInteger(score2) ||
          score1 < 0 || score2 < 0) {
        alert('সঠিক স্কোর দিন!');
        return;
      }

      if (gameId1 === gameId2) {
        alert('একই Player দুইবার দেওয়া যাবে না!');
        return;
      }

      if (score1 === score2) {
        alert('ড্র ফলাফল গ্রহণ করা হচ্ছে না।');
        return;
      }

      const winnerGameId = score1 > score2 ? gameId1 : gameId2;
      const loserGameId = score1 > score2 ? gameId2 : gameId1;

      if (matchType.value === 'club') {
        const membersSnap = await getDocs(
          query(collection(db, 'ClubMembers'), where('status', '==', 'Active'))
        );

        const activeIds = membersSnap.docs.map(d => d.data().gameId);

        if (!activeIds.includes(gameId1) || !activeIds.includes(gameId2)) {
          alert('দুইজনকেই Active Club Member হতে হবে!');
          return;
        }

        await addDoc(collection(db, 'Matches'), {
          matchType: 'club',
          player1GameId: gameId1,
          player2GameId: gameId2,
          score1,
          score2,
          result: score1 > score2 ? 'player1' : 'player2',
          winnerGameId,
          loserGameId,
          createdBy: auth.currentUser.uid,
          createdAt: serverTimestamp()
        });

        message.textContent = 'Club match result saved successfully!';
        return;
      }

      if (!loadedTournament) {
        alert('আগে Tournament Load করুন!');
        return;
      }

      if (loadedTournament.status !== 'live') {
        alert('Tournament এখন Live নয়। Status: ' + loadedTournament.status);
        return;
      }

      const selectedMatch = loadedTournament.bracket.find(
        match => String(match.matchNumber) === matchSelect.value &&
                 match.status === 'pending'
      );

      if (!selectedMatch) {
        alert('Pending match পাওয়া যায়নি!');
        return;
      }

      if (
        selectedMatch.player1?.gameId !== gameId1 ||
        selectedMatch.player2?.gameId !== gameId2
      ) {
        alert('Selected match-এর Player Game ID মিলছে না!');
        return;
      }

      const tournamentRef = doc(db, 'Tournaments', loadedTournament.id);
      const bracket = [...loadedTournament.bracket];
      const index = bracket.findIndex(
        match => String(match.matchNumber) === String(selectedMatch.matchNumber)
      );

      const winner = score1 > score2
        ? selectedMatch.player1
        : selectedMatch.player2;

      const loser = score1 > score2
        ? selectedMatch.player2
        : selectedMatch.player1;

      bracket[index] = {
        ...selectedMatch,
        score1,
        score2,
        winner,
        loser,
        status: 'completed'
      };

      const roundOrder = [
        'Round of 32',
        'Round of 16',
        'Quarter Final',
        'Semi Final',
        'Final'
      ];

      const roundIndex = roundOrder.indexOf(selectedMatch.round);
      const updateData = { bracket };


      if (selectedMatch.round === 'Final') {
        updateData.champion = winner;
        updateData.runnerUp = loser;
        updateData.status = 'finished';
      
        const rankingRows = buildTournamentFinalRanking(bracket);
      
        // Website-এর finalRanking format-এর সঙ্গে মিল রাখা
        updateData.finalRanking = rankingRows.map(item => ({
          rank: item.rank,
          cells: [
            item.playerName,
            item.P,
            item.W,
            item.D,
            item.L,
            item.GF,
            item.GA,
            item.GD,
            item.Pts
          ]
        }));
      
        updateData.finishedAt = serverTimestamp();
      }
      
      
      else if (selectedMatch.round === 'Semi Final') {
        const leftDone = bracket
          .filter(m => m.round === 'Semi Final' && m.side === 'left')
          .every(m => m.status === 'completed');

        const rightDone = bracket
          .filter(m => m.round === 'Semi Final' && m.side === 'right')
          .every(m => m.status === 'completed');

        if (leftDone && rightDone &&
            !bracket.some(m => m.round === 'Final')) {
          const leftWinner = bracket.find(
            m => m.round === 'Semi Final' && m.side === 'left'
          )?.winner;
          const rightWinner = bracket.find(
            m => m.round === 'Semi Final' && m.side === 'right'
          )?.winner;

          if (leftWinner && rightWinner) {
            bracket.push({
              matchNumber: Math.max(...bracket.map(m => m.matchNumber)) + 1,
              round: 'Final',
              side: 'final',
              player1: leftWinner,
              player2: rightWinner,
              score1: null,
              score2: null,
              winner: null,
              loser: null,
              status: 'pending'
            });
            updateData.bracket = bracket;
          }
        }
      } else if (roundIndex >= 0 && roundIndex < 3) {
        const sameRound = bracket.filter(
          m => m.round === selectedMatch.round &&
               m.side === selectedMatch.side
        );

        if (sameRound.every(m => m.status === 'completed')) {
          const winners = sameRound
            .sort((a, b) => a.matchNumber - b.matchNumber)
            .map(m => m.winner);

          const nextRound = roundOrder[roundIndex + 1];

          for (let i = 0; i < winners.length; i += 2) {
            if (winners[i] && winners[i + 1]) {
              bracket.push({
                matchNumber: Math.max(...bracket.map(m => m.matchNumber)) + 1,
                round: nextRound,
                side: selectedMatch.side,
                player1: winners[i],
                player2: winners[i + 1],
                score1: null,
                score2: null,
                winner: null,
                loser: null,
                status: 'pending'
              });
            }
          }

          updateData.bracket = bracket;
        }
      }

      const matchesQuery = query(
        collection(db, 'Matches'),
        where('bracketMatchId', '==',
          loadedTournament.id + '_' + selectedMatch.matchNumber)
      );

      const existingMatches = await getDocs(matchesQuery);

      const matchData = {
        matchType: 'tournament',
        tournamentId: loadedTournament.id,
        bracketMatchId: loadedTournament.id + '_' + selectedMatch.matchNumber,
        bracketMatchNumber: selectedMatch.matchNumber,
        round: selectedMatch.round,
        side: selectedMatch.side || 'final',
        player1GameId: gameId1,
        player2GameId: gameId2,
        score1,
        score2,
        result: score1 > score2 ? 'player1' : 'player2',
        winnerGameId,
        loserGameId,
        createdBy: auth.currentUser.uid,
        updatedAt: serverTimestamp()
      };

      if (existingMatches.empty) {
        await addDoc(collection(db, 'Matches'), {
          ...matchData,
          createdAt: serverTimestamp()
        });
      } else {
        await updateDoc(existingMatches.docs[0].ref, matchData);
      }

      await updateDoc(tournamentRef, updateData);


if (updateData.status === 'finished') {
  const championsSnapshot = await getDocs(
    collection(db, 'TournamentChampions')
  );

  // একই Tournament-এর Champion Record আগে আছে কি না
  const existingChampion = championsSnapshot.docs.find(item =>
    item.data().tournamentId === loadedTournament.id
  );

  const highestSession = championsSnapshot.docs.reduce(
    (max, item) => Math.max(
      max,
      Number(item.data().sessionNumber || 0)
    ),
    0
  );

  const sessionNumber = existingChampion
    ? Number(existingChampion.data().sessionNumber || highestSession + 1)
    : highestSession + 1;

  const championRef = existingChampion
    ? doc(db, 'TournamentChampions', existingChampion.id)
    : doc(db, 'TournamentChampions', loadedTournament.id);

  await setDoc(championRef, {
    tournamentId: loadedTournament.id,
    tournamentName:
      loadedTournament.name ||
      loadedTournament.tournamentName ||
      'MGB Royal FC Tournament',

    sessionNumber,

    championName:
      winner.playerName ||
      winner.name ||
      winner.gameId,

    championGameId: winner.gameId,

    runnerUpName:
      loser.playerName ||
      loser.name ||
      loser.gameId,

    runnerUpGameId: loser.gameId,

    finalRanking: updateData.finalRanking,

    createdAt: existingChampion
      ? existingChampion.data().createdAt || serverTimestamp()
      : serverTimestamp()
  }, { merge: true });
}


      loadedTournament.bracket = bracket;
      loadedTournament.status = updateData.status || loadedTournament.status;

      message.textContent = 'Tournament match result saved successfully!';
      alert('Match Result সফলভাবে Save হয়েছে!');
    } catch (error) {
      console.error(error);
      alert('Save failed: ' + error.message);
    }
  });

  return;
}


function buildTournamentFinalRanking(bracket) {
  const players = new Map();

  bracket.forEach(match => {
    if (match.status !== 'completed') return;

    const p1 = match.player1;
    const p2 = match.player2;

    if (!p1 || !p2) return;

    [p1, p2].forEach(player => {
      const id = player.gameId;

      if (!players.has(id)) {
        players.set(id, {
          player,
          P: 0,
          W: 0,
          D: 0,
          L: 0,
          GF: 0,
          GA: 0,
          GD: 0,
          Pts: 0,
          round: match.round
        });
      }
    });

    const a = players.get(p1.gameId);
    const b = players.get(p2.gameId);

    a.P++;
    b.P++;

    a.GF += Number(match.score1 || 0);
    a.GA += Number(match.score2 || 0);

    b.GF += Number(match.score2 || 0);
    b.GA += Number(match.score1 || 0);

    if (match.score1 > match.score2) {
      a.W++;
      a.Pts += 3;
      b.L++;
    } else if (match.score2 > match.score1) {
      b.W++;
      b.Pts += 3;
      a.L++;
    } else {
      a.D++;
      b.D++;
      a.Pts++;
      b.Pts++;
    }
  });

  players.forEach(item => {
    item.GD = item.GF - item.GA;
  });

  const finalMatch = bracket.find(
    match => match.round === 'Final' &&
             match.status === 'completed'
  );

  if (!finalMatch || !finalMatch.winner || !finalMatch.loser) {
    throw new Error('Final Match সম্পন্ন হয়নি!');
  }

  const championId = finalMatch.winner.gameId;
  const runnerUpId = finalMatch.loser.gameId;

  const rows = [...players.entries()].sort(([idA, a], [idB, b]) => {
    if (idA === championId) return -1;
    if (idB === championId) return 1;
    if (idA === runnerUpId) return -1;
    if (idB === runnerUpId) return 1;

    return b.Pts - a.Pts ||
           b.GD - a.GD ||
           b.GF - a.GF ||
           b.W - a.W;
  });

  return rows.map(([id, item], index) => ({
    rank: index + 1,
    gameId: id,
    playerName: item.player.playerName || id,
    P: item.P,
    W: item.W,
    D: item.D,
    L: item.L,
    GF: item.GF,
    GA: item.GA,
    GD: item.GD,
    Pts: item.Pts
  }));
}


  // Player Search
  if (event.target.closest('#searchPlayerBtn')) {
    const input = appRoot.querySelector('#playerSearch');
    const result = appRoot.querySelector('#playerSearchResult');

    if (input && result) {
      const searchValue = input.value.trim();

      result.textContent = searchValue
        ? 'Player search Firebase-এর সাথে সংযুক্ত হলে ফলাফল দেখাবে।'
        : 'অনুগ্রহ করে Player ID অথবা Game ID লিখুন।';
    }
  }
});

// ===============================
// FIREBASE AUTH STATE
// ===============================

onAuthStateChanged(auth, async user => {
  if (!user) {
    currentPlayerData = null;
    currentAdminData = null;
    return;
  }

  try {
    const adminDoc = await getDoc(
      doc(db, 'admins', user.uid)
    );

    if (
      adminDoc.exists() &&
      adminDoc.data().role === 'admin'
    ) {
      currentAdminData = adminDoc.data();
      currentPlayerData = null;

      if (currentPage === 'admin') {
        showAdminDashboard();
      }

      return;
    }

    const playerDoc = await getDoc(
      doc(db, 'PlayerAccounts', user.uid)
    );

    if (
      playerDoc.exists() &&
      playerDoc.data().status === 'approved'
    ) {
      currentPlayerData = playerDoc.data();
      currentAdminData = null;

      if (currentPage === 'profile') {
        showPlayerProfile();
      }

      return;
    }

  } catch (error) {
    console.error('Auth State Error:', error);
  }
});

// ===============================
// START APP
// ===============================

render('home');
