/* ==========================================================================
   IPL 2027 AUCTION SIMULATOR — CORE ENGINE & DATA
   Created by @yourklass
   ========================================================================== */

const STORAGE_KEY = 'ipl_2027_auction_state_v1';
const BASE_PRICE = 2.00;
const BID_INCREMENT = 0.25;
const MAX_SQUAD_SIZE = 25;
const MAX_OVERSEAS = 8;

const INITIAL_TEAMS = [
  {
    code: 'CSK',
    name: 'Chennai Super Kings',
    budget: 28.05,
    initialPlayers: 19,
    initialOverseas: 6,
    aggression: 0.68,
    retained: [
      "Akeal Hosein*", "Anshul Kamboj", "Ayush Mhatre", "Dewald Brevis*",
      "Gurjapneet Singh", "Jack Edwards* (T)", "Jamie Overton*", "Kartik Sharma",
      "Liam Livingstone* (T)", "Mukesh Choudhary", "Noor Ahmad*", "Rahul Chahar",
      "Ramakrishna Ghosh", "Ruturaj Gaikwad", "Sanju Samson", "Sarfaraz Khan",
      "Shivam Dube", "Shreyas Gopal", "Urvil Patel"
    ]
  },
  {
    code: 'DC',
    name: 'Delhi Capitals',
    budget: 39.50,
    initialPlayers: 16,
    initialOverseas: 4,
    aggression: 0.78,
    retained: [
      "Ashutosh Sharma", "Auqib Dar", "Axar Patel", "David Miller*",
      "KL Rahul", "Kyle Jamieson*", "Lungisani Ngidi*", "Madhav Tiwari",
      "Mukesh Kumar", "Prithvi Shaw", "Rishabh Pant (T)", "Sameer Rizvi",
      "Tripurana Vijay", "Tristan Stubbs*", "Vipraj Nigam", "Zeeshan Ansari (T)"
    ]
  },
  {
    code: 'GT',
    name: 'Gujarat Titans',
    budget: 8.75,
    initialPlayers: 22,
    initialOverseas: 6,
    aggression: 0.45,
    retained: [
      "Anuj Rawat", "Ashok Sharma", "Glenn Phillips*", "Gurnoor Singh Brar",
      "Harshal Patel (T)", "Jason Holder*", "Jayant Yadav", "Jos Buttler*",
      "Kagiso Rabada*", "Kumar Kushagra", "Manav Suthar", "Mohammad Siraj",
      "Mohd. Arshad Khan", "Nishant Sindhu", "Prasidh Krishna", "R. Sai Kishore",
      "Rahul Tewatia", "Rashid Khan*", "Sai Sudharsan", "Shubman Gill",
      "Tom Banton*", "Washington Sundar"
    ]
  },
  {
    code: 'KKR',
    name: 'Kolkata Knight Riders',
    budget: 41.65,
    initialPlayers: 17,
    initialOverseas: 5,
    aggression: 0.80,
    retained: [
      "Angkrish Raghuvanshi", "Anukul Roy", "Cameron Green*", "Finn Allen*",
      "Harshit Rana", "Kartik Tyagi", "Manish Pandey", "Prashant Solanki",
      "Ramandeep Singh", "Rinku Singh", "Rovman Powell*", "Sarthak Ranjan",
      "Saurabh Dubey", "Sunil Narine*", "Tim Seifert*", "Vaibhav Arora",
      "Varun Chakaravarthy"
    ]
  },
  {
    code: 'LSG',
    name: 'Lucknow Super Giants',
    budget: 47.45,
    initialPlayers: 18,
    initialOverseas: 5,
    aggression: 0.84,
    retained: [
      "Abdul Samad", "Aiden Markram*", "Akash Singh", "Akshat Raghuwanshi",
      "Arjun Tendulkar", "Arshin Kulkarni", "Ayush Badoni", "Digvesh Rathi",
      "Josh Inglis*", "Kuldeep Yadav (T)", "Mayank Yadav", "Mitchell Marsh*",
      "Mohsin Khan", "Mukul Choudhary", "Nicholas Pooran*", "Prince Yadav",
      "Sam Curran* (T)", "Shahbaz Ahmed"
    ]
  },
  {
    code: 'MI',
    name: 'Mumbai Indians',
    budget: 30.25,
    initialPlayers: 16,
    initialOverseas: 6,
    aggression: 0.72,
    retained: [
      "Arshdeep Singh (T)", "Ashwani Kumar", "Corbin Bosch*", "Jasprit Bumrah",
      "Mitchell Santner*", "Naman Dhir", "Quinton de Kock*", "Raghu Sharma",
      "Raj Angad Bawa", "Rohit Sharma", "Ryan Rickelton*", "Shardul Thakur",
      "Sherfane Rutherford*", "Suryakumar Yadav", "Tilak Varma", "Will Jacks*"
    ]
  },
  {
    code: 'PBKS',
    name: 'Punjab Kings',
    budget: 18.60,
    initialPlayers: 19,
    initialOverseas: 6,
    aggression: 0.62,
    retained: [
      "Azmatullah Omarzai*", "Ben Dwarshuis*", "Cooper Connolly*", "Hardik Pandya (T)",
      "Harnoor Pannu", "Harpreet Brar", "Marco Jansen*", "Marcus Stoinis*",
      "Musheer Khan", "Prabhsimran Singh", "Priyansh Arya", "Shashank Singh",
      "Shreyas Iyer", "Suryansh Shedge", "Vishnu Vinod", "Vyshak Vijaykumar",
      "Xavier Bartlett*", "Yash Thakur", "Yuzvendra Chahal"
    ]
  },
  {
    code: 'RR',
    name: 'Rajasthan Royals',
    budget: 27.05,
    initialPlayers: 19,
    initialOverseas: 5,
    aggression: 0.70,
    retained: [
      "Aman Rao Perala", "Brijesh Sharma", "Dasun Shanaka*", "Dhruv Jurel",
      "Donovan Ferreira*", "Jofra Archer*", "Lhuan-dre Pretorius*", "Manimaran Siddharth (T)",
      "Mohammed Shami (T)", "Nandre Burger*", "Ravi Bishnoi", "Ravindra Jadeja",
      "Riyan Parag", "Sandeep Sharma", "Shubham Dubey", "Sushant Mishra",
      "Vaibhav Sooryavanshi", "Yash Raj Punja", "Yashasvi Jaiswal"
    ]
  },
  {
    code: 'RCB',
    name: 'Royal Challengers Bengaluru',
    budget: 14.15,
    initialPlayers: 20,
    initialOverseas: 7,
    aggression: 0.58,
    retained: [
      "Abhinandan Singh", "Bhuvneshwar Kumar", "Devdutt Padikkal", "Jacob Duffy*",
      "Jitesh Sharma", "Jordan Cox*", "Josh Hazlewood*", "Kanishk Chouhan",
      "Krunal Pandya", "Nuwan Thushara*", "Phil Salt*", "Rajat Patidar",
      "Rasikh Dar", "Romario Shepherd*", "Suyash Sharma", "Tim David*",
      "Venkatesh Iyer", "Vicky Ostwal", "Virat Kohli", "Yash Dayal"
    ]
  },
  {
    code: 'SRH',
    name: 'Sunrisers Hyderabad',
    budget: 40.15,
    initialPlayers: 18,
    initialOverseas: 5,
    aggression: 0.79,
    retained: [
      "Abhishek Sharma", "Aniket Verma", "Brydon Carse*", "Eshan Malinga*",
      "Harsh Dubey", "Heinrich Klaasen*", "Ishan Kishan", "Khaleel Ahmed (T)",
      "Krains Fuletra", "Nathan Ellis* (T)", "Nitish Kumar Reddy", "Pat Cummins*",
      "Praful Hinge", "Sakib Hussain", "Salil Arora", "Shivang Kumar",
      "Smaran Ravichandran", "T. Natarajan (T)"
    ]
  }
];

const AUCTION_POOL_DATA = [
  { name: "Ben Stokes", overseas: true, role: "All-Rounder", tier: 1.35 },
  { name: "Avesh Khan", overseas: false, role: "Fast Bowler", tier: 1.25 },
  { name: "Deepak Chahar", overseas: false, role: "Fast Bowler", tier: 1.25 },
  { name: "Fazalhaq Farooqi", overseas: true, role: "Fast Bowler", tier: 1.05 },
  { name: "Mujeeb Ur Rahman", overseas: true, role: "Spin Bowler", tier: 1.00 },
  { name: "Rahmanullah Gurbaz", overseas: true, role: "Wicketkeeper-Batter", tier: 1.10 },
  { name: "David Warner", overseas: true, role: "Top-Order Batter", tier: 1.15 },
  { name: "Jake Fraser-McGurk", overseas: true, role: "Top-Order Batter", tier: 1.30 },
  { name: "Jhye Richardson", overseas: true, role: "Fast Bowler", tier: 1.05 },
  { name: "Mahli Beardman", overseas: true, role: "Fast Bowler", tier: 0.85 },
  { name: "Spencer Johnson", overseas: true, role: "Fast Bowler", tier: 1.10 },
  { name: "Jonny Bairstow", overseas: true, role: "Wicketkeeper-Batter", tier: 1.20 },
  { name: "Sam Billings", overseas: true, role: "Wicketkeeper-Batter", tier: 0.90 },
  { name: "Sonny Baker", overseas: true, role: "Fast Bowler", tier: 0.85 },
  { name: "Tom Curran", overseas: true, role: "All-Rounder", tier: 0.90 },
  { name: "Adam Milne", overseas: true, role: "Fast Bowler", tier: 0.95 },
  { name: "Ben Sears", overseas: true, role: "Fast Bowler", tier: 0.95 },
  { name: "Bevon Jacobs", overseas: true, role: "Middle-Order Batter", tier: 0.88 },
  { name: "Daryl Mitchell", overseas: true, role: "All-Rounder", tier: 1.25 },
  { name: "Devon Conway", overseas: true, role: "Top-Order Batter", tier: 1.20 },
  { name: "Rachin Ravindra", overseas: true, role: "All-Rounder", tier: 1.30 },
  { name: "Trent Boult", overseas: true, role: "Fast Bowler", tier: 1.38 },
  { name: "William O'Rourke", overseas: true, role: "Fast Bowler", tier: 1.05 },
  { name: "Anrich Nortje", overseas: true, role: "Fast Bowler", tier: 1.20 },
  { name: "Gerald Coetzee", overseas: true, role: "Fast Bowler", tier: 1.18 },
  { name: "Matheesha Pathirana", overseas: true, role: "Fast Bowler", tier: 1.35 },
  { name: "Wanindu Hasaranga", overseas: true, role: "All-Rounder", tier: 1.28 },
  { name: "Shai Hope", overseas: true, role: "Wicketkeeper-Batter", tier: 1.00 },
  { name: "Shimron Hetmyer", overseas: true, role: "Middle-Order Batter", tier: 1.22 }
];

let botTimer = null;

function roundMoney(val) {
  return Math.round(val * 100) / 100;
}

function formatCr(val) {
  return `₹${Number(val).toFixed(2)} Cr`;
}

function createFreshState(userTeamCode = null) {
  const teams = {};
  INITIAL_TEAMS.forEach(t => {
    teams[t.code] = {
      code: t.code,
      name: t.name,
      budget: roundMoney(t.budget),
      initialBudget: roundMoney(t.budget),
      aggression: t.aggression,
      retained: [...t.retained],
      bought: [],
      totalCount: t.initialPlayers,
      overseasCount: t.initialOverseas
    };
  });

  const queue = AUCTION_POOL_DATA.map((p, idx) => ({
    id: idx + 1,
    name: p.name,
    overseas: p.overseas,
    role: p.role,
    tier: p.tier,
    basePrice: BASE_PRICE
  }));

  return {
    userTeam: userTeamCode,
    teams,
    queue,
    unsoldPool: [],
    soldPlayers: [],
    history: [],
    passNumber: 1,
    currentLot: null,
    auctionComplete: false
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetAuctionWithConfirm() {
  if (confirm('Reset the IPL 2027 Auction? All progress will reset.')) {
    clearBotTimer();
    localStorage.removeItem(STORAGE_KEY);
    window.location.href = 'index.html';
  }
}

function clearBotTimer() {
  if (botTimer) {
    clearTimeout(botTimer);
    botTimer = null;
  }
}

function getNextRequiredBid(lot) {
  if (!lot || !lot.highestBidder) return BASE_PRICE;
  return roundMoney(lot.currentBid + BID_INCREMENT);
}

function isTeamEligibleForBid(state, teamCode, player, requiredBid) {
  const team = state.teams[teamCode];
  if (!team) return false;
  if (team.totalCount >= MAX_SQUAD_SIZE) return false;
  if (player.overseas && team.overseasCount >= MAX_OVERSEAS) return false;
  if (team.budget < requiredBid) return false;
  return true;
}

function initNextLot(state) {
  if (state.queue.length === 0) {
    if (state.unsoldPool.length > 0) {
      state.queue = [...state.unsoldPool];
      state.unsoldPool = [];
      state.passNumber += 1;
    } else {
      state.currentLot = null;
      state.auctionComplete = true;
      saveState(state);
      return;
    }
  }

  const player = state.queue[0];
  const teamOrder = INITIAL_TEAMS.map(t => t.code);
  const offset = (player.id + state.passNumber) % teamOrder.length;
  const rotatedOrder = [...teamOrder.slice(offset), ...teamOrder.slice(0, offset)];

  const botMaxBids = {};
  rotatedOrder.forEach(code => {
    const team = state.teams[code];
    const slotsLeft = MAX_SQUAD_SIZE - team.totalCount;
    if (slotsLeft <= 0 || (player.overseas && team.overseasCount >= MAX_OVERSEAS)) {
      botMaxBids[code] = 0;
      return;
    }

    const safeCap = Math.max(BASE_PRICE, team.budget - Math.max(0, (slotsLeft - 2) * 1.25));
    const randomFactor = 0.72 + Math.random() * 0.65;
    const rawTarget = BASE_PRICE + (team.budget * 0.28 * team.aggression * player.tier * randomFactor);
    const cappedTarget = Math.min(team.budget, Math.min(safeCap + 4.5, rawTarget));
    botMaxBids[code] = Math.floor(cappedTarget / BID_INCREMENT) * BID_INCREMENT;
  });

  const activeTeams = rotatedOrder.filter(code =>
    isTeamEligibleForBid(state, code, player, BASE_PRICE)
  );

  const passedTeams = rotatedOrder.filter(code => !activeTeams.includes(code));

  state.currentLot = {
    player,
    currentBid: BASE_PRICE,
    highestBidder: null,
    activeTeams,
    passedTeams,
    turnOrder: rotatedOrder,
    turnIndex: 0,
    botMaxBids,
    status: 'BIDDING',
    feed: [
      {
        type: 'info',
        text: `${player.name} (${player.overseas ? 'OS' : 'IND'}) enters at ${formatCr(BASE_PRICE)}`
      }
    ]
  };

  saveState(state);
}

function advanceTurnPointer(lot) {
  if (!lot || !Array.isArray(lot.turnOrder) || lot.turnOrder.length === 0) return null;
  const len = lot.turnOrder.length;
  for (let i = 1; i <= len; i++) {
    const idx = (lot.turnIndex + i) % len;
    const candidate = lot.turnOrder[idx];
    if (lot.activeTeams.includes(candidate) && candidate !== lot.highestBidder) {
      lot.turnIndex = idx;
      return candidate;
    }
  }
  return null;
}

function finalizeLot(state, outcome) {
  const lot = state.currentLot;
  if (!lot || lot.status !== 'BIDDING') return;

  const finishedPlayer = state.queue.length > 0 && state.queue[0].name === lot.player.name
    ? state.queue.shift()
    : lot.player;

  if (outcome === 'UNSOLD') {
    lot.status = 'UNSOLD';
    lot.activeTeams = [];
    lot.feed.unshift({ type: 'unsold', text: `UNSOLD — ${finishedPlayer.name}` });
    if (!state.unsoldPool.some(u => u.name === finishedPlayer.name)) {
      state.unsoldPool.push(finishedPlayer);
    }
    state.history.unshift({
      player: finishedPlayer.name,
      overseas: finishedPlayer.overseas,
      role: finishedPlayer.role,
      status: 'UNSOLD',
      team: null,
      price: 0,
      pass: state.passNumber
    });
  } else if (outcome === 'SOLD' && lot.highestBidder) {
    const winnerCode = lot.highestBidder;
    const winnerTeam = state.teams[winnerCode];
    const finalPrice = roundMoney(lot.currentBid);

    if (!state.soldPlayers.some(sp => sp.name === finishedPlayer.name)) {
      winnerTeam.budget = roundMoney(Math.max(0, winnerTeam.budget - finalPrice));
      winnerTeam.totalCount += 1;
      if (finishedPlayer.overseas) winnerTeam.overseasCount += 1;
      winnerTeam.bought.push({
        name: finishedPlayer.name,
        overseas: finishedPlayer.overseas,
        role: finishedPlayer.role,
        price: finalPrice
      });
      state.soldPlayers.push({
        name: finishedPlayer.name,
        team: winnerCode,
        price: finalPrice
      });
    }

    lot.status = 'SOLD';
    lot.activeTeams = [];
    lot.feed.unshift({
      type: 'sold',
      text: `SOLD! ${finishedPlayer.name} → ${winnerCode} (${formatCr(finalPrice)})`
    });
    state.history.unshift({
      player: finishedPlayer.name,
      overseas: finishedPlayer.overseas,
      role: finishedPlayer.role,
      status: 'SOLD',
      team: winnerCode,
      price: finalPrice,
      pass: state.passNumber
    });
  }

  saveState(state);
}

function checkLotResolution(state) {
  const lot = state.currentLot;
  if (!lot) return false;
  if (lot.status === 'SOLD' || lot.status === 'UNSOLD') return true;

  const reqBid = getNextRequiredBid(lot);
  lot.activeTeams = lot.activeTeams.filter(code => {
    if (code === lot.highestBidder) return true;
    const ok = isTeamEligibleForBid(state, code, lot.player, reqBid);
    if (!ok && !lot.passedTeams.includes(code)) {
      lot.passedTeams.push(code);
    }
    return ok;
  });

  if (!lot.highestBidder && lot.activeTeams.length === 0) {
    finalizeLot(state, 'UNSOLD');
    return true;
  }

  const challengers = lot.activeTeams.filter(c => c !== lot.highestBidder);
  if (lot.highestBidder && challengers.length === 0) {
    finalizeLot(state, 'SOLD');
    return true;
  }

  return false;
}

function executeBid(state, teamCode) {
  const lot = state.currentLot;
  if (!lot || lot.status !== 'BIDDING' || !lot.activeTeams.includes(teamCode)) return false;

  const bidAmount = getNextRequiredBid(lot);
  if (!isTeamEligibleForBid(state, teamCode, lot.player, bidAmount)) return false;

  lot.currentBid = bidAmount;
  lot.highestBidder = teamCode;
  lot.feed.unshift({
    type: 'bid',
    team: teamCode,
    text: `${teamCode} bids ${formatCr(bidAmount)}`
  });

  const idx = lot.turnOrder.indexOf(teamCode);
  if (idx !== -1) lot.turnIndex = idx;
  advanceTurnPointer(lot);

  checkLotResolution(state);
  saveState(state);
  return true;
}

function executePass(state, teamCode, isUserLeave = false) {
  const lot = state.currentLot;
  if (!lot || lot.status !== 'BIDDING') return;

  lot.activeTeams = lot.activeTeams.filter(c => c !== teamCode);
  if (!lot.passedTeams.includes(teamCode)) {
    lot.passedTeams.push(teamCode);
  }

  lot.feed.unshift({
    type: 'pass',
    text: isUserLeave ? `${teamCode} (You) left bidding` : `${teamCode} passes`
  });

  advanceTurnPointer(lot);
  checkLotResolution(state);
  saveState(state);
}

function decideBotAction(state, botCode) {
  const lot = state.currentLot;
  const reqBid = getNextRequiredBid(lot);
  if (!isTeamEligibleForBid(state, botCode, lot.player, reqBid)) return 'PASS';

  const maxWilling = lot.botMaxBids[botCode] || 0;
  if (!lot.highestBidder && reqBid === BASE_PRICE && maxWilling >= BASE_PRICE) {
    return Math.random() < 0.85 ? 'BID' : 'PASS';
  }
  if (reqBid <= maxWilling) {
    if (reqBid > maxWilling - 0.5 && Math.random() < 0.25) return 'PASS';
    return 'BID';
  }
  return 'PASS';
}

/* ==========================================================================
   PAGE 1: WELCOME (index.html)
   ========================================================================== */

function initWelcomePage() {
  const grid = document.getElementById('team-selection-grid');
  const startBtn = document.getElementById('start-auction-btn');
  const resumeBtn = document.getElementById('resume-auction-btn');

  let selectedCode = null;
  const existingState = loadState();

  if (existingState && existingState.userTeam) {
    resumeBtn.classList.remove('hidden');
    resumeBtn.querySelector('span').textContent = `RESUME (${existingState.userTeam})`;
    resumeBtn.addEventListener('click', () => {
      window.location.href = 'auction.html';
    });
  }

  INITIAL_TEAMS.forEach(team => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'team-select-card';
    card.innerHTML = `
      <div class="team-card-top">
        <span class="team-code-badge badge-${team.code}">${team.code}</span>
        <span class="team-purse-tag">${formatCr(team.budget)}</span>
      </div>
      <div class="team-full-name">${team.name}</div>
      <div class="team-meta-row">
        <span>Sq: ${team.initialPlayers}/25</span>
        <span>OS: ${team.initialOverseas}/8</span>
      </div>
    `;

    card.addEventListener('click', () => {
      document.querySelectorAll('.team-select-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedCode = team.code;
      startBtn.disabled = false;
      startBtn.querySelector('span').textContent = `ENTER AS ${team.code}`;
    });

    grid.appendChild(card);
  });

  startBtn.addEventListener('click', () => {
    if (!selectedCode) return;
    if (existingState && existingState.userTeam && existingState.history.length > 0) {
      if (!confirm('Overwrite existing saved auction?')) return;
    }
    const fresh = createFreshState(selectedCode);
    initNextLot(fresh);
    window.location.href = 'auction.html';
  });
}

/* ==========================================================================
   PAGE 2: LIVE AUCTION (auction.html)
   ========================================================================== */

function goToNextLot() {
  clearBotTimer();
  const state = loadState();
  if (!state) return;
  initNextLot(state);
  const updatedState = loadState();
  renderAuctionPage(updatedState);
  scheduleNextTurn(updatedState);
}

function initAuctionPage() {
  let state = loadState();
  if (!state || !state.userTeam) {
    window.location.href = 'index.html';
    return;
  }

  document.getElementById('user-team-pill').textContent = state.userTeam;
  document.getElementById('reset-auction-btn').addEventListener('click', resetAuctionWithConfirm);

  if (!state.currentLot && !state.auctionComplete) {
    initNextLot(state);
    state = loadState();
  }

  document.getElementById('bid-btn').addEventListener('click', () => {
    const currentState = loadState();
    const lot = currentState?.currentLot;
    if (!lot || lot.status !== 'BIDDING' || lot.highestBidder === currentState.userTeam) return;

    if (executeBid(currentState, currentState.userTeam)) {
      const freshState = loadState();
      renderAuctionPage(freshState);
      scheduleNextTurn(freshState);
    }
  });

  document.getElementById('leave-btn').addEventListener('click', () => {
    const currentState = loadState();
    const lot = currentState?.currentLot;
    if (!lot || lot.status !== 'BIDDING') return;

    if (lot.activeTeams.includes(currentState.userTeam)) {
      executePass(currentState, currentState.userTeam, true);
    } else {
      checkLotResolution(currentState);
    }

    const freshState = loadState();
    renderAuctionPage(freshState);
    scheduleNextTurn(freshState);
  });

  document.getElementById('next-player-btn').addEventListener('click', goToNextLot);

  checkLotResolution(state);
  state = loadState();
  renderAuctionPage(state);
  scheduleNextTurn(state);
}

function getCurrentTurnTeam(lot) {
  if (!lot || lot.status !== 'BIDDING') return null;
  const candidate = lot.turnOrder[lot.turnIndex];
  if (lot.activeTeams.includes(candidate) && candidate !== lot.highestBidder) return candidate;
  return advanceTurnPointer(lot);
}

function scheduleNextTurn(state) {
  clearBotTimer();
  const lot = state.currentLot;
  if (!lot || lot.status !== 'BIDDING') {
    renderAuctionPage(state);
    return;
  }

  if (checkLotResolution(state)) {
    renderAuctionPage(loadState());
    return;
  }

  const currentTurnCode = getCurrentTurnTeam(lot);
  if (!currentTurnCode) {
    finalizeLot(state, lot.highestBidder ? 'SOLD' : 'UNSOLD');
    renderAuctionPage(loadState());
    return;
  }

  if (currentTurnCode === state.userTeam) {
    const reqBid = getNextRequiredBid(lot);
    if (!isTeamEligibleForBid(state, state.userTeam, lot.player, reqBid)) {
      executePass(state, state.userTeam, false);
      const freshState = loadState();
      renderAuctionPage(freshState);
      scheduleNextTurn(freshState);
    } else {
      renderAuctionPage(state);
    }
    return;
  }

  botTimer = setTimeout(() => {
    const freshState = loadState();
    if (!freshState || !freshState.currentLot || freshState.currentLot.status !== 'BIDDING') {
      if (freshState) renderAuctionPage(freshState);
      return;
    }

    const botCode = getCurrentTurnTeam(freshState.currentLot);
    if (!botCode) {
      finalizeLot(freshState, freshState.currentLot.highestBidder ? 'SOLD' : 'UNSOLD');
      renderAuctionPage(loadState());
      return;
    }

    if (botCode === freshState.userTeam) {
      renderAuctionPage(freshState);
      return;
    }

    const action = decideBotAction(freshState, botCode);
    if (action === 'BID') {
      executeBid(freshState, botCode);
    } else {
      executePass(freshState, botCode, false);
    }

    const afterTurnState = loadState();
    renderAuctionPage(afterTurnState);
    scheduleNextTurn(afterTurnState);
  }, 550);
}

function renderAuctionPage(state) {
  const lot = state.currentLot;
  const totalSold = state.soldPlayers.length;
  const totalUnsold = state.unsoldPool.length;

  document.getElementById('sold-count-label').textContent = `Sold: ${totalSold}`;
  document.getElementById('unsold-count-label').textContent = `Unsold: ${totalUnsold}`;
  document.getElementById('pool-round-label').textContent =
    state.passNumber > 1 ? `ROUND ${state.passNumber}` : 'MAIN POOL';

  const board = document.getElementById('teams-live-board');
  board.innerHTML = '';
  INITIAL_TEAMS.forEach(t => {
    const team = state.teams[t.code];
    const isUser = t.code === state.userTeam;
    const isLeading = lot && lot.highestBidder === t.code;
    const isPassed = lot && lot.passedTeams.includes(t.code);

    let statusTag = '';
    if (isLeading) statusTag = '<span class="status-tag-mini" style="color:#34d399;">LEADING</span>';
    else if (isPassed) statusTag = '<span class="status-tag-mini" style="color:#f87171;">OUT</span>';

    const row = document.createElement('div');
    row.className = `side-team-row ${isUser ? 'user-row' : ''} ${isLeading ? 'leading-row' : ''} ${isPassed ? 'passed-row' : ''}`;
    row.innerHTML = `
      <div class="side-team-left">
        <span class="mini-badge badge-${t.code}">${t.code}</span>
        <div>
          <div style="font-weight:700; font-size:0.78rem;">${t.code} ${isUser ? '(YOU)' : ''}</div>
          <div class="side-team-meta">${team.totalCount}/25 &bull; ${team.overseasCount}/8 OS</div>
        </div>
      </div>
      <div class="side-team-purse">
        ${formatCr(team.budget)}
        ${statusTag}
      </div>
    `;
    board.appendChild(row);
  });

  const histList = document.getElementById('auction-history-list');
  document.getElementById('history-count').textContent = `${state.history.length}`;
  histList.innerHTML = state.history.length === 0
    ? '<div class="muted" style="padding:6px;">No deals yet.</div>'
    : state.history.map(item => `
      <div class="feed-item">
        <span><strong>${item.player}</strong></span>
        <span>${item.status === 'SOLD'
          ? `<span class="feed-tag-sold">${item.team} &bull; ${formatCr(item.price)}</span>`
          : `<span class="feed-tag-unsold">UNSOLD</span>`
        }</span>
      </div>
    `).join('');

  const stampOverlay = document.getElementById('stamp-overlay');
  const bidBtn = document.getElementById('bid-btn');
  const leaveBtn = document.getElementById('leave-btn');
  const nextPlayerBtn = document.getElementById('next-player-btn');
  const warnBanner = document.getElementById('user-eligibility-warning');

  if (state.auctionComplete || !lot) {
    document.getElementById('player-counter').textContent = 'Completed';
    document.getElementById('player-name').textContent = 'AUCTION CONCLUDED';
    document.getElementById('player-role-detail').textContent = 'Check Purse & Squads tabs.';
    document.getElementById('player-monogram').textContent = '27';
    document.getElementById('current-bid-amount').textContent = `${totalSold} SOLD`;
    document.getElementById('current-bidder-name').textContent = 'DONE';
    document.getElementById('next-bid-hint').textContent = '';
    document.getElementById('turn-status-text').textContent = '';
    stampOverlay.classList.add('hidden');
    bidBtn.classList.add('hidden');
    leaveBtn.classList.add('hidden');
    nextPlayerBtn.classList.add('hidden');
    return;
  }

  const p = lot.player;
  const initials = p.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const currentNum = Math.min(29, totalSold + totalUnsold + 1);

  document.getElementById('player-counter').textContent = `Lot #${currentNum} (${state.queue.length} left)`;
  document.getElementById('player-monogram').textContent = initials;
  document.getElementById('player-name').textContent = p.name;
  document.getElementById('player-role-detail').textContent = p.role;
  document.getElementById('player-category-badge').textContent = p.role.toUpperCase();

  const originBadge = document.getElementById('player-origin-badge');
  originBadge.textContent = p.overseas ? 'OVERSEAS' : 'INDIAN';
  originBadge.className = `chip ${p.overseas ? 'chip-os' : 'chip-indian'}`;

  const nextBid = getNextRequiredBid(lot);
  document.getElementById('current-bid-amount').textContent = formatCr(lot.currentBid);
  document.getElementById('next-bid-hint').textContent = lot.highestBidder
    ? `Next: ${formatCr(nextBid)}`
    : `Opening: ${formatCr(BASE_PRICE)}`;

  const bidderNameEl = document.getElementById('current-bidder-name');
  bidderNameEl.textContent = lot.highestBidder
    ? `${lot.highestBidder} — ${state.teams[lot.highestBidder].name}`
    : 'NO BIDS YET';

  document.getElementById('live-bid-feed').innerHTML = lot.feed.map(entry => `
    <div class="feed-item ${entry.type === 'bid' ? 'highlight-bid' : ''} ${entry.type === 'pass' ? 'pass-log' : ''}">
      <span>${entry.text}</span>
    </div>
  `).join('');

  warnBanner.classList.add('hidden');

  if (lot.status === 'SOLD' || lot.status === 'UNSOLD') {
    stampOverlay.classList.remove('hidden');
    const stampBadge = document.getElementById('stamp-badge');
    const stampSub = document.getElementById('stamp-subtext');

    if (lot.status === 'SOLD') {
      stampBadge.textContent = 'SOLD';
      stampBadge.className = 'stamp-badge sold';
      stampSub.textContent = `${p.name} → ${state.teams[lot.highestBidder].name} (${formatCr(lot.currentBid)})`;
    } else {
      stampBadge.textContent = 'UNSOLD';
      stampBadge.className = 'stamp-badge unsold';
      stampSub.textContent = `${p.name} moves to Unsold Pool`;
    }

    document.getElementById('turn-status-text').textContent = 'Lot closed.';
    bidBtn.classList.add('hidden');
    leaveBtn.classList.add('hidden');
    nextPlayerBtn.classList.remove('hidden');
    nextPlayerBtn.disabled = false;

    const hasMore = state.queue.length > 0 || state.unsoldPool.length > 0;
    nextPlayerBtn.querySelector('span').textContent = hasMore
      ? (state.queue.length === 0 && state.unsoldPool.length > 0 ? 'UNSOLD ROUND →' : 'NEXT PLAYER →')
      : 'FINISH →';
  } else {
    stampOverlay.classList.add('hidden');
    bidBtn.classList.remove('hidden');
    leaveBtn.classList.remove('hidden');
    nextPlayerBtn.classList.add('hidden');

    const userTeam = state.teams[state.userTeam];
    const userIsActive = lot.activeTeams.includes(state.userTeam);
    const userIsLeading = lot.highestBidder === state.userTeam;
    const userCanAfford = isTeamEligibleForBid(state, state.userTeam, p, nextBid);
    const activeTurnTeam = getCurrentTurnTeam(lot);

    document.getElementById('turn-status-text').textContent =
      activeTurnTeam === state.userTeam
        ? `Your turn (${state.userTeam})`
        : `${activeTurnTeam || 'Bots'} thinking...`;

    document.getElementById('bid-btn-text').textContent = lot.highestBidder
      ? `BID ${formatCr(nextBid)}`
      : `OPEN ${formatCr(BASE_PRICE)}`;

    if (!userIsActive) {
      bidBtn.disabled = true;
      leaveBtn.disabled = true;
      warnBanner.textContent = `You left bidding for ${p.name}.`;
      warnBanner.classList.remove('hidden');
    } else if (userIsLeading) {
      bidBtn.disabled = true;
      leaveBtn.disabled = false;
      document.getElementById('bid-btn-text').textContent = `HIGHEST (${formatCr(lot.currentBid)})`;
    } else if (!userCanAfford) {
      bidBtn.disabled = true;
      leaveBtn.disabled = false;
      let reason = 'Insufficient purse';
      if (userTeam.totalCount >= MAX_SQUAD_SIZE) reason = '25-player limit reached';
      else if (p.overseas && userTeam.overseasCount >= MAX_OVERSEAS) reason = '8-overseas limit reached';
      warnBanner.textContent = `Cannot bid: ${reason}.`;
      warnBanner.classList.remove('hidden');
    } else {
      bidBtn.disabled = false;
      leaveBtn.disabled = false;
    }
  }
}

/* ==========================================================================
   PAGE 3: PURSE & SLOTS (budget.html)
   ========================================================================== */

function initBudgetPage() {
  const state = loadState();
  if (!state || !state.userTeam) {
    window.location.href = 'index.html';
    return;
  }

  document.getElementById('user-team-pill').textContent = state.userTeam;
  document.getElementById('reset-auction-btn').addEventListener('click', resetAuctionWithConfirm);

  const userTeam = state.teams[state.userTeam];
  const totalPurseLeft = Object.values(state.teams).reduce((acc, t) => roundMoney(acc + t.budget), 0);

  document.getElementById('budget-summary-strip').innerHTML = `
    <div class="kpi-card">
      <div class="kpi-label">Your Purse (${state.userTeam})</div>
      <div class="kpi-val">${formatCr(userTeam.budget)}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Your Squad</div>
      <div class="kpi-val">${userTeam.totalCount}/25 &bull; ${userTeam.overseasCount}/8 OS</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Sold Players</div>
      <div class="kpi-val">${state.soldPlayers.length} / 29</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">League Purse Left</div>
      <div class="kpi-val">${formatCr(totalPurseLeft)}</div>
    </div>
  `;

  const tbody = document.getElementById('budget-table-body');
  const mobileCards = document.getElementById('budget-mobile-cards');

  INITIAL_TEAMS.forEach(meta => {
    const t = state.teams[meta.code];
    const isUser = t.code === state.userTeam;
    const availSlots = MAX_SQUAD_SIZE - t.totalCount;
    const osSlotsLeft = MAX_OVERSEAS - t.overseasCount;

    const tr = document.createElement('tr');
    if (isUser) tr.className = 'user-highlight-row';
    tr.innerHTML = `
      <td>
        <span class="mini-badge badge-${t.code}" style="margin-right:8px;">${t.code}</span>
        <strong>${t.name}</strong>
      </td>
      <td><strong style="color:var(--gold-light);">${formatCr(t.budget)}</strong></td>
      <td>${t.bought.length}</td>
      <td>${t.totalCount} / 25</td>
      <td>${t.overseasCount} / 8</td>
      <td>${availSlots}</td>
      <td>${osSlotsLeft}</td>
    `;
    tbody.appendChild(tr);

    const mCard = document.createElement('div');
    mCard.className = 'card';
    mCard.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <div><span class="mini-badge badge-${t.code}">${t.code}</span> <strong style="margin-left:6px;">${t.name}</strong></div>
        <strong style="color:var(--gold-light);">${formatCr(t.budget)}</strong>
      </div>
      <div class="muted" style="display:flex; justify-content:space-between;">
        <span>Sq: ${t.totalCount}/25</span>
        <span>OS: ${t.overseasCount}/8</span>
        <span>Open: ${availSlots}</span>
      </div>
    `;
    mobileCards.appendChild(mCard);
  });
}

/* ==========================================================================
   PAGE 4: SQUADS (squads.html)
   ========================================================================== */

function initSquadsPage() {
  const state = loadState();
  if (!state || !state.userTeam) {
    window.location.href = 'index.html';
    return;
  }

  document.getElementById('user-team-pill').textContent = state.userTeam;
  document.getElementById('reset-auction-btn').addEventListener('click', resetAuctionWithConfirm);

  const searchInput = document.getElementById('squad-search-input');
  const teamFilter = document.getElementById('squad-team-filter');
  const typeFilter = document.getElementById('squad-type-filter');

  const rerender = () => renderSquadsGrid(state, searchInput.value, teamFilter.value, typeFilter.value);

  searchInput.addEventListener('input', rerender);
  teamFilter.addEventListener('change', rerender);
  typeFilter.addEventListener('change', rerender);

  rerender();
}

function renderSquadsGrid(state, queryRaw, teamFilter, typeFilter) {
  const container = document.getElementById('squads-container');
  container.innerHTML = '';
  const query = queryRaw.trim().toLowerCase();

  INITIAL_TEAMS.forEach(meta => {
    if (teamFilter !== 'ALL' && meta.code !== teamFilter) return;

    const team = state.teams[meta.code];
    const isUser = team.code === state.userTeam;

    const boughtFiltered = team.bought.filter(p => {
      if (typeFilter === 'RETAINED') return false;
      if (typeFilter === 'OVERSEAS' && !p.overseas) return false;
      if (typeFilter === 'INDIAN' && p.overseas) return false;
      if (query && !p.name.toLowerCase().includes(query)) return false;
      return true;
    });

    const retainedFiltered = team.retained.filter(name => {
      const isOs = name.includes('*');
      if (typeFilter === 'BOUGHT') return false;
      if (typeFilter === 'OVERSEAS' && !isOs) return false;
      if (typeFilter === 'INDIAN' && isOs) return false;
      if (query && !name.toLowerCase().includes(query)) return false;
      return true;
    });

    if (query && boughtFiltered.length === 0 && retainedFiltered.length === 0) return;

    const card = document.createElement('section');
    card.className = `squad-card ${isUser ? 'user-squad-card' : ''}`;

    const boughtHtml = boughtFiltered.length > 0
      ? boughtFiltered.map(p => `
          <div class="squad-player-row bought-row">
            <span>${p.name} ${p.overseas ? '<span class="tag-os">OS</span>' : ''}</span>
            <span class="tag-price">${formatCr(p.price)}</span>
          </div>
        `).join('')
      : '<div class="muted">None</div>';

    const retainedHtml = retainedFiltered.length > 0
      ? retainedFiltered.map(name => `
          <div class="squad-player-row">
            <span>${name}</span>
            <span class="muted">${name.includes('*') ? 'OS' : 'IND'}</span>
          </div>
        `).join('')
      : '<div class="muted">None</div>';

    card.innerHTML = `
      <div class="squad-card-header">
        <div>
          <span class="mini-badge badge-${team.code}">${team.code}</span>
          <strong style="margin-left:6px;">${team.name}</strong>
        </div>
        <div style="text-align:right; font-size:0.78rem;">
          <div style="color:var(--gold-light); font-weight:700;">${formatCr(team.budget)}</div>
          <div class="muted">${team.totalCount}/25 &bull; ${team.overseasCount}/8 OS</div>
        </div>
      </div>

      <div>
        <div class="squad-group-title">BOUGHT (${team.bought.length})</div>
        <div class="player-chip-list">${boughtHtml}</div>
      </div>

      <div>
        <div class="squad-group-title">RETAINED (${team.retained.length})</div>
        <div class="player-chip-list">${retainedHtml}</div>
      </div>
    `;

    container.appendChild(card);
  });

  if (container.innerHTML === '') {
    container.innerHTML = '<div class="card muted">No matching players found.</div>';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  if (page === 'welcome') initWelcomePage();
  else if (page === 'auction') initAuctionPage();
  else if (page === 'budget') initBudgetPage();
  else if (page === 'squads') initSquadsPage();
});
