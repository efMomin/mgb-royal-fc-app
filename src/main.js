
import './app.css';
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "firebase/auth";

import {
  getFirestore,
  getDoc,
  getDocs,
  collection,
  addDoc,
  serverTimestamp,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  updateDoc,
  setDoc,
  deleteDoc,
  doc
} from 'firebase/firestore';
const firebaseConfig = {
  apiKey: "AIzaSyBVCsm5FVWJyvWv2w9oEbTa1DvjUdRnfwA",
  authDomain: "momin-gaming-bd-2770b.firebaseapp.com",
  projectId: "momin-gaming-bd-2770b",
  storageBucket: "momin-gaming-bd-2770b.firebasestorage.app",
  messagingSenderId: "576985253503",
  appId: "1:576985253503:web:10e4f0348caa5f304ba14a"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export const db = getFirestore(app);
document.querySelector('#app').innerHTML = `

<style> 
*{box-sizing:border-box;margin:0;padding:0}
body{background:#0b1020;color:#fff;font-family:Arial,sans-serif}
header{padding:20px;background:#111a2e;border-bottom:1px solid #263653}
.logo{color:#00e5a0;font-size:23px;font-weight:bold}
nav{margin-top:15px;display:flex;gap:18px;flex-wrap:wrap}
nav a{color:#ddd;text-decoration:none;font-size:14px}
.hero{text-align:center;padding:55px 18px 35px}
.hero h1{font-size:34px;margin-bottom:12px;color:#00e5a0}.hero h1 span{color:#00e5a0}
.hero p{color:#aab6ca;line-height:1.7}
.btn{display:inline-block;background:#00e5a0;color:#07130f;padding:13px 22px;border:0;border-radius:8px;font-weight:bold;margin-top:20px;text-decoration:none}
.container{max-width:850px;margin:auto;padding:18px}
.card{background:#17213a;border:1px solid #293957;border-radius:13px;padding:20px;margin:15px 0}
h2{font-size:21px;margin-bottom:15px;color:#00e5a0}
.info{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.info div{background:#101a30;padding:14px;border-radius:9px}
small{color:#9eabc0}
.slots {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  width: 100%;
  align-items: stretch;
}

#slotList > div {
  width: 100%;
  min-width: 0;
}

#slotList > div > div {
  min-width: 0;
  height: 100%;
}
.slot{background:#101a30;border:1px solid #293957;padding:13px 5px;text-align:center;border-radius:8px;color:#9eabc0;font-size:13px}
input{width:100%;padding:14px;margin:7px 0 14px;background:#101a30;border:1px solid #34445f;border-radius:8px;color:white;font-size:15px}
label{color:#cbd5e1;font-size:14px}
button{cursor:pointer}
.note{color:#9eabc0;font-size:13px;line-height:1.6}
footer{text-align:center;padding:25px;color:#8b9ab2}
@media(max-width:450px){
  .hero h1{font-size:27px}
  
  .info{grid-template-columns:1fr}
  }
</style>

<header>
  <div class="logo">🏆 MOMIN GAMING BD</div>
  <nav>
    <a href="#home">Home</a>
    <a href="#details">Tournament</a>
    <a href="#slots">Slots</a>
    <a href="#register">Registration</a>
    <a href="#finalResults">Final Results</a>
    <a href="#playerAccountRegistration">Player Registration</a>
<a href="#playerLogin">Player Login</a>
  </nav>

</header>

<section class="hero" id="home">
  <h1>MOMIN <span>GAMING CUP</span></h1>
  <p>Welcome to Momin Gaming Bd<br>Join the ultimate eFootball gaming tournament!</p>
  <a class="btn" href="#register">FREE REGISTRATION</a>
</section>

<main class="container">
  <section class="card" id="details">
    <h2>🎮 Tournament Details</h2>
    <div class="info">
      <div><small>Game</small><p>eFootball</p></div>
      <div><small>Total Players</small><p>32 Players</p></div>
      <div><small>Match System</small><p>Knockout</p></div>
      <div><small>Registration</small><p>Free</p></div>
    </div>
  </section>

  <section class="card" id="slots">
  <h2>👥 Tournament Participants (<span id="publicParticipantCount">0</span> / 32)</h2>
  <div class="slots" id="slotList">
    <p class="note">Tournament Player Loading...</p>
  </div>
</section>

<section class="card" id="ranking">
<h2>🏆 Player Ranking</h2>

<div style="overflow-x:auto">
  <table style="width:100%; border-collapse:collapse; text-align:center">
    <thead>
      <tr>
        <th>Rank</th>
        <th>Player</th>
        <th>P</th>
        <th>W</th>
        <th>D</th>
        <th>L</th>
        <th>GF</th>
        <th>GA</th>
        <th>GD</th>
        <th>Pts</th>
      </tr>
    </thead>
    <tbody id="rankingTableBody">
      <tr>
        <td colspan="10">Loading Ranking...</td>
      </tr>
    </tbody>
  </table>
</div>
</section>

  <section class="card" id="register">
    <h2>📝 Player Registration</h2>
    <form id="regForm">
      <label>Player Name</label>
      <input id="playerName" placeholder="Enter your name" required>
      <label>eFootball Game ID</label>
      <input id="gameId" placeholder="Enter your Game ID" required>
      <label>Team Name</label>
<input id="teamName" type="text" placeholder="Enter your team name" required>
   <label>Email Address</label>
   <input id="email" type="email" placeholder="Enter your email" required>

   <label>Password</label>
   <input id="password" type="password" placeholder="Create a password" required>
      <button class="btn" type="submit">Submit Registration</button>
    </form>
    <p class="note" id="message" style="margin-top:12px"></p>
    </section>
    
    <section class="card" id="tournamentApplication">
  <h2>🏆 Tournament Application</h2>
  <div style="
  background:#181818;
  border:1px solid #C9A227;
  border-radius:10px;
  padding:15px;
  margin:15px 0;
  text-align:center;
">
  <h3 style="color:#FFD700;">
    📢 Tournament-এ অংশ নিতে আমাদের YouTube Channel Subscribe করুন!
  </h3>

  <p style="color:#fff;">
    আমাদের eFootball Tournament-এর সকল আপডেট পেতে
    Momin Gaming Bd Channel Subscribe করুন।
  </p>

  <a
    href="https://www.youtube.com/@MominGaming-Bd"
    target="_blank"
    rel="noopener noreferrer"
    style="
      display:inline-block;
      background:#D90000;
      color:white;
      padding:12px 22px;
      border-radius:8px;
      text-decoration:none;
      font-weight:bold;
    "
  >
    ▶ SUBSCRIBE NOW
  </a>

  <p style="color:#FFD700;font-size:12px;">
    Subscribe করে Screenshot দিয়ে Registration সম্পন্ন করুন।
  </p>
</div>

  <form id="tournamentApplicationForm">
    <label>Player Name</label>
    <input id="tournamentPlayerName" type="text"
      placeholder="Enter your name" required>

    <label>eFootball Game ID</label>
    <input id="tournamentGameId" type="text"
      placeholder="Enter your Game ID" required>

    <label>WhatsApp Number</label>
    <input id="tournamentWhatsapp" type="tel"
      placeholder="01XXXXXXXXX" required>
      <label>📸 YouTube Subscribe Screenshot (Required)</label>
      <input
        id="tournamentProof"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        required
      >
      <p class="note">
        YouTube Channel Subscribe করার Screenshot আপলোড করো।
        সর্বোচ্চ 5 MB।
      </p>
    <button class="btn" type="submit">
      Apply for Tournament
    </button>

    <p id="tournamentApplicationMessage"></p>
  </form>
</section>
<div style="
  background:linear-gradient(145deg,#10291b,#151515);
  border:2px solid #25D366;
  border-radius:14px;
  padding:20px;
  margin-top:20px;
  text-align:center;
  box-shadow:0 0 12px rgba(37,211,102,0.2);
">
  <h3 style="color:#25D366;font-size:21px;">
    💚 JOIN OUR OFFICIAL WHATSAPP GROUP
  </h3>

  <p style="color:#fff;font-size:15px;line-height:1.7;">
    🏆 MGB ROYAL FC Tournament-এর সঙ্গে যুক্ত থাকুন!
    <br>
    ম্যাচের সময়সূচি, গুরুত্বপূর্ণ ঘোষণা, Tournament Updates
    এবং নতুন খবর সবার আগে পেতে এখনই আমাদের WhatsApp Group-এ যোগ দিন।
  </p>

  <p style="color:#FFD700;font-weight:bold;">
    ⚡ কোনো গুরুত্বপূর্ণ আপডেট যেন মিস না হয়!
  </p>

  <a
    href="https://chat.whatsapp.com/JnE4XAXSBot9G5pUfwBYAL?s=cl&p=a&iam=2"
    target="_blank"
    rel="noopener noreferrer"
    style="
      display:block;
      background:#25D366;
      color:#071b0e;
      padding:14px;
      border-radius:9px;
      text-decoration:none;
      font-size:17px;
      font-weight:bold;
      margin-top:15px;
    "
  >
    💬 JOIN WHATSAPP GROUP NOW
  </a>
</div>

<!-- ===== PUBLIC TOURNAMENT SLOTS ===== -->

<section class="card" id="publicTournamentSlots">

  <h2>🏆 MGB ROYAL FC — TOURNAMENT SLOTS</h2>

  <p style="color:#FFD700;text-align:center;">
    Registered Players:
    <strong>
      <span id="publicParticipantCount">0</span> / 32
    </strong>
  </p>

  <div id="slotList">
    Loading Tournament Slots...
  </div>

</section>

<!-- ===== END PUBLIC TOURNAMENT SLOTS ===== -->

<section class="card" id="login">
  <h2>🔐 ADMIN LOGIN</h2>
  <p style="color:#FFD700;">
    শুধুমাত্র MGB ROYAL FC Admin-এর জন্য
  </p>

  <form id="loginForm" onsubmit="event.preventDefault();">
    <label>Email Address</label>
    <input
      id="loginEmail"
      type="email"
      placeholder="Enter Admin Email"
      required
    >

    <label>Password</label>
    <input
      id="loginPassword"
      type="password"
      placeholder="Enter Admin Password"
      required
    >

    <button class="btn" type="submit">ADMIN LOGIN</button>
  </form>

  <p id="loginMessage" style="margin-top:12px"></p>
</section>


<!-- ===== PLAYER ACCOUNT REGISTRATION ===== -->
<section class="card" id="playerAccountRegistration">
  <h2>📝 PLAYER ACCOUNT REGISTRATION</h2>
  <p style="color:#FFD700;margin-bottom:15px;">
    শুধু MGB Royal FC Approved Club Member এবং Tournament Slot-এ যুক্ত Player-দের জন্য।
  </p>

  <form id="playerAccountRegistrationForm">
    <label>Player Name</label>
    <input id="accountPlayerName" type="text" placeholder="Enter Player Name" required>

    <label>eFootball Game ID</label>
    <input id="accountGameId" type="text" placeholder="Enter eFootball Game ID" required>

    <label>Email Address</label>
    <input id="accountEmail" type="email" placeholder="Enter Email Address" required>

    <label>Password</label>
    <input id="accountPassword" type="password" minlength="6" placeholder="At least 6 characters" required>

    <button class="btn" type="submit">CREATE PLAYER ACCOUNT</button>
  </form>

  <p id="playerAccountRegistrationMessage" style="margin-top:12px;"></p>
</section>
<!-- ===== END PLAYER ACCOUNT REGISTRATION ===== -->


<!-- ===== PLAYER LOGIN ===== -->
<section class="card" id="playerLogin">
  <h2>⚽ PLAYER LOGIN</h2>

  <p style="color:#FFD700;margin-bottom:15px;">
    MGB ROYAL FC Player Account Login
  </p>

  <form id="playerLoginForm">
    <label>Email Address</label>
    <input
      id="playerLoginEmail"
      type="email"
      placeholder="Enter Player Email"
      required
    >

    <label>Password</label>
    <input
      id="playerLoginPassword"
      type="password"
      placeholder="Enter Player Password"
      required
    >

    <button class="btn" type="submit">
      PLAYER LOGIN
    </button>
  </form>

  <p id="playerLoginMessage" style="margin-top:12px;"></p>
</section>
<!-- ===== END PLAYER LOGIN ===== -->


<!-- ===== PLAYER DASHBOARD ===== -->
<section class="card" id="playerDashboard" hidden>
  <h2 style="color:#FFD700;">⚽ PLAYER DASHBOARD</h2>

  <p>স্বাগতম, <strong id="dashboardPlayerName"></strong></p>

  <div style="border:1px solid #D4AF37;padding:15px;border-radius:10px;margin-top:15px;">
    <p><strong>Player Name:</strong> <span id="dashboardName"></span></p>
    <p><strong>eFootball Game ID:</strong> <span id="dashboardGameId"></span></p>
    <p><strong>Email:</strong> <span id="dashboardEmail"></span></p>
    <p><strong>Account Type:</strong> <span id="dashboardAccountType"></span></p>
    <p><strong>Account Status:</strong> <span id="dashboardAccountStatus">Approved</span></p>
  </div>

  <button class="btn" id="playerLogoutButton" type="button"
    style="margin-top:15px;background:#a00000;">
    PLAYER LOGOUT
  </button>
</section>
<!-- ===== END PLAYER DASHBOARD ===== -->


<section class="card" id="adminDashboard" hidden>
<h2>👑 Admin Dashboard</h2>

<!-- Tournament Management -->
<div class="card" id="tournamentManagement">
  <h3>🏆 Tournament Management</h3>

  <input
    id="tournamentName"
    type="text"
    placeholder="Enter Tournament Name"
  >
<select id="tournamentType">
  <option value="official">Official Tournament</option>
    <option value="test">Test Tournament</option>
    </select>
  <button class="btn" type="button" id="createTournamentBtn">
    Create Tournament
  </button>

  <button class="btn" type="button" id="startTournamentBtn">
    Start Tournament
  </button>
  <button class="btn" type="button" id="randomDrawBtn">
  🎲 Random Draw
</button>

  <button class="btn" type="button" id="finishTournamentBtn">
    Finish Tournament
  </button>

  <p id="tournamentStatus">No Active Tournament</p>
  <p id="tournamentTimer">00:00:00</p>
  <hr>
<h3>👥 Tournament Participants</h3>
<p id="tournamentParticipantCount">
  Selected: 0 / 32
</p>
<div id="tournamentParticipants">
  No players selected yet.
</div>
<hr>
<h3>🏆 Tournament Bracket</h3>
<div id="tournamentBracket">
  Random Draw এখনো হয়নি।
</div>
</div>

<hr>

<h3>📩 Pending Tournament Applications</h3>
<div id="pendingTournamentApplications">
  Loading...
</div>

<h3>✅ Approved Tournament Applicants</h3>
<div id="approvedTournamentApplications">
  Loading...
</div>

<hr>
<h3>⏳ Pending Players</h3>
<div id="pendingPlayers">
  Loading...
</div>

<hr>

<h3>🏆 Approved Players</h3>
<div id="approvedPlayers">
  Loading...
</div>
<hr>

<h3>🏆 Club Ranking</h3>

<div id="rankingBoard">

  <table>
    <thead>
      <tr>
        <th>Rank</th>
        <th>Player</th>
        <th>P</th>
        <th>W</th>
        <th>D</th>
        <th>L</th>
        <th>GF</th>
        <th>GA</th>
        <th>GD</th>
        <th>Pts</th>
      </tr>
    </thead>

    <tbody id="clubRankingTableBody">
      <tr>
        <td colspan="10">Loading Ranking...</td>
      </tr>
    </tbody>
  </table>

</div>

<!-- ===== CLUB HALL OF FAME ===== -->
<div id="clubHallOfFame"></div>
<!-- ===== END CLUB HALL OF FAME ===== -->

<hr>

<h3>🔍 Player ID Search</h3>

<div id="playerSearch">
  <label>Enter Permanent Player ID</label>
  <input
    id="searchPlayerId"
    type="text"
    placeholder="Example: MGB-947-935-183"
  >
  <button class="btn" type="button" id="searchPlayerBtn">
    Search Player
  </button>
  <div id="playerSearchResult">
    Search a Player ID to see player details.
  </div>
</div>

<hr>
<h3>⚽ Match Management</h3>

<div id="matchManagement">
  <form id="matchForm">

    <label>Player 1 Game ID</label>
    <input id="player1" type="text" required
      placeholder="Enter Player 1 Game ID">

    <label>Player 2 Game ID</label>
    <input id="player2" type="text" required
      placeholder="Enter Player 2 Game ID">

    <label>Player 1 Score</label>
    <input id="score1" type="number" min="0" required>

    <label>Player 2 Score</label>
    <input id="score2" type="number" min="0" required>


    <div class="form-group">
    <label for="matchType">⚽ Match Type নির্বাচন করুন</label>
    <select id="matchType" required>
      <option value="">-- ম্যাচের ধরন নির্বাচন করুন --</option>
      <option value="tournament">🏆 Tournament Match</option>
      <option value="club">🛡️ Club Match</option>
    </select>
  </div>
  

    <button class="btn" type="submit">
      Save Match Result
    </button>

    <p id="matchMessage"></p>

  </form>
  <hr>

<h3>📜 Match History</h3>

<div id="matchHistory">
  Loading Match History...
</div>
</div>
</section>

<section class="card" id="finalResults">
  <h2>🏆 Final Results</h2>
  <div id="finalResultsList">
    <p class="note">Loading Final Results...</p>
  </div>
</section>
<section class="card" id="championHistory">
  <h2>🏆 CHAMPION HISTORY</h2>

  <div class="champion-history-grid">

    <div class="champion-history-column">
      <h3>🏆 TOURNAMENT CHAMPIONS</h3>
      <div id="tournamentChampionsList">
        Loading Tournament Champions...
      </div>
    </div>

    <div class="champion-history-column">
      <h3>👑 CLUB CHAMPIONS</h3>
      <div id="clubChampionsList">
        No Club Champion yet.
      </div>
    </div>

  </div>
</section>
</main>

<footer>
  © 2026 Momin Gaming Bd | eFootball Tournament
</footer>
`;


// ===== CHAMPION HISTORY: LOAD FROM FIREBASE =====

async function loadChampionHistory() {
  const tournamentBox = document.getElementById("tournamentChampionsList");
  const clubBox = document.getElementById("clubChampionsList");

  if (!tournamentBox || !clubBox) return;

  tournamentBox.textContent = "Loading Tournament Champions...";
  clubBox.textContent = "Loading Club Champions...";

  function renderChampionList(box, documents, emptyMessage) {
    box.innerHTML = "";

    if (!documents.length) {
      box.textContent = emptyMessage;
      return;
    }

    documents.sort((a, b) => {
      const sessionA = Number(a.sessionNumber || a.session || 0);
      const sessionB = Number(b.sessionNumber || b.session || 0);
      return sessionA - sessionB;
    });

    documents.forEach((item, index) => {
      const session = Number(
        item.sessionNumber || item.session || index + 1
      );

      const sessionName = "SESSION " + String(session).padStart(2, "0");

      const championName =
        item.championName ||
        item.playerName ||
        item.champion?.playerName ||
        "Champion Name Unavailable";

      const card = document.createElement("div");
      card.style.cssText =
        "background:#172b46;border:1px solid #c9a227;border-radius:12px;padding:14px;margin:10px 0;text-align:center;";

      const sessionTitle = document.createElement("h4");
      sessionTitle.textContent = "🏆 " + sessionName;
      sessionTitle.style.color = "#ffd45c";

      const name = document.createElement("p");
      name.textContent = championName;
      name.style.cssText =
        "color:white;font-weight:bold;font-size:16px;margin:10px 0;";

      const tournamentName = document.createElement("p");
      tournamentName.textContent = item.tournamentName || "";
      tournamentName.style.color = "#aebbd0";

      card.append(sessionTitle, name, tournamentName);
      box.appendChild(card);
    });
  }

  try {
    const [tournamentSnapshot, clubSnapshot] = await Promise.all([
      getDocs(collection(db, "TournamentChampions")),
      getDocs(collection(db, "ClubChampions"))
    ]);

    const tournamentData = tournamentSnapshot.docs.map(d => d.data());
    const clubData = clubSnapshot.docs.map(d => d.data());

    renderChampionList(
      tournamentBox,
      tournamentData,
      "এখনো কোনো Tournament Champion যোগ হয়নি।"
    );

    renderChampionList(
      clubBox,
      clubData,
      "এখনো কোনো Club Champion যোগ হয়নি।"
    );

  } catch (error) {
    console.error("Champion History Error:", error);

    tournamentBox.textContent =
      "Tournament Champions লোড করা যায়নি: " + error.message;

    clubBox.textContent =
      "Club Champions লোড করা যায়নি: " + error.message;
  }
}

// ===== END CHAMPION HISTORY =====


  document.querySelector('#regForm').addEventListener('submit', async (e) => {
    e.preventDefault();
  
    const playerName = document.querySelector('#playerName').value.trim();
    let gameId = document.querySelector('#gameId').value.trim();
    const teamName = document.querySelector('#teamName').value.trim();
    const playerId = "MGB-" +
  Math.floor(100 + Math.random() * 900) + "-" +
  Math.floor(100 + Math.random() * 900) + "-" +
  Math.floor(100 + Math.random() * 900);
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;
    const message = document.querySelector('#message');
  
    try {
      let userCredential;

      try {
        userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
      } catch (error) {
        if (error.code === "auth/email-already-in-use") {
          userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
          );
        } else {
          throw error;
        }
      }

      await addDoc(collection(db, "Registrations"), {
        playerName: playerName,
        gameId: gameId,
        email: email,
        teamName: teamName,
        uid: userCredential.user.uid,
        playerId: playerId,
        status: "pending",
        createdAt: serverTimestamp()
      });
  
      message.textContent = 'রেজিস্ট্রেশন সফল হয়েছে!';
      e.target.reset();
  
    } catch (error) {
      message.textContent = error.code + ": " + error.message;
      
      console.error(error);
    }
  });


// ===== ADMIN LOGIN SYSTEM =====
document.querySelector("#loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.querySelector("#loginEmail").value.trim();
  const password = document.querySelector("#loginPassword").value;
  const message = document.querySelector("#loginMessage");

  message.textContent = "Admin Login হচ্ছে...";

  try {
    const credential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = credential.user;

    const adminDoc = await getDoc(doc(db, "admins", user.uid));

    if (!adminDoc.exists() || adminDoc.data().role !== "admin") {
      await signOut(auth);
      message.textContent = "এই অ্যাকাউন্টের Admin Permission নেই!";
      return;
    }

    const dashboard = document.querySelector("#adminDashboard");

    if (dashboard) {
      dashboard.hidden = false;
      dashboard.style.display = "block";
      dashboard.scrollIntoView({ behavior: "smooth" });
    }

    message.textContent = "Admin Login সফল হয়েছে!";

    loadAdminDashboard();

    await restoreActiveTournament();
    
    loadPlayerAccountRequests();

  } catch (error) {
    console.error("Admin Login Error:", error);
    message.textContent = error.code + ": " + error.message;
  }
});
// ===== END ADMIN LOGIN SYSTEM =====


// ===== PLAYER ACCOUNT REGISTRATION SYSTEM =====

document.querySelector("#playerAccountRegistrationForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    const playerName = document.querySelector("#accountPlayerName").value.trim();
    const gameId = document.querySelector("#accountGameId").value.trim();
    const email = document.querySelector("#accountEmail").value.trim();
    const password = document.querySelector("#accountPassword").value;
    const message = document.querySelector("#playerAccountRegistrationMessage");

    if (!playerName || !gameId || !email || password.length < 6) {
      message.textContent = "সব তথ্য পূরণ করো। Password কমপক্ষে ৬ অক্ষরের হতে হবে।";
      return;
    }

    message.textContent = "Player Account তৈরি হচ্ছে...";

    try {
      let credential;

      try {
        credential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
      } catch (error) {
        if (error.code === "auth/email-already-in-use") {
          credential = await signInWithEmailAndPassword(
            auth,
            email,
            password
          );
        } else {
          throw error;
        }
      }

      const user = credential.user;

      await setDoc(doc(db, "PlayerAccountRequests", user.uid), {
        playerName: playerName,
        gameId: gameId,
        email: email,
        uid: user.uid,
        status: "pending",
        createdAt: serverTimestamp()
      });

      message.textContent =
        "আবেদন জমা হয়েছে! Admin যাচাই করে অনুমোদন দেবেন।";

      document.querySelector("#playerAccountRegistrationForm").reset();

    } catch (error) {
      console.error("Player Account Registration Error:", error);

      if (error.code === "auth/wrong-password" ||
          error.code === "auth/invalid-credential") {
        message.textContent = "এই Email-এর Password সঠিক নয়।";
      } else {
        message.textContent = error.code + ": " + error.message;
      }
    }
  });

// ===== END PLAYER ACCOUNT REGISTRATION SYSTEM =====


// ===== ADMIN: PLAYER ACCOUNT REQUESTS =====


async function loadPlayerAccountRequests() {
  const dashboard = document.querySelector("#adminDashboard");
  if (!dashboard) return;

  let panel = document.querySelector("#playerAccountRequestsPanel");

  if (!panel) {
    panel = document.createElement("section");
    panel.id = "playerAccountRequestsPanel";
    panel.className = "card";
    dashboard.prepend(panel);
  }

  panel.innerHTML = `
    <h2 style="color:#FFD700;">👤 PLAYER ACCOUNT REQUESTS</h2>
    <p>সব Player Account আবেদনের তালিকা। শুধু Admin দেখতে পারবে।</p>
    <div id="playerAccountRequestsList">Loading...</div>
  `;

  const list = panel.querySelector("#playerAccountRequestsList");

  try {
    const requestsSnapshot = await getDocs(
      collection(db, "PlayerAccountRequests")
    );

    list.innerHTML = "";

    if (requestsSnapshot.empty) {
      list.textContent = "এখনো কোনো Player Account আবেদন জমা হয়নি।";
      return;
    }

    requestsSnapshot.forEach((requestDoc) => {
      const data = requestDoc.data();
      const status = data.status || "pending";

      const card = document.createElement("div");
      card.style.cssText =
        "border:1px solid #D4AF37;padding:15px;margin:12px 0;border-radius:10px;background:#151515;";

      const name = document.createElement("h3");
      name.textContent = "Player Name: " + (data.playerName || "");

      const game = document.createElement("p");
      game.textContent = "Game ID: " + (data.gameId || "");

      const email = document.createElement("p");
      email.textContent = "Email: " + (data.email || "");

      const statusText = document.createElement("p");
      statusText.textContent = "Status: " + status.toUpperCase();
      statusText.style.color =
        status === "approved" ? "#00D26A" :
        status === "rejected" ? "#FF5555" : "#FFD700";

      card.append(name, game, email, statusText);

      if (status === "pending") {
        const approve = document.createElement("button");
        approve.textContent = "VERIFY & APPROVE";
        approve.className = "btn";
        approve.style.marginRight = "8px";

        const reject = document.createElement("button");
        reject.textContent = "REJECT";
        reject.className = "btn";
        reject.style.background = "#a00000";

        approve.addEventListener("click", async () => {
          approve.disabled = true;
          approve.textContent = "Verifying...";

          try {
            const gameId = String(data.gameId || "").trim();

            const registrations = await getDocs(
              collection(db, "Registrations")
            );

            const clubMember = registrations.docs.find((d) => {
              const p = d.data();

              return String(p.gameId || "").trim() === gameId
                && p.status === "approved"
                && !["Left Club", "Removed"].includes(p.clubStatus);
            });


            const activeTournamentDoc =
            await findCurrentActiveTournament();
          
          const activeTournament =
            activeTournamentDoc?.data();
          
          const tournamentParticipants =
            activeTournament?.participants || [];
          
          const tournamentMember =
            Array.isArray(tournamentParticipants) &&
            tournamentParticipants.some((p) =>
              String(p.gameId || "").trim() === gameId
            );
          

            if (!clubMember && !tournamentMember) {
              alert(
                "এই Game ID Approved Club Member অথবা Tournament Slot-এ পাওয়া যায়নি।"
              );

              approve.disabled = false;
              approve.textContent = "VERIFY & APPROVE";
              return;
            }

            const accountType = clubMember ? "club" : "tournament";

            await setDoc(doc(db, "PlayerAccounts", requestDoc.id), {
              playerName: data.playerName,
              gameId: gameId,
              email: data.email,
              uid: requestDoc.id,
              status: "approved",
              accountType: accountType,
              approvedAt: serverTimestamp()
            });

            await updateDoc(
              doc(db, "PlayerAccountRequests", requestDoc.id),
              {
                status: "approved",
                accountType: accountType,
                approvedAt: serverTimestamp()
              }
            );

            alert("Player Account Approve হয়েছে!");
            await loadPlayerAccountRequests();

          } catch (error) {
            console.error(error);
            alert("Approval Error: " + error.message);
            approve.disabled = false;
            approve.textContent = "VERIFY & APPROVE";
          }
        });

        reject.addEventListener("click", async () => {
          if (!confirm("এই আবেদন Reject করতে চাও?")) return;

          reject.disabled = true;

          try {
            await updateDoc(
              doc(db, "PlayerAccountRequests", requestDoc.id),
              {
                status: "rejected",
                rejectedAt: serverTimestamp()
              }
            );

            alert("আবেদন Reject করা হয়েছে।");
            await loadPlayerAccountRequests();

          } catch (error) {
            console.error(error);
            alert("Reject Error: " + error.message);
            reject.disabled = false;
          }
        });

        card.append(approve, reject);
      }

      list.appendChild(card);
    });

  } catch (error) {
    console.error("Player Account Requests Error:", error);
    list.textContent = "আবেদন লোড করা যায়নি: " + error.message;
  }
}


// ===== END PLAYER ACCOUNT REQUESTS =====


// ===== PLAYER LOGIN SYSTEM =====

document.querySelector("#playerLoginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.querySelector("#playerLoginEmail").value.trim();
  const password = document.querySelector("#playerLoginPassword").value;
  const message = document.querySelector("#playerLoginMessage");

  message.textContent = "Player Login হচ্ছে...";

  try {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    const user = credential.user;

    const accountDoc = await getDoc(
      doc(db, "PlayerAccounts", user.uid)
    );

    if (!accountDoc.exists() || accountDoc.data().status !== "approved") {
      await signOut(auth);
      message.textContent =
        "তোমার Player Account এখনো Admin Approve করেনি।";
      return;
    }

    const account = accountDoc.data();

    document.querySelector("#dashboardPlayerName").textContent =
      account.playerName || "";

    document.querySelector("#dashboardName").textContent =
      account.playerName || "";

    document.querySelector("#dashboardGameId").textContent =
      account.gameId || "";

    document.querySelector("#dashboardEmail").textContent =
      account.email || user.email;

    document.querySelector("#dashboardAccountType").textContent =
      account.accountType === "club" ? "Club Member" : "Tournament Member";

    document.querySelector("#dashboardAccountStatus").textContent =
      "Approved";

    document.querySelector("#playerLogin").hidden = true;
    document.querySelector("#playerAccountRegistration").hidden = true;
    document.querySelector("#playerDashboard").hidden = false;

    document.querySelector("#playerDashboard").scrollIntoView({
      behavior: "smooth"
    });

    message.textContent = "";

  } catch (error) {
    console.error("Player Login Error:", error);
    message.textContent = error.code + ": " + error.message;
  }
});

// PLAYER LOGOUT
document.querySelector("#playerLogoutButton").addEventListener("click", async () => {
  try {
    await signOut(auth);

    document.querySelector("#playerDashboard").hidden = true;
    document.querySelector("#playerLogin").hidden = false;
    document.querySelector("#playerAccountRegistration").hidden = false;

    document.querySelector("#playerLoginForm").reset();

    document.querySelector("#playerLoginMessage").textContent =
      "তুমি সফলভাবে Logout করেছো।";

    document.querySelector("#playerLogin").scrollIntoView({
      behavior: "smooth"
    });

  } catch (error) {
    alert("Logout Error: " + error.message);
  }
});

// ===== END PLAYER LOGIN SYSTEM =====


// ===== TOURNAMENT APPLICATION =====

document.querySelector("#tournamentApplicationForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    const playerName = document.querySelector("#tournamentPlayerName").value.trim();
    const gameId = document.querySelector("#tournamentGameId").value.trim();
    const whatsappInput = document.querySelector("#tournamentWhatsapp").value.trim();
    const screenshot = document.querySelector("#tournamentProof").files[0];
    const message = document.querySelector("#tournamentApplicationMessage");

    // Validate required fields
    if (!playerName || !gameId || !whatsappInput) {
      message.textContent = "সব তথ্য পূরণ করো!";
      return;
    }

    // Validate WhatsApp number
    const whatsappNumber =
      normalizeBangladeshWhatsAppNumber(whatsappInput);

    if (!whatsappNumber) {
      message.textContent =
        "সঠিক বাংলাদেশের WhatsApp Number দাও!";
      return;
    }

    // Validate screenshot
    if (!screenshot) {
      message.textContent =
        "YouTube Subscribe Screenshot নির্বাচন করো!";
      return;
    }

    if (!screenshot.type.startsWith("image/")) {
      message.textContent = "শুধু Image File Upload করা যাবে!";
      return;
    }

    if (screenshot.size > 5 * 1024 * 1024) {
      message.textContent =
        "Screenshot-এর Size সর্বোচ্চ 5 MB হতে পারবে!";
      return;
    }

    message.textContent = "ছবি Upload হচ্ছে, অপেক্ষা করো...";

    try {
      const uploadData = new FormData();
      uploadData.append("file", screenshot);

      const uploadResponse = await fetch(
        "https://mgb-cloudinary-upload.mominbd-08-08.workers.dev/",
        {
          method: "POST",
          body: uploadData
        }
      );

      const uploadResult = await uploadResponse.json();

      if (!uploadResponse.ok || !uploadResult.secure_url) {
        throw new Error(
          uploadResult.error || "ছবি Upload করা যায়নি!"
        );
      }

      await addDoc(collection(db, "TournamentApplications"), {
        playerName,
        gameId,
        whatsappNumber,
        screenshotUrl: uploadResult.secure_url,
        status: "pending",
        createdAt: serverTimestamp()
      });

      message.textContent =
        "Tournament Application সফলভাবে জমা হয়েছে!";

      e.target.reset();

    } catch (error) {
      console.error("Tournament Application Error:", error);

      message.textContent =
        "সমস্যা: " + error.message;
    }
  });

// ===== END TOURNAMENT APPLICATION =====


function loadAdminDashboard() { 

    const pendingBox = document.querySelector("#pendingPlayers");
    const approvedBox = document.querySelector("#approvedPlayers");
  // ===== TOURNAMENT APPLICATION MANAGEMENT =====
const pendingTournamentBox = document.querySelector("#pendingTournamentApplications");
const approvedTournamentBox = document.querySelector("#approvedTournamentApplications");

onSnapshot(
  query(
    collection(db, "TournamentApplications"),
    where("status", "==", "pending")
  ),
  (snapshot) => {
    pendingTournamentBox.innerHTML = "";

    if (snapshot.empty) {
      pendingTournamentBox.textContent = "No pending tournament applications.";
      return;
    }

    snapshot.forEach((applicationDoc) => {
      const applicant = applicationDoc.data();

      const item = document.createElement("div");
      item.style.padding = "10px";
      item.style.borderBottom = "1px solid #666";

      const info = document.createElement("p");
      info.textContent =
        applicant.playerName + " | Game ID: " +
        applicant.gameId + " | WhatsApp: " +
        applicant.whatsappNumber;

      const approve = document.createElement("button");
      approve.textContent = "Approve";

      approve.onclick = async () => {
        try {
          await updateDoc(
            doc(db, "TournamentApplications", applicationDoc.id),
            { status: "approved" }
          );
          alert("Tournament Application Approved!");
        } catch (error) {
          alert(error.code + ": " + error.message);
        }
      };

      const reject = document.createElement("button");
      reject.textContent = "Reject";

      reject.onclick = async () => {
        try {
          await updateDoc(
            doc(db, "TournamentApplications", applicationDoc.id),
            { status: "rejected" }
          );
          alert("Application Rejected!");
        } catch (error) {
          alert(error.code + ": " + error.message);
        }
      };

      if (applicant.screenshotUrl) {
        const proofTitle = document.createElement("p");
        proofTitle.textContent = "📸 YouTube Subscribe Proof:";
        proofTitle.style.color = "#FFD700";
        proofTitle.style.fontWeight = "bold";
      
        const proofLink = document.createElement("a");
        proofLink.href = applicant.screenshotUrl;
        proofLink.target = "_blank";
        proofLink.rel = "noopener noreferrer";
      
        const proofImage = document.createElement("img");
        proofImage.src = applicant.screenshotUrl;
        proofImage.alt = "YouTube Subscribe Screenshot";
        proofImage.style.width = "100%";
        proofImage.style.maxWidth = "220px";
        proofImage.style.borderRadius = "10px";
        proofImage.style.border = "2px solid #C9A227";
        proofImage.style.display = "block";
      
        proofLink.appendChild(proofImage);
        item.appendChild(proofTitle);
        item.appendChild(proofLink);
      }


      item.appendChild(info);
      item.appendChild(approve);
      item.appendChild(reject);
      pendingTournamentBox.appendChild(item);
    });
  }
);

// ===== APPROVED TOURNAMENT APPLICANTS =====
onSnapshot(
  query(
    collection(db, "TournamentApplications"),
    where("status", "==", "approved")
  ),
  (snapshot) => {
    approvedTournamentBox.innerHTML = "";

    if (snapshot.empty) {
      approvedTournamentBox.textContent = "No approved applicants yet.";
      return;
    }

    snapshot.forEach((applicationDoc) => {

      const applicant = applicationDoc.data();
      const item = document.createElement("div");
      
      item.style.padding = "10px";
      item.style.borderBottom = "1px solid #666";
      
      const info = document.createElement("p");
      info.textContent =
        applicant.playerName + " | " + applicant.gameId +
        " | WhatsApp: " + applicant.whatsappNumber;
      
      item.appendChild(info);
      
      const addBtn = document.createElement("button");
addBtn.className = "btn";

addBtn.textContent = applicant.addedToTournament
  ? "Remove Tournament"
  : "Add to Tournament";

addBtn.style.background = applicant.addedToTournament
  ? "#dc2626"
  : "#16a34a";

addBtn.onclick = async () => {
  try {
    // ===== RECHECK APPLICATION =====

    const applicationRef = doc(
      db,
      "TournamentApplications",
      applicationDoc.id
    );

    const latestApplicationSnap = await getDoc(applicationRef);

    if (!latestApplicationSnap.exists()) {
      alert("Application পাওয়া যায়নি!");
      return;
    }

    const latestApplication = latestApplicationSnap.data();

    if (latestApplication.status !== "approved") {
      alert("শুধু Approved Application পরিচালনা করা যাবে!");
      return;
    }

    // ===== REMOVE PLAYER FROM TOURNAMENT =====

    if (latestApplication.addedToTournament === true) {

      if (!confirm("এই Player-কে Tournament থেকে Remove করতে চাও?")) {
        return;
      }

      const removeTournamentId = latestApplication.tournamentId;

      if (!removeTournamentId) {
        alert("Player-এর Tournament ID পাওয়া যায়নি!");
        return;
      }

      const removeTournamentRef = doc(
        db,
        "Tournaments",
        removeTournamentId
      );

      const removeTournamentSnap = await getDoc(removeTournamentRef);

      if (!removeTournamentSnap.exists()) {
        alert("Tournament পাওয়া যায়নি!");
        return;
      }

      const removeTournament = removeTournamentSnap.data();

      if (removeTournament.status !== "created") {
        alert("Tournament Start হয়ে গেলে Player Remove করা যাবে না!");
        return;
      }

      const oldParticipants = removeTournament.participants || [];

      const removeGameId = String(
        latestApplication.gameId || ""
      ).trim().toLowerCase();
      
      const updatedParticipants = oldParticipants.filter(p => {
        const sameApplication =
          p.applicationId === applicationDoc.id;
      
        const sameGameId =
          String(p.gameId || "").trim().toLowerCase() === removeGameId;
      
        return !sameApplication && !sameGameId;
      });

      if (updatedParticipants.length === oldParticipants.length) {
        await updateDoc(applicationRef, {
          addedToTournament: false
        });

        alert("Player Tournament-এ ছিল না। Application Status ঠিক করা হয়েছে!");
        return;
      }

      await updateDoc(removeTournamentRef, {
        participants: updatedParticipants,
        bracket: [],
        drawCreatedAt: null
      });

      await updateDoc(applicationRef, {
        addedToTournament: false
      });

      alert("Player সফলভাবে Tournament থেকে Remove হয়েছে!");
      return;
    }

    // ===== ADD PLAYER TO TOURNAMENT =====

    if (!activeTournamentId) {
      alert("আগে Tournament তৈরি করো!");
      return;
    }

    const tournamentRef = doc(
      db,
      "Tournaments",
      activeTournamentId
    );

    const tournamentSnap = await getDoc(tournamentRef);

    if (!tournamentSnap.exists()) {
      alert("Tournament পাওয়া যায়নি!");
      return;
    }

    const tournament = tournamentSnap.data();

    if (tournament.status !== "created") {
      alert("Tournament Start হয়ে গেলে Player যোগ করা যাবে না!");
      return;
    }
    // ===== PREVENT ADD AFTER RANDOM DRAW =====

if (
  Array.isArray(tournament.bracket) &&
  tournament.bracket.length > 0
) {
  alert(
    "Random Draw ইতিমধ্যে তৈরি হয়েছে! নতুন Player যোগ করতে হলে আগে কোনো Player Remove করে Draw বাতিল করতে হবে।"
  );
  return;
}

// ===== END PREVENT ADD AFTER RANDOM DRAW =====

    const participants = tournament.participants || [];

    // ===== VALIDATE APPLICANT =====

    const applicantName = String(
      latestApplication.playerName || ""
    ).trim();

    const applicantGameId = String(
      latestApplication.gameId || ""
    ).trim();

    const normalizedWhatsapp = normalizeBangladeshWhatsAppNumber(
      latestApplication.whatsappNumber || ""
    );

    if (!applicantName || !applicantGameId || !normalizedWhatsapp) {
      alert("Player Name, Game ID অথবা WhatsApp Number সঠিক নয়!");
      return;
    }

    // ===== VALIDATE EXISTING SLOTS =====

    const usedSlots = new Set();

    for (const player of participants) {
      const existingSlot = Number(player.slotNumber);

      if (
        !Number.isInteger(existingSlot) ||
        existingSlot < 1 ||
        existingSlot > 32 ||
        usedSlots.has(existingSlot)
      ) {
        alert("Tournament Slot-এ সমস্যা আছে! Admin-এর মাধ্যমে ঠিক করো।");
        return;
      }

      usedSlots.add(existingSlot);
    }

// ===== CHECK DUPLICATE GAME ID =====

const existingParticipant = participants.find(p =>
  String(p.gameId || "").trim().toLowerCase() ===
  applicantGameId.toLowerCase()
);

if (existingParticipant) {

  // একই Application আগে যোগ হয়ে থাকলে Status Recovery
  if (
    existingParticipant.applicationId === applicationDoc.id
  ) {
    await updateDoc(applicationRef, {
      addedToTournament: true,
      tournamentId: activeTournamentId
    });

    alert("Player আগেই যোগ হয়েছে। Application Status ঠিক করা হয়েছে!");
    return;
  }

  alert("এই Game ID-এর Player আগেই Tournament-এ আছে!");
  return;
}

// ===== END DUPLICATE GAME ID CHECK =====
if (participants.length >= 32) {
  alert("Tournament-এর ৩২টি Slot পূর্ণ!");
  return;
}

    // ===== FIND FIRST AVAILABLE SLOT =====

    let slotNumber = 1;

    while (usedSlots.has(slotNumber) && slotNumber <= 32) {
      slotNumber++;
    }

    if (slotNumber > 32) {
      alert("কোনো খালি Slot নেই!");
      return;
    }

    // ===== SAVE PARTICIPANT =====

    await updateDoc(tournamentRef, {
      participants: [
        ...participants,
        {
          playerName: applicantName,
          gameId: applicantGameId,
          whatsappNumber: normalizedWhatsapp,
          playerId: "",
          applicationId: applicationDoc.id,
          slotNumber: slotNumber
        }
      ]
    });

    await updateDoc(applicationRef, {
      addedToTournament: true,
      tournamentId: activeTournamentId
    });

    alert("Player সফলভাবে Tournament-এ যোগ হয়েছে!");

  } catch (error) {
    console.error("Tournament Add/Remove Error:", error);
    alert(error.code + ": " + error.message);
  }
};

item.appendChild(addBtn);
approvedTournamentBox.appendChild(item);

    });
  }
);
// ===== END TOURNAMENT APPLICATION MANAGEMENT =====

    let approvedCount = 0;
  
    // Approved Players
    onSnapshot(
      query(
        collection(db, "Registrations"),
        where("status", "==", "approved")
      ),
      (snapshot) => {
        approvedCount = snapshot.size;
        approvedBox.innerHTML = "";
  
        if (snapshot.empty) {
          approvedBox.textContent = "No approved players yet.";
        }
  
        snapshot.forEach((playerDoc) => {
          const p = playerDoc.data();

          const item = document.createElement("div");

          item.textContent = p.playerName + " | " + p.gameId;
          
          approvedBox.appendChild(item);

        });
      }
    );
  
    // Pending Players
    onSnapshot(
      query(
        collection(db, "Registrations"),
        where("status", "==", "pending")
      ),
      (snapshot) => {
        pendingBox.innerHTML = "";
        console.log("Pending Total:", snapshot.size);

        snapshot.forEach((doc) => {
          console.log("Pending Player:", doc.id, doc.data());
        });

        if (snapshot.empty) {
          pendingBox.textContent = "No pending players.";
        }
  
        snapshot.forEach((playerDoc) => {
          const p = playerDoc.data();
  
          const item = document.createElement("div");
          const name = document.createElement("p");
  
          name.textContent =
            p.playerName + " | Game ID: " + p.gameId;
  
          const approve = document.createElement("button");
          approve.textContent = "Approve";
  
          // APPROVE AND CREATE PLAYER PROFILE
          approve.onclick = async () => {
            try {
              if (approvedCount >= 32) {
                alert("Maximum 32 players allowed!");
                return;
              }
  
              const gameId = String(p.gameId || "").trim();
  
              if (!gameId) {
                alert("Player Game ID পাওয়া যায়নি!");
                return;
              }
  
              // Find existing profile
              const profilesSnapshot = await getDocs(
                collection(db, "PlayerProfiles")
              );
  
              const existingProfile = profilesSnapshot.docs.find((d) => {
                const profile = d.data();
  
                return String(profile.gameId || "")
                  .trim()
                  .toLowerCase() === gameId.toLowerCase();
              });
  
              // Create profile if not found
              if (!existingProfile) {
                const existingIds = profilesSnapshot.docs.map((d) => {
                  const id = String(d.data().playerId || "");
                  const match = id.match(/^MGB-(\d+)$/);
  
                  return match ? Number(match[1]) : 0;
                });
  
                const nextNumber =
                  Math.max(0, ...existingIds) + 1;
  
                const permanentPlayerId =
                  p.playerId ||
                  "MGB-" + String(nextNumber).padStart(3, "0");
  
                await addDoc(collection(db, "PlayerProfiles"), {
                  playerId: permanentPlayerId,
                  playerName: p.playerName || "",
                  gameId: gameId,
                  teamName: p.teamName || "",
                  clubStatus: "Active",
                  titles: "",
                  bio: "",
                  photoURL: "",
                  createdAt: serverTimestamp(),
                  updatedAt: serverTimestamp()
                });
              }
  
              // Approve registration
              await updateDoc(
                doc(db, "Registrations", playerDoc.id),
                { status: "approved" }
              );
  
              alert(
                existingProfile
                  ? "Player Approved! Existing Profile found."
                  : "Player Approved! New Player Profile Created!"
              );
  
            } catch (error) {
              console.error("Approve Error:", error);
              alert(error.code + ": " + error.message);
            }
          };
  
          // REJECT PLAYER
          const reject = document.createElement("button");
          reject.textContent = "Reject";
  
          reject.onclick = async () => {
            try {
              await updateDoc(
                doc(db, "Registrations", playerDoc.id),
                { status: "rejected" }
              );
  
              alert("Player Rejected!");
            } catch (error) {
              alert(error.message);
            }
          };
  
          item.appendChild(name);
          item.appendChild(approve);
          item.appendChild(reject);
  
          pendingBox.appendChild(item);
        });
      }
    );
  
    // Match History
    onSnapshot(
      query(
        collection(db, "Matches"),
        orderBy("createdAt", "desc")
      ),
      (snapshot) => {
        const historyBox = document.querySelector("#matchHistory");
        if (!historyBox) return;
  
        historyBox.innerHTML = "";
  
        if (snapshot.empty) {
          historyBox.textContent = "No matches yet.";
          return;
        }
  
        const visibleMatches = snapshot.docs.filter((matchDoc) => {
          const match = matchDoc.data();
        
          return !(
            match.matchType === "tournament" &&
            match.archived === true
          );
        });
        
        if (visibleMatches.length === 0) {
          historyBox.textContent = "No matches yet.";
          return;
        }
        
        visibleMatches.forEach((matchDoc) => {
          const match = matchDoc.data();
        
          const item = document.createElement("div");
          item.style.padding = "10px";
          item.style.borderBottom = "1px solid #666";
  
          item.textContent =
            match.player1GameId + " " + match.score1 +
            " - " + match.score2 + " " +
            match.player2GameId +
            (match.result === "draw"
              ? " (Draw)"
              : match.result === "player1"
              ? " (Winner: " + match.player1GameId + ")"
              : " (Winner: " + match.player2GameId + ")");
  
          historyBox.appendChild(item);
        });
      }
    );
  }
  
document.querySelector("#matchForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const player1 = document.querySelector("#player1").value.trim();
  const player2 = document.querySelector("#player2").value.trim();
  const score1 = Number(document.querySelector("#score1").value);
  const score2 = Number(document.querySelector("#score2").value);


const message = document.querySelector("#matchMessage");
const matchType = document.querySelector("#matchType").value;
if (matchType === "tournament") {
  message.textContent =
    "Tournament Match শুধু Bracket থেকে Submit করতে হবে!";
  return;
}

if (!matchType) {
  message.textContent = "ম্যাচের ধরন নির্বাচন করো!";
  return;
}

  if (player1 === player2) {
    message.textContent = "একই Player দুইবার দেওয়া যাবে না!";
    return;
  }

  if (score1 < 0 || score2 < 0) {
    message.textContent = "Score সঠিকভাবে দাও!";
    return;
  }

  try {
    const user = auth.currentUser;

    if (!user) {


      message.textContent = "Admin Login করতে হবে!";
      return;
    }

    const adminDoc = await getDoc(doc(db, "admins", user.uid));

    if (!adminDoc.exists() || adminDoc.data().role !== "admin") {
      message.textContent = "Admin অনুমতি নেই!";
      return;
    }


let tournamentId = null;

if (matchType === "tournament") {
  if (!activeTournamentId) {
    message.textContent = "আগে একটি Tournament তৈরি করে Start করো!";
    return;
  }

  const tournamentDoc = await getDoc(
    doc(db, "Tournaments", activeTournamentId)
  );

  if (!tournamentDoc.exists() || tournamentDoc.data().status !== "live") {
    message.textContent = "Tournament এখন Live নেই!";
    return;
  }

  tournamentId = activeTournamentId;
}

    await addDoc(collection(db, "Matches"), {
      matchType: matchType,
tournamentId: tournamentId,
      player1GameId: player1,
      player2GameId: player2,
      score1: score1,
      score2: score2,
      result: score1 > score2 ? "player1" :
              score2 > score1 ? "player2" : "draw",
      createdBy: user.uid,
      createdAt: serverTimestamp()
    });

    if (matchType === "club") {
      await saveClubRankHistory();
    }

    message.textContent = "Match Result সফলভাবে Save হয়েছে!";
    e.target.reset();

  } catch (error) {
    message.textContent = error.code + ": " + error.message;
  }
});
// ===== PLAYER RANKING SYSTEM =====

let rankingPlayers = [];
let rankingMatches = [];
let activeTournamentParticipants = [];


function renderRanking() {
  const tbody = document.querySelector("#rankingTableBody");
  if (!tbody) return;

  const table = {};

  activeTournamentParticipants.forEach((player) => {
    const id = String(player.gameId || "").trim();
    if (!id) return;
  
    table[id] = {
      name: player.playerName || player.name || id,
      P: 0,
      W: 0,
      D: 0,
      L: 0,
      GF: 0,
      GA: 0,
      GD: 0,
      Pts: 0
    };
  });

  rankingMatches
  .filter((match) =>
    match.matchType === "tournament" &&
    match.tournamentId === activeTournamentId &&
    match.archived !== true
  )


.forEach((match) => {

    const p1 = String(match.player1GameId || "").trim();
    const p2 = String(match.player2GameId || "").trim();

    if (!table[p1] || !table[p2]) return;

    const s1 = Number(match.score1);
    const s2 = Number(match.score2);

    if (!Number.isFinite(s1) || !Number.isFinite(s2)) return;

    const a = table[p1];
    const b = table[p2];

    a.P++;
    b.P++;

    a.GF += s1;
    a.GA += s2;

    b.GF += s2;
    b.GA += s1;

    if (s1 > s2) {
      a.W++;
      a.Pts += 3;
      b.L++;
    } else if (s2 > s1) {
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

  const rows = Object.values(table);

  rows.forEach((p) => {
    p.GD = p.GF - p.GA;
  });

  rows.sort((a, b) =>
    b.Pts - a.Pts ||
    b.GD - a.GD ||
    b.GF - a.GF
  );

  tbody.innerHTML = "";

  if (rows.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="10">No approved players yet.</td></tr>';
    return;
  }

  rows.forEach((p, index) => {
    const tr = document.createElement("tr");

    const values = [
      index + 1,
      p.name,
      p.P,
      p.W,
      p.D,
      p.L,
      p.GF,
      p.GA,
      p.GD,
      p.Pts
    ];

    values.forEach((value) => {
      const td = document.createElement("td");
      td.textContent = value;
      td.style.padding = "8px";
      td.style.borderBottom = "1px solid #666";
      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });
}
// Approved Players
onSnapshot(
  query(
    collection(db, "Registrations"),
    where("status", "==", "approved")
  ),
  (snapshot) => {
    rankingPlayers = snapshot.docs.map((d) => d.data());
renderRanking();
renderClubRanking();
  },
  (error) => {
    console.error("Ranking players error:", error);
    document.querySelector("#rankingTableBody").innerHTML =
      `<tr><td colspan="10">Error: ${error.code}</td></tr>`;
  }
);

// Match Results
onSnapshot(
  collection(db, "Matches"),
  (snapshot) => {
    rankingMatches = snapshot.docs.map((d) => d.data());
renderRanking();
renderClubRanking();
  },

(error) => {

    console.error("Ranking matches error:", error);
    document.querySelector("#rankingTableBody").innerHTML =
      `<tr><td colspan="10">Error: ${error.code}</td></tr>`;
  }
);


// ===== LIFETIME CLUB RANKING =====
let clubRankingProfiles = [];
function renderClubRanking() {
  const tbody = document.querySelector("#clubRankingTableBody");
  if (!tbody) return;

  const clubPlayers = {};

// All Club Players from PlayerProfiles
clubRankingProfiles.forEach((player) => {
  const gameId = String(player.gameId || "").trim();

  if (!gameId) return;

    clubPlayers[gameId] = {
      name: player.playerName || gameId,
      P: 0,
      W: 0,
      D: 0,
      L: 0,
      GF: 0,
      GA: 0,
      GD: 0,
      Pts: 0
    };
  });

  // Lifetime Club Matches only
  rankingMatches
    .filter(match => match.matchType === "club")
    .forEach((match) => {
      const p1 = String(match.player1GameId || "").trim();
      const p2 = String(match.player2GameId || "").trim();

      if (!clubPlayers[p1] || !clubPlayers[p2]) return;

      const s1 = Number(match.score1);
      const s2 = Number(match.score2);

      if (!Number.isFinite(s1) || !Number.isFinite(s2)) return;

      const a = clubPlayers[p1];
      const b = clubPlayers[p2];

      a.P++;
      b.P++;

      a.GF += s1;
      a.GA += s2;

      b.GF += s2;
      b.GA += s1;

      if (s1 > s2) {
        a.W++;
        a.Pts += 3;
        b.L++;
      } else if (s2 > s1) {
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

  const rows = Object.values(clubPlayers);

  rows.forEach(player => {
    player.GD = player.GF - player.GA;
  });

  rows.sort((a, b) =>
    b.Pts - a.Pts ||
    b.GD - a.GD ||
    b.GF - a.GF
  );


// ===== TOP 3 CLUB HALL OF FAME =====

const hallOfFame = document.getElementById("clubHallOfFame");

if (hallOfFame) {
  const topThree = rows.slice(0, 3);

  const awards = [
    { icon: "👑", title: "CHAMPION", color: "#ffd700", glow: "rgba(255,215,0,.65)" },
    { icon: "🥈", title: "RUNNER UP", color: "#dce5f0", glow: "rgba(220,229,240,.55)" },
    { icon: "🥉", title: "THIRD PLACE", color: "#cd9561", glow: "rgba(205,149,97,.55)" }
  ];

  const safeName = (value) =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));

  hallOfFame.innerHTML = `
    <style>
      @keyframes hallGlow {
        0%,100% { box-shadow: 0 0 8px var(--glow); }
        50% { box-shadow: 0 0 22px var(--glow), 0 0 35px var(--glow); }
      }
      .hall-card {
        animation: hallGlow 2.5s infinite ease-in-out;
        transition: transform .3s ease;
      }
      .hall-card:active { transform: scale(.97); }
    </style>

    <div style="background:linear-gradient(145deg,#101b30,#172b46);padding:16px;border-radius:18px;border:1px solid #00e5a0;margin:15px 0;overflow:hidden;">

      <h2 style="color:#00e5a0;text-align:center;letter-spacing:2px;">
        🏆 MOMIN GAMING BD
      </h2>

      <h3 style="color:#fff;text-align:center;">
        👑 CLUB HALL OF FAME
      </h3>

      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;text-align:center;align-items:stretch;">

        ${topThree.map((player, index) => `
          <div class="hall-card" style="--glow:${awards[index].glow};background:linear-gradient(160deg,#263957,#14243a);border:1px solid ${awards[index].color};border-radius:14px;padding:12px 5px;overflow-wrap:anywhere;">

            <div style="font-size:34px;margin-bottom:5px;">
              ${awards[index].icon}
            </div>

            <strong style="color:${awards[index].color};font-size:11px;">
              ${awards[index].title}
            </strong>

            <div style="color:#fff;font-weight:bold;margin:12px 0 8px;font-size:13px;">
              ${safeName(player.name)}
            </div>

            <div style="color:${awards[index].color};font-size:14px;font-weight:bold;">
              ${player.Pts} Points
            </div>

            <div style="color:#00e5a0;font-size:12px;margin-top:6px;">
              🏆 ${player.W} Wins
            </div>

            <div style="color:#9fb1ca;font-size:10px;margin-top:8px;">
              RANK #${index + 1}
            </div>

          </div>
        `).join("")}

      </div>
    </div>
  `;
}

// ===== END TOP 3 CLUB HALL OF FAME =====


  tbody.innerHTML = "";

  if (!rows.length) {
    tbody.innerHTML =
      '<tr><td colspan="10">No active club members yet.</td></tr>';
    return;
  }

  rows.forEach((player, index) => {
    const tr = document.createElement("tr");

    const values = [
      index + 1,
      player.name,
      player.P,
      player.W,
      player.D,
      player.L,
      player.GF,
      player.GA,
      player.GD,
      player.Pts
    ];

    values.forEach(value => {
      const td = document.createElement("td");
      td.textContent = value;
      td.style.padding = "8px";
      td.style.borderBottom = "1px solid #666";
      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });
}

// ===== SAVE CLUB RANK HISTORY =====
async function saveClubRankHistory() {
  const [profilesSnap, matchesSnap] = await Promise.all([
    getDocs(collection(db, "PlayerProfiles")),
    getDocs(collection(db, "Matches"))
  ]);

  const statsMap = new Map();

  profilesSnap.docs.forEach((profileDoc) => {
    const p = profileDoc.data();
    const gameId = String(p.gameId || "").trim();
  
    if (!gameId) return;
  
    statsMap.set(gameId, {
      profileDocId: profileDoc.id,
      profile: p,
      gameId,
      P: 0, W: 0, D: 0, L: 0,
      GF: 0, GA: 0, Pts: 0
    });
  });

  matchesSnap.docs.forEach((matchDoc) => {
    const m = matchDoc.data();

    // শুধু Club Match গণনা হবে
    if (m.matchType !== "club") return;

    const p1 = statsMap.get(String(m.player1GameId || "").trim());
    const p2 = statsMap.get(String(m.player2GameId || "").trim());

    if (!p1 || !p2) return;

    const s1 = Number(m.score1) || 0;
    const s2 = Number(m.score2) || 0;

    p1.P++;
    p2.P++;

    p1.GF += s1;
    p1.GA += s2;
    p2.GF += s2;
    p2.GA += s1;

    if (s1 > s2) {
      p1.W++;
      p1.Pts += 3;
      p2.L++;
    } else if (s2 > s1) {
      p2.W++;
      p2.Pts += 3;
      p1.L++;
    } else {
      p1.D++;
      p2.D++;
      p1.Pts++;
      p2.Pts++;
    }
  });

  const ranking = Array.from(statsMap.values());

  ranking.forEach((p) => {
    p.GD = p.GF - p.GA;
  });

  ranking.sort((a, b) =>
    b.Pts - a.Pts ||
    b.GD - a.GD ||
    b.GF - a.GF
  );

  for (let i = 0; i < ranking.length; i++) {
    const player = ranking[i];
    const newRank = i + 1;
    const oldRank = Number(player.profile.clubCurrentRank) || null;

    if (oldRank === newRank) continue;

    const history = Array.isArray(player.profile.clubRankHistory)
      ? player.profile.clubRankHistory
      : [];

    history.push({
      previousRank: oldRank,
      rank: newRank,
      changedAt: new Date().toISOString()
    });

    await setDoc(
      doc(db, "PlayerProfiles", player.profileDocId),
      {
        clubCurrentRank: newRank,
        clubPreviousRank: oldRank,
        clubRankHistory: history,
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
  }
}
// ===== END SAVE CLUB RANK HISTORY =====

// Load Club Players from PlayerProfiles
onSnapshot(
  collection(db, "PlayerProfiles"),
  (snapshot) => {
    clubRankingProfiles = snapshot.docs.map((d) => d.data());
    renderClubRanking();
  },
  (error) => {
    console.error("Club Players Error:", error);
  }
);
// ===== END LIFETIME CLUB RANKING =====

// ===== TOURNAMENT MANAGEMENT =====
let activeTournamentId = null;
let tournamentTimerInterval = null;
let tournamentStartTime = null;


// ===== RESTORE CURRENT ACTIVE TOURNAMENT =====

async function findCurrentActiveTournament() {
  const snapshot = await getDocs(collection(db, "Tournaments"));

  const activeTournaments = snapshot.docs.filter((tournamentDoc) => {
    const status = tournamentDoc.data().status;
    return status === "created" || status === "live";
  });

  activeTournaments.sort((a, b) => {
    const dateA = a.data().createdAt?.toMillis?.() || 0;
    const dateB = b.data().createdAt?.toMillis?.() || 0;
    return dateB - dateA;
  });

  return activeTournaments[0] || null;
}


async function restoreActiveTournament() {
  try {
    const tournamentDoc = await findCurrentActiveTournament();

    if (!tournamentDoc) {
      activeTournamentId = null;
      activeTournamentParticipants = [];
      renderRanking();


      if (tournamentStatus) {
        tournamentStatus.textContent = "No Active Tournament";
      }

      if (tournamentTimer) {
        tournamentTimer.textContent = "00:00:00";
      }

      return;
    }

    activeTournamentId = tournamentDoc.id;

    const tournament = tournamentDoc.data();

    tournamentStatus.textContent =
      tournament.status === "live"
        ? "🔴 Tournament Live: " + tournament.name
        : "Tournament Created: " + tournament.name;

    renderTournamentParticipants(tournament);
    await renderTournamentBracket(tournament);

    // Restore Live Tournament Timer
    if (tournament.status === "live") {
      if (tournamentTimerInterval) {
        clearInterval(tournamentTimerInterval);
      }

      const startedAt = tournament.startedAt?.toDate
        ? tournament.startedAt.toDate().getTime()
        : Date.now();

      tournamentStartTime = startedAt;

      const updateTimer = () => {
        const elapsed = Math.max(
          0,
          Math.floor((Date.now() - tournamentStartTime) / 1000)
        );

        const hours = String(Math.floor(elapsed / 3600)).padStart(2, "0");
        const minutes = String(Math.floor((elapsed % 3600) / 60)).padStart(2, "0");
        const seconds = String(elapsed % 60).padStart(2, "0");

        tournamentTimer.textContent =
          `${hours}:${minutes}:${seconds}`;
      };

      updateTimer();
      tournamentTimerInterval = setInterval(updateTimer, 1000);
    }

  } catch (error) {
    console.error("Restore Tournament Error:", error);
  }
}


const tournamentNameInput = document.querySelector("#tournamentName");
const createTournamentBtn = document.querySelector("#createTournamentBtn");
const startTournamentBtn = document.querySelector("#startTournamentBtn");
const finishTournamentBtn = document.querySelector("#finishTournamentBtn");
const randomDrawBtn = document.querySelector("#randomDrawBtn");
const tournamentStatus = document.querySelector("#tournamentStatus");
const tournamentTimer = document.querySelector("#tournamentTimer");



// ===== RENDER TOURNAMENT BRACKET - TWO SIDE SYSTEM =====
async function renderTournamentBracket(tournament) {
  const box = document.querySelector("#tournamentBracket");
  if (!box) return;

  const matches = tournament?.bracket || [];
  box.innerHTML = "";

  // ===== CHAMPIONSHIP HEADER =====
  const header = document.createElement("div");

  header.style.cssText = `
    text-align:center;
    padding:25px 12px;
    margin-bottom:20px;
    border:2px solid #C9A227;
    border-radius:16px;
    background:linear-gradient(145deg,#080808,#241900,#080808);
    box-shadow:0 0 18px rgba(201,162,39,.3);
  `;

  header.innerHTML = `
    <div style="font-size:48px;margin-bottom:8px;">🏆</div>
    <h2 style="color:#FFD700;font-size:25px;font-weight:900;letter-spacing:3px;margin:5px 0;">
      MGB ROYAL FC
    </h2>
    <div style="color:#fff;font-size:13px;font-weight:bold;letter-spacing:4px;margin-top:8px;">
      KNOCKOUT CHAMPIONSHIP
    </div>
    <div style="width:100px;height:2px;background:#C9A227;margin:14px auto 0;"></div>
  `;

  box.appendChild(header);

  if (matches.length === 0) {
    const message = document.createElement("p");
    message.textContent = "Random Draw এখনো হয়নি।";
    box.appendChild(message);
    return;
  }

  // ===== LOAD PLAYER PROFILES =====
  const profilesByGameId = new Map();

  try {
    const profileSnapshot = await getDocs(
      collection(db, "PlayerProfiles")
    );

    profileSnapshot.forEach(profileDoc => {
      const profile = profileDoc.data();
    
      const profileGameId = String(profile.gameId || "")
  .trim()
  .toLowerCase();

if (profileGameId) {
  profilesByGameId.set(profileGameId, profile);
}

    });

  } catch (error) {
    console.warn("Player photos could not be loaded:", error);
  }

  // ===== PLAYER CARD =====
  function createPlayerCard(player, isWinner, isLoser) {
    player = player || {};

    const profile = profilesByGameId.get(
      String(player.gameId || "").trim().toLowerCase()
    );

    const photoURL =
      player.photoURL ||
      profile?.photoURL ||
      (player.gameId === "efMomin"
        ? "https://res.cloudinary.com/r84gcoiq/image/upload/mgb_player_001.jpg"
        : "");

    const playerBox = document.createElement("div");

    playerBox.style.cssText = `
      flex:1;
      min-width:0;
      text-align:center;
      padding:10px 5px;
      border-radius:12px;
      background:#171717;
      border:2px solid ${
        isWinner ? "#00FF75" :
        isLoser ? "#FF3030" :
        "#C9A227"
      };
      box-shadow:${
        isWinner
          ? "0 0 15px rgba(0,255,117,.65)"
          : isLoser
          ? "0 0 12px rgba(255,48,48,.45)"
          : "0 0 8px rgba(201,162,39,.15)"
      };
      opacity:${isLoser ? "0.75" : "1"};
    `;

    const photo = document.createElement("img");
    const defaultAvatar = getDefaultPlayerAvatar();

    photo.src = photoURL || defaultAvatar;
    photo.alt = "";

    photo.style.cssText = `
      width:75px;
      height:75px;
      border-radius:50%;
      object-fit:cover;
      border:2px solid ${isWinner ? "#C9A227" : "#777"};
      filter:${isLoser ? "blur(2px) grayscale(100%)" : "none"};
    `;

    photo.onerror = () => {
      photo.onerror = null;
      photo.src = defaultAvatar;
    };

    const name = document.createElement("div");
    name.textContent = player.playerName || "Unknown Player";

    name.style.cssText = `
      color:${isWinner ? "#FFD700" : "#fff"};
      font-weight:bold;
      margin-top:8px;
      font-size:13px;
      overflow-wrap:anywhere;
    `;

    const gameId = document.createElement("div");
    gameId.textContent = player.gameId || "";

    gameId.style.cssText = `
      color:#aaa;
      font-size:11px;
      margin-top:4px;
    `;

    playerBox.append(photo, name, gameId);

    // ===== WHATSAPP BUTTON =====
    const whatsappNumber = normalizeBangladeshWhatsAppNumber(
      player.whatsappNumber || profile?.whatsappNumber
    );

    if (whatsappNumber) {
      const whatsapp = document.createElement("a");

      whatsapp.href = "https://wa.me/" + whatsappNumber;
      whatsapp.target = "_blank";
      whatsapp.rel = "noopener noreferrer";
      whatsapp.textContent = "🟢 WhatsApp";

      whatsapp.style.cssText = `
        display:inline-block;
        background:#128C4A;
        color:white;
        padding:6px 10px;
        border-radius:18px;
        text-decoration:none;
        font-size:11px;
        font-weight:bold;
        margin-top:8px;
      `;

      whatsapp.addEventListener("click", event => {
        event.stopPropagation();
      });

      playerBox.appendChild(whatsapp);
    }

    if (isWinner) {
      const label = document.createElement("div");
      label.textContent = "🏆 WINNER";
      label.style.cssText =
        "color:#FFD700;font-weight:bold;margin-top:7px;";
      playerBox.appendChild(label);
    }

    if (isLoser) {
      const label = document.createElement("div");
      label.textContent = "ELIMINATED";
      label.style.cssText =
        "color:#999;font-size:11px;margin-top:7px;";
      playerBox.appendChild(label);
    }

    return playerBox;
  }

  // ===== BRACKET LAYOUT =====
  const bracketLayout = document.createElement("div");

  bracketLayout.style.cssText = `
    display:flex;
    gap:14px;
    align-items:flex-start;
    overflow-x:auto;
    padding:12px 5px 20px;
    min-width:100%;
  `;

  const roundColumns = [
    { key:"r32-left", title:"ROUND OF 32" },
    { key:"r16-left", title:"ROUND OF 16" },
    { key:"qf-left", title:"QUARTER FINAL" },
    { key:"sf-left", title:"SEMI FINAL" },
    { key:"final", title:"🏆 FINAL MATCH" },
    { key:"sf-right", title:"SEMI FINAL" },
    { key:"qf-right", title:"QUARTER FINAL" },
    { key:"r16-right", title:"ROUND OF 16" },
    { key:"r32-right", title:"ROUND OF 32" }
  ];

  const columnElements = {};

  roundColumns.forEach(round => {
    const column = document.createElement("div");

    column.style.cssText = `
      flex:0 0 230px;
      min-width:230px;
      display:flex;
      flex-direction:column;
      gap:12px;
    `;

    const heading = document.createElement("h3");
    heading.textContent = round.title;

    heading.style.cssText = `
      color:#FFD700;
      text-align:center;
      font-size:12px;
      border-bottom:1px solid #C9A227;
      padding-bottom:10px;
    `;

    column.appendChild(heading);
    columnElements[round.key] = column;
    bracketLayout.appendChild(column);
  });

  box.appendChild(bracketLayout);

  const roundKeyMap = {
    "Round of 32":"r32",
    "Round of 16":"r16",
    "Quarter Final":"qf",
    "Semi Final":"sf",
    "Final":"final"
  };

  // ===== MATCH CARDS =====
  matches.forEach(match => {
    const card = document.createElement("div");

    card.style.cssText = `
      background:linear-gradient(145deg,#151515,#080808);
      border:1px solid rgba(201,162,39,.65);
      border-radius:12px;
      padding:12px;
      margin-bottom:8px;
      box-shadow:0 0 10px rgba(201,162,39,.12);
    `;

    const title = document.createElement("h4");

    if (match.round === "Final") {
      title.textContent = "🏆 GRAND FINAL 🏆";
      title.style.cssText = `
        color:#FFD700;
        font-size:19px;
        font-weight:900;
        text-align:center;
        text-shadow:0 0 12px rgba(255,215,0,.8);
      `;
    } else {
      title.textContent =
        match.round + " - Match " + match.matchNumber;
      title.style.color = "#FFD700";
    }

    const playersRow = document.createElement("div");

    playersRow.style.cssText = `
      display:flex;
      align-items:center;
      gap:8px;
      justify-content:space-between;
    `;

    const isCompleted = match.status === "completed";

    const player1Won =
      isCompleted &&
      match.winner?.gameId === match.player1?.gameId;

    const player2Won =
      isCompleted &&
      match.winner?.gameId === match.player2?.gameId;

    playersRow.append(
      createPlayerCard(
        match.player1,
        player1Won,
        isCompleted && !player1Won
      )
    );

    const vs = document.createElement("strong");
    vs.textContent = "VS";
    vs.style.color = "#C9A227";

    playersRow.appendChild(vs);

    playersRow.append(
      createPlayerCard(
        match.player2,
        player2Won,
        isCompleted && !player2Won
      )
    );

    card.append(title, playersRow);

    // ===== COMPLETED MATCH =====
    if (isCompleted) {
      const result = document.createElement("p");

      result.textContent =
        "Result: " + match.score1 + " - " + match.score2;

      result.style.cssText =
        "text-align:center;color:#FFD700;font-weight:bold;margin-top:12px;";

      card.appendChild(result);

    } else {
      // ===== SCORE INPUTS =====
      const score1 = document.createElement("input");
      score1.type = "number";
      score1.min = "0";
      score1.step = "1";
      score1.placeholder = "Player 1 Score";
      score1.value = match.score1 ?? "";

      const score2 = document.createElement("input");
      score2.type = "number";
      score2.min = "0";
      score2.step = "1";
      score2.placeholder = "Player 2 Score";
      score2.value = match.score2 ?? "";

      const saveBtn = document.createElement("button");
      saveBtn.textContent = "Save Match Result";
      saveBtn.className = "btn";

      if (tournament.status !== "live") {
        score1.disabled = true;
        score2.disabled = true;
        saveBtn.disabled = true;
      }

      saveBtn.onclick = async () => {
        saveBtn.disabled = true;

        try {
          const s1 = Number(score1.value);
          const s2 = Number(score2.value);

          if (
            score1.value === "" ||
            score2.value === "" ||
            !Number.isInteger(s1) ||
            !Number.isInteger(s2) ||
            s1 < 0 ||
            s2 < 0
          ) {
            alert("সঠিক Score দাও!");
            saveBtn.disabled = false;
            return;
          }

          if (s1 === s2) {
            alert("Knockout ম্যাচে Draw হতে পারবে না!");
            saveBtn.disabled = false;
            return;
          }

          const ref = doc(db, "Tournaments", activeTournamentId);
          const snap = await getDoc(ref);

          if (!snap.exists() || snap.data().status !== "live") {
            alert("Tournament Live নেই!");
            saveBtn.disabled = false;
            return;
          }

          const data = snap.data();
          const bracket = [...(data.bracket || [])];

          const index = bracket.findIndex(m =>
            m.matchNumber === match.matchNumber &&
            m.round === match.round
          );

          if (index === -1 || bracket[index].status !== "pending") {
            alert("এই Match ইতিমধ্যে Save হয়েছে!");
            saveBtn.disabled = false;
            return;
          }

          const current = bracket[index];

          if (
            !current.player1?.gameId ||
            !current.player2?.gameId
          ) {
            alert("Match-এর Player তথ্য সঠিক নয়!");
            saveBtn.disabled = false;
            return;
          }

          const winner = s1 > s2
            ? current.player1
            : current.player2;

          const loser = s1 > s2
            ? current.player2
            : current.player1;

          bracket[index] = {
            ...current,
            score1:s1,
            score2:s2,
            winner,
            loser,
            status:"completed"
          };

          
// ===== SAVE MATCH TO MATCHES COLLECTION =====

const bracketMatchId =
  activeTournamentId + "_" + current.matchNumber;

const existingMatch = await getDocs(
  query(
    collection(db, "Matches"),
    where("bracketMatchId", "==", bracketMatchId)
  )
);

const matchData = {
  matchType: "tournament",
  tournamentId: activeTournamentId,
  bracketMatchId,
  bracketMatchNumber: current.matchNumber,
  round: current.round,
  side: current.side || "final",
  player1GameId: current.player1.gameId,
  player2GameId: current.player2.gameId,
  score1: s1,
  score2: s2,
  result: s1 > s2 ? "player1" : "player2",
  winnerGameId: winner.gameId,
  loserGameId: loser.gameId,
  createdBy: auth.currentUser.uid,
  updatedAt: serverTimestamp()
};

if (existingMatch.empty) {
  await addDoc(collection(db, "Matches"), {
    ...matchData,
    createdAt: serverTimestamp()
  });
} else {
  for (const matchDoc of existingMatch.docs) {
    await updateDoc(matchDoc.ref, matchData);
  }
}

// ===== END SAVE MATCH TO MATCHES COLLECTION =====


          // ===== ROUND PROGRESSION =====
          const roundOrder = [
            "Round of 32",
            "Round of 16",
            "Quarter Final",
            "Semi Final",
            "Final"
          ];

          const updateData = { bracket };

          const nextMatchNumber = () =>
            Math.max(0, ...bracket.map(m => Number(m.matchNumber) || 0)) + 1;

          if (current.round === "Final") {
            updateData.champion = winner;
            updateData.runnerUp = loser;

          } else {
            const side = current.side;

            if (!["left", "right"].includes(side)) {
              throw new Error("Match-এর side সঠিক নয়!");
            }

            const sameSideRoundMatches = bracket
              .filter(m =>
                m.round === current.round &&
                m.side === side
              )
              .sort((a, b) => a.matchNumber - b.matchNumber);


// ===== CHECK ROUND COMPLETION =====

const sideRoundCompleted =
  sameSideRoundMatches.length > 0 &&
  sameSideRoundMatches.every(m =>
    m.status === "completed" && m.winner
  );

if (sideRoundCompleted && current.round !== "Semi Final") {
  const roundIndex = roundOrder.indexOf(current.round);

  if (roundIndex < 0 || roundIndex >= roundOrder.length - 2) {
    throw new Error("Round Progression সঠিক নয়!");
  }

  const nextRound = roundOrder[roundIndex + 1];

  const alreadyCreated = bracket.some(m =>
    m.round === nextRound && m.side === side
  );

  if (!alreadyCreated) {
    const winners = sameSideRoundMatches.map(m => m.winner);

    if (winners.length !== 2 && winners.length !== 4 && winners.length !== 8) {
      throw new Error("পরবর্তী রাউন্ডের Match সংখ্যা সঠিক নয়!");
    }

    if (winners.some(w => !w || !w.gameId)) {
      throw new Error("পরবর্তী রাউন্ডের Winner পাওয়া যায়নি!");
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
        status: "pending"
      });
    }
  }
}

// ===== END ROUND PROGRESSION CHECK =====


// ===== FINAL: BOTH SEMI-FINAL WINNERS =====

if (current.round === "Semi Final") {
  const leftSemi = bracket.find(m =>
    m.round === "Semi Final" && m.side === "left"
  );

  const rightSemi = bracket.find(m =>
    m.round === "Semi Final" && m.side === "right"
  );

  const finalMatches = bracket.filter(m =>
    m.round === "Final"
  );

  if (
    leftSemi?.status === "completed" &&
    rightSemi?.status === "completed" &&
    leftSemi.winner?.gameId &&
    rightSemi.winner?.gameId
  ) {
    if (finalMatches.length === 0) {
      bracket.push({
        matchNumber: nextMatchNumber(),
        round: "Final",
        side: "final",
        player1: leftSemi.winner,
        player2: rightSemi.winner,
        score1: null,
        score2: null,
        winner: null,
        loser: null,
        status: "pending"
      });
    } else if (finalMatches.length === 1 &&
      finalMatches[0].status === "pending") {
      finalMatches[0].player1 = leftSemi.winner;
      finalMatches[0].player2 = rightSemi.winner;
    } else if (finalMatches.length > 1) {
      throw new Error("একাধিক Final Match পাওয়া গেছে!");
    }
  }
}

} // END FINAL ROUND ELSE BLOCK

          updateData.bracket = bracket;

          await updateDoc(ref, updateData);

          alert("Match Result Saved Successfully!");

        } catch (error) {
          console.error("Match Result Error:", error);
          alert(error.code + ": " + error.message);
          saveBtn.disabled = false;
        }
      };

      card.append(score1, score2, saveBtn);
    }

    // ===== FINAL DESIGN =====
    if (match.round === "Final") {
      card.style.border = "2px solid #FFD700";
      card.style.background =
        "linear-gradient(145deg,#171000,#080808,#241900)";
      card.style.boxShadow = "0 0 22px rgba(255,215,0,.55)";
      card.style.padding = "18px";
    }

    // ===== PLACE MATCH IN CORRECT SIDE =====
    if (match.round === "Final") {
      columnElements.final.appendChild(card);
    } else {
      const baseKey = roundKeyMap[match.round];
      const side = match.side;

      const columnKey = `${baseKey}-${side}`;

      if (columnElements[columnKey]) {
        columnElements[columnKey].appendChild(card);
      }
    }
  });
}
// ===== END RENDER TOURNAMENT BRACKET =====


// ===== BUILD TOURNAMENT FINAL RANKING =====
function buildTournamentFinalRanking(bracket) {
  const stats = new Map();
  const placement = new Map();

  const getId = (player) =>
    String(player?.gameId || "").trim().toLowerCase();

  const getPlayer = (match, gameId) => {
    if (getId(match.player1) === gameId) return match.player1;
    if (getId(match.player2) === gameId) return match.player2;
    return null;
  };

  const ensurePlayer = (player) => {
    const id = getId(player);
    if (!id) return null;

    if (!stats.has(id)) {
      stats.set(id, {
        player,
        P: 0, W: 0, D: 0, L: 0,
        GF: 0, GA: 0, GD: 0, Pts: 0
      });
    }

    return stats.get(id);
  };

  // Match statistics
  bracket.forEach((match) => {
    if (
      match.status !== "completed" ||
      !match.player1 ||
      !match.player2 ||
      !match.winner
    ) return;

    const p1 = ensurePlayer(match.player1);
    const p2 = ensurePlayer(match.player2);

    if (!p1 || !p2) return;

    const s1 = Number(match.score1);
    const s2 = Number(match.score2);

    if (!Number.isFinite(s1) || !Number.isFinite(s2)) return;

    p1.P++;
    p2.P++;

    p1.GF += s1;
    p1.GA += s2;
    p2.GF += s2;
    p2.GA += s1;

    if (s1 === s2) {
      p1.D++;
      p2.D++;
      p1.Pts++;
      p2.Pts++;
    } else {
      const winnerId = getId(match.winner);

      if (winnerId === getId(match.player1)) {
        p1.W++;
        p1.Pts += 3;
        p2.L++;
      } else {
        p2.W++;
        p2.Pts += 3;
        p1.L++;
      }
    }
  });

  stats.forEach((item, id) => {
    item.GD = item.GF - item.GA;
    placement.set(id, 17);
  });

  // Assign elimination positions
  const finalMatch = bracket.find(m =>
    m.round === "Final" && m.status === "completed"
  );

  if (!finalMatch?.winner || !finalMatch?.loser) {
    throw new Error("Final Match-এর Champion/Runner-up পাওয়া যায়নি!");
  }

  placement.set(getId(finalMatch.winner), 1);
  placement.set(getId(finalMatch.loser), 2);

  const rounds = [
    { round: "Semi Final", start: 3 },
    { round: "Quarter Final", start: 5 },
    { round: "Round of 16", start: 9 },
    { round: "Round of 32", start: 17 }
  ];

  rounds.forEach(({ round, start }) => {
    const matches = bracket.filter(m =>
      m.round === round && m.status === "completed"
    );

    matches.forEach((match) => {
      const loser = match.loser ||
        (
          getId(match.winner) === getId(match.player1)
            ? match.player2
            : match.player1
        );

      const id = getId(loser);

      if (id && placement.get(id) === 17) {
        placement.set(id, start);
      }
    });
  });

  // Sort by elimination stage, then match statistics
  const rows = [...stats.entries()].sort((a, b) => {
    const rankA = placement.get(a[0]) ?? 17;
    const rankB = placement.get(b[0]) ?? 17;

    if (rankA !== rankB) return rankA - rankB;

    const A = a[1];
    const B = b[1];

    return (
      B.Pts - A.Pts ||
      B.GD - A.GD ||
      B.GF - A.GF ||
      B.W - A.W ||
      String(A.player.playerName || "").localeCompare(
        String(B.player.playerName || "")
      )
    );
  });

  return rows.map(([id, item], index) => ({
    rank: index + 1,
    cells: [
      item.player.playerName || item.player.gameId || "Unknown",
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
}
// ===== END BUILD TOURNAMENT FINAL RANKING =====


// ===== MGB ROYAL DEFAULT PLAYER AVATAR =====
function getDefaultPlayerAvatar() {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFE89A"/>
          <stop offset="100%" stop-color="#B8860B"/>
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="60" fill="#151515"/>
      <circle cx="60" cy="60" r="55" fill="none" stroke="url(#gold)" stroke-width="3"/>
      <circle cx="60" cy="43" r="20" fill="url(#gold)"/>
      <path d="M22 105 Q25 70 60 70 Q95 70 98 105Z" fill="url(#gold)"/>
      <text x="60" y="116" text-anchor="middle" font-size="8" fill="#151515">MGB</text>
    </svg>
  `;

  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}
// ===== END DEFAULT AVATAR =====


// ===== BANGLADESH WHATSAPP NUMBER =====
function normalizeBangladeshWhatsAppNumber(value) {
  let number = String(value || "").replace(/\D/g, "");

  if (number.startsWith("00880")) {
    number = number.slice(2);
  }

  if (/^01[3-9]\d{8}$/.test(number)) {
    return "88" + number;
  }

  if (/^8801[3-9]\d{8}$/.test(number)) {
    return number;
  }

  return "";
}
// ===== END WHATSAPP NUMBER =====

// ===== SHOW TOURNAMENT PARTICIPANTS =====
async function renderTournamentParticipants(tournament) {
  const box = document.querySelector("#tournamentParticipants");
  const count = document.querySelector("#tournamentParticipantCount");
  // ===== PUBLIC PARTICIPANT COUNT =====
const publicCount = document.querySelector("#publicParticipantCount");
const publicSlotBox = document.querySelector("#slotList");

const participants = tournament?.participants || [];

if (publicCount) {
  publicCount.textContent = participants.length;
}
// ===== END PUBLIC PARTICIPANT COUNT =====

if (box) {
  if (count) {
    count.textContent = "Selected: " + participants.length + " / 32";
  }

  box.innerHTML = "";

  if (participants.length === 0) {
    box.textContent = "No players selected yet.";
  }
}

  const grid = document.createElement("div");
  grid.style.cssText = `
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  `;

  let profiles = new Map();

  try {
    const snapshot = await getDocs(collection(db, "PlayerProfiles"));

    snapshot.forEach((profileDoc) => {
      const p = profileDoc.data();
      const profileGameId = String(p.gameId || "").trim().toLowerCase();
      
      if (profileGameId) {
        profiles.set(profileGameId, p);
      }
    });
  } catch (error) {
    console.warn("Profile loading error:", error);
  }

  participants.forEach((player, index) => {
    const profile = profiles.get(
      String(player.gameId || "").trim().toLowerCase()
    );

    const photoURL =
      player.photoURL ||
      profile?.photoURL ||
      (player.gameId === "efMomin"
        ? "https://res.cloudinary.com/r84gcoiq/image/upload/mgb_player_001.jpg"
        : "");

    const card = document.createElement("div");

    card.style.cssText = `
      background: #151515;
      border: 1px solid #C9A227;
      border-radius: 12px;
      padding: 12px 6px;
      text-align: center;
      color: white;
      min-width: 0;
    `;

    const number = document.createElement("div");
    number.textContent = "PLAYER " + (player.slotNumber || (index + 1));
    number.style.cssText =
      "color:#C9A227;font-size:11px;margin-bottom:8px;";

      const photo = document.createElement("img");

      const defaultAvatar = getDefaultPlayerAvatar();
      
      photo.src = photoURL || defaultAvatar;
      photo.alt = "";
      
      photo.style.cssText = `
        width: 65px;
        height: 65px;
        border-radius: 50%;
        object-fit: cover;
        border: 2px solid #C9A227;
      `;
      
      photo.onerror = () => {
        photo.onerror = null;
        photo.src = defaultAvatar;
      };

    const name = document.createElement("div");
    name.textContent = player.playerName || "Unknown Player";
    name.style.cssText = `
      font-size: 12px;
      font-weight: bold;
      margin-top: 8px;
      overflow-wrap: anywhere;
    `

    const gameId = document.createElement("div");
    gameId.textContent = player.gameId || "";
    gameId.style.cssText =
      "font-size:11px;color:#C9A227;margin-top:5px;";

      const memberBadge = document.createElement("div");

      memberBadge.textContent = profile
        ? "CLUB MEMBER"
        : "TOURNAMENT MEMBER";
      
      memberBadge.style.cssText = `
        color: ${profile ? "#C9A227" : "#aaa"};
        font-size: 10px;
        font-weight: bold;
        margin-top: 7px;
      `;
      
      card.append(number, photo, name);

      // ===== TOURNAMENT WHATSAPP BUTTON =====

      const tournamentWhatsappNumber =
      normalizeBangladeshWhatsAppNumber(
        player.whatsappNumber || profile?.whatsappNumber
      );
    
    if (tournamentWhatsappNumber) {
      const whatsapp = document.createElement("a");
    
      whatsapp.href = "https://wa.me/" + tournamentWhatsappNumber;
      whatsapp.target = "_blank";
      whatsapp.rel = "noopener noreferrer";
      whatsapp.textContent = "🟢 WhatsApp Chat";
    
      whatsapp.style.cssText = `
        display: inline-block;
        background: #128C4A;
        color: white;
        padding: 7px 12px;
        border-radius: 20px;
        text-decoration: none;
        font-size: 12px;
        font-weight: bold;
        margin: 5px auto;
      `;
    
      whatsapp.addEventListener("click", (event) => {
        event.stopPropagation();
      });
    
      card.appendChild(whatsapp);
    }
        
      // ===== END TOURNAMENT WHATSAPP BUTTON =====
      
      card.append(gameId, memberBadge);
      
      if (profile) {
        card.style.cursor = "pointer";

        card.addEventListener("click", async () => {
          const profileSection =
            document.getElementById("playerProfileSection");

          const profileBox =
            document.getElementById("playerProfileResult");

          if (!profileSection || !profileBox) {
            alert("Player Profile Section পাওয়া যায়নি!");
            return;
          }

          profileSection.style.display = "block";
          window.tournamentProfileTarget = profileBox;

          try {
            await window.searchPlayerProfile(player.gameId);
          } finally {
            window.tournamentProfileTarget = null;
          }

          profileSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        });
      }

      grid.appendChild(card);
    });

    if (box) {
      box.appendChild(grid);
    }


  // ===== SHOW PARTICIPANTS ON PUBLIC SLOTS =====

  if (publicSlotBox) {
    publicSlotBox.innerHTML = "";

    // Random Draw হয়ে গেলে Public Slots লুকাবে
    if (tournament?.bracket?.length > 0) {
      publicSlotBox.style.display = "none";
    } else {
      publicSlotBox.style.display = "block";

      const publicGrid = document.createElement("div");

      publicGrid.style.cssText = `
        display: grid;
        grid-column: 1 / -1;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
        width: 100%;
        min-width: 0;
        box-sizing: border-box;
      `;


      const playersBySlot = new Map();
      const assignedPlayers = new Set();
      
      // প্রথমে যাদের slotNumber আছে তাদের বসাও
      participants.forEach((player) => {
        const savedSlot = Number(player.slotNumber);
      
        if (
          Number.isInteger(savedSlot) &&
          savedSlot >= 1 &&
          savedSlot <= 32 &&
          !playersBySlot.has(savedSlot)
        ) {
          playersBySlot.set(savedSlot, player);
          assignedPlayers.add(player);
        }
      });
      
      // যাদের slotNumber নেই তাদের খালি Slot-এ বসাও
      participants.forEach((player) => {
        if (assignedPlayers.has(player)) return;
      
        for (let slot = 1; slot <= 32; slot++) {
          if (!playersBySlot.has(slot)) {
            playersBySlot.set(slot, player);
            assignedPlayers.add(player);
            break;
          }
        }
      });
      
      for (let slot = 1; slot <= 32; slot++) {
      
        const player = playersBySlot.get(slot) || null;
      

        const card = document.createElement("div");

        card.style.cssText = `
          width: 100%;
          min-width: 0;
          min-height: 155px;
          box-sizing: border-box;
          padding: 10px 4px;
          border: 1px solid #C9A227;
          border-radius: 12px;
          background: #151515;
          color: white;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          text-align: center;
          overflow: hidden;
        `;

        const number = document.createElement("div");
        number.textContent = "SLOT " + slot;
        number.style.cssText =
          "color:#FFD700;font-size:12px;font-weight:bold;margin-bottom:8px;";

        card.appendChild(number);

        if (player) {

          const profile = profiles.get(
            String(player.gameId || "").trim().toLowerCase()
          );

          const photo = document.createElement("img");
          photo.src =
            player.photoURL ||
            profile?.photoURL ||
            (player.gameId === "efMomin"
              ? "https://res.cloudinary.com/r84gcoiq/image/upload/mgb_player_001.jpg"
              : getDefaultPlayerAvatar());

          photo.onerror = () => {
            photo.onerror = null;
            photo.src = getDefaultPlayerAvatar();
          };

          photo.style.cssText = `
            width: 60px;
            height: 60px;
            flex-shrink: 0;
            border-radius: 50%;
            object-fit: cover;
            border: 2px solid #C9A227;
          `;

          const name = document.createElement("div");
          name.textContent = player.playerName || "Unknown Player";
          name.style.cssText =
            "font-size:12px;font-weight:bold;margin-top:8px;overflow-wrap:anywhere;";

          const gameId = document.createElement("div");
          gameId.textContent = player.gameId || "";
          gameId.style.cssText =
            "font-size:10px;color:#C9A227;margin-top:5px;overflow-wrap:anywhere;";

          const memberBadge = document.createElement("div");

          memberBadge.textContent = profile
            ? "CLUB MEMBER"
            : "TOURNAMENT MEMBER";

          memberBadge.style.cssText = `
            color: ${profile ? "#C9A227" : "#aaa"};
            font-size: 10px;
            font-weight: bold;
            margin-top: 7px;
          `;

          card.append(photo, name, gameId, memberBadge);

          if (profile) {
            card.style.cursor = "pointer";

            card.addEventListener("click", async () => {
              const profileSection =
                document.getElementById("playerProfileSection");

              const profileBox =
                document.getElementById("playerProfileResult");

              if (!profileSection || !profileBox) {
                alert("Player Profile Section পাওয়া যায়নি!");
                return;
              }

              profileSection.style.display = "block";
              window.tournamentProfileTarget = profileBox;

              try {
                await window.searchPlayerProfile(player.gameId);
              } finally {
                window.tournamentProfileTarget = null;
              }

              profileSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
              });
            });
          }
        } else {
          const empty = document.createElement("div");
          empty.textContent = "EMPTY";
          empty.style.cssText =
            "color:#777;font-size:12px;margin-top:20px;";

          card.appendChild(empty);
        }

        publicGrid.appendChild(card);
      }

      publicSlotBox.appendChild(publicGrid);
    }
  }

  // ===== END PUBLIC SLOTS =====


}
// ===== END TOURNAMENT PARTICIPANTS =====


// Restore Active Tournament after page reload
onSnapshot(collection(db, "Tournaments"), (snapshot) => {
  const tournaments = snapshot.docs.map((d) => ({
    id: d.id,
    ...d.data()
  }));

  const activeTournament =
    tournaments.find(t => t.status === "live") ||
    tournaments
      .filter(t => t.status === "created")
      .sort((a, b) => {
        const timeA = a.createdAt?.toMillis?.() || 0;
        const timeB = b.createdAt?.toMillis?.() || 0;
        return timeB - timeA;
      })[0];

  if (tournamentTimerInterval) {
    clearInterval(tournamentTimerInterval);
    tournamentTimerInterval = null;
  }

  if (!activeTournament) {
    activeTournamentId = null;
    tournamentStartTime = null;
    activeTournamentParticipants = [];

    if (tournamentStatus) {
      tournamentStatus.textContent = "No Active Tournament";
    }

    if (tournamentTimer) {
      tournamentTimer.textContent = "00:00:00";
    }

    renderTournamentParticipants({ participants: [] });
renderTournamentBracket({ bracket: [] });
renderRanking();
return;
  }

  activeTournamentId = activeTournament.id;
  activeTournamentParticipants = activeTournament.participants || [];


  renderTournamentParticipants(activeTournament);
  renderTournamentBracket(activeTournament);

  if (tournamentStatus) {
    tournamentStatus.textContent =
      activeTournament.status === "live"
        ? "🔴 Tournament Live"
        : "Tournament Created: " + activeTournament.name;
  }

  if (activeTournament.status === "live") {
    tournamentStartTime =
      activeTournament.startedAt?.toMillis?.() || Date.now();

    tournamentTimerInterval = setInterval(() => {
      const elapsed = Math.floor(
        (Date.now() - tournamentStartTime) / 1000
      );

      const hours = String(Math.floor(elapsed / 3600)).padStart(2, "0");
      const minutes = String(Math.floor((elapsed % 3600) / 60)).padStart(2, "0");
      const seconds = String(elapsed % 60).padStart(2, "0");

      if (tournamentTimer) {
        tournamentTimer.textContent =
          `${hours}:${minutes}:${seconds}`;
      }
    }, 1000);
  } else {
    tournamentStartTime = null;

    if (tournamentTimer) {
      tournamentTimer.textContent = "00:00:00";
    }
  }

  renderRanking();
});



// Create Tournament - ARCHIVE PREVIOUS TOURNAMENT

createTournamentBtn?.addEventListener("click", async () => {
  const name = tournamentNameInput.value.trim();
  const tournamentType =
  document.getElementById("tournamentType")?.value || "official";

  if (!name) {
    alert("Please enter Tournament Name!");
    return;
  }

  try {
    if (activeTournamentId) {
      alert("আগের Tournament শেষ না করে নতুন Tournament তৈরি করা যাবে না।");
      return;
    }

// ===== CHECK ACTIVE TOURNAMENT DIRECTLY FROM FIRESTORE =====

const activeSnapshot = await getDocs(
  query(
    collection(db, "Tournaments"),
    where("status", "in", ["created", "live"])
  )
);

if (!activeSnapshot.empty) {
  activeTournamentId = activeSnapshot.docs[0].id;

  alert(
    "আগের Tournament এখনো Active আছে! সেটি শেষ না করে নতুন Tournament তৈরি করা যাবে না।"
  );
  return;
}

// ===== END ACTIVE TOURNAMENT CHECK =====

    // ১. আগের Finished Tournament খুঁজে বের করা
    const finishedSnapshot = await getDocs(
      query(
        collection(db, "Tournaments"),
        where("status", "==", "finished")
      )
    );

    // ২. আগের Tournament-এর Match Archive করা
    for (const oldTournamentDoc of finishedSnapshot.docs) {
      const oldTournamentId = oldTournamentDoc.id;

      const oldMatchesSnapshot = await getDocs(
        query(
          collection(db, "Matches"),
          where("tournamentId", "==", oldTournamentId)
        )
      );

      for (const matchDoc of oldMatchesSnapshot.docs) {
        const matchData = matchDoc.data();

        if (
          matchData.matchType === "tournament" &&
          matchData.archived !== true
        ) {
          await updateDoc(matchDoc.ref, {
            archived: true
          });
        }
      }

      // ৩. পুরোনো Tournament-এর Active Data পরিষ্কার
      // Champion-এর Lifetime Record আলাদা Collection-এ থাকবে।
      await updateDoc(oldTournamentDoc.ref, {
        participants: [],
        bracket: [],
        finalRanking: [],
        champion: null,
        runnerUp: null,
        resetAt: serverTimestamp()
      });
    }

    // ৪. নতুন Tournament তৈরি
    const tournamentRef = await addDoc(
      collection(db, "Tournaments"),
      {
        name: name,
        tournamentType: tournamentType,
        status: "created",
        participants: [],
        bracket: [],
        finalRanking: [],
        createdAt: serverTimestamp()
      }
    );

    activeTournamentId = tournamentRef.id;

    renderTournamentParticipants({
      participants: []
    });

    if (tournamentStatus) {
      tournamentStatus.textContent =
        "Tournament Created: " + name;
    }

    if (tournamentTimer) {
      tournamentTimer.textContent = "00:00:00";
    }

    tournamentNameInput.value = "";

    alert(
      "New Tournament Created Successfully!\n" +
      "Previous Tournament Matches Archived.\n" +
      "Lifetime Champions محفوظ আছে।"
    );

  } catch (error) {
    console.error("Create Tournament Error:", error);
    alert("Error: " + error.message);
  }
});


// ===== RANDOM TOURNAMENT DRAW - TWO SIDE SYSTEM =====
randomDrawBtn?.addEventListener("click", async () => {
  try {
    if (!activeTournamentId) {
      alert("আগে Tournament তৈরি করো!");
      return;
    }

    const tournamentRef = doc(db, "Tournaments", activeTournamentId);
    const tournamentSnap = await getDoc(tournamentRef);

    if (!tournamentSnap.exists()) {
      alert("Tournament পাওয়া যায়নি!");
      return;
    }

    const tournament = tournamentSnap.data();

    if (tournament.status !== "created") {
      alert("Tournament Start হওয়ার আগে Draw করতে হবে!");
      return;
    }

    if (tournament.bracket?.length) {
      alert("Random Draw ইতিমধ্যে তৈরি হয়েছে!");
      return;
    }

    const participants = tournament.participants || [];

    if (participants.length !== 32) {
      alert("ঠিক ৩২ জন Player নির্বাচন করতে হবে!");
      return;
    }
// ===== VALIDATE ALL 32 TOURNAMENT SLOTS =====

const slotNumbers = participants.map(
  player => Number(player.slotNumber)
);

const validSlots =
  slotNumbers.length === 32 &&
  new Set(slotNumbers).size === 32 &&
  slotNumbers.every(
    slot =>
      Number.isInteger(slot) &&
      slot >= 1 &&
      slot <= 32
  );

if (!validSlots) {
  alert(
    "Tournament-এর ৩২টি Slot সঠিক নেই! Random Draw করার আগে Slot ঠিক করো।"
  );
  return;
}

// ===== END SLOT VALIDATION =====

// ===== VALIDATE DUPLICATE GAME ID =====

const gameIds = participants.map(player =>
  String(player.gameId || "").trim().toLowerCase()
);

const validGameIds =
  gameIds.every(gameId => gameId.length > 0) &&
  new Set(gameIds).size === 32;

if (!validGameIds) {
  alert(
    "Tournament-এ Duplicate অথবা খালি Game ID পাওয়া গেছে! Random Draw-এর আগে ঠিক করো।"
  );
  return;
}

// ===== END GAME ID VALIDATION =====

    // Shuffle all 32 players
    const shuffled = [...participants];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    // Split into two independent sides
    const leftPlayers = shuffled.slice(0, 16);
    const rightPlayers = shuffled.slice(16, 32);

    const matches = [];

    function createSideMatches(players, side) {
      for (let i = 0; i < 16; i += 2) {
        matches.push({
          matchNumber: matches.length + 1,
          round: "Round of 32",
          side,
          player1: players[i],
          player2: players[i + 1],
          score1: null,
          score2: null,
          winner: null,
          loser: null,
          status: "pending"
        });
      }
    }

    createSideMatches(leftPlayers, "left");
    createSideMatches(rightPlayers, "right");

    await updateDoc(tournamentRef, {
      bracket: matches,
      bracketVersion: 2,
      drawCreatedAt: serverTimestamp()
    });

    alert(
      "Random Draw সফল!\nLeft Side: ৮টি ম্যাচ\nRight Side: ৮টি ম্যাচ"
    );

  } catch (error) {
    console.error("Random Draw Error:", error);
    alert(error.code + ": " + error.message);
  }
});
// ===== END RANDOM DRAW =====



// ===== START TOURNAMENT - TWO SIDE VALIDATION =====

startTournamentBtn?.addEventListener("click", async () => {
  try {
    if (!activeTournamentId) {
      alert("প্রথমে Create Tournament করো!");
      return;
    }

    const tournamentRef = doc(db, "Tournaments", activeTournamentId);
    const tournamentSnap = await getDoc(tournamentRef);

    if (!tournamentSnap.exists()) {
      alert("Tournament পাওয়া যায়নি!");
      return;
    }

    const tournamentData = tournamentSnap.data();

    if (tournamentData.status !== "created") {
      alert("এই Tournament Start করার অবস্থায় নেই!");
      return;
    }

    const participants = tournamentData.participants || [];

    if (participants.length !== 32) {
      alert("ঠিক ৩২ জন Player প্রয়োজন। বর্তমানে আছে: " + participants.length);
      return;
    }

    const bracket = tournamentData.bracket || [];

    if (bracket.length !== 16) {
      alert("আগে ৩২ জনের Random Draw সম্পন্ন করো!");
      return;
    }

    const leftMatches = bracket.filter(
      match => match.side === "left"
    );

    const rightMatches = bracket.filter(
      match => match.side === "right"
    );

    if (leftMatches.length !== 8 || rightMatches.length !== 8) {
      alert(
        "ভুল Draw!\nবাম পাশে ৮টি এবং ডান পাশে ৮টি ম্যাচ থাকতে হবে।"
      );
      return;
    }

    const invalidMatch = bracket.some(match =>
      match.round !== "Round of 32" ||
      !["left", "right"].includes(match.side) ||
      !match.player1 ||
      !match.player2
    );

    if (invalidMatch) {
      alert("Draw-তে ভুল ম্যাচ বা Player পাওয়া গেছে!");
      return;
    }

// ===== VERIFY ALL 32 DRAWN PLAYERS =====

const participantGameIds = participants.map(player =>
  String(player.gameId || "").trim().toLowerCase()
);

const bracketGameIds = bracket.flatMap(match => [
  String(match.player1?.gameId || "").trim().toLowerCase(),
  String(match.player2?.gameId || "").trim().toLowerCase()
]);

const validParticipants =
  participantGameIds.length === 32 &&
  participantGameIds.every(id => id.length > 0) &&
  new Set(participantGameIds).size === 32;

const validBracket =
  bracketGameIds.length === 32 &&
  bracketGameIds.every(id => id.length > 0) &&
  new Set(bracketGameIds).size === 32;

const samePlayers =
  validParticipants &&
  validBracket &&
  participantGameIds.every(id => bracketGameIds.includes(id));

if (!samePlayers) {
  alert(
    "Bracket-এর Player তালিকা Tournament-এর ৩২ জন Player-এর সঙ্গে মিলছে না! Tournament Start করা যাবে না।"
  );
  return;
}

// ===== END DRAWN PLAYER VERIFICATION =====

    await updateDoc(tournamentRef, {
      status: "live",
      startedAt: serverTimestamp()
    });

    tournamentStartTime = Date.now();

    if (tournamentTimerInterval) {
      clearInterval(tournamentTimerInterval);
    }

    tournamentTimerInterval = setInterval(() => {
      const elapsed = Math.floor(
        (Date.now() - tournamentStartTime) / 1000
      );

      const hours = String(Math.floor(elapsed / 3600)).padStart(2, "0");
      const minutes = String(Math.floor((elapsed % 3600) / 60)).padStart(2, "0");
      const seconds = String(elapsed % 60).padStart(2, "0");

      if (tournamentTimer) {
        tournamentTimer.textContent = `${hours}:${minutes}:${seconds}`;
      }
    }, 1000);

    if (tournamentStatus) {
      tournamentStatus.textContent = "🔴 Tournament Live";
    }

    alert("Tournament Started Successfully!");

  } catch (error) {
    console.error("Start Tournament Error:", error);
    alert("Error: " + error.message);
  }
});

// ===== END START TOURNAMENT =====


// ===== LIFETIME TOURNAMENT CHAMPION HISTORY =====

(() => {
  const resultsContainer = document.getElementById("finalResultsList");
  if (!resultsContainer) return;

  if (!document.getElementById("lifetimeChampionStyles")) {
    const style = document.createElement("style");
    style.id = "lifetimeChampionStyles";
    style.textContent = `
      .lifetime-champion-card {
        background: linear-gradient(135deg, #171717, #29200e);
        border: 1px solid #c99b32;
        border-radius: 12px;
        padding: 16px;
        margin: 12px 0;
        color: #fff;
        text-align: center;
      }

      .lifetime-champion-card h3 {
        color: #e8bd55;
        margin: 8px 0;
      }

      .lifetime-champion-card .champion-name {
        font-size: 21px;
        font-weight: bold;
        margin: 10px 0;
      }

      .lifetime-champion-card .champion-session {
        color: #e8bd55;
        font-weight: bold;
      }

      .lifetime-champion-search {
        width: 100%;
        padding: 11px;
        margin: 10px 0;
        border-radius: 8px;
        box-sizing: border-box;
      }

      .lifetime-champion-remove {
        background: #a00000;
        color: white;
        border: 1px solid #ff5555;
        border-radius: 7px;
        padding: 10px 18px;
        margin-top: 12px;
        font-weight: bold;
        cursor: pointer;
      }

      .lifetime-champion-remove:hover {
        background: #d00000;
      }
    `;
    document.head.appendChild(style);
  }

  const escapeHTML = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));

  let champions = [];
  let currentAdmin = false;

  function renderChampions(searchText = "") {
    const filtered = champions.filter(item =>
      String(item.championName || "")
        .toLowerCase()
        .includes(searchText.toLowerCase()) ||
      String(item.tournamentName || "")
        .toLowerCase()
        .includes(searchText.toLowerCase())
    );

    resultsContainer.innerHTML = `
      <h2>🏆 Tournament Hall of Champions</h2>
      <p>Lifetime Tournament Champions — Only 1st Place Winners</p>

      <input
        id="lifetimeChampionSearch"
        class="lifetime-champion-search"
        type="search"
        placeholder="Search Champion or Tournament..."
        value="${escapeHTML(searchText)}"
      >

      <p>Total Lifetime Champions:
        <strong>${champions.length}</strong>
      </p>

      ${
        filtered.length
          ? filtered.map(item => `
              <div class="lifetime-champion-card">
                <div style="font-size:35px">🏆</div>

                <div class="champion-session">
                  ${escapeHTML(
                    "MGB Royal FC Tournament Season " +
                    String(item.sessionNumber || 0).padStart(2, "0")
                  )}
                </div>

                <h3>${escapeHTML(item.tournamentName || "Tournament")}</h3>

                <div class="champion-name">
                  ${escapeHTML(item.championName || "Unknown")}
                </div>

                ${
                  item.championGameId
                    ? `<p>Game ID: ${escapeHTML(item.championGameId)}</p>`
                    : ""
                }

                ${
                  item.runnerUpName
                    ? `<p>Runner-up: ${escapeHTML(item.runnerUpName)}</p>`
                    : ""
                }

                ${
                  currentAdmin
                    ? `
                      <button
                        class="lifetime-champion-remove"
                        type="button"
                        data-delete-champion="${escapeHTML(item.id)}"
                      >
                        🗑️ REMOVE CHAMPION
                      </button>
                    `
                    : ""
                }
              </div>
            `).join("")
          : `<p>No Lifetime Champion Found.</p>`
      }
    `;

    document
      .getElementById("lifetimeChampionSearch")
      ?.addEventListener("input", event => {
        const position = event.target.selectionStart;
        const value = event.target.value;

        renderChampions(value);

        const newInput =
          document.getElementById("lifetimeChampionSearch");

        if (newInput) {
          newInput.focus();
          newInput.setSelectionRange(position, position);
        }
      });

    resultsContainer
      .querySelectorAll("[data-delete-champion]")
      .forEach(button => {
        button.addEventListener("click", async () => {
          const championId = button.dataset.deleteChampion;

          if (!currentAdmin || !championId) {
            alert("শুধুমাত্র Admin Champion Remove করতে পারবেন!");
            return;
          }

          const confirmed = confirm(
            "আপনি কি নিশ্চিত যে এই Champion History Remove করতে চান?\n\nএই কাজটি ফিরিয়ে আনা যাবে না!"
          );

          if (!confirmed) return;

          try {
            // Admin permission আবার যাচাই
            const user = auth.currentUser;

            if (!user) {
              alert("Admin Login প্রয়োজন!");
              return;
            }

            const adminSnap = await getDoc(
              doc(db, "admins", user.uid)
            );

            if (
              !adminSnap.exists() ||
              adminSnap.data().role !== "admin"
            ) {
              alert("Admin permission পাওয়া যায়নি!");
              return;
            }

            await deleteDoc(
              doc(db, "TournamentChampions", championId)
            );

            champions = champions.filter(
              item => item.id !== championId
            );

            alert("Champion History সফলভাবে Remove হয়েছে!");

            renderChampions(
              document.getElementById("lifetimeChampionSearch")?.value || ""
            );

          } catch (error) {
            console.error("Champion Remove Error:", error);
            alert("Champion Remove করা যায়নি: " + error.message);
          }
        });
      });
  }

  async function loadLifetimeChampions() {
    resultsContainer.innerHTML =
      "<p>Loading Lifetime Champions...</p>";

    try {
      const user = auth.currentUser;

      currentAdmin = false;

      if (user) {
        const adminSnap = await getDoc(
          doc(db, "admins", user.uid)
        );

        currentAdmin =
          adminSnap.exists() &&
          adminSnap.data().role === "admin";
      }

      const snapshot = await getDocs(
        collection(db, "TournamentChampions")
      );

      champions = snapshot.docs
        .map(item => ({
          id: item.id,
          ...item.data()
        }))
        .sort((a, b) =>
          Number(b.sessionNumber || 0) -
          Number(a.sessionNumber || 0)
        );

      renderChampions();

    } catch (error) {
      console.error("Lifetime Champion History Error:", error);

      resultsContainer.innerHTML =
        "<p>Could not load Lifetime Champions.</p>";
    }
  }

  loadLifetimeChampions();
})();

// ===== END LIFETIME TOURNAMENT CHAMPION HISTORY =====


// ===== MOMIN GAMING BD PLAYER PROFILE SYSTEM =====

(() => {
  // Create public Player Profile section
  const adminDashboard = document.getElementById("adminDashboard");

  if (!adminDashboard) {
    console.error("Admin Dashboard not found");
    return;
  }

  if (!document.getElementById("playerProfileSection")) {
    const section = document.createElement("section");
    section.className = "card";
    section.id = "playerProfileSection";

    section.innerHTML = `
      <h2>👤 Player Profile</h2>
      <p>Enter a player's eFootball Game ID to view their profile.</p>

      <input
        id="profileGameId"
        type="text"
        placeholder="Enter eFootball Game ID"
        style="width:100%;padding:12px;margin:10px 0;border-radius:8px"
      >

      <button class="btn" id="profileSearchBtn" type="button">
        Search Player
      </button>

      <div id="playerProfileResult" style="margin-top:18px">
        Search a player to see their profile.
      </div>
    `;

    adminDashboard.parentNode.insertBefore(section, adminDashboard);
  }

  const publicProfileSection =
  document.getElementById("playerProfileSection");

if (publicProfileSection) {
  publicProfileSection.style.display = "none";
}

  // Add Admin Profile Manager
  if (!document.getElementById("adminProfileManager")) {
    const adminSection = document.createElement("div");
    adminSection.id = "adminProfileManager";


adminSection.innerHTML = `
<hr>
<h3>👤 Player Profile Manager</h3>
<p>Create or update a player's public profile.</p>

<input id="adminProfileName"
  placeholder="Player Name">

<input id="adminProfileGameId"
  placeholder="eFootball Game ID">

<input id="adminProfileTeam"
  placeholder="Team Name">


  <label for="adminProfilePhoto">Player Photo</label>

  <input
    id="adminProfilePhoto"
    type="file"
    accept="image/*"
  >
  
  <img
    id="adminPhotoPreview"
    style="width:120px;height:120px;object-fit:cover;border-radius:50%;display:none;"
    alt="Player Photo Preview"
  >
  

<select id="adminProfileStatus">
  <option value="Active">Active</option>
  <option value="Left Club">Left Club</option>
  <option value="Removed">Removed</option>
</select>

<input id="adminProfileTitles"
  type="number" min="0" value="0"
  placeholder="Tournament Titles">

<textarea id="adminProfileBio"
  placeholder="Player Bio"></textarea>

<button class="btn" id="savePlayerProfile"
  type="button">Save / Update Profile</button>

<p id="adminProfileMessage"></p>
`;


    adminDashboard.appendChild(adminSection);

const photoInput = document.getElementById("adminProfilePhoto");
const photoPreview = document.getElementById("adminPhotoPreview");

photoInput.addEventListener("change", () => {
  const file = photoInput.files[0];

  if (!file) {
    photoPreview.style.display = "none";
    return;
  }

  if (!file.type.startsWith("image/")) {
    alert("Please select an image.");
    photoInput.value = "";
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    alert("ছবির সাইজ 2MB-এর কম হতে হবে।");
    photoInput.value = "";
    return;
  }

  const imageURL = URL.createObjectURL(file);
  photoPreview.src = imageURL;
  photoPreview.style.display = "block";
});

  }

  const profileResult = document.getElementById("playerSearchResult");

  // Load a player's profile and match statistics
  async function searchPlayerProfile(requestedGameId = "") {
      const profileTarget = window.tournamentProfileTarget || null;
const profileResult = profileTarget ||
  document.getElementById("playerSearchResult");
      const gameIdInput = document.getElementById("profileGameId");
      const playerIdInput = document.getElementById("searchPlayerId");
    
      const enteredId = (
        requestedGameId ||
        playerIdInput?.value.trim() ||
        gameIdInput?.value.trim() ||
        ""
      ).trim().toUpperCase();

      if (!enteredId) {
        alert("Game ID অথবা Permanent Player ID লিখুন!");
        return;
      }
    
      profileResult.innerHTML = "Loading Player Profile...";
    
      try {
        const allProfiles = await getDocs(
          collection(db, "PlayerProfiles")
        );
    
        const matchedProfile = allProfiles.docs.find((d) => {
          const data = d.data();
    
          return (
            String(data.gameId || "").trim().toUpperCase() === enteredId ||
            String(data.playerId || "").trim().toUpperCase() === enteredId
          );
        });
    
        if (!matchedProfile) {
          profileResult.textContent =
            "এই Game ID অথবা Permanent Player ID পাওয়া যায়নি!";
          return;
        }
    
        const gameId = String(
          matchedProfile.data().gameId || ""
        ).trim();
    
        if (gameIdInput) gameIdInput.value = gameId;
    
        if (playerIdInput) {
          playerIdInput.value = "";
        }

        // Public profiles only — no private Registrations query
const profileQuery = query(
  collection(db, "PlayerProfiles"),
  where("gameId", "==", gameId)
);

      const profileSnapshot = await getDocs(profileQuery);
      console.log("Search Game ID:", gameId);
console.log("Found Profiles:", profileSnapshot.size);

      if (profileSnapshot.empty) {
        profileResult.innerHTML = "Player profile not found.";
        return;
      }
      const player = profileSnapshot.docs[0].data();
      // ===== GET PLAYER WHATSAPP NUMBER =====
const tournamentsSnapshot = await getDocs(
  collection(db, "Tournaments")
);

const tournamentPlayer = tournamentsSnapshot.docs
  .flatMap(doc => {
    const data = doc.data();
    return Array.isArray(data.participants)
      ? data.participants
      : [];
  })
  .find(p =>
    String(p.gameId || "").trim().toUpperCase() ===
    gameId.trim().toUpperCase() &&
    p.whatsappNumber
  );

let whatsappNumber = String(
  tournamentPlayer?.whatsappNumber || ""
).replace(/\D/g, "");

if (whatsappNumber.startsWith("0")) {
  whatsappNumber = "88" + whatsappNumber;
}

// ===== END PLAYER WHATSAPP NUMBER =====
      const matchSnapshot = await getDocs(collection(db, "Matches"));

      // ===== PLAYER CLUB RANK POSITION =====

const clubProfilesSnapshot = await getDocs(
  collection(db, "PlayerProfiles")
);

const clubRankingMap = new Map();

// সব Player Profile-এর প্রাথমিক হিসাব
clubProfilesSnapshot.forEach((profileDoc) => {
  const profileData = profileDoc.data();
  const profileGameId = String(profileData.gameId || "").trim();

  if (!profileGameId) return;

  clubRankingMap.set(profileGameId, {
    gameId: profileGameId,
    P: 0,
    W: 0,
    D: 0,
    L: 0,
    GF: 0,
    GA: 0,
    Pts: 0,
    GD: 0
  });
});

// শুধু Club Match গণনা
matchSnapshot.forEach((matchDoc) => {
  const match = matchDoc.data();

  if (match.matchType !== "club") return;

  const p1 = String(match.player1GameId || "").trim();
  const p2 = String(match.player2GameId || "").trim();

  const score1 = Number(match.score1);
  const score2 = Number(match.score2);

  if (!Number.isFinite(score1) || !Number.isFinite(score2)) return;

  const player1 = clubRankingMap.get(p1);
  const player2 = clubRankingMap.get(p2);

  if (!player1 || !player2) return;

  player1.P++;
  player2.P++;

  player1.GF += score1;
  player1.GA += score2;

  player2.GF += score2;
  player2.GA += score1;

  if (score1 > score2) {
    player1.W++;
    player1.Pts += 3;
    player2.L++;
  } else if (score2 > score1) {
    player2.W++;
    player2.Pts += 3;
    player1.L++;
  } else {
    player1.D++;
    player2.D++;
    player1.Pts++;
    player2.Pts++;
  }
});

// Goal Difference ও Ranking Sort
const clubRankingList = Array.from(clubRankingMap.values());

clubRankingList.forEach((item) => {
  item.GD = item.GF - item.GA;
});

clubRankingList.sort((a, b) =>
  b.Pts - a.Pts ||
  b.GD - a.GD ||
  b.GF - a.GF
);

// এই Player-এর Club Rank
const playerClubRank = clubRankingList.findIndex(
  (item) => item.gameId === gameId
);

const clubRankPosition =
  playerClubRank >= 0 ? playerClubRank + 1 : null;

// ===== CLUB RANK MOVEMENT =====

const rankHistory = Array.isArray(player.clubRankHistory)
  ? player.clubRankHistory
  : [];

const latestRankChange =
  rankHistory.length > 0
    ? rankHistory[rankHistory.length - 1]
    : null;

let rankMovement = "NO CHANGE";
let rankMovementColor = "#b8c5d9";
let rankMovementIcon = "➖";
let rankMovementDetail = "No recent rank movement";

if (
  latestRankChange &&
  latestRankChange.previousRank &&
  latestRankChange.rank
) {
  const previousRank = Number(latestRankChange.previousRank);
  const currentRank = Number(latestRankChange.rank);

  if (currentRank < previousRank) {
    rankMovement = "RANK UP";
    rankMovementColor = "#00e5a0";
    rankMovementIcon = "⬆️";
    rankMovementDetail =
      `+${previousRank - currentRank} POSITIONS`;
  } else if (currentRank > previousRank) {
    rankMovement = "RANK DOWN";
    rankMovementColor = "#ff5c5c";
    rankMovementIcon = "⬇️";
    rankMovementDetail =
      `-${currentRank - previousRank} POSITIONS`;
  }
}

// ===== END CLUB RANK MOVEMENT =====


// ===== END PLAYER CLUB RANK POSITION =====

      const stats = {
        P: 0, W: 0, D: 0, L: 0,
        GF: 0, GA: 0, Pts: 0
      };
      const matchHistory = [];

      const performance = {
        winRate: 0,
        averageGoals: 0,
        highestGoals: 0,
        currentStreak: "No matches",
        recentForm: []
      };

      matchSnapshot.forEach(matchDoc => {
        const match = matchDoc.data();

        if (match.matchType !== "club") return;

        const p1 = String(match.player1GameId || "").trim();
        const p2 = String(match.player2GameId || "").trim();

        if (p1 !== gameId && p2 !== gameId) return;

        const score1 = Number(match.score1);
        const score2 = Number(match.score2);

        if (!Number.isFinite(score1) || !Number.isFinite(score2)) return;
        const isPlayer1 = p1 === gameId;

        const ownScore = isPlayer1 ? score1 : score2;
        const opponentScore = isPlayer1 ? score2 : score1;
        const opponentId = isPlayer1 ? p2 : p1;
        
        let matchResult = "Draw";
        
        if (ownScore > opponentScore) {
          matchResult = "Win";
        } else if (ownScore < opponentScore) {
          matchResult = "Loss";
        }
        
        const matchDate = match.createdAt?.toDate
          ? match.createdAt.toDate().toLocaleDateString("en-GB")
          : "Date unavailable";
        
          matchHistory.push({
            opponentId,
            ownScore,
            opponentScore,
            matchResult,
            matchDate,
            createdAtMs: match.createdAt?.toMillis
              ? match.createdAt.toMillis()
              : 0
          });

        stats.P++;

        if (p1 === gameId) {
          stats.GF += score1;
          stats.GA += score2;

          if (score1 > score2) {
            stats.W++;
            stats.Pts += 3;
          } else if (score1 < score2) {
            stats.L++;
          } else {
            stats.D++;
            stats.Pts++;
          }
        } else {
          stats.GF += score2;
          stats.GA += score1;

          if (score2 > score1) {
            stats.W++;
            stats.Pts += 3;
          } else if (score2 < score1) {
            stats.L++;
          } else {
            stats.D++;
            stats.Pts++;
          }
        }
      });
// ===== PLAYER PERFORMANCE CALCULATION =====

performance.winRate = stats.P > 0
  ? Math.round((stats.W / stats.P) * 100)
  : 0;

performance.averageGoals = stats.P > 0
  ? Number((stats.GF / stats.P).toFixed(2))
  : 0;

performance.highestGoals = matchHistory.length > 0
  ? Math.max(...matchHistory.map(match => match.ownScore))
  : 0;

const recentMatches = [...matchHistory]
  .sort((a, b) => b.createdAtMs - a.createdAtMs);

performance.recentForm = recentMatches
  .slice(0, 5)
  .map(match => match.matchResult);

if (recentMatches.length > 0) {
  const latestResult = recentMatches[0].matchResult;
  let streakCount = 0;

  for (const match of recentMatches) {
    if (match.matchResult === latestResult) {
      streakCount++;
    } else {
      break;
    }
  }

  performance.currentStreak =
    `${streakCount} ${latestResult}${streakCount > 1 ? "s" : ""}`;
}

// ===== END PLAYER PERFORMANCE CALCULATION =====
      const GD = stats.GF - stats.GA;

// ===== LIVE CLUB ACHIEVEMENTS =====

const highestClubGoals = Math.max(
  0,
  ...clubRankingList.map(item => Number(item.GF) || 0)
);

const playerClubGoals =
  Number(
    clubRankingList.find(item => item.gameId === gameId)?.GF || 0
  );

const isClubTopScorer =
  highestClubGoals > 0 &&
  playerClubGoals === highestClubGoals;

const winStreakCount = Number(
  performance.currentStreak.match(/^(\d+)\s+Wins?$/)?.[1] || 0
);

const hasWinningStreak = winStreakCount >= 2;

// ===== END LIVE CLUB ACHIEVEMENTS =====

      const statusStyles = {
        "Active": {
          color: "#00e5a0",
          background: "rgba(0,229,160,0.15)",
          label: "ACTIVE"
        },
        "Left Club": {
          color: "#ffcc00",
          background: "rgba(255,204,0,0.15)",
          label: "LEFT CLUB"
        },
        "Removed": {
          color: "#ff5c5c",
          background: "rgba(255,92,92,0.15)",
          label: "REMOVED"
        }
      };
      
      const playerStatus = statusStyles[player.clubStatus] || {
        color: "#b8c5d9",
        background: "rgba(184,197,217,0.12)",
        label: "NOT ADDED"
      };
      

      profileResult.innerHTML = `
        <div style="background:#17213a;padding:18px;border-radius:12px;border:1px solid #00b887;">
          <h2 style="color:#00e5a0">
            👤 ${escapeHTML(player.playerName || "Player")}
          </h2>

          <p>🎮 Game ID: ${escapeHTML(gameId)}</p>
          <p style="color:#00e5a0;font-weight:bold;font-size:18px;">
  🆔 Permanent Player ID:
  ${escapeHTML(player.playerId || "Not assigned")}
</p>
          <p>🛡️ Team: ${escapeHTML(player.teamName || "Not added")}</p>
          
<div style="margin:12px 0;">
<span style="
  display:inline-block;
  padding:7px 16px;
  border-radius:20px;
  font-size:12px;
  font-weight:bold;
  color:${playerStatus.color};
  background:${playerStatus.background};
  border:1px solid ${playerStatus.color};
">
  ● ${playerStatus.label}
</span>
</div>

<!-- ===== WHATSAPP CHAT BUTTON ===== -->
${
  whatsappNumber
    ? `
      <div style="margin:15px 0;text-align:center;">
        <a
          href="https://wa.me/${whatsappNumber}"
          target="_blank"
          rel="noopener noreferrer"
          style="
            display:inline-block;
            background:#25D366;
            color:white;
            padding:12px 22px;
            border-radius:25px;
            text-decoration:none;
            font-weight:bold;
            font-size:15px;
          "
        >
          🟢 WHATSAPP CHAT
        </a>
      </div>
    `
    : ""
}
<!-- ===== END WHATSAPP CHAT BUTTON ===== -->

<!-- ===== CLUB RANK DISPLAY ===== -->

<div style="
  background:${
    clubRankPosition === 1 ? "linear-gradient(135deg,#493b13,#8a681b)" :
    clubRankPosition === 2 ? "linear-gradient(135deg,#34404b,#65717d)" :
    clubRankPosition === 3 ? "linear-gradient(135deg,#49301e,#80502f)" :
    "#17213a"
  };
  border:2px solid ${
    clubRankPosition === 1 ? "#ffcc00" :
    clubRankPosition === 2 ? "#cbd5e1" :
    clubRankPosition === 3 ? "#cd8b55" :
    "#40516b"
  };
  padding:${clubRankPosition <= 3 ? "20px" : "14px"};
  border-radius:16px;
  margin:15px 0;
  text-align:center;
  box-shadow:${
    clubRankPosition === 1 ? "0 0 22px rgba(255,204,0,0.45)" :
    clubRankPosition === 2 ? "0 0 14px rgba(203,213,225,0.25)" :
    clubRankPosition === 3 ? "0 0 12px rgba(205,139,85,0.25)" :
    "none"
  };
">
  <small style="color:#ffffff;">
    🛡️ MOMIN GAMING BD
  </small>

  <h3 style="
    color:${
      clubRankPosition === 1 ? "#ffcc00" :
      clubRankPosition === 2 ? "#e5e7eb" :
      clubRankPosition === 3 ? "#e6a36b" :
      "#00e5a0"
    };
    margin:8px 0;
  ">
    CLUB RANKING
  </h3>

  <div style="
    font-size:${clubRankPosition === 1 ? "48px" : clubRankPosition <= 3 ? "38px" : "27px"};
    font-weight:bold;
    color:${
      clubRankPosition === 1 ? "#ffcc00" :
      clubRankPosition === 2 ? "#e5e7eb" :
      clubRankPosition === 3 ? "#e6a36b" :
      "#ffffff"
    };
  ">
    ${clubRankPosition !== null ? "#" + clubRankPosition : "N/A"}
  </div>

  <p style="color:#ffffff;margin:5px 0;">
    ${
      clubRankPosition === 1 ? "👑 CHAMPION" :
      clubRankPosition === 2 ? "🥈 RUNNER UP" :
      clubRankPosition === 3 ? "🥉 THIRD PLACE" :
      clubRankPosition !== null ? "Current Club Position" :
      "No Club Ranking Yet"
    }
  </p>
</div>

<!-- ===== END CLUB RANK DISPLAY ===== -->
<!-- ===== CLUB RANK MOVEMENT DISPLAY ===== -->

<div style="
  background:#17213a;
  padding:12px;
  border-radius:10px;
  margin:10px 0 15px;
  text-align:center;
  border:1px solid ${rankMovementColor};
">
  <strong style="
    color:${rankMovementColor};
    font-size:18px;
  ">
  ${rankMovementIcon} ${rankMovement}
  <br>
  <small>${rankMovementDetail}</small>
  </strong>

  <p style="color:#b8c5d9;margin:6px 0 0;font-size:12px;">
    Latest Club Rank Movement
  </p>
</div>

<!-- ===== END CLUB RANK MOVEMENT DISPLAY ===== -->
<style>
@keyframes mgbPhotoGlow {
  0%, 100% {
    box-shadow: 0 0 8px var(--glow), 0 0 16px var(--glow);
  }
  50% {
    box-shadow: 0 0 18px var(--glow), 0 0 35px var(--glow);
  }
}

.mgb-photo-glow {
  width:130px;
  height:130px;
  padding:5px;
  margin:18px auto;
  border-radius:50%;
  background:var(--glow);
  animation:mgbPhotoGlow 2s infinite ease-in-out;
}

.mgb-photo-glow.active {
  --glow:#00e5a0;
}

.mgb-photo-glow.removed {
  --glow:#ff3333;
}

.mgb-photo-glow.left-club {
  --glow:#ffcc00;
}

.mgb-photo-glow img {
  width:120px;
  height:120px;
  display:block;
  object-fit:cover;
  border-radius:50%;
  border:2px solid var(--glow);
}
</style>
${player.photoURL ? `

<div class="mgb-photo-glow ${
  player.clubStatus === "Removed"
    ? "removed"
    : player.clubStatus === "Left Club"
    ? "left-club"
    : "active"
}">
    <img
      src="${escapeHTML(player.photoURL)}"
      alt="Player Profile"
    >
  </div>
` : ""}

          <hr>

          <h3>📊 Player Statistics</h3>

          <div style="background:#263957;padding:14px;border-radius:10px;border:1px solid #00e5a0;margin-bottom:12px;">
          <strong style="color:#00e5a0;">🏆 CURRENT CLUB RANK</strong>
          <p style="color:#fff;font-size:22px;font-weight:bold;margin:8px 0;">
            ${clubRankPosition ? `#${clubRankPosition}` : "Not Ranked"}
          </p>
          <p style="color:#b8c5d9;margin:0;">
            ${
              clubRankPosition === 1 ? "👑 Champion" :
              clubRankPosition === 2 ? "🥈 Runner Up" :
              clubRankPosition === 3 ? "🥉 Third Place" :
              clubRankPosition ? `Club Rank #${clubRankPosition}` :
              "No club ranking yet"
            }
          </p>
        </div>

          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
            ${[
              ["Matches", stats.P],
              ["Wins", stats.W],
              ["Draws", stats.D],
              ["Losses", stats.L],
              ["Goals For", stats.GF],
              ["Goals Against", stats.GA],
              ["Goal Difference", GD],
              ["Points", stats.Pts]
            ].map(item => `
              <div style="background:#263957;padding:10px;border-radius:8px;text-align:center">
                <strong style="color:#00e5a0;font-size:20px">${item[1]}</strong>
                <p style="margin:4px 0;font-size:12px">${item[0]}</p>
              </div>
            `).join("")}
          </div>

          <hr>

          <hr>

          <hr>

<h3>📊 Player Performance Dashboard</h3>

<div style="
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:10px;
  margin:12px 0;
">

  <div style="background:#17213a;padding:14px;border-radius:12px;">
    <small style="color:#b8c5d9;">🏆 Win Rate</small>
    <h2 style="color:#00e5a0;margin:8px 0;">
      ${performance.winRate}%
    </h2>
  </div>

  <div style="background:#17213a;padding:14px;border-radius:12px;">
    <small style="color:#b8c5d9;">⚽ Average Goals</small>
    <h2 style="color:#00e5a0;margin:8px 0;">
      ${performance.averageGoals}
    </h2>
  </div>

  <div style="background:#17213a;padding:14px;border-radius:12px;">
    <small style="color:#b8c5d9;">🔥 Highest Goals</small>
    <h2 style="color:#ffcc00;margin:8px 0;">
      ${performance.highestGoals}
    </h2>
  </div>

  <div style="background:#17213a;padding:14px;border-radius:12px;">
    <small style="color:#b8c5d9;">📈 Current Streak</small>
    <h2 style="color:#00e5a0;margin:8px 0;font-size:18px;">
      ${escapeHTML(performance.currentStreak)}
    </h2>
  </div>

</div>

<div style="
  background:#17213a;
  padding:14px;
  border-radius:12px;
  margin-bottom:15px;
">
  <strong style="color:#ffffff;">📋 Recent Form (Last 5 Matches)</strong>

  <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">
    ${performance.recentForm.length > 0
      ? performance.recentForm.map(result => {
          const color =
            result === "Win" ? "#00e5a0" :
            result === "Draw" ? "#ffcc00" :
            "#ff5c5c";

          const letter =
            result === "Win" ? "W" :
            result === "Draw" ? "D" : "L";

          return `
            <span style="
              background:${color};
              color:#101827;
              width:35px;
              height:35px;
              display:flex;
              align-items:center;
              justify-content:center;
              border-radius:50%;
              font-weight:bold;
            ">${letter}</span>
          `;
        }).join("")
      : '<span style="color:#b8c5d9;">No matches yet</span>'
    }
  </div>
</div>
          <h3>⚽ Match History</h3>
          
          <div style="
            background:#17213a;
            padding:12px;
            border-radius:10px;
            margin-bottom:12px;
          ">
            <strong style="color:#00e5a0;font-size:20px;">
              ${matchHistory.length}
            </strong>
            <span style="color:#b8c5d9;">
              Total Matches Played
            </span>
          </div>
          
          <div style="display:grid;gap:12px;">
          
            ${matchHistory.length > 0
              ? [...matchHistory]
                .sort((a, b) => b.createdAtMs - a.createdAtMs)
                .map((match, index) => {
          
                  const resultColor =
                    match.matchResult === "Win" ? "#00e5a0" :
                    match.matchResult === "Draw" ? "#ffcc00" :
                    "#ff5c5c";
          
                  return `
                    <div style="
                      background:#263957;
                      padding:14px;
                      border-radius:12px;
                      border-left:5px solid ${resultColor};
                    ">
          
                      <div style="
                        display:flex;
                        justify-content:space-between;
                        align-items:center;
                        gap:8px;
                      ">
                        <strong style="color:#ffffff;">
                          ⚽ Match #${matchHistory.length - index}
                        </strong>
          
                        <strong style="
                          color:${resultColor};
                          background:#17213a;
                          padding:5px 10px;
                          border-radius:20px;
                        ">
                          ${escapeHTML(match.matchResult)}
                        </strong>
                      </div>
          
                      <hr style="border-color:#40516b;">
          
                      <p style="color:#b8c5d9;">
                        Opponent: 
                        <strong style="color:#ffffff;">
                          ${escapeHTML(match.opponentId)}
                        </strong>
                      </p>
          
                      <div style="
                        text-align:center;
                        padding:12px;
                        background:#17213a;
                        border-radius:10px;
                      ">
                        <small style="color:#b8c5d9;">
                          FINAL SCORE
                        </small>
          
                        <div style="
                          font-size:28px;
                          font-weight:bold;
                          color:#ffffff;
                        ">
                          ${match.ownScore} - ${match.opponentScore}
                        </div>
                      </div>
          
                      <p style="
                        color:#b8c5d9;
                        margin-bottom:0;
                        font-size:13px;
                      ">
                        📅 ${escapeHTML(match.matchDate)}
                      </p>
          
                    </div>
                  `;
                }).join("")
              : '<p style="color:#b8c5d9;">No match history available yet.</p>'
            }
          
          </div>

          <!-- ===== CLUB RANK HISTORY ===== -->

          <div style="
            background:#17213a;
            padding:15px;
            border-radius:12px;
            border:1px solid #00b887;
            margin:15px 0;
          ">
            <h3 style="color:#00e5a0;margin-top:0;">
              📈 Club Rank History
            </h3>
          
            <p style="color:#b8c5d9;font-size:13px;">
              Previous and current Club Ranking
            </p>
          
            ${
              Array.isArray(player.clubRankHistory) &&
              player.clubRankHistory.length > 0
                ? [...player.clubRankHistory].reverse().map((item) => `
                    <div style="
                      background:#263957;
                      padding:12px;
                      border-radius:9px;
                      margin-top:9px;
                    ">
                      <strong style="color:#ffffff;">
                        ${item.previousRank
                          ? "#" + item.previousRank
                          : "New Player"}
                        ➜
                        <span style="color:#00e5a0;">
                          #${item.rank}
                        </span>
                      </strong>
          
                      <p style="color:#b8c5d9;font-size:12px;margin-bottom:0;">
                        📅 ${escapeHTML(
                          item.changedAt
                            ? new Date(item.changedAt).toLocaleString()
                            : "Date unavailable"
                        )}
                      </p>
                    </div>
                  `).join("")
                : '<p style="color:#b8c5d9;">No rank history available yet.</p>'
            }
          </div>
          
          <!-- ===== END CLUB RANK HISTORY ===== -->

          <h3>🏆 Live Club Achievements</h3>

          <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">
          
            ${isClubTopScorer ? `
              <div style="background:#263957;padding:12px;border-radius:10px;border:1px solid #ffcc00;">
                <strong style="color:#ffcc00;">⚽ TOP SCORER</strong>
                <p style="color:#fff;margin:6px 0 0;">Club Goals: ${playerClubGoals}</p>
              </div>
            ` : ""}
          
            ${hasWinningStreak ? `
              <div style="background:#263957;padding:12px;border-radius:10px;border:1px solid #00e5a0;">
                <strong style="color:#00e5a0;">🔥 WINNING STREAK</strong>
                <p style="color:#fff;margin:6px 0 0;">${winStreakCount} consecutive wins</p>
              </div>
            ` : ""}
          
            ${!isClubTopScorer && !hasWinningStreak ? `
              <p style="color:#b8c5d9;">No current achievements yet.</p>
            ` : ""}
          
          </div>

          <h3>📝 Player Bio</h3>
          <p>${escapeHTML(player.bio || "No bio added yet.")}</p>
        </div>
      `;

    } catch (error) {
      console.error("Player Profile Error:", error);
      profileResult.innerHTML =
        "Could not load profile: " + escapeHTML(error.message);
    }
  }
  window.searchPlayerProfile = searchPlayerProfile;
  document.getElementById("profileSearchBtn")
    .addEventListener("click", searchPlayerProfile);


// ===== PLAYER ID SEARCH BUTTON =====

document.getElementById("searchPlayerBtn")
  .addEventListener("click", async () => {
    await searchPlayerProfile();
  });

// ===== END PLAYER ID SEARCH BUTTON =====


// ===== PLAYER PHOTO COMPRESSOR =====

async function compressPlayerPhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const image = new Image();

      image.onload = () => {
        const canvas = document.createElement("canvas");

        const maxSize = 512;

        let width = image.width;
        let height = image.height;

        if (width > height && width > maxSize) {
          height = Math.round(height * maxSize / width);
          width = maxSize;
        } else if (height > maxSize) {
          width = Math.round(width * maxSize / height);
          height = maxSize;
        }

        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, width, height);

        const compressedPhoto =
          canvas.toDataURL("image/jpeg", 0.65);
          console.log("Compressed Photo Size:", compressedPhoto.length);
        if (compressedPhoto.length > 900000) {
          reject(new Error("ছবিটি আরও ছোট করে নির্বাচন করুন।"));
          return;
        }

        resolve(compressedPhoto);
      };

      image.onerror = () => reject(
        new Error("ছবি পড়া যাচ্ছে না।")
      );

      image.src = reader.result;
    };

    reader.onerror = () => reject(
      new Error("ছবি লোড করা যায়নি।")
    );

    reader.readAsDataURL(file);
  });
}

// ===== END PLAYER PHOTO COMPRESSOR =====

  // Admin create / update profile


document.getElementById("savePlayerProfile")
.addEventListener("click", async () => {
  const message = document.getElementById("adminProfileMessage");

  try {
    if (!auth.currentUser) {
      message.textContent = "Please login first.";
      return;
    }

    const adminSnapshot = await getDoc(
      doc(db, "admins", auth.currentUser.uid)
    );

    if (!adminSnapshot.exists() ||
        adminSnapshot.data().role !== "admin") {
      message.textContent = "Admin permission required.";
      return;
    }

    const playerName = document.getElementById("adminProfileName").value.trim();
    const gameId = document.getElementById("adminProfileGameId").value.trim();
    const teamName = document.getElementById("adminProfileTeam").value.trim();
    const clubStatus = document.getElementById("adminProfileStatus").value;
    const titles = Number(document.getElementById("adminProfileTitles").value || 0);
    const bio = document.getElementById("adminProfileBio").value.trim();

    if (!playerName || !gameId) {
      message.textContent = "Player Name and Game ID are required.";
      return;
    }

    if (!Number.isInteger(titles) || titles < 0) {
      message.textContent = "Enter a valid title count.";
      return;
    }


const allProfiles = await getDocs(collection(db, "PlayerProfiles"));

const existingPlayer = allProfiles.docs.find((profileDoc) => {
  return String(profileDoc.data().gameId || "")
    .trim()
    .toLowerCase() === gameId.trim().toLowerCase();
}) || null;

let highestNumber = 0;

allProfiles.forEach((profileDoc) => {
  const id = String(profileDoc.data().playerId || "");
  const match = id.match(/^MGB-(\d+)$/);

  if (match) {
    highestNumber = Math.max(highestNumber, Number(match[1]));
  }
});

const oldData = existingPlayer
  ? existingPlayer.data()
  : {};

const playerId = oldData.playerId ||
  "MGB-" + String(highestNumber + 1).padStart(3, "0");


// ===== SAVE PLAYER PHOTO =====

const photoInput = document.getElementById("adminProfilePhoto");
const photoFile = photoInput?.files?.[0];

let photoURL = oldData.photoURL || "";

if (photoFile) {
  if (!photoFile.type.startsWith("image/")) {
    throw new Error("শুধু ছবি নির্বাচন করুন।");
  }

  if (photoFile.size > 2 * 1024 * 1024) {
    throw new Error("ছবির সাইজ 2MB-এর কম হতে হবে।");
  }

  const compressedPhoto = await compressPlayerPhoto(photoFile);
  const photoBlob = await (await fetch(compressedPhoto)).blob();

  const uploadFile = new File(
    [photoBlob],
    `player-${gameId}.jpg`,
    { type: "image/jpeg" }
  );

  const uploadData = new FormData();
  uploadData.append("file", uploadFile);

  const uploadResponse = await fetch(
    "https://mgb-cloudinary-upload.mominbd-08-08.workers.dev/",
    {
      method: "POST",
      body: uploadData
    }
  );

  const uploadResult = await uploadResponse.json();

  if (!uploadResponse.ok || !uploadResult.secure_url) {
    throw new Error("Cloudinary Photo Upload Failed");
  }

  photoURL = uploadResult.secure_url;

} else if (gameId === "efMomin" && !photoURL) {
  photoURL =
    "https://res.cloudinary.com/r84gcoiq/image/upload/mgb_player_001.jpg";
}

// ===== END SAVE PLAYER PHOTO =====


      const profileData = {
        playerId,
        playerName,
        gameId,
        teamName,
        clubStatus,
        titles,
        bio,
      
        photoURL,
        
        updatedAt: serverTimestamp()
      };

    if (existingPlayer) {
      await updateDoc(
        doc(db, "PlayerProfiles", existingPlayer.id),
        profileData
      );
    } else {
      await addDoc(collection(db, "PlayerProfiles"), {
        ...profileData,
        createdAt: serverTimestamp()
      });
    }

    message.textContent =
      "Player Profile Saved Successfully! Player ID: " + playerId;

      if (photoInput) {
        photoInput.value = "";
      }

  } catch (error) {
    console.error("Profile Save Error:", error);
    message.textContent =
  (error.code ? error.code + ": " : "") +
  (error.message || "Profile Save Failed");
  }
});


  // Small helper for safe text display
  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));
  }


  console.log("Player Profile System Loaded");
})();
// ===== END PLAYER PROFILE SYSTEM =====
