// ==================== GAME STATE ====================
const SAVE_KEY = 'aether_clicker_save';

function createDefaultState() {
  return {
    points: 0,
    totalEarned: 0,
    totalClicks: 0,
    level: 1,
    exp: 0,
    rebirths: 0,
    rebirthMultiplier: 1,
    combo: 0,
    lastClickTime: 0,
    timePlayed: 0,
    highestLevel: 1,
    itemsFound: 0,
    potionsUsed: 0,
    upgradesBought: 0,
    upgrades: {
      click: 0,
      boost: 0,
      combo: 0,
      multiplier: 0,
      crit: 0,
      critDamage: 0,
      auto: 0,
      autoBoost: 0,
      passive: 0,
      lucky: 0
    },
    potions: {
      '2x': 0,
      auto: 0,
      speed: 0,
      mini: 0,
      finder: 0,
      shield: 0,
      exp: 0
    },
    brewedPotions: {
      mega: 0,
      golden: 0,
      lucky: 0,
      frenzy: 0,
      wealth: 0,
      ultimate: 0,
      critical: 0,
      multiclick: 0,
      treasure: 0
    },
    finds: {
      coin: 0,
      small: 0,
      big: 0,
      gem: 0,
      rune: 0,
      scroll: 0
    },
    wave: {
      number: 1,
      progress: 0,
      bossActive: false,
      bossEndTime: 0,
      bossTarget: 0
    },
    activeEffects: {},
    shieldActive: false
  };
}

let state = createDefaultState();

// ==================== DEVICE ID SYSTEM ====================
const DEVICE_ID_KEY = 'aether_device_id';

function getDeviceId() {
  let deviceId = localStorage.getItem(DEVICE_ID_KEY);
  if (!deviceId) {
    deviceId = 'device_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem(DEVICE_ID_KEY, deviceId);
  }
  return deviceId;
}

// ==================== NAME FILTER ====================
const BLOCKED_WORDS = [
  'fuck', 'shit', 'ass', 'bitch', 'damn', 'cunt', 'dick', 'cock', 'pussy', 
  'nigger', 'nigga', 'faggot', 'fag', 'retard', 'slut', 'whore', 'bastard',
  'penis', 'vagina', 'nazi', 'hitler', 'rape', 'molest', 'pedo', 'porn',
  'sex', 'xxx', 'anal', 'cum', 'jizz', 'dildo', 'titties', 'boobs', 'homo',
  'gay', 'lesbian', 'queer', 'tranny', 'kike', 'spic', 'chink', 'gook'
];

function containsInappropriateWord(text) {
  const lower = text.toLowerCase().replace(/[^a-z]/g, '');
  for (const word of BLOCKED_WORDS) {
    if (lower.includes(word)) {
      return true;
    }
  }
  const l33t = text.toLowerCase()
    .replace(/0/g, 'o')
    .replace(/1/g, 'i')
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/5/g, 's')
    .replace(/7/g, 't')
    .replace(/8/g, 'b')
    .replace(/@/g, 'a')
    .replace(/\$/g, 's')
    .replace(/[^a-z]/g, '');
  for (const word of BLOCKED_WORDS) {
    if (l33t.includes(word)) {
      return true;
    }
  }
  return false;
}

function isValidName(name) {
  if (!name || name.trim().length < 2) {
    return { valid: false, reason: 'Name must be at least 2 characters' };
  }
  if (name.trim().length > 20) {
    return { valid: false, reason: 'Name must be 20 characters or less' };
  }
  if (containsInappropriateWord(name)) {
    return { valid: false, reason: 'Name contains inappropriate content' };
  }
  return { valid: true };
}

// ==================== PROFILE SYSTEM ====================
let profile = {
  name: 'Player',
  icon: '😀'
};

const PROFILE_ICONS = [
  '😀', '😎', '🤩', '😊', '🥳', '😇', '🤠', '🥷', '👻', '💀',
  '👽', '🤖', '👾', '😺', '🦊', '🐻', '🐼', '🐨', '🦁', '🐯',
  '🦄', '🐲', '🌟', '⭐', '🌙', '☀️', '🔥', '💎', '👑', '🎮',
  '🎯', '🚀', '⚡', '💫', '✨', '🌈', '🍀', '🎪', '🎭', '🎨',
  '🏆', '🥇', '🎖️', '💰', '💵', '🔮', '🧙', '🧝', '🧚', '🦸'
];

// ==================== UPGRADE CONFIG ====================
const UPGRADE_CONFIG = {
  click: { base: 10, growth: 1.15, per: 1 },
  boost: { base: 50, growth: 1.18, per: 5 },
  combo: { base: 300, growth: 1.25, per: 2 },
  multiplier: { base: 1000, growth: 1.30, per: 10 },
  crit: { base: 200, growth: 1.20, per: 5 },
  critDamage: { base: 400, growth: 1.22, per: 0.5 },
  auto: { base: 100, growth: 1.15, per: 1 },
  autoBoost: { base: 750, growth: 1.20, per: 5 },
  passive: { base: 250, growth: 1.18, per: 2 },
  lucky: { base: 500, growth: 1.25, per: 3 }
};

// ==================== BREWING RECIPES ====================
const BREWING_RECIPES = {
  mega: {
    name: '🔥 Mega Boost',
    desc: '5x click power for 20s',
    ingredients: { gem: 3, rune: 2 },
    effect: { type: 'mega', mult: 5, duration: 20 }
  },
  golden: {
    name: '✨ Golden Touch',
    desc: '+50 points per click for 30s',
    ingredients: { coin: 10, big: 3 },
    effect: { type: 'golden', bonus: 50, duration: 30 }
  },
  lucky: {
    name: '🍀 Lucky Charm',
    desc: '3x find rate for 45s',
    ingredients: { small: 5, scroll: 2 },
    effect: { type: 'lucky', mult: 3, duration: 45 }
  },
  frenzy: {
    name: '⚡ Click Frenzy',
    desc: '10x clicks for 10s',
    ingredients: { gem: 5, scroll: 3 },
    effect: { type: 'frenzy', mult: 10, duration: 10 }
  },
  wealth: {
    name: '💰 Wealth Surge',
    desc: '+100 points/sec for 30s',
    ingredients: { coin: 20, gem: 2 },
    effect: { type: 'wealth', pps: 100, duration: 30 }
  },
  ultimate: {
    name: '🌈 Ultimate Power',
    desc: 'All bonuses for 15s!',
    ingredients: { gem: 10, rune: 5, scroll: 5 },
    effect: { type: 'ultimate', duration: 15 }
  },
  critical: {
    name: '🎯 Critical Master',
    desc: '100% crit chance for 20s',
    ingredients: { rune: 4, big: 2 },
    effect: { type: 'critical', duration: 20 }
  },
  multiclick: {
    name: '👆 Multi-Click',
    desc: 'Each click counts 3x for 25s',
    ingredients: { small: 8, coin: 5 },
    effect: { type: 'multiclick', mult: 3, duration: 25 }
  },
  treasure: {
    name: '🏴‍☠️ Treasure Hunter',
    desc: '5x find rate for 30s',
    ingredients: { scroll: 4, gem: 3, rune: 2 },
    effect: { type: 'treasure', mult: 5, duration: 30 }
  }
};

// ==================== DOM ELEMENTS CACHE ====================
let elements = {};

function cacheElements() {
  elements = {
    score: document.getElementById('score'),
    level: document.getElementById('level'),
    rebirths: document.getElementById('rebirths'),
    clickButton: document.getElementById('click-button'),
    message: document.getElementById('message'),
    levelNotice: document.getElementById('level-notice'),
    activeEffects: document.getElementById('active-effects'),
    potionEffects: document.getElementById('potion-effects'),
    
    statClickPower: document.getElementById('stat-click-power'),
    statTotalClicks: document.getElementById('stat-total-clicks'),
    statPPC: document.getElementById('stat-ppc'),
    statPPS: document.getElementById('stat-pps'),
    statCrit: document.getElementById('stat-crit'),
    statCritDmg: document.getElementById('stat-crit-dmg'),
    statCombo: document.getElementById('stat-combo'),
    statGlobalMult: document.getElementById('stat-global-mult'),
    statFindMult: document.getElementById('stat-find-mult'),
    statRebirthMult: document.getElementById('stat-rebirth-mult'),
    statWave: document.getElementById('stat-wave'),
    statWaveGoal: document.getElementById('stat-wave-goal'),
    statBossTimer: document.getElementById('stat-boss-timer'),
    statTotalEarned: document.getElementById('stat-total-earned'),
    statTimePlayed: document.getElementById('stat-time-played'),
    statHighestLevel: document.getElementById('stat-highest-level'),
    statItemsFound: document.getElementById('stat-items-found'),
    statPotionsUsed: document.getElementById('stat-potions-used'),
    statUpgradesBought: document.getElementById('stat-upgrades-bought'),

    waveTitle: document.getElementById('wave-title'),
    waveTimer: document.getElementById('wave-timer'),
    waveProgressFill: document.getElementById('wave-progress-fill'),
    waveProgressText: document.getElementById('wave-progress-text'),
    
    profileBtn: document.getElementById('profile-btn'),
    profileIcon: document.getElementById('profile-icon'),
    profileName: document.getElementById('profile-name'),
    profileModal: document.getElementById('profile-modal'),
    profileModalClose: document.getElementById('profile-modal-close'),
    profileNameInput: document.getElementById('profile-name-input'),
    profileIconGrid: document.getElementById('profile-icon-grid'),
    profileSaveBtn: document.getElementById('profile-save-btn'),
    
    rebirthBtn: document.getElementById('rebirth-btn')
  };
}

// ==================== UTILITY FUNCTIONS ====================
function formatNumber(n) {
  if (n >= 1e12) return (n / 1e12).toFixed(2) + 'T';
  if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(2) + 'K';
  return Math.floor(n).toString();
}

function formatTime(seconds) {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  if (hrs > 0) return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function showMessage(text, type = '') {
  if (elements.message) {
    elements.message.textContent = text;
    elements.message.className = 'message ' + type;
    clearTimeout(elements.message._timeout);
    elements.message._timeout = setTimeout(() => {
      elements.message.textContent = '';
      elements.message.className = 'message';
    }, 2000);
  }
}

function showLevelUp(level) {
  if (elements.levelNotice) {
    elements.levelNotice.textContent = `🎉 Level ${level}!`;
    elements.levelNotice.style.animation = 'none';
    elements.levelNotice.offsetHeight;
    elements.levelNotice.style.animation = '';
    clearTimeout(elements.levelNotice._timeout);
    elements.levelNotice._timeout = setTimeout(() => {
      elements.levelNotice.textContent = '';
    }, 2000);
  }
}

// ==================== CALCULATION FUNCTIONS ====================
function getUpgradeCost(type, currentLevel, amount = 1) {
  const config = UPGRADE_CONFIG[type];
  let total = 0;
  for (let i = 0; i < amount; i++) {
    total += Math.floor(config.base * Math.pow(config.growth, currentLevel + i));
  }
  return total;
}

function getMaxAffordable(type) {
  const config = UPGRADE_CONFIG[type];
  let count = 0;
  let cost = 0;
  let level = state.upgrades[type];
  
  while (cost + Math.floor(config.base * Math.pow(config.growth, level + count)) <= state.points) {
    cost += Math.floor(config.base * Math.pow(config.growth, level + count));
    count++;
    if (count > 1000) break;
  }
  return count;
}

function getClickPower() {
  let base = 1 + state.upgrades.click + (state.upgrades.boost * 5);
  let mult = 1 + (state.upgrades.multiplier * 0.1);
  const comboBonus = state.combo * (state.upgrades.combo * 0.02);
  mult += comboBonus;
  mult *= state.rebirthMultiplier;
  
  if (state.activeEffects['2x']) mult *= 2;
  if (state.activeEffects.speed) mult *= 3;
  if (state.activeEffects.mini) mult *= 1.5;
  if (state.activeEffects.mega) mult *= 5;
  if (state.activeEffects.frenzy) mult *= 10;
  if (state.activeEffects.ultimate) mult *= 5;
  
  return Math.floor(base * mult);
}

function getPointsPerSecond() {
  let pps = state.upgrades.auto + (state.upgrades.autoBoost * 5) + (state.upgrades.passive * 2);
  let mult = 1 + (state.upgrades.multiplier * 0.1);
  mult *= state.rebirthMultiplier;
  
  if (state.activeEffects.auto) pps += 10;
  if (state.activeEffects.wealth) pps += 100;
  if (state.activeEffects.ultimate) mult *= 3;
  
  return Math.floor(pps * mult);
}

function getCritChance() {
  let chance = state.upgrades.crit * 5;
  if (state.activeEffects.critical) return 100;
  if (state.activeEffects.ultimate) chance += 30;
  return Math.min(chance, 100);
}

function getCritMultiplier() {
  return 3 + (state.upgrades.critDamage * 0.5);
}

function getFindMultiplier() {
  let mult = 1 + (state.upgrades.lucky * 0.03);
  if (state.activeEffects.finder) mult *= 2;
  if (state.activeEffects.lucky) mult *= 3;
  if (state.activeEffects.treasure) mult *= 5;
  if (state.activeEffects.ultimate) mult *= 2;
  return mult;
}

function getExpRequired(level) {
  return Math.floor(100 * Math.pow(1.5, level - 1));
}

// ==================== WAVE & BOSS SYSTEM ====================
const BOSS_BASE_DURATION_MS = 30000;
const BOSS_DURATION_INCREMENT_MS = 5000;

function getWaveTarget(waveNumber) {
  return Math.max(5, waveNumber * 5);
}

function getBossDurationMs() {
  const bossTier = Math.max(1, Math.floor(state.wave.number / 10));
  return BOSS_BASE_DURATION_MS + ((bossTier - 1) * BOSS_DURATION_INCREMENT_MS);
}

function startBossFight() {
  const target = Math.ceil(getWaveTarget(state.wave.number) * 1.5);
  const durationMs = getBossDurationMs();
  state.wave.bossActive = true;
  state.wave.bossEndTime = Date.now() + durationMs;
  state.wave.bossTarget = target;
  state.wave.progress = 0;
  showMessage(`👹 Boss wave ${state.wave.number}! Beat it in ${Math.ceil(durationMs / 1000)}s!`, 'error');
}

function resetWaveState() {
  resetWaveState();
}

function registerWaveClick(amount) {
  if (amount <= 0) return;

  state.wave.progress += amount;

  if (state.wave.bossActive) {
    if (state.wave.progress >= state.wave.bossTarget) {
      state.wave.bossActive = false;
      state.wave.bossEndTime = 0;
      state.wave.bossTarget = 0;
      state.wave.progress = 0;
      state.wave.number++;
      showMessage(`🏆 Boss defeated! Wave ${state.wave.number} unlocked.`, 'success');
    }
    return;
  }

  const target = getWaveTarget(state.wave.number);
  if (state.wave.progress >= target) {
    state.wave.progress = 0;
    state.wave.number++;
    showMessage(`🌊 Wave ${state.wave.number} reached!`, 'success');
    if (state.wave.number % 10 === 0) {
      startBossFight();
    }
  }
}
// ...existing code (Part 1 above)...

// ==================== PROFILE FUNCTIONS ====================
function initProfile() {
  loadProfile();
  updateProfileDisplay();
  
  if (elements.profileBtn) {
    elements.profileBtn.addEventListener('click', openProfileModal);
  }
  
  if (elements.profileModalClose) {
    elements.profileModalClose.addEventListener('click', closeProfileModal);
  }
  
  if (elements.profileModal) {
    elements.profileModal.addEventListener('click', (e) => {
      if (e.target === elements.profileModal) {
        closeProfileModal();
      }
    });
  }
  
  if (elements.profileSaveBtn) {
    elements.profileSaveBtn.addEventListener('click', saveProfileFromModal);
  }
  
  renderIconGrid();
}

function loadProfile() {
  const saved = localStorage.getItem('aether_profile');
  if (saved) {
    try {
      profile = JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load profile:', e);
    }
  }
}

function saveProfile() {
  localStorage.setItem('aether_profile', JSON.stringify(profile));
}

function updateProfileDisplay() {
  if (elements.profileIcon) elements.profileIcon.textContent = profile.icon;
  if (elements.profileName) elements.profileName.textContent = profile.name;
}

function openProfileModal() {
  if (elements.profileModal) {
    elements.profileModal.classList.remove('hidden');
    if (elements.profileNameInput) {
      elements.profileNameInput.value = profile.name;
    }
    highlightSelectedIcon();
  }
}

function closeProfileModal() {
  if (elements.profileModal) {
    elements.profileModal.classList.add('hidden');
  }
}

function renderIconGrid() {
  if (!elements.profileIconGrid) return;
  
  elements.profileIconGrid.innerHTML = PROFILE_ICONS.map(icon => 
    `<button class="icon-btn${icon === profile.icon ? ' selected' : ''}" data-icon="${icon}">${icon}</button>`
  ).join('');
  
  elements.profileIconGrid.querySelectorAll('.icon-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      profile.icon = btn.dataset.icon;
      highlightSelectedIcon();
    });
  });
}

function highlightSelectedIcon() {
  if (!elements.profileIconGrid) return;
  elements.profileIconGrid.querySelectorAll('.icon-btn').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.icon === profile.icon);
  });
}

function saveProfileFromModal() {
  const newName = elements.profileNameInput?.value.trim();
  
  if (newName) {
    const validation = isValidName(newName);
    if (!validation.valid) {
      showMessage(`❌ ${validation.reason}`, 'error');
      return;
    }
    profile.name = newName;
  }
  
  saveProfile();
  updateProfileDisplay();
  closeProfileModal();
  showMessage('✅ Profile saved!', 'success');
}

// ==================== CLICK HANDLING ====================
function handleClick() {
  const now = Date.now();
  
  if (now - state.lastClickTime > 1000) {
    state.combo = 0;
  }
  state.lastClickTime = now;
  state.combo++;
  
  let clickValue = getClickPower();
  
  if (state.activeEffects.golden) {
    clickValue += 50;
  }
  
  const critChance = getCritChance();
  const isCrit = Math.random() * 100 < critChance;
  if (isCrit) {
    clickValue = Math.floor(clickValue * getCritMultiplier());
    showMessage(`💥 CRITICAL! +${formatNumber(clickValue)}`, 'crit');
  }
  
  let clicks = 1;
  if (state.activeEffects.multiclick) {
    clicks = 3;
  }
  
  for (let i = 0; i < clicks; i++) {
    state.points += clickValue;
    state.totalEarned += clickValue;
    state.totalClicks++;
    
    let expGain = 1;
    if (state.activeEffects.exp) expGain *= 2;
    if (state.activeEffects.ultimate) expGain *= 2;
    state.exp += expGain;
    
    checkLevelUp();
    tryFind();
  }

  const waveClicks = clicks + state.rebirths;
  registerWaveClick(waveClicks);
  
  updateDisplay();
}

function tryFind() {
  const findChance = 0.02 * getFindMultiplier();
  
  if (Math.random() < findChance) {
    const finds = [
      { key: 'coin', name: '🪙 Coin', weight: 40 },
      { key: 'small', name: '⭐ Small Star', weight: 30 },
      { key: 'big', name: '🌟 Big Star', weight: 15 },
      { key: 'gem', name: '💎 Gem', weight: 8 },
      { key: 'rune', name: '🔮 Rune', weight: 5 },
      { key: 'scroll', name: '📜 Scroll', weight: 2 }
    ];
    
    const totalWeight = finds.reduce((sum, f) => sum + f.weight, 0);
    let random = Math.random() * totalWeight;
    
    for (const find of finds) {
      random -= find.weight;
      if (random <= 0) {
        state.finds[find.key]++;
        state.itemsFound++;
        showMessage(`Found ${find.name}!`, 'find');
        break;
      }
    }
  }
}

function checkLevelUp() {
  const required = getExpRequired(state.level);
  
  while (state.exp >= required) {
    state.exp -= required;
    state.level++;
    
    if (state.level > state.highestLevel) {
      state.highestLevel = state.level;
    }
    
    showLevelUp(state.level);
    grantRandomPotion();
  }
}

function grantRandomPotion() {
  const potionTypes = ['2x', 'auto', 'speed', 'mini', 'finder', 'shield', 'exp'];
  const random = potionTypes[Math.floor(Math.random() * potionTypes.length)];
  state.potions[random]++;
  showMessage(`🧪 Got a potion!`, 'potion');
}

// ==================== EFFECTS SYSTEM ====================
function activateEffect(type, duration, data = {}) {
  state.activeEffects[type] = {
    endTime: Date.now() + (duration * 1000),
    ...data
  };
  
  updateEffectsDisplay();
  updateButtonEffects();
  updatePotionEffectsOverlay();
}

function updateEffects() {
  const now = Date.now();
  let changed = false;
  
  for (const [type, effect] of Object.entries(state.activeEffects)) {
    if (effect.endTime && effect.endTime <= now) {
      delete state.activeEffects[type];
      changed = true;
    }
  }
  
  if (changed) {
    updateEffectsDisplay();
    updateButtonEffects();
    updatePotionEffectsOverlay();
  }
}

function updateEffectsDisplay() {
  if (!elements.activeEffects) return;
  
  const effects = Object.entries(state.activeEffects);
  
  if (effects.length === 0) {
    elements.activeEffects.innerHTML = '<li style="color:var(--muted)">None</li>';
    return;
  }
  
  elements.activeEffects.innerHTML = effects.map(([type, effect]) => {
    const remaining = Math.max(0, Math.ceil((effect.endTime - Date.now()) / 1000));
    const icons = {
      '2x': '⚡', speed: '🚀', mini: '🔮', auto: '🤖',
      finder: '🔍', exp: '📈', shield: '🛡️',
      mega: '🔥', golden: '✨', lucky: '🍀',
      frenzy: '⚡', wealth: '💰', ultimate: '🌈',
      critical: '🎯', multiclick: '👆', treasure: '🏴‍☠️'
    };
    return `<li>${icons[type] || '✨'} ${type}: ${remaining}s</li>`;
  }).join('');
}

function updateButtonEffects() {
  if (!elements.clickButton) return;
  
  elements.clickButton.classList.remove(
    'has-effect', 'effect-ultimate-active', 'effect-frenzy-active',
    'effect-golden-active', 'effect-critical-active'
  );
  
  if (Object.keys(state.activeEffects).length > 0) {
    elements.clickButton.classList.add('has-effect');
  }
  
  if (state.activeEffects.ultimate) {
    elements.clickButton.classList.add('effect-ultimate-active');
  } else if (state.activeEffects.frenzy) {
    elements.clickButton.classList.add('effect-frenzy-active');
  } else if (state.activeEffects.golden) {
    elements.clickButton.classList.add('effect-golden-active');
  } else if (state.activeEffects.critical) {
    elements.clickButton.classList.add('effect-critical-active');
  }
}

function updatePotionEffectsOverlay() {
  if (!elements.potionEffects) return;
  
  elements.potionEffects.innerHTML = '';
  
  if (state.activeEffects.ultimate) {
    elements.potionEffects.innerHTML += '<div class="effect-ultimate"></div>';
  }
  if (state.activeEffects.frenzy) {
    elements.potionEffects.innerHTML += '<div class="effect-frenzy"></div>';
  }
  if (state.activeEffects.golden) {
    elements.potionEffects.innerHTML += '<div class="effect-golden"></div>';
  }
}

// ==================== POTION SYSTEM ====================
function usePotion(type) {
  if (state.potions[type] <= 0) {
    showMessage('❌ No potions left!', 'error');
    return;
  }
  
  state.potions[type]--;
  state.potionsUsed++;
  
  const effects = {
    '2x': { duration: 30 },
    auto: { duration: 20 },
    speed: { duration: 15 },
    mini: { duration: 45 },
    finder: { duration: 60 },
    shield: { duration: 0, special: 'shield' },
    exp: { duration: 60 }
  };
  
  const effect = effects[type];
  
  if (effect.special === 'shield') {
    state.shieldActive = true;
    showMessage('🛡️ Shield activated!', 'potion');
  } else {
    activateEffect(type, effect.duration);
    showMessage(`🧪 ${type} potion activated!`, 'potion');
  }
  
  updateDisplay();
}

function useBrewedPotion(type) {
  if (state.brewedPotions[type] <= 0) {
    showMessage('❌ No potions left!', 'error');
    return;
  }
  
  const recipe = BREWING_RECIPES[type];
  if (!recipe) return;
  
  state.brewedPotions[type]--;
  state.potionsUsed++;
  
  activateEffect(type, recipe.effect.duration, recipe.effect);
  showMessage(`⚗️ ${recipe.name} activated!`, 'potion');
  
  updateDisplay();
  renderBrewingRecipes();
}

function setupPotionButtons() {
  const potionTypes = ['2x', 'auto', 'speed', 'mini', 'finder', 'shield', 'exp'];
  
  potionTypes.forEach(type => {
    const btn = document.getElementById(`use-${type}`);
    if (btn) {
      btn.addEventListener('click', () => usePotion(type));
    }
  });
}

// ==================== BREWING SYSTEM ====================
function canBrew(recipeKey) {
  const recipe = BREWING_RECIPES[recipeKey];
  if (!recipe) return false;
  
  for (const [ingredient, amount] of Object.entries(recipe.ingredients)) {
    if ((state.finds[ingredient] || 0) < amount) {
      return false;
    }
  }
  return true;
}

function brewPotion(recipeKey) {
  if (!canBrew(recipeKey)) {
    showMessage('❌ Missing ingredients!', 'error');
    return;
  }
  
  const recipe = BREWING_RECIPES[recipeKey];
  
  for (const [ingredient, amount] of Object.entries(recipe.ingredients)) {
    state.finds[ingredient] -= amount;
  }
  
  state.brewedPotions[recipeKey]++;
  
  showMessage(`⚗️ Brewed ${recipe.name}!`, 'success');
  updateDisplay();
  renderBrewingRecipes();
}

function renderBrewingRecipes() {
  const container = document.getElementById('brewing-recipes');
  if (!container) return;
  
  container.innerHTML = Object.entries(BREWING_RECIPES).map(([key, recipe]) => {
    const canAfford = canBrew(key);
    const owned = state.brewedPotions[key] || 0;
    
    const ingredientsList = Object.entries(recipe.ingredients).map(([ing, amt]) => {
      const has = state.finds[ing] || 0;
      const hasEnough = has >= amt;
      const icons = { coin: '🪙', small: '⭐', big: '🌟', gem: '💎', rune: '🔮', scroll: '📜' };
      return `<span class="${hasEnough ? 'has-ingredient' : 'missing-ingredient'}">${icons[ing]} ${has}/${amt}</span>`;
    }).join('');
    
    return `
      <div class="brew-recipe ${canAfford ? 'can-afford' : 'cannot-afford'}">
        <div class="brew-header">
          <span class="brew-name">${recipe.name}</span>
          <span class="brew-owned">x${owned}</span>
        </div>
        <div class="brew-desc">${recipe.desc}</div>
        <div class="brew-ingredients">${ingredientsList}</div>
        <div class="brew-actions">
          <button class="brew-btn" data-recipe="${key}" ${!canAfford ? 'disabled' : ''}>⚗️ Brew</button>
          <button class="use-brew-btn" data-recipe="${key}" ${owned <= 0 ? 'disabled' : ''}>🧪 Use</button>
        </div>
      </div>
    `;
  }).join('');
  
  container.querySelectorAll('.brew-btn').forEach(btn => {
    btn.addEventListener('click', () => brewPotion(btn.dataset.recipe));
  });
  
  container.querySelectorAll('.use-brew-btn').forEach(btn => {
    btn.addEventListener('click', () => useBrewedPotion(btn.dataset.recipe));
  });
}

// ==================== LEADERBOARD SYSTEM ====================
const LEADERBOARD_KEY = 'aether_leaderboards';
const MAX_LEADERBOARD_ENTRIES = 100;

// ==================== VISIT LOG ====================
const VISIT_LOG_KEY = 'aether_visit_log';
const MAX_VISIT_LOG_ENTRIES = 500;

let visitLog = [];

let leaderboards = {
  points: [],
  clicks: [],
  level: [],
  rebirths: []
};

function initLeaderboard() {
  loadLeaderboards();
  
  document.querySelectorAll('.lb-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const board = btn.dataset.lb;
      
      document.querySelectorAll('.lb-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      document.querySelectorAll('.lb-board').forEach(b => b.classList.remove('active'));
      const boardEl = document.getElementById(`lb-${board}`);
      if (boardEl) boardEl.classList.add('active');
    });
  });
  
  const submitBtn = document.getElementById('lb-submit');
  if (submitBtn) {
    submitBtn.addEventListener('click', submitToLeaderboard);
  }
  
  const refreshBtn = document.getElementById('lb-refresh');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      renderAllLeaderboards();
      updateLeaderboardUI();
      showMessage('🔄 Leaderboards refreshed!', 'success');
    });
  }
  
  renderAllLeaderboards();
  updateLeaderboardUI();
}

function loadLeaderboards() {
  const saved = localStorage.getItem(LEADERBOARD_KEY);
  if (saved) {
    try {
      leaderboards = JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load leaderboards:', e);
    }
  }
}

function saveLeaderboards() {
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(leaderboards));
}

function canSubmitToLeaderboard() {
  return profile.name !== 'Player' && profile.name.trim() !== '';
}

function updateLeaderboardUI() {
  const warning = document.getElementById('leaderboard-warning');
  const submitBtn = document.getElementById('lb-submit');
  
  const canSubmit = canSubmitToLeaderboard();
  
  if (warning) {
    warning.classList.toggle('hidden', canSubmit);
  }
  
  if (submitBtn) {
    submitBtn.disabled = !canSubmit;
  }
  
  const yourPoints = document.getElementById('lb-your-points');
  const yourClicks = document.getElementById('lb-your-clicks');
  const yourLevel = document.getElementById('lb-your-level');
  const yourRebirths = document.getElementById('lb-your-rebirths');
  
  if (yourPoints) yourPoints.textContent = formatNumber(state.points);
  if (yourClicks) yourClicks.textContent = formatNumber(state.totalClicks);
  if (yourLevel) yourLevel.textContent = state.level;
  if (yourRebirths) yourRebirths.textContent = state.rebirths;
}

function submitToLeaderboard() {
  if (!canSubmitToLeaderboard()) {
    showMessage('❌ Set a custom name first!', 'error');
    return;
  }
  
  const playerData = {
    name: profile.name,
    icon: profile.icon,
    deviceId: getDeviceId(),
    timestamp: Date.now()
  };
  
  submitScore('points', state.points, playerData);
  submitScore('clicks', state.totalClicks, playerData);
  submitScore('level', state.level, playerData);
  submitScore('rebirths', state.rebirths, playerData);
  
  saveLeaderboards();
  renderAllLeaderboards();
  
  showMessage('📤 Score submitted to all leaderboards!', 'success');
}

function submitScore(boardName, score, playerData) {
  const board = leaderboards[boardName];
  const deviceId = getDeviceId();
  
  const existingIndex = board.findIndex(entry => entry.deviceId === deviceId);
  
  if (existingIndex !== -1) {
    if (score > board[existingIndex].score) {
      board[existingIndex] = {
        ...playerData,
        score: score
      };
    } else {
      board[existingIndex].name = playerData.name;
      board[existingIndex].icon = playerData.icon;
    }
  } else {
    board.push({
      ...playerData,
      score: score
    });
  }
  
  board.sort((a, b) => (b.score || 0) - (a.score || 0));
  
  if (board.length > MAX_LEADERBOARD_ENTRIES) {
    board.length = MAX_LEADERBOARD_ENTRIES;
  }
}

function renderAllLeaderboards() {
  renderLeaderboard('points');
  renderLeaderboard('clicks');
  renderLeaderboard('level');
  renderLeaderboard('rebirths');
}

function renderLeaderboard(boardName) {
  const container = document.getElementById(`lb-entries-${boardName}`);
  if (!container) return;
  
  const board = leaderboards[boardName];
  
  if (board.length === 0) {
    container.innerHTML = '<div class="lb-empty">No entries yet. Be the first! 🏆</div>';
    return;
  }
  
  const currentDeviceId = getDeviceId();
  
  container.innerHTML = board.map((entry, index) => {
    const rank = index + 1;
    const isYou = entry.deviceId === currentDeviceId;
    const safeScore = Number.isFinite(entry.score) ? entry.score : 0;
    const safeName = entry.name || 'Player';
    const safeIcon = entry.icon || '😀';
    
    let rankClass = '';
    if (rank === 1) rankClass = 'top-1';
    else if (rank === 2) rankClass = 'top-2';
    else if (rank === 3) rankClass = 'top-3';
    
    let medal = '';
    if (rank === 1) medal = '🥇';
    else if (rank === 2) medal = '🥈';
    else if (rank === 3) medal = '🥉';
    
    const scoreDisplay = boardName === 'points' || boardName === 'clicks'
      ? formatNumber(safeScore)
      : safeScore;
    
    return `
      <div class="lb-entry ${rankClass} ${isYou ? 'you' : ''}">
        <span class="lb-rank">${rank}${medal ? `<span class="lb-medal">${medal}</span>` : ''}</span>
        <span class="lb-player">
          <span class="lb-player-icon">${safeIcon}</span>
          <span class="lb-player-name">${escapeHtml(safeName)}${isYou ? ' (You)' : ''}</span>
        </span>
        <span class="lb-score">${scoreDisplay}</span>
      </div>
    `;
  }).join('');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
function rebirth() {
  if (state.points < 10000) {
    showMessage('❌ Need 10,000 points!', 'error');
    return;
  }
  
  if (!confirm('Are you sure you want to rebirth? You will lose your points and upgrades but gain a permanent multiplier!')) {
    return;
  }
  
  let keptPoints = 0;
  if (state.shieldActive) {
    keptPoints = Math.floor(state.points * 0.1);
    state.shieldActive = false;
  }
  
  state.rebirths++;
  state.rebirthMultiplier += 0.5;
  
  state.points = keptPoints;
  state.level = 1;
  state.exp = 0;
  state.combo = 0;
  state.wave = {
    number: 1,
    progress: 0,
    bossActive: false,
    bossEndTime: 0,
    bossTarget: 0
  };
  
  for (const key in state.upgrades) {
    state.upgrades[key] = 0;
  }
  
  showMessage(`🔄 Rebirth #${state.rebirths}! Now ${state.rebirthMultiplier}x multiplier!`, 'rebirth');
  updateDisplay();
  saveGame();
}

function updateRebirthButton() {
  if (!elements.rebirthBtn) return;
  
  const canRebirth = state.points >= 10000;
  elements.rebirthBtn.disabled = !canRebirth;
  elements.rebirthBtn.textContent = `Rebirth (+0.5x) - ${canRebirth ? 'Ready!' : `Need ${formatNumber(10000 - state.points)} more`}`;
}
// ...existing code (Part 1 and Part 2 above)...

// ==================== UPGRADE SYSTEM ====================
function buyUpgrade(type, amount = 1) {
  if (amount === 'max') {
    amount = getMaxAffordable(type);
  }
  
  if (amount <= 0) {
    showMessage('❌ Cannot afford!', 'error');
    return;
  }
  
  const cost = getUpgradeCost(type, state.upgrades[type], amount);
  
  if (state.points < cost) {
    showMessage('❌ Not enough points!', 'error');
    return;
  }
  
  state.points -= cost;
  state.upgrades[type] += amount;
  state.upgradesBought += amount;
  
  showMessage(`⬆️ +${amount} ${type}!`, 'upgrade');
  updateDisplay();
}

function setupUpgradeButtons() {
  const upgradeTypes = ['click', 'boost', 'combo', 'multiplier', 'crit', 'critDamage', 'auto', 'autoBoost', 'passive', 'lucky'];
  
  upgradeTypes.forEach(type => {
    const btn = document.getElementById(`buy-${type}`);
    if (btn) {
      btn.addEventListener('click', () => buyUpgrade(type, 1));
    }
    
    [5, 10, 25].forEach(amount => {
      const bulkBtn = document.getElementById(`buy-${type}-${amount}`);
      if (bulkBtn) {
        bulkBtn.addEventListener('click', () => buyUpgrade(type, amount));
      }
    });
    
    const maxBtn = document.getElementById(`buy-${type}-max`);
    if (maxBtn) {
      maxBtn.addEventListener('click', () => buyUpgrade(type, 'max'));
    }
  });
}

function updateUpgradeDisplay() {
  const upgradeTypes = ['click', 'boost', 'combo', 'multiplier', 'crit', 'critDamage', 'auto', 'autoBoost', 'passive', 'lucky'];
  
  upgradeTypes.forEach(type => {
    const lvlEl = document.getElementById(`${type}-lvl`);
    const costEl = document.getElementById(`${type}-cost`);
    
    if (lvlEl) lvlEl.textContent = state.upgrades[type];
    if (costEl) costEl.textContent = formatNumber(getUpgradeCost(type, state.upgrades[type]));
    
    const cost = getUpgradeCost(type, state.upgrades[type]);
    const btn = document.getElementById(`buy-${type}`);
    if (btn) btn.disabled = state.points < cost;
    
    [5, 10, 25].forEach(amount => {
      const bulkBtn = document.getElementById(`buy-${type}-${amount}`);
      if (bulkBtn) {
        const bulkCost = getUpgradeCost(type, state.upgrades[type], amount);
        bulkBtn.disabled = state.points < bulkCost;
      }
    });
    
    const maxBtn = document.getElementById(`buy-${type}-max`);
    if (maxBtn) {
      maxBtn.disabled = getMaxAffordable(type) <= 0;
    }
  });
}

// ==================== DISPLAY UPDATE ====================
function updateDisplay() {
  if (elements.score) elements.score.textContent = formatNumber(state.points);
  if (elements.level) elements.level.textContent = state.level;
  if (elements.rebirths) elements.rebirths.textContent = state.rebirths;
  
  if (elements.statClickPower) elements.statClickPower.textContent = formatNumber(getClickPower());
  if (elements.statTotalClicks) elements.statTotalClicks.textContent = formatNumber(state.totalClicks);
  if (elements.statPPC) elements.statPPC.textContent = formatNumber(getClickPower());
  if (elements.statPPS) elements.statPPS.textContent = formatNumber(getPointsPerSecond());
  if (elements.statCrit) elements.statCrit.textContent = getCritChance() + '%';
  if (elements.statCritDmg) elements.statCritDmg.textContent = getCritMultiplier().toFixed(1) + 'x';
  if (elements.statCombo) elements.statCombo.textContent = state.combo + ' hits';
  if (elements.statGlobalMult) elements.statGlobalMult.textContent = (state.upgrades.multiplier * 10) + '%';
  if (elements.statFindMult) elements.statFindMult.textContent = getFindMultiplier().toFixed(2) + 'x';
  if (elements.statRebirthMult) elements.statRebirthMult.textContent = state.rebirthMultiplier + 'x';
  if (elements.statWave) elements.statWave.textContent = state.wave.number;
  if (elements.statWaveGoal) {
    const target = state.wave.bossActive ? state.wave.bossTarget : getWaveTarget(state.wave.number);
    elements.statWaveGoal.textContent = `${state.wave.progress}/${target}`;
  }
  if (elements.statBossTimer) {
    if (state.wave.bossActive) {
      const remaining = Math.max(0, Math.ceil((state.wave.bossEndTime - Date.now()) / 1000));
      elements.statBossTimer.textContent = formatTime(remaining);
    } else {
      elements.statBossTimer.textContent = '--';
    }
  }
  if (elements.statTotalEarned) elements.statTotalEarned.textContent = formatNumber(state.totalEarned);
  if (elements.waveTitle) {
    elements.waveTitle.textContent = state.wave.bossActive ? `👹 Boss Wave ${state.wave.number}` : `🌊 Wave ${state.wave.number}`;
  }
  if (elements.waveTimer) {
    if (state.wave.bossActive) {
      const remaining = Math.max(0, Math.ceil((state.wave.bossEndTime - Date.now()) / 1000));
      elements.waveTimer.textContent = formatTime(remaining);
    } else {
      elements.waveTimer.textContent = '--';
    }
  }
  if (elements.waveProgressFill || elements.waveProgressText) {
    const target = state.wave.bossActive ? state.wave.bossTarget : getWaveTarget(state.wave.number);
    const ratio = target > 0 ? Math.min(1, state.wave.progress / target) : 0;
    if (elements.waveProgressFill) elements.waveProgressFill.style.width = `${ratio * 100}%`;
    if (elements.waveProgressText) elements.waveProgressText.textContent = `${state.wave.progress} / ${target}`;
  }
  if (elements.statTimePlayed) elements.statTimePlayed.textContent = formatTime(state.timePlayed);
  if (elements.statHighestLevel) elements.statHighestLevel.textContent = state.highestLevel;
  if (elements.statItemsFound) elements.statItemsFound.textContent = state.itemsFound;
  if (elements.statPotionsUsed) elements.statPotionsUsed.textContent = state.potionsUsed;
  if (elements.statUpgradesBought) elements.statUpgradesBought.textContent = state.upgradesBought;
  
  const potionTypes = ['2x', 'auto', 'speed', 'mini', 'finder', 'shield', 'exp'];
  potionTypes.forEach(type => {
    const countEl = document.getElementById(`potion-${type}`);
    const btnEl = document.getElementById(`use-${type}`);
    if (countEl) countEl.textContent = state.potions[type];
    if (btnEl) btnEl.disabled = state.potions[type] <= 0;
  });
  
  const findTypes = ['coin', 'small', 'big', 'gem', 'rune', 'scroll'];
  findTypes.forEach(type => {
    const el = document.getElementById(`find-${type}`);
    if (el) el.textContent = state.finds[type];
  });
  
  updateUpgradeDisplay();
  updateRebirthButton();
  updateLeaderboardUI();
  updateEffectsDisplay();
}

// ==================== TAB SYSTEM ====================
function setupTabs() {
  const tabButtons = {
    'tab-btn-upgrades': 'tab-upgrades',
    'tab-btn-potions': 'tab-potions',
    'tab-btn-brewing': 'tab-brewing',
    'tab-btn-inventory': 'tab-inventory',
    'tab-btn-leaderboard': 'tab-leaderboard'
  };
  
  Object.entries(tabButtons).forEach(([btnId, tabId]) => {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.addEventListener('click', () => {
        Object.keys(tabButtons).forEach(id => {
          document.getElementById(id)?.classList.remove('active');
        });
        Object.values(tabButtons).forEach(id => {
          document.getElementById(id)?.classList.remove('active');
        });
        
        btn.classList.add('active');
        document.getElementById(tabId)?.classList.add('active');
        
        if (tabId === 'tab-brewing') {
          renderBrewingRecipes();
        }
      });
    }
  });
}

// ==================== THEME SYSTEM ====================
function setupTheme() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;
  
  const savedTheme = localStorage.getItem('aether_theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    toggle.textContent = '☀️';
  }
  
  toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    toggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('aether_theme', isDark ? 'dark' : 'light');
  });
}

// ==================== SAVE/LOAD SYSTEM ====================
function saveGame() {
  const saveData = {
    state: state,
    profile: profile,
    version: 2
  };
  localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
}

function loadGame() {
  const saved = localStorage.getItem(SAVE_KEY);
  if (!saved) return false;
  
  try {
    const data = JSON.parse(saved);
    
    if (data.state) {
      state = {
        ...state,
        ...data.state,
        upgrades: { ...state.upgrades, ...data.state.upgrades },
        potions: { ...state.potions, ...data.state.potions },
        brewedPotions: { ...state.brewedPotions, ...data.state.brewedPotions },
        finds: { ...state.finds, ...data.state.finds },
        activeEffects: data.state.activeEffects || {},
        wave: { ...state.wave, ...data.state.wave }
      };
    }
    
    if (data.profile) {
      profile = { ...profile, ...data.profile };
    }
    
    return true;
  } catch (e) {
    console.error('Failed to load save:', e);
    return false;
  }
}

function resetGame() {
  if (!confirm('Are you sure you want to reset ALL progress? This cannot be undone!')) {
    return;
  }
  
  if (!confirm('Really? Everything will be lost forever!')) {
    return;
  }
  
  state = createDefaultState();
  profile = { name: 'Player', icon: '😀' };
  leaderboards = { points: [], clicks: [], level: [], rebirths: [] };
  localStorage.removeItem(SAVE_KEY);
  localStorage.removeItem('aether_profile');
  localStorage.removeItem(LEADERBOARD_KEY);
  updateDisplay();
  updateAdminDisplays();
  location.reload();
}

// ==================== AUTO SAVE & TICK ====================
let lastTick = Date.now();

function gameTick() {
  const now = Date.now();
  const delta = (now - lastTick) / 1000;
  lastTick = now;
  
  state.timePlayed += delta;
  
  const pps = getPointsPerSecond();
  if (pps > 0) {
    state.points += pps * delta;
    state.totalEarned += pps * delta;
  }
  
  updateEffects();

  if (state.wave.bossActive && now > state.wave.bossEndTime) {
    state.wave.progress = 0;
    state.wave.bossEndTime = Date.now() + getBossDurationMs();
    showMessage('💥 Boss reset! Try again.', 'error');
  }
  
  if (now - state.lastClickTime > 1000 && state.combo > 0) {
    state.combo = 0;
  }
  
  updateDisplay();
}

// ==================== ADMIN PANEL ====================
let adminAutoclickerInterval = null;
let adminBuffer = '';
const ADMIN_CODE = 'adminjuancode';

function initAdminPanel() {
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
      return;
    }
    
    if (e.key.length === 1 && /[a-zA-Z]/.test(e.key)) {
      adminBuffer += e.key.toLowerCase();
      
      if (adminBuffer.length > ADMIN_CODE.length) {
        adminBuffer = adminBuffer.slice(-ADMIN_CODE.length);
      }
      
      if (adminBuffer === ADMIN_CODE) {
        adminBuffer = '';
        toggleAdminPanel();
      }
    }
  });
  
  const adminPanel = document.getElementById('admin-panel');
  if (!adminPanel) return;
  
  const closeBtn = document.getElementById('admin-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => adminPanel.classList.add('hidden'));
  }
  
  document.querySelectorAll('.admin-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      
      document.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));
      document.querySelector(`.admin-tab-content[data-content="${tab}"]`)?.classList.add('active');
      
      updateAdminDisplays();
    });
  });
  
  setupAdminResourceControls();
  setupAdminUpgradeControls();
  setupAdminPotionControls();
  setupAdminFindControls();
  setupAdminEffectControls();
  setupAdminLeaderboard();
  setupAdminVisitControls();
  setupAdminPresets();
  setupAdminDebug();
  setupAdminDanger();
}

function toggleAdminPanel() {
  const panel = document.getElementById('admin-panel');
  if (panel) {
    panel.classList.toggle('hidden');
    if (!panel.classList.contains('hidden')) {
      updateAdminDisplays();
    }
  }
}

function updateAdminDisplays() {
  const statePoints = document.getElementById('admin-state-points');
  const stateLevel = document.getElementById('admin-state-level');
  const stateRebirths = document.getElementById('admin-state-rebirths');
  const stateMult = document.getElementById('admin-state-mult');
  const statePPS = document.getElementById('admin-state-pps');
  const stateClick = document.getElementById('admin-state-click');
  const adminWaveNumber = document.getElementById('admin-wave-number');
  const adminWaveProgress = document.getElementById('admin-wave-progress');
  
  if (statePoints) statePoints.textContent = formatNumber(state.points);
  if (stateLevel) stateLevel.textContent = state.level;
  if (stateRebirths) stateRebirths.textContent = state.rebirths;
  if (stateMult) stateMult.textContent = state.rebirthMultiplier + 'x';
  if (statePPS) statePPS.textContent = formatNumber(getPointsPerSecond());
  if (stateClick) stateClick.textContent = formatNumber(getClickPower());
  if (adminWaveNumber) adminWaveNumber.value = state.wave.number;
  if (adminWaveProgress) adminWaveProgress.value = state.wave.progress;
  
  const upgradesDisplay = document.getElementById('admin-upgrades-display');
  if (upgradesDisplay) {
    upgradesDisplay.innerHTML = Object.entries(state.upgrades).map(([key, val]) => 
      `<div><span>${key}</span><strong>${val}</strong></div>`
    ).join('');
  }
  
  const potionsDisplay = document.getElementById('admin-potions-display');
  if (potionsDisplay) {
    potionsDisplay.innerHTML = Object.entries(state.potions).map(([key, val]) => 
      `<div><span>${key}</span><strong>${val}</strong></div>`
    ).join('');
  }
  
  const brewedDisplay = document.getElementById('admin-brewed-display');
  if (brewedDisplay) {
    brewedDisplay.innerHTML = Object.entries(state.brewedPotions).map(([key, val]) => 
      `<div><span>${key}</span><strong>${val}</strong></div>`
    ).join('');
  }
  
  const findsDisplay = document.getElementById('admin-finds-display');
  if (findsDisplay) {
    findsDisplay.innerHTML = Object.entries(state.finds).map(([key, val]) => 
      `<div><span>${key}</span><strong>${val}</strong></div>`
    ).join('');
  }
  
  const effectsList = document.getElementById('admin-effects-list');
  if (effectsList) {
    const effects = Object.entries(state.activeEffects);
    if (effects.length === 0) {
      effectsList.innerHTML = '<div class="admin-no-effects">No active effects</div>';
    } else {
      effectsList.innerHTML = effects.map(([type, effect]) => {
        const remaining = Math.max(0, Math.ceil((effect.endTime - Date.now()) / 1000));
        return `
          <div class="admin-effect-item">
            <span>${type}: ${remaining}s</span>
            <button class="admin-btn-small" data-effect="${type}">Remove</button>
          </div>
        `;
      }).join('');
      
      effectsList.querySelectorAll('.admin-btn-small').forEach(btn => {
        btn.addEventListener('click', () => {
          delete state.activeEffects[btn.dataset.effect];
          updateAdminDisplays();
          updateEffectsDisplay();
          updateButtonEffects();
        });
      });
    }
  }
  
  const rawState = document.getElementById('admin-raw-state');
  if (rawState) {
    rawState.value = JSON.stringify(state, null, 2);
  }
  
  updateAdminLeaderboardDisplay();
}

function setupAdminResourceControls() {
  document.getElementById('admin-add-points')?.addEventListener('click', () => {
    const amount = parseInt(document.getElementById('admin-points-input')?.value) || 10000;
    state.points += amount;
    state.totalEarned += amount;
    updateDisplay();
    updateAdminDisplays();
  });
  
  document.getElementById('admin-set-points')?.addEventListener('click', () => {
    const amount = parseInt(document.getElementById('admin-points-input')?.value) || 0;
    state.points = amount;
    updateDisplay();
    updateAdminDisplays();
  });
  
  document.getElementById('admin-sub-points')?.addEventListener('click', () => {
    const amount = parseInt(document.getElementById('admin-points-input')?.value) || 10000;
    state.points = Math.max(0, state.points - amount);
    updateDisplay();
    updateAdminDisplays();
  });
  
  document.getElementById('admin-add-level')?.addEventListener('click', () => {
    const amount = parseInt(document.getElementById('admin-level-input')?.value) || 1;
    state.level += amount;
    if (state.level > state.highestLevel) state.highestLevel = state.level;
    updateDisplay();
    updateAdminDisplays();
  });
  
  document.getElementById('admin-set-level')?.addEventListener('click', () => {
    const amount = parseInt(document.getElementById('admin-level-input')?.value) || 1;
    state.level = amount;
    if (state.level > state.highestLevel) state.highestLevel = state.level;
    updateDisplay();
    updateAdminDisplays();
  });
  
  document.getElementById('admin-add-rebirth')?.addEventListener('click', () => {
    const amount = parseInt(document.getElementById('admin-rebirth-input')?.value) || 1;
    state.rebirths += amount;
    state.rebirthMultiplier += amount * 0.5;
    updateDisplay();
    updateAdminDisplays();
  });
  
  document.getElementById('admin-set-rebirth')?.addEventListener('click', () => {
    const amount = parseInt(document.getElementById('admin-rebirth-input')?.value) || 0;
    state.rebirths = amount;
    state.rebirthMultiplier = 1 + (amount * 0.5);
    updateDisplay();
    updateAdminDisplays();
  });
  
  document.getElementById('admin-set-mult')?.addEventListener('click', () => {
    const amount = parseFloat(document.getElementById('admin-mult-input')?.value) || 1;
    state.rebirthMultiplier = amount;
    updateDisplay();
    updateAdminDisplays();
  });

  document.getElementById('admin-add-wave')?.addEventListener('click', () => {
    const amount = parseInt(document.getElementById('admin-wave-number')?.value) || 1;
    state.wave.number = Math.max(1, state.wave.number + amount);
    updateDisplay();
    updateAdminDisplays();
  });

  document.getElementById('admin-set-wave')?.addEventListener('click', () => {
    const number = parseInt(document.getElementById('admin-wave-number')?.value) || 1;
    const progress = parseInt(document.getElementById('admin-wave-progress')?.value) || 0;
    state.wave.number = Math.max(1, number);
    state.wave.progress = Math.max(0, progress);
    state.wave.bossActive = false;
    state.wave.bossEndTime = 0;
    state.wave.bossTarget = 0;
    updateDisplay();
    updateAdminDisplays();
  });

  document.getElementById('admin-reset-wave')?.addEventListener('click', () => {
    resetWaveState();
    updateDisplay();
    updateAdminDisplays();
  });

  document.getElementById('admin-start-boss')?.addEventListener('click', () => {
    startBossFight();
    updateDisplay();
    updateAdminDisplays();
  });
}

function setupAdminUpgradeControls() {
  document.getElementById('admin-add-upgrade')?.addEventListener('click', () => {
    const type = document.getElementById('admin-upgrade-select')?.value;
    const amount = parseInt(document.getElementById('admin-upgrade-amount')?.value) || 1;
    if (type && state.upgrades.hasOwnProperty(type)) {
      state.upgrades[type] += amount;
      updateDisplay();
      updateAdminDisplays();
    }
  });
  
  document.getElementById('admin-set-upgrade')?.addEventListener('click', () => {
    const type = document.getElementById('admin-upgrade-select')?.value;
    const amount = parseInt(document.getElementById('admin-upgrade-amount')?.value) || 0;
    if (type && state.upgrades.hasOwnProperty(type)) {
      state.upgrades[type] = amount;
      updateDisplay();
      updateAdminDisplays();
    }
  });
  
  document.getElementById('admin-max-upgrade')?.addEventListener('click', () => {
    const type = document.getElementById('admin-upgrade-select')?.value;
    if (type && state.upgrades.hasOwnProperty(type)) {
      state.upgrades[type] = 100;
      updateDisplay();
      updateAdminDisplays();
    }
  });
  
  document.getElementById('admin-max-all-upgrades')?.addEventListener('click', () => {
    for (const key in state.upgrades) {
      state.upgrades[key] = 100;
    }
    updateDisplay();
    updateAdminDisplays();
  });
  
  document.getElementById('admin-reset-upgrades')?.addEventListener('click', () => {
    for (const key in state.upgrades) {
      state.upgrades[key] = 0;
    }
    updateDisplay();
    updateAdminDisplays();
  });
}

function setupAdminPotionControls() {
  document.getElementById('admin-add-potion')?.addEventListener('click', () => {
    const type = document.getElementById('admin-potion-select')?.value;
    const amount = parseInt(document.getElementById('admin-potion-amount')?.value) || 1;
    
    if (state.potions.hasOwnProperty(type)) {
      state.potions[type] += amount;
    } else if (state.brewedPotions.hasOwnProperty(type)) {
      state.brewedPotions[type] += amount;
    }
    updateDisplay();
    updateAdminDisplays();
    renderBrewingRecipes();
  });
  
  document.getElementById('admin-use-potion')?.addEventListener('click', () => {
    const type = document.getElementById('admin-potion-select')?.value;
    
    if (state.potions.hasOwnProperty(type)) {
      usePotion(type);
    } else if (state.brewedPotions.hasOwnProperty(type)) {
      useBrewedPotion(type);
    }
    updateAdminDisplays();
  });
  
  document.getElementById('admin-give-all-potions')?.addEventListener('click', () => {
    for (const key in state.potions) {
      state.potions[key] += 10;
    }
    for (const key in state.brewedPotions) {
      state.brewedPotions[key] += 10;
    }
    updateDisplay();
    updateAdminDisplays();
    renderBrewingRecipes();
  });
  
  document.getElementById('admin-clear-potions')?.addEventListener('click', () => {
    for (const key in state.potions) {
      state.potions[key] = 0;
    }
    for (const key in state.brewedPotions) {
      state.brewedPotions[key] = 0;
    }
    updateDisplay();
    updateAdminDisplays();
    renderBrewingRecipes();
  });
}

function setupAdminFindControls() {
  document.getElementById('admin-add-find')?.addEventListener('click', () => {
    const type = document.getElementById('admin-find-select')?.value;
    const amount = parseInt(document.getElementById('admin-find-amount')?.value) || 1;
    if (type && state.finds.hasOwnProperty(type)) {
      state.finds[type] += amount;
      updateDisplay();
      updateAdminDisplays();
      renderBrewingRecipes();
    }
  });
  
  document.getElementById('admin-set-find')?.addEventListener('click', () => {
    const type = document.getElementById('admin-find-select')?.value;
    const amount = parseInt(document.getElementById('admin-find-amount')?.value) || 0;
    if (type && state.finds.hasOwnProperty(type)) {
      state.finds[type] = amount;
      updateDisplay();
      updateAdminDisplays();
      renderBrewingRecipes();
    }
  });
  
  document.getElementById('admin-give-all-finds')?.addEventListener('click', () => {
    for (const key in state.finds) {
      state.finds[key] += 100;
    }
    updateDisplay();
    updateAdminDisplays();
    renderBrewingRecipes();
  });
  
  document.getElementById('admin-clear-finds')?.addEventListener('click', () => {
    for (const key in state.finds) {
      state.finds[key] = 0;
    }
    updateDisplay();
    updateAdminDisplays();
    renderBrewingRecipes();
  });
}

function setupAdminEffectControls() {
  document.getElementById('admin-activate-effect')?.addEventListener('click', () => {
    const type = document.getElementById('admin-effect-select')?.value;
    const duration = parseInt(document.getElementById('admin-effect-duration')?.value) || 60;
    activateEffect(type, duration);
    updateAdminDisplays();
  });
  
  document.getElementById('admin-activate-permanent')?.addEventListener('click', () => {
    const type = document.getElementById('admin-effect-select')?.value;
    activateEffect(type, 999999);
    updateAdminDisplays();
  });
  
  document.getElementById('admin-extend-effects')?.addEventListener('click', () => {
    for (const type in state.activeEffects) {
      state.activeEffects[type].endTime += 60000;
    }
    updateEffectsDisplay();
    updateAdminDisplays();
  });
  
  document.getElementById('admin-clear-effects')?.addEventListener('click', () => {
    state.activeEffects = {};
    updateEffectsDisplay();
    updateButtonEffects();
    updatePotionEffectsOverlay();
    updateAdminDisplays();
  });
  
  document.getElementById('admin-autoclicker-start')?.addEventListener('click', () => {
    const cps = parseInt(document.getElementById('admin-autoclicker-cps')?.value) || 100;
    if (adminAutoclickerInterval) clearInterval(adminAutoclickerInterval);
    
    const interval = 1000 / cps;
    adminAutoclickerInterval = setInterval(handleClick, interval);
    
    const status = document.getElementById('admin-autoclicker-status');
    if (status) {
      status.textContent = `Autoclicker: ON (${cps} CPS)`;
      status.style.color = '#2ecc71';
    }
  });
  
  document.getElementById('admin-autoclicker-stop')?.addEventListener('click', () => {
    if (adminAutoclickerInterval) {
      clearInterval(adminAutoclickerInterval);
      adminAutoclickerInterval = null;
    }
    const status = document.getElementById('admin-autoclicker-status');
    if (status) {
      status.textContent = 'Autoclicker: OFF';
      status.style.color = 'var(--muted)';
    }
  });
}

function setupAdminLeaderboard() {
  document.getElementById('admin-remove-player')?.addEventListener('click', () => {
    const deviceId = document.getElementById('admin-player-id')?.value.trim();
    const playerName = document.getElementById('admin-player-name')?.value.trim().toLowerCase();
    
    if (!deviceId && !playerName) {
      showMessage('❌ Enter device ID or player name!', 'error');
      return;
    }
    
    let removed = 0;
    
    for (const boardName in leaderboards) {
      const before = leaderboards[boardName].length;
      
      if (deviceId) {
        leaderboards[boardName] = leaderboards[boardName].filter(entry => entry.deviceId !== deviceId);
      }
      if (playerName) {
        leaderboards[boardName] = leaderboards[boardName].filter(entry => 
          entry.name.toLowerCase() !== playerName
        );
      }
      
      removed += before - leaderboards[boardName].length;
    }
    
    if (removed > 0) {
      saveLeaderboards();
      renderAllLeaderboards();
      updateAdminLeaderboardDisplay();
      showMessage(`🗑️ Removed ${removed} entries!`, 'success');
    } else {
      showMessage('❌ No matching entries found!', 'error');
    }
  });
  
  document.getElementById('admin-clear-board')?.addEventListener('click', () => {
    const board = document.getElementById('admin-board-select')?.value;
    if (board && leaderboards[board]) {
      if (confirm(`Clear ALL entries from ${board} leaderboard?`)) {
        leaderboards[board] = [];
        saveLeaderboards();
        renderAllLeaderboards();
        updateAdminLeaderboardDisplay();
        showMessage(`🗑️ Cleared ${board} leaderboard!`, 'success');
      }
    }
  });
  
  document.getElementById('admin-clear-all-boards')?.addEventListener('click', () => {
    if (confirm('Clear ALL leaderboards? This cannot be undone!')) {
      for (const board in leaderboards) {
        leaderboards[board] = [];
      }
      saveLeaderboards();
      renderAllLeaderboards();
      updateAdminLeaderboardDisplay();
      showMessage('🗑️ All leaderboards cleared!', 'success');
    }
  });
  
  document.getElementById('admin-refresh-leaderboard')?.addEventListener('click', () => {
    updateAdminLeaderboardDisplay();
    showMessage('🔄 Leaderboard display refreshed!', 'success');
  });
}

function updateAdminLeaderboardDisplay() {
  const container = document.getElementById('admin-leaderboard-entries');
  if (!container) return;
  
  let html = '';
  
  for (const [boardName, board] of Object.entries(leaderboards)) {
    if (board.length === 0) continue;
    
    html += `<div class="admin-lb-section">
      <h4>${boardName.toUpperCase()} (${board.length} entries)</h4>
      <div class="admin-lb-list">`;
    
    board.forEach((entry, index) => {
      html += `
        <div class="admin-lb-entry">
          <span class="admin-lb-rank">#${index + 1}</span>
          <span class="admin-lb-name">${entry.icon} ${escapeHtml(entry.name)}</span>
          <span class="admin-lb-score">${formatNumber(entry.score)}</span>
          <button class="admin-lb-remove" data-board="${boardName}" data-index="${index}">🗑️</button>
        </div>
      `;
    });
    
    html += '</div></div>';
  }
  
  if (!html) {
    html = '<div class="admin-no-effects">No leaderboard entries</div>';
  }
  
  container.innerHTML = html;
  
  container.querySelectorAll('.admin-lb-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const board = btn.dataset.board;
      const index = parseInt(btn.dataset.index);
      
      if (leaderboards[board] && leaderboards[board][index]) {
        const name = leaderboards[board][index].name;
        leaderboards[board].splice(index, 1);
        saveLeaderboards();
        renderAllLeaderboards();
        updateAdminLeaderboardDisplay();
        showMessage(`🗑️ Removed ${name}!`, 'success');
      }
    });
  });
}

// ==================== VISIT LOG FUNCTIONS ====================
function loadVisitLog() {
  const saved = localStorage.getItem(VISIT_LOG_KEY);
  if (saved) {
    try {
      visitLog = JSON.parse(saved) || [];
    } catch (e) {
      console.error('Failed to parse visit log:', e);
      visitLog = [];
    }
  } else {
    visitLog = [];
  }
}

function saveVisitLog() {
  try {
    localStorage.setItem(VISIT_LOG_KEY, JSON.stringify(visitLog));
  } catch (e) {
    console.error('Failed to save visit log:', e);
  }
}

function addVisitLogEntry(entry) {
  visitLog.unshift(entry);
  if (visitLog.length > MAX_VISIT_LOG_ENTRIES) visitLog.length = MAX_VISIT_LOG_ENTRIES;
  saveVisitLog();
}

async function logVisit() {
  // Create base entry
  const entry = {
    deviceId: getDeviceId(),
    name: profile.name || 'Player',
    icon: profile.icon || '😀',
    ua: navigator.userAgent || 'unknown',
    ip: 'unknown',
    ts: Date.now()
  };

  // Try to fetch public IP via a simple public API. Fallback to 'unknown' on error.
  try {
    const res = await fetch('https://api.ipify.org?format=json');
    if (res.ok) {
      const data = await res.json();
      if (data && data.ip) entry.ip = data.ip;
    }
  } catch (e) {
    // silently ignore network errors
    console.debug('Could not retrieve IP:', e);
  }

  loadVisitLog();
  addVisitLogEntry(entry);
}

function updateAdminVisitDisplay() {
  const container = document.getElementById('admin-visit-entries');
  if (!container) return;
  loadVisitLog();

  if (!visitLog || visitLog.length === 0) {
    container.innerHTML = '<div class="admin-no-effects">No visit entries</div>';
    return;
  }

  const html = visitLog.map((e, i) => {
    const time = new Date(e.ts).toLocaleString();
    const name = e.name ? escapeHtml(e.name) : 'Player';
    const ip = e.ip || 'unknown';
    const ua = escapeHtml(e.ua || '');
    return `
      <div class="admin-lb-entry" style="display:flex;align-items:center;gap:10px;padding:6px;border-bottom:1px solid rgba(0,0,0,0.05);">
        <div style="width:12px">${i + 1}.</div>
        <div style="flex:1;min-width:0;">
          <div><strong>${e.icon || '😀'} ${name}</strong> <span style="color:var(--muted);font-size:11px;">${time}</span></div>
          <div style="font-size:12px;color:var(--muted);">IP: ${ip} • ${ua}</div>
        </div>
        <div>
          <button class="admin-remove-visit" data-index="${i}">🗑️</button>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = html;

  container.querySelectorAll('.admin-remove-visit').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index, 10);
      if (!Number.isFinite(idx)) return;
      // remove the item from visitLog (index is from map; visitLog is newest first)
      visitLog.splice(idx, 1);
      saveVisitLog();
      updateAdminVisitDisplay();
    });
  });
}

function setupAdminVisitControls() {
  document.getElementById('admin-refresh-visits')?.addEventListener('click', () => {
    updateAdminVisitDisplay();
    showMessage('🔄 Visit log refreshed!', 'success');
  });

  document.getElementById('admin-clear-visits')?.addEventListener('click', () => {
    if (!confirm('Clear all visit log entries?')) return;
    visitLog = [];
    saveVisitLog();
    updateAdminVisitDisplay();
    showMessage('🗑️ Visit log cleared!', 'success');
  });

  // Allow per-tab update when admin panel opens
}

function setupAdminPresets() {
  document.getElementById('preset-starter')?.addEventListener('click', () => {
    state.points = 1000;
    state.level = 5;
    updateDisplay();
    updateAdminDisplays();
    showMessage('🌱 Starter preset applied!', 'success');
  });
  
  document.getElementById('preset-midgame')?.addEventListener('click', () => {
    state.points = 50000;
    state.level = 25;
    state.rebirths = 3;
    state.rebirthMultiplier = 2.5;
    for (const key in state.upgrades) {
      state.upgrades[key] = 15;
    }
    updateDisplay();
    updateAdminDisplays();
    showMessage('⚔️ Mid-Game preset applied!', 'success');
  });
  
  document.getElementById('preset-endgame')?.addEventListener('click', () => {
    state.points = 1000000000;
    state.level = 100;
    state.rebirths = 20;
    state.rebirthMultiplier = 11;
    for (const key in state.upgrades) {
      state.upgrades[key] = 50;
    }
    for (const key in state.potions) {
      state.potions[key] = 50;
    }
    for (const key in state.brewedPotions) {
      state.brewedPotions[key] = 20;
    }
    updateDisplay();
    updateAdminDisplays();
    showMessage('👑 End-Game preset applied!', 'success');
  });
  
  document.getElementById('preset-godmode')?.addEventListener('click', () => {
    state.points = 1e15;
    state.level = 999;
    state.rebirths = 100;
    state.rebirthMultiplier = 51;
    for (const key in state.upgrades) {
      state.upgrades[key] = 100;
    }
    for (const key in state.potions) {
      state.potions[key] = 999;
    }
    for (const key in state.brewedPotions) {
      state.brewedPotions[key] = 999;
    }
    for (const key in state.finds) {
      state.finds[key] = 9999;
    }
    updateDisplay();
    updateAdminDisplays();
    showMessage('⚡ GOD MODE activated!', 'success');
  });
  
  document.getElementById('preset-testing')?.addEventListener('click', () => {
    state.points = 10000;
    state.level = 10;
    state.rebirths = 1;
    state.rebirthMultiplier = 1.5;
    for (const key in state.upgrades) {
      state.upgrades[key] = 5;
    }
    for (const key in state.potions) {
      state.potions[key] = 5;
    }
    for (const key in state.finds) {
      state.finds[key] = 20;
    }
    updateDisplay();
    updateAdminDisplays();
    showMessage('🧪 Testing preset applied!', 'success');
  });
  
  document.getElementById('admin-export-preset')?.addEventListener('click', () => {
    const json = JSON.stringify({ state, profile }, null, 2);
    const textarea = document.getElementById('admin-preset-json');
    if (textarea) textarea.value = json;
    navigator.clipboard?.writeText(json);
    showMessage('📤 Exported & copied!', 'success');
  });
  
  document.getElementById('admin-import-preset')?.addEventListener('click', () => {
    const textarea = document.getElementById('admin-preset-json');
    if (!textarea || !textarea.value.trim()) {
      showMessage('❌ No JSON to import!', 'error');
      return;
    }
    
    try {
      const data = JSON.parse(textarea.value);
      if (data.state) {
        state = { ...state, ...data.state };
      }
      if (data.profile) {
        profile = { ...profile, ...data.profile };
        updateProfileDisplay();
      }
      updateDisplay();
      updateAdminDisplays();
      showMessage('📥 Imported successfully!', 'success');
    } catch (e) {
      showMessage('❌ Invalid JSON!', 'error');
    }
  });
}

function setupAdminDebug() {
  document.getElementById('admin-simulate-offline')?.addEventListener('click', () => {
    const minutes = parseInt(document.getElementById('admin-offline-time')?.value) || 60;
    const pps = getPointsPerSecond();
    const gained = pps * minutes * 60;
    state.points += gained;
    state.totalEarned += gained;
    state.timePlayed += minutes * 60;
    updateDisplay();
    updateAdminDisplays();
    showMessage(`⏩ Simulated ${minutes} min: +${formatNumber(gained)}`, 'success');
  });
  
  document.getElementById('admin-refresh-state')?.addEventListener('click', () => {
    updateAdminDisplays();
  });
  
  document.getElementById('admin-copy-state')?.addEventListener('click', () => {
    const json = JSON.stringify(state, null, 2);
    navigator.clipboard?.writeText(json);
    showMessage('📋 State copied!', 'success');
  });
  
  document.getElementById('admin-force-save')?.addEventListener('click', () => {
    saveGame();
    showMessage('💾 Game saved!', 'success');
  });
  
  document.getElementById('admin-force-load')?.addEventListener('click', () => {
    loadGame();
    updateDisplay();
    updateAdminDisplays();
    showMessage('📂 Game loaded!', 'success');
  });
  
  document.getElementById('admin-clear-save')?.addEventListener('click', () => {
    if (confirm('Clear all saved data?')) {
      localStorage.removeItem(SAVE_KEY);
      showMessage('🗑️ Save cleared!', 'success');
    }
  });
  
  document.getElementById('admin-dump-state')?.addEventListener('click', () => {
    console.log('=== GAME STATE DUMP ===');
    console.log('State:', state);
    console.log('Profile:', profile);
    console.log('Leaderboards:', leaderboards);
    console.log('Click Power:', getClickPower());
    console.log('PPS:', getPointsPerSecond());
    console.log('Crit Chance:', getCritChance());
    console.log('Find Mult:', getFindMultiplier());
    showMessage('📋 Dumped to console (F12)', 'success');
  });
}

function setupAdminDanger() {
  document.getElementById('admin-soft-reset')?.addEventListener('click', () => {
    if (confirm('Soft reset? (Keep upgrades, reset points/level)')) {
      state.points = 0;
      state.level = 1;
      state.exp = 0;
      state.combo = 0;
      updateDisplay();
      updateAdminDisplays();
      showMessage('🔄 Soft reset complete!', 'success');
    }
  });
  
  document.getElementById('admin-hard-reset')?.addEventListener('click', () => {
    if (confirm('Hard reset? (Reset everything except rebirths)')) {
      const rebirths = state.rebirths;
      const rebirthMult = state.rebirthMultiplier;
      
      state.points = 0;
      state.totalEarned = 0;
      state.totalClicks = 0;
      state.level = 1;
      state.exp = 0;
      state.combo = 0;
      state.timePlayed = 0;
      
      for (const key in state.upgrades) state.upgrades[key] = 0;
      for (const key in state.potions) state.potions[key] = 0;
      for (const key in state.brewedPotions) state.brewedPotions[key] = 0;
      for (const key in state.finds) state.finds[key] = 0;
      state.activeEffects = {};
      
      state.rebirths = rebirths;
      state.rebirthMultiplier = rebirthMult;
      
      updateDisplay();
      updateAdminDisplays();
      showMessage('💥 Hard reset complete!', 'success');
    }
  });
  
  document.getElementById('admin-full-reset')?.addEventListener('click', () => {
    if (confirm('FULL RESET? This will delete EVERYTHING!')) {
      if (confirm('Are you REALLY sure? This cannot be undone!')) {
        localStorage.clear();
        location.reload();
      }
    }
  });
  
  document.getElementById('admin-unlock-all')?.addEventListener('click', () => {
    for (const key in state.upgrades) state.upgrades[key] = 50;
    for (const key in state.potions) state.potions[key] = 99;
    for (const key in state.brewedPotions) state.brewedPotions[key] = 99;
    for (const key in state.finds) state.finds[key] = 999;
    state.rebirths = 10;
    state.rebirthMultiplier = 6;
    updateDisplay();
    updateAdminDisplays();
    showMessage('🔓 Everything unlocked!', 'success');
  });
}

// ==================== INITIALIZATION ====================
function init() {
  console.log('✨ Aether Clicker initializing...');
  
  cacheElements();
  loadGame();
  
  initProfile();
  initLeaderboard();
  initAdminPanel();
  // Log this visit (deviceId, ip, ua, timestamp)
  logVisit();
  
  setupTabs();
  setupTheme();
  setupUpgradeButtons();
  setupPotionButtons();
  
  if (elements.clickButton) {
    elements.clickButton.addEventListener('click', handleClick);
  }
  
  if (elements.rebirthBtn) {
    elements.rebirthBtn.addEventListener('click', rebirth);
  }
  
  const resetBtn = document.getElementById('reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', resetGame);
  }
  
  updateDisplay();
  renderBrewingRecipes();
  
  setInterval(gameTick, 100);
  setInterval(saveGame, 30000);
  
  window.addEventListener('beforeunload', saveGame);
  
  console.log('✨ Aether Clicker ready!');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}