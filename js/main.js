const STORAGE_KEY_AUTO = 'wuxing_xiuxian_auto_v1';
const STORAGE_KEY_SLOTS = 'wuxing_xiuxian_slots_v1';

/**
 * =========================================================================
 * 狀態初始化與存檔管理
 * =========================================================================
 */
function rollFiveTalents() {
  const pool = [...TALENTS];
  const picks = [];
  while (picks.length < 5 && pool.length > 0) {
    const idx = Math.floor(Math.random() * pool.length);
    picks.push(pool.splice(idx, 1)[0]);
  }
  return picks;
}

function createDefaultState() {
  return {
    phase: 'create', // 'create' | 'playing'
    activeTab: 'map', // 'map' | 'combat' | 'equip' | 'workshop' | 'market' | 'cultivate'
    warehouseOpen: false,
    creation: {
      name: '',
      gender: '男',
      raceId: 'human',
      sectId: 'wood',
      talentPool: rollFiveTalents(),
      selectedTalents: [],
      rerollsLeft: 2
    },
    player: {
      name: '無名道友',
      gender: '男',
      raceId: 'human',
      sectId: 'wood',
      talents: [],
      realmIdx: 0,      // 0..4 (入夢境..太虛境)
      subRealmIdx: 0,   // 0..3 (初期..圓滿)
      exp: 0,
      hp: BASE_STATS.maxHp,
      spirit: BASE_STATS.maxSpirit,
      gold: 250,
      spiritStone: 3,
      bangleTier: 1,    // 1..10 階
      // 7 格裝備欄
      equipment: {
        bangle_main: { itemId: 'init_bangle_main', enhance: 0, affix: null, dura: 100, maxDura: 100 },
        bangle_r2: { itemId: 'init_bangle_r2', enhance: 0, affix: null, dura: 100, maxDura: 100 },
        bangle_l1: { itemId: 'init_bangle_l1', enhance: 0, affix: null, dura: 100, maxDura: 100 },
        bangle_l2: { itemId: 'init_bangle_l2', enhance: 0, affix: null, dura: 100, maxDura: 100 },
        pendant: { itemId: 'init_pendant', enhance: 0, affix: null, dura: 100, maxDura: 100 },
        robe: { itemId: 'init_robe', enhance: 0, affix: null, dura: 100, maxDura: 100 },
        bag: { itemId: 'init_bag', enhance: 0, affix: null, dura: 100, maxDura: 100 }
      },
      // 背包與倉庫（每格 { kind: 'mat'|'equip'|'cons', itemId, count, enhance?, affix?, dura?, maxDura? }）
      bag: [
        { kind: 'mat', itemId: 'qinglu_grass', count: 3 },
        { kind: 'mat', itemId: 'spirit_shard', count: 4 },
        { kind: 'mat', itemId: 'pure_spring', count: 2 },
        { kind: 'mat', itemId: 'ink_paper', count: 2 },
        { kind: 'cons', itemId: 'pill_qingmu_qi', count: 2 }
      ],
      warehouse: [
        { kind: 'mat', itemId: 'earth_sand', count: 3 },
        { kind: 'mat', itemId: 'ancient_vine', count: 2 }
      ],
      // 心法與技能
      unlockedHeartMethods: ['hm_wood_1'],
      learnedHeartMethods: ['hm_wood_1'],
      mainHeartMethod: 'hm_wood_1',
      subHeartMethod: null,
      heartMethodLevels: { hm_wood_1: 1 },

      unlockedSkills: ['sk_w_1', 'sk_w_2', 'sk_w_3'],
      learnedSkills: ['sk_w_1', 'sk_w_2', 'sk_w_3'],
      equippedSkills: ['sk_w_1', 'sk_w_2', 'sk_w_3'],
      skillLevels: { sk_w_1: 1, sk_w_2: 1, sk_w_3: 1 },

      // 方子
      learnedRecipes: [],

      // 每日與秘境進度
      dailyExploreTotal: 0,
      dailyExploreByMap: {},
      dailyDungeonCount: 0,
      clearedDungeons: [],
      unlockedDungeons: ['dg_tingchao', 'dg_linglu', 'dg_zhenyue'],
      currentMapId: 'map_qingyun',

      // 交易行每日輪替
      marketStoneBoughtToday: 0,
      marketSoldIds: [],

      // 突破冷卻
      breakCooldownBattles: 0
    },
    // 探索或秘境進行中狀態
    runState: null, // null | { mode: 'dungeon', mapId, dungeonId, step, maxSteps, consUsed: 0, isRepeat: false, log: [] }
    eventModal: null, // { mapId, event }
    tribulationModal: null, // { targetRealm, targetSub, rate, costStone, extraStone }
    combatState: null, // 戰鬥物件
    toast: null,
    importModalOpen: false,
    saveSlotModalOpen: false
  };
}

let gameState = createDefaultState();

function showToast(msg, type = 'info') {
  gameState.toast = { msg, type, ts: Date.now() };
  render();
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    gameState.toast = null;
    render();
  }, 3200);
}

function autoSave() {
  try {
    if (gameState.phase === 'playing') {
      const payload = JSON.stringify({
        ...gameState,
        toast: null,
        importModalOpen: false,
        saveSlotModalOpen: false
      });
      localStorage.setItem(STORAGE_KEY_AUTO, payload);
    }
  } catch (err) {
    console.error('自動存檔失敗:', err);
  }
}

function loadAutoSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_AUTO);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.player && parsed.phase === 'playing') {
      gameState = {
        ...createDefaultState(),
        ...parsed,
        player: { ...createDefaultState().player, ...parsed.player },
        toast: null
      };
      return true;
    }
  } catch (err) {
    console.error('讀取存檔失敗:', err);
  }
  return false;
}

function getSaveSlots() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SLOTS);
    return raw ? JSON.parse(raw) : [null, null, null];
  } catch {
    return [null, null, null];
  }
}

function saveToSlot(idx) {
  try {
    const slots = getSaveSlots();
    slots[idx] = {
      savedAt: new Date().toLocaleString('zh-Hant'),
      name: gameState.player.name,
      realm: `${REALMS[gameState.player.realmIdx].name}・${SUB_REALMS[gameState.player.subRealmIdx]}`,
      sect: SECTS[gameState.player.sectId].name,
      state: { ...gameState, toast: null, saveSlotModalOpen: false, importModalOpen: false }
    };
    localStorage.setItem(STORAGE_KEY_SLOTS, JSON.stringify(slots));
    showToast(`已存入第 ${idx + 1} 號存檔槽`);
  } catch (err) {
    showToast('存檔失敗', 'error');
  }
}

function loadFromSlot(idx) {
  try {
    const slots = getSaveSlots();
    const slot = slots[idx];
    if (!slot || !slot.state) return;
    gameState = {
      ...createDefaultState(),
      ...slot.state,
      player: { ...createDefaultState().player, ...slot.state.player },
      toast: null,
      saveSlotModalOpen: false
    };
    autoSave();
    showToast(`已讀取第 ${idx + 1} 號存檔：${slot.name}`);
  } catch {
    showToast('讀檔失敗', 'error');
  }
}

function exportSaveCode() {
  try {
    const cleanState = {
      ...gameState,
      toast: null,
      importModalOpen: false,
      saveSlotModalOpen: false
    };
    const jsonStr = JSON.stringify(cleanState);
    const bytes = new TextEncoder().encode(jsonStr);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  } catch {
    return '';
  }
}

function importSaveCode(codeStr) {
  try {
    const trimmed = (codeStr || '').trim();
    if (!trimmed) return false;
    const bin = atob(trimmed);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const jsonStr = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(jsonStr);
    if (!parsed || !parsed.player) return false;
    gameState = {
      ...createDefaultState(),
      ...parsed,
      player: { ...createDefaultState().player, ...parsed.player },
      phase: 'playing',
      importModalOpen: false,
      toast: null
    };
    autoSave();
    showToast('存檔碼匯入成功！');
    return true;
  } catch {
    showToast('存檔碼格式無效，請確認後再試', 'error');
    return false;
  }
}

/**
 * =========================================================================
 * 數值計算與五行相生相剋引擎
 * =========================================================================
 */
function getMaxSkillsAllowed(realmIdx) {
  if (realmIdx === 0) return 4;
  if (realmIdx <= 2) return 5;
  return 6;
}

function hasSubHeartSlot(realmIdx) {
  return realmIdx >= 2; // 化靈境・初期 (realmIdx === 2) 開啟輔修心法槽
}

function getRealmSubStepIndex(p) {
  return p.realmIdx * 4 + p.subRealmIdx;
}

function getExpNeeded(p) {
  return 100 + getRealmSubStepIndex(p) * 55;
}

function applyStatBucket(target, src, mult = 1) {
  if (!src) return;
  for (const [k, v] of Object.entries(src)) {
    if (typeof v === 'number') {
      target[k] = (target[k] || 0) + v * mult;
    } else if (v && typeof v === 'object') {
      target[k] = target[k] || {};
      for (const [subK, subV] of Object.entries(v)) {
        target[k][subK] = (target[k][subK] || 0) + subV * mult;
      }
    }
  }
}

function computeCharacterStats(p = gameState.player) {
  const realm = REALMS[p.realmIdx] || REALMS[0];
  const race = RACES.find(r => r.id === p.raceId) || RACES[0];
  const sect = SECTS[p.sectId] || SECTS.wood;

  const s = {
    maxHp: BASE_STATS.maxHp + realm.hpBonus + p.subRealmIdx * 18,
    maxSpirit: BASE_STATS.maxSpirit + realm.maxSpirit + p.subRealmIdx * 8,
    atk: BASE_STATS.atk + realm.atkBonus + p.subRealmIdx * 3,
    def: BASE_STATS.def + realm.defBonus + p.subRealmIdx * 2,
    agi: BASE_STATS.agi + p.subRealmIdx * 2,
    spiritRegen: 2 + Math.floor(p.realmIdx / 2),
    hpRegen: 2 + p.realmIdx,
    critRate: 0.05,
    critDmgBonus: 0,
    penRate: 0,
    dodgeRate: 0.03,
    dmgReducePct: 0,
    healBonusPct: 0,
    spiritCostRedPct: 0,
    exploreCostRedPct: 0,
    eventBonusPct: 0,
    lootBonusPct: 0,
    goldGainPct: 0,
    expGainPct: 0,
    breakBonusPct: 0,
    craftDoublePct: 0,
    shopDiscountPct: 0,
    wuxingResonance: 0.03 + (p.bangleTier - 1) * 0.015,
    keExtraPct: 0,
    firstTurnAtkPct: 0,
    winHealPct: 0,
    confuseResist: 0.05,
    shaResist: 0.05,
    heatResist: 0.05,
    coldResist: 0.05,
    knockResist: 0.05,
    waterAdapt: 0,
    bagCapBase: BASE_STATS.bagCapBase,
    bagCapEquip: 0,
    wuxingAtk: { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 },
    wuxingAtkPct: { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 },
    wuxingDefPct: { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 },
    activeWuxingSet: new Set([sect.wuxing, race.wuxing])
  };

  // 種族修飾
  if (race.mods) {
    if (race.mods.bagCapBonus) s.bagCapBase += race.mods.bagCapBonus;
    applyStatBucket(s, race.mods, 1);
  }

  // 門派初始微調
  if (sect.wuxing === 'wood') s.maxHp += 10;
  if (sect.wuxing === 'fire') s.atk += 2;
  if (sect.wuxing === 'earth') { s.def += 3; s.bagCapBase += 1; }
  if (sect.wuxing === 'metal') s.critRate += 0.02;
  if (sect.wuxing === 'water') s.spiritRegen += 1;

  // 開局天賦
  (p.talents || []).forEach(tid => {
    const tal = TALENTS.find(t => t.id === tid);
    if (tal && tal.stats) {
      if (tal.stats.bagCapBonus) s.bagCapBase += tal.stats.bagCapBonus;
      applyStatBucket(s, tal.stats, 1);
    }
  });

  // 主修心法 (100%) 與輔修心法 (60%)
  const mainHm = sect.heartMethods.find(h => h.id === p.mainHeartMethod);
  if (mainHm) {
    const lv = p.heartMethodLevels[mainHm.id] || 1;
    const lvMult = 1 + (lv - 1) * 0.15;
    applyStatBucket(s, mainHm.bonus, lvMult);
    s.activeWuxingSet.add(sect.wuxing);
  }
  if (hasSubHeartSlot(p.realmIdx) && p.subHeartMethod) {
    const subHm = sect.heartMethods.find(h => h.id === p.subHeartMethod);
    if (subHm) {
      const lv = p.heartMethodLevels[subHm.id] || 1;
      const lvMult = 0.6 * (1 + (lv - 1) * 0.12);
      applyStatBucket(s, subHm.bonus, lvMult);
      s.activeWuxingSet.add(sect.wuxing);
    }
  }

  // 7 格裝備欄（含本命鐲升階 1..10、強化 +1..+10、耐久歸零減半）
  const slots = ['bangle_main', 'bangle_r2', 'bangle_l1', 'bangle_l2', 'pendant', 'robe', 'bag'];
  slots.forEach(slotKey => {
    const inst = p.equipment[slotKey];
    if (!inst) return;
    const item = EQUIPMENTS[inst.itemId];
    if (!item) return;

    const duraFactor = (inst.dura ?? 100) <= 0 ? 0.5 : 1.0;
    const enhanceFactor = (1 + (inst.enhance || 0) * 0.08) * duraFactor;

    if (slotKey === 'bangle_main') {
      const bTier = p.bangleTier || 1;
      s.maxSpirit += (bTier - 1) * 12;
      s.spiritRegen += Math.floor((bTier - 1) * 1.2);
      s.wuxingResonance += (bTier - 1) * 0.02;
      s.atk += Math.floor((bTier - 1) * 2.5);
      s.def += Math.floor((bTier - 1) * 2);
    }

    if (item.wuxing && item.wuxing !== 'none') {
      s.activeWuxingSet.add(item.wuxing);
    }

    if (item.stats) {
      for (const [k, v] of Object.entries(item.stats)) {
        if (k === 'bagCap') {
          s.bagCapEquip += v;
        } else if (typeof v === 'number') {
          s[k] = (s[k] || 0) + v * enhanceFactor;
        } else if (v && typeof v === 'object') {
          s[k] = s[k] || {};
          for (const [subK, subV] of Object.entries(v)) {
            s[k][subK] = (s[k][subK] || 0) + subV * enhanceFactor;
          }
        }
      }
    }

    // 副詞綴
    if (inst.affix) {
      s[inst.affix.stat] = (s[inst.affix.stat] || 0) + inst.affix.val * duraFactor;
    }
  });

  // 五行相生共鳴：金生水、水生木、木生火、火生土、土生金，每組相生雙屬性 +6% 五行共鳴
  const wxArr = Array.from(s.activeWuxingSet);
  let shengPairs = 0;
  for (let i = 0; i < wxArr.length; i++) {
    for (let j = 0; j < wxArr.length; j++) {
      if (i === j) continue;
      if (SHENG_MAP[wxArr[i]] === wxArr[j]) {
        shengPairs++;
      }
    }
  }
  s.shengPairs = shengPairs;
  s.wuxingResonance += shengPairs * 0.06;

  // 整數化關鍵面板
  s.maxHp = Math.max(50, Math.round(s.maxHp));
  s.maxSpirit = Math.max(30, Math.round(s.maxSpirit));
  s.atk = Math.max(5, Math.round(s.atk));
  s.def = Math.max(2, Math.round(s.def));
  s.agi = Math.max(1, Math.round(s.agi));
  s.spiritRegen = Math.round(s.spiritRegen);
  s.hpRegen = Math.round(s.hpRegen);
  s.totalBagCap = Math.max(4, Math.round(s.bagCapBase + s.bagCapEquip));

  return s;
}

function getUsedBagCount(p = gameState.player) {
  return (p.bag || []).length;
}

function isOverBagCapacity(p = gameState.player) {
  const stats = computeCharacterStats(p);
  return getUsedBagCount(p) > stats.totalBagCap;
}

function addBagItem(entry, p = gameState.player) {
  const stats = computeCharacterStats(p);
  if (entry.kind === 'mat' || entry.kind === 'cons') {
    const existing = p.bag.find(it => it.kind === entry.kind && it.itemId === entry.itemId);
    if (existing) {
      existing.count += entry.count || 1;
      return { added: true, overflow: p.bag.length > stats.totalBagCap };
    }
  }
  p.bag.push({ ...entry, count: entry.count || 1 });
  return { added: true, overflow: p.bag.length > stats.totalBagCap };
}

function addWarehouseItem(entry, p = gameState.player) {
  if (entry.kind === 'mat' || entry.kind === 'cons') {
    const existing = p.warehouse.find(it => it.kind === entry.kind && it.itemId === entry.itemId);
    if (existing) {
      existing.count += entry.count || 1;
      return;
    }
  }
  p.warehouse.push({ ...entry, count: entry.count || 1 });
}

function moveBagToWarehouse(idx) {
  if (gameState.runState || gameState.combatState) {
    showToast('探索或副本戰鬥中無法使用倉庫！', 'error');
    return;
  }
  const item = gameState.player.bag[idx];
  if (!item) return;
  gameState.player.bag.splice(idx, 1);
  addWarehouseItem(item);
  autoSave();
  showToast('已將物品存入主畫面倉庫');
  render();
}

function moveWarehouseToBag(idx) {
  if (gameState.runState || gameState.combatState) {
    showToast('探索或副本戰鬥中無法使用倉庫！', 'error');
    return;
  }
  const stats = computeCharacterStats();
  if (gameState.player.bag.length >= stats.totalBagCap) {
    showToast(`行囊已滿（${gameState.player.bag.length}/${stats.totalBagCap}），請先騰出空間`, 'error');
    return;
  }
  const item = gameState.player.warehouse[idx];
  if (!item) return;
  gameState.player.warehouse.splice(idx, 1);
  addBagItem(item);
  autoSave();
  showToast('已從倉庫取出至行囊');
  render();
}

function discardBagItem(idx) {
  const item = gameState.player.bag[idx];
  if (!item) return;
  gameState.player.bag.splice(idx, 1);
  autoSave();
  showToast('已捨棄多餘物品');
  render();
}

/**
 * =========================================================================
 * 境界修煉、心法/技能解鎖與修行
 * =========================================================================
 */
function syncUnlocks() {
  const p = gameState.player;
  const sect = SECTS[p.sectId] || SECTS.wood;
  const clearCount = p.clearedDungeons.length;

  sect.heartMethods.forEach(hm => {
    if (!p.unlockedHeartMethods.includes(hm.id)) {
      if (p.realmIdx >= hm.unlockRealm && clearCount >= hm.unlockSecretCount) {
        p.unlockedHeartMethods.push(hm.id);
      }
    }
  });

  sect.skills.forEach(sk => {
    if (!p.unlockedSkills.includes(sk.id)) {
      if (p.realmIdx >= sk.unlockRealm && clearCount >= sk.unlockSecretCount) {
        p.unlockedSkills.push(sk.id);
      }
    }
  });
}

function grantExp(rawExp) {
  const p = gameState.player;
  const stats = computeCharacterStats(p);
  const gained = Math.max(1, Math.round(rawExp * (1 + stats.expGainPct)));
  p.exp += gained;
  syncUnlocks();
  return gained;
}

function meditateCultivate() {
  const p = gameState.player;
  const costGold = 25 + p.realmIdx * 20;
  if (p.gold < costGold) {
    showToast(`打坐調息需要 ${costGold} 金幣`, 'error');
    return;
  }
  const stats = computeCharacterStats(p);
  p.gold -= costGold;
  p.hp = Math.min(stats.maxHp, p.hp + Math.round(stats.maxHp * 0.35));
  p.spirit = Math.min(stats.maxSpirit, p.spirit + Math.round(stats.maxSpirit * 0.5));
  const gainedExp = grantExp(28 + p.realmIdx * 12);

  // 同時為當前主修心法增加熟練度
  if (p.mainHeartMethod) {
    p.heartMethodLevels[p.mainHeartMethod] = Math.min(5, (p.heartMethodLevels[p.mainHeartMethod] || 1) + 0.35);
  }

  autoSave();
  showToast(`調息完成！恢復氣血靈氣並獲得 ${gainedExp} 修為`);
  render();
}

function attemptBreakthrough(extraStone = 0) {
  const p = gameState.player;
  const needed = getExpNeeded(p);
  if (p.exp < needed) {
    showToast(`修為尚未圓滿（需 ${needed} 修為）`, 'error');
    return;
  }
  if (p.breakCooldownBattles > 0) {
    showToast(`突破震盪冷卻中，尚需完成 ${p.breakCooldownBattles} 場戰鬥`, 'error');
    return;
  }

  const isMajorBreak = p.subRealmIdx === 3; // 圓滿衝下一大境
  if (!isMajorBreak) {
    // 小階突破：初期 -> 中期 -> 後期 -> 圓滿
    const costGold = 40 + p.realmIdx * 45 + p.subRealmIdx * 20;
    if (p.gold < costGold) {
      showToast(`小階突破需要 ${costGold} 金幣`, 'error');
      return;
    }
    p.gold -= costGold;
    const rate = 0.92;
    if (Math.random() <= rate) {
      p.exp -= needed;
      p.subRealmIdx += 1;
      const newStats = computeCharacterStats(p);
      p.hp = newStats.maxHp;
      p.spirit = newStats.maxSpirit;
      syncUnlocks();
      autoSave();
      showToast(`突破成功！晉升至「${REALMS[p.realmIdx].name}・${SUB_REALMS[p.subRealmIdx]}」`);
    } else {
      p.exp = Math.max(0, p.exp - Math.round(needed * 0.15));
      p.hp = Math.max(10, p.hp - 20);
      p.breakCooldownBattles = 1;
      autoSave();
      showToast('經脈微震，小階突破未果（不掉階，調息後再試）', 'error');
    }
    render();
    return;
  }

  // 大境突破
  if (p.realmIdx >= REALMS.length - 1) {
    showToast('已達太虛境圓滿，傲視群雄！');
    return;
  }

  const curRealm = REALMS[p.realmIdx];
  const baseCostStone = curRealm.breakCostStone;
  const totalStoneCost = baseCostStone + extraStone;
  if (p.spiritStone < totalStoneCost) {
    showToast(`大境突破需要 ${totalStoneCost} 顆靈石`, 'error');
    return;
  }

  const stats = computeCharacterStats(p);
  const bonusFromStats = Math.min(0.15, stats.wuxingResonance * 0.4 + stats.breakBonusPct);
  const bonusFromStone = Math.min(0.18, extraStone * 0.06);
  const finalRate = Math.min(0.98, curRealm.breakBaseRate + bonusFromStats + bonusFromStone);

  p.spiritStone -= totalStoneCost;
  if (Math.random() <= finalRate) {
    p.exp = 0;
    p.realmIdx += 1;
    p.subRealmIdx = 0;
    const newStats = computeCharacterStats(p);
    p.hp = newStats.maxHp;
    p.spirit = newStats.maxSpirit;
    syncUnlocks();
    autoSave();
    showToast(`渡劫破境成功！踏入「${REALMS[p.realmIdx].name}・初期」`);
  } else {
    // 退回該小階 35% 修為，絕不掉大境界
    p.exp = Math.max(0, Math.round(needed * 0.65));
    p.hp = Math.max(15, Math.round(p.hp * 0.5));
    p.breakCooldownBattles = 2;
    autoSave();
    showToast('心魔／雷劫反噬，突破受阻！修為退回部分，大境界穩固', 'error');
  }
  render();
}

function learnHeartMethod(hmId) {
  const p = gameState.player;
  const sect = SECTS[p.sectId];
  const hm = sect.heartMethods.find(h => h.id === hmId);
  if (!hm || !p.unlockedHeartMethods.includes(hmId) || p.learnedHeartMethods.includes(hmId)) return;
  const costGold = 80 + hm.unlockRealm * 90;
  const costStone = hm.unlockRealm >= 2 ? hm.unlockRealm : 0;
  if (p.gold < costGold || p.spiritStone < costStone) {
    showToast(`習得需要 ${costGold} 金幣${costStone > 0 ? ` 與 ${costStone} 靈石` : ''}`, 'error');
    return;
  }
  p.gold -= costGold;
  p.spiritStone -= costStone;
  p.learnedHeartMethods.push(hmId);
  p.heartMethodLevels[hmId] = 1;
  autoSave();
  showToast(`已習得心法「${hm.name}」`);
  render();
}

function practiceHeartMethod(hmId) {
  const p = gameState.player;
  const curLv = Math.floor(p.heartMethodLevels[hmId] || 1);
  if (curLv >= 5) {
    showToast('此心法已達 5 重圓滿');
    return;
  }
  const costGold = 60 * curLv;
  const costStone = curLv >= 3 ? curLv - 1 : 0;
  if (p.exp < 45 * curLv || p.gold < costGold || p.spiritStone < costStone) {
    showToast(`修行需 ${45 * curLv} 修為、${costGold} 金幣${costStone > 0 ? `、${costStone} 靈石` : ''}`, 'error');
    return;
  }
  p.exp -= 45 * curLv;
  p.gold -= costGold;
  p.spiritStone -= costStone;
  p.heartMethodLevels[hmId] = curLv + 1;
  autoSave();
  showToast(`心法精進至 ${curLv + 1} 重！`);
  render();
}

function learnSkill(skId) {
  const p = gameState.player;
  const sect = SECTS[p.sectId];
  const sk = sect.skills.find(s => s.id === skId);
  if (!sk || !p.unlockedSkills.includes(skId) || p.learnedSkills.includes(skId)) return;
  const costGold = 50 + sk.unlockRealm * 65;
  if (p.gold < costGold) {
    showToast(`習得技能需要 ${costGold} 金幣`, 'error');
    return;
  }
  p.gold -= costGold;
  p.learnedSkills.push(skId);
  p.skillLevels[skId] = 1;
  const maxSlots = getMaxSkillsAllowed(p.realmIdx);
  if (p.equippedSkills.length < maxSlots) {
    p.equippedSkills.push(skId);
  }
  autoSave();
  showToast(`已習得技能「${sk.name}」`);
  render();
}

function toggleEquipSkill(skId) {
  const p = gameState.player;
  if (!p.learnedSkills.includes(skId)) return;
  const idx = p.equippedSkills.indexOf(skId);
  if (idx >= 0) {
    if (p.equippedSkills.length <= 1) {
      showToast('至少需保留 1 個上場技能', 'error');
      return;
    }
    p.equippedSkills.splice(idx, 1);
  } else {
    const maxSlots = getMaxSkillsAllowed(p.realmIdx);
    if (p.equippedSkills.length >= maxSlots) {
      showToast(`目前境界最多上場 ${maxSlots} 個技能，請先卸下一招`, 'error');
      return;
    }
    p.equippedSkills.push(skId);
  }
  autoSave();
  render();
}

function practiceSkill(skId) {
  const p = gameState.player;
  const curLv = Math.floor(p.skillLevels[skId] || 1);
  if (curLv >= 5) {
    showToast('此技能已達 5 重圓滿');
    return;
  }
  const costGold = 45 * curLv;
  if (p.exp < 35 * curLv || p.gold < costGold) {
    showToast(`修行技能需 ${35 * curLv} 修為與 ${costGold} 金幣`, 'error');
    return;
  }
  p.exp -= 35 * curLv;
  p.gold -= costGold;
  p.skillLevels[skId] = curLv + 1;
  autoSave();
  showToast(`技能精進至 ${curLv + 1} 重！`);
  render();
}

/**
 * =========================================================================
 * 裝備穿戴、本命鐲升階、強化與洗詞綴
 * =========================================================================
 */
function equipFromBag(bagIdx) {
  const p = gameState.player;
  const entry = p.bag[bagIdx];
  if (!entry || entry.kind !== 'equip') return;
  const item = EQUIPMENTS[entry.itemId];
  if (!item) return;

  let targetSlot = item.slot;
  if (item.slot === 'bangle') {
    // 優先找空閒的可替換鐲位：bangle_r2 -> bangle_l1 -> bangle_l2，否則替換 bangle_l1
    const candidates = ['bangle_r2', 'bangle_l1', 'bangle_l2'];
    const emptySlot = candidates.find(s => !p.equipment[s] || !p.equipment[s].itemId);
    targetSlot = emptySlot || 'bangle_l1';
  }

  if (targetSlot === 'bangle_main') {
    showToast('右一本命鐲已鎖定不可替換，可進行升階強化', 'error');
    return;
  }

  const oldEquip = p.equipment[targetSlot];
  p.equipment[targetSlot] = {
    itemId: entry.itemId,
    enhance: entry.enhance || 0,
    affix: entry.affix || null,
    dura: entry.dura ?? 100,
    maxDura: entry.maxDura ?? 100
  };
  p.bag.splice(bagIdx, 1);

  if (oldEquip && oldEquip.itemId) {
    p.bag.push({
      kind: 'equip',
      itemId: oldEquip.itemId,
      count: 1,
      enhance: oldEquip.enhance || 0,
      affix: oldEquip.affix || null,
      dura: oldEquip.dura ?? 100,
      maxDura: oldEquip.maxDura ?? 100
    });
  }

  autoSave();
  if (isOverBagCapacity(p)) {
    showToast('更換裝備後背包容量超出上限，請存入倉庫或捨棄多餘物品！', 'error');
  } else {
    showToast(`已穿戴「${item.name}」`);
  }
  render();
}

function unequipSlot(slotKey) {
  if (slotKey === 'bangle_main') {
    showToast('本命鐲鎖定不可卸下！', 'error');
    return;
  }
  const p = gameState.player;
  const inst = p.equipment[slotKey];
  if (!inst || !inst.itemId) return;

  p.bag.push({
    kind: 'equip',
    itemId: inst.itemId,
    count: 1,
    enhance: inst.enhance || 0,
    affix: inst.affix || null,
    dura: inst.dura ?? 100,
    maxDura: inst.maxDura ?? 100
  });
  p.equipment[slotKey] = { itemId: null, enhance: 0, affix: null, dura: 100, maxDura: 100 };

  autoSave();
  if (isOverBagCapacity(p)) {
    const msg = (gameState.runState || gameState.combatState)
      ? '卸下裝備導致容量超載！探索／副本中禁用倉庫，請先捨棄多餘物品。'
      : '卸下裝備導致容量超載！請在主畫面將多餘物品存入倉庫或捨棄。';
    showToast(msg, 'error');
  } else {
    showToast(`已卸下「${EQUIPMENTS[inst.itemId].name}」`);
  }
  render();
}

function upgradeMainBangle() {
  const p = gameState.player;
  const curTier = p.bangleTier || 1;
  if (curTier >= 10) {
    showToast('初行本命鐲已達 10 階圓滿！');
    return;
  }
  const goldCost = 100 * curTier;
  const stoneCost = curTier >= 4 ? Math.floor(curTier / 2) : 0;
  const shardCost = curTier <= 4 ? 2 : 0;

  const shardEntry = p.bag.find(it => it.kind === 'mat' && it.itemId === 'spirit_shard');
  const haveShards = shardEntry ? shardEntry.count : 0;

  if (p.gold < goldCost || p.spiritStone < stoneCost || haveShards < shardCost) {
    showToast(`升階需 ${goldCost} 金幣${stoneCost > 0 ? `、${stoneCost} 靈石` : ''}${shardCost > 0 ? `、${shardCost} 靈石碎屑` : ''}`, 'error');
    return;
  }

  p.gold -= goldCost;
  p.spiritStone -= stoneCost;
  if (shardCost > 0 && shardEntry) {
    shardEntry.count -= shardCost;
    if (shardEntry.count <= 0) {
      p.bag = p.bag.filter(it => it !== shardEntry);
    }
  }

  p.bangleTier = curTier + 1;
  const newStats = computeCharacterStats(p);
  p.spirit = Math.min(newStats.maxSpirit, p.spirit + 15);
  autoSave();
  showToast(`初行本命鐲升至 ${p.bangleTier} 階！`);
  render();
}

function enhanceEquip(slotKey) {
  const p = gameState.player;
  const inst = p.equipment[slotKey];
  if (!inst || !inst.itemId) return;
  const curEnh = inst.enhance || 0;
  if (curEnh >= 10) {
    showToast('此裝備已強化至 +10 上限');
    return;
  }
  const costGold = 45 + curEnh * 35;
  if (p.gold < costGold) {
    showToast(`強化需要 ${costGold} 金幣`, 'error');
    return;
  }
  p.gold -= costGold;
  const successRate = curEnh < 5 ? 1.0 : Math.max(0.45, 0.9 - (curEnh - 5) * 0.1);
  if (Math.random() <= successRate) {
    inst.enhance = curEnh + 1;
    autoSave();
    showToast(`強化成功！提升至 +${inst.enhance}`);
  } else {
    autoSave();
    showToast('強化未果（裝備完好無損）', 'error');
  }
  render();
}

function rerollAffix(slotKey) {
  const p = gameState.player;
  const inst = p.equipment[slotKey];
  if (!inst || !inst.itemId) return;
  const costGold = 60;
  if (p.gold < costGold) {
    showToast(`洗詞綴需要 ${costGold} 金幣`, 'error');
    return;
  }
  p.gold -= costGold;
  const pool = [
    { label: '混亂抗性 +8%', stat: 'confuseResist', val: 0.08 },
    { label: '奇遇機率 +6%', stat: 'eventBonusPct', val: 0.06 },
    { label: '掉寶手感 +6%', stat: 'lootBonusPct', val: 0.06 },
    { label: '極熱抗性 +10%', stat: 'heatResist', val: 0.10 },
    { label: '極寒抗性 +10%', stat: 'coldResist', val: 0.10 },
    { label: '全五行共鳴 +4%', stat: 'wuxingResonance', val: 0.04 },
    { label: '暴擊率 +4%', stat: 'critRate', val: 0.04 },
    { label: '穿透率 +6%', stat: 'penRate', val: 0.06 }
  ];
  inst.affix = pool[Math.floor(Math.random() * pool.length)];
  autoSave();
  showToast(`洗出副詞綴：${inst.affix.label}`);
  render();
}

function repairEquip(slotKey) {
  const p = gameState.player;
  const inst = p.equipment[slotKey];
  if (!inst || !inst.itemId) return;
  const cost = 20;
  if (p.gold < cost) {
    showToast(`修復需要 ${cost} 金幣`, 'error');
    return;
  }
  p.gold -= cost;
  inst.dura = inst.maxDura || 100;
  autoSave();
  showToast('裝備耐久已修復至滿值');
  render();
}

/**
 * =========================================================================
 * 百藝工坊（75 方子 + 10 靈石碎屑 + 50 金幣合 1 靈石）與交易行
 * =========================================================================
 */
function craftRecipe(recipeId) {
  const p = gameState.player;
  const rc = RECIPES.find(r => r.id === recipeId);
  if (!rc) return;

  // 自家門派免費直接可用；跨派需在交易行習得方子
  if (rc.sect !== p.sectId && !p.learnedRecipes.includes(rc.id)) {
    showToast('此為他派方子，請先於「交易行」購得方子', 'error');
    return;
  }

  if (p.gold < rc.goldCost) {
    showToast(`需要 ${rc.goldCost} 金幣`, 'error');
    return;
  }

  for (const [matId, needCnt] of Object.entries(rc.mats)) {
    const entry = p.bag.find(it => it.kind === 'mat' && it.itemId === matId);
    if (!entry || entry.count < needCnt) {
      showToast(`缺少素材「${MATERIALS[matId]?.name || matId}」×${needCnt}`, 'error');
      return;
    }
  }

  p.gold -= rc.goldCost;
  for (const [matId, needCnt] of Object.entries(rc.mats)) {
    const entry = p.bag.find(it => it.kind === 'mat' && it.itemId === matId);
    entry.count -= needCnt;
    if (entry.count <= 0) {
      p.bag = p.bag.filter(it => it !== entry);
    }
  }

  const stats = computeCharacterStats(p);
  let outCount = rc.count;
  if (rc.tier <= 2 && Math.random() < stats.craftDoublePct) {
    outCount += 1;
  }

  if (rc.outType === 'equipment') {
    const res = addBagItem({ kind: 'equip', itemId: rc.outId, count: 1, enhance: 0, affix: null, dura: 100, maxDura: 100 });
    grantExp(18 * rc.tier);
    autoSave();
    showToast(`打造完成「${rc.name}」${res.overflow ? '（背包已超額，請整理）' : ''}`);
  } else {
    const res = addBagItem({ kind: 'cons', itemId: rc.outId, count: outCount });
    grantExp(15 * rc.tier);
    autoSave();
    showToast(`煉製完成「${rc.name}」×${outCount}${res.overflow ? '（背包已超額，請整理）' : ''}`);
  }
  render();
}

function refineShardsToStone() {
  const p = gameState.player;
  const shardEntry = p.bag.find(it => it.kind === 'mat' && it.itemId === 'spirit_shard');
  if (!shardEntry || shardEntry.count < 10 || p.gold < 50) {
    showToast('聚靈合成需要 10 顆「靈石碎屑」＋ 50 金幣', 'error');
    return;
  }
  shardEntry.count -= 10;
  if (shardEntry.count <= 0) {
    p.bag = p.bag.filter(it => it !== shardEntry);
  }
  p.gold -= 50;
  p.spiritStone += 1;
  autoSave();
  showToast('聚靈成功！獲得 1 顆靈石');
  render();
}

function buyMarketRecipe(recipeId) {
  const p = gameState.player;
  const rc = RECIPES.find(r => r.id === recipeId);
  if (!rc) return;
  if (p.learnedRecipes.includes(rc.id)) {
    showToast('已擁有此方子');
    return;
  }
  const stats = computeCharacterStats(p);
  const disc = Math.min(0.15, stats.shopDiscountPct);
  const cost = Math.round((120 + rc.tier * 130) * (1 - disc));
  if (p.gold < cost) {
    showToast(`購買方子需要 ${cost} 金幣`, 'error');
    return;
  }
  p.gold -= cost;
  p.learnedRecipes.push(rc.id);
  autoSave();
  showToast(`已購得跨派方子「${rc.name}」`);
  render();
}

function buyMarketConsumable(consId) {
  const p = gameState.player;
  const item = CONSUMABLES[consId];
  if (!item) return;
  const stats = computeCharacterStats(p);
  const disc = Math.min(0.15, stats.shopDiscountPct);
  const cost = Math.max(10, Math.round(item.price * (1 - disc)));
  if (p.gold < cost) {
    showToast(`需要 ${cost} 金幣`, 'error');
    return;
  }
  p.gold -= cost;
  const res = addBagItem({ kind: 'cons', itemId: consId, count: 1 });
  autoSave();
  showToast(`購入「${item.name}」×1${res.overflow ? '（背包已超額）' : ''}`);
  render();
}

function exchangeGoldForStone() {
  const p = gameState.player;
  if (p.marketStoneBoughtToday >= 8) {
    showToast('今日金幣兌換靈石額度已達上限（8 顆）', 'error');
    return;
  }
  const rate = 250;
  if (p.gold < rate) {
    showToast(`兌換 1 顆靈石需要 ${rate} 金幣`, 'error');
    return;
  }
  p.gold -= rate;
  p.spiritStone += 1;
  p.marketStoneBoughtToday += 1;
  autoSave();
  showToast('兌換成功！獲得 1 顆靈石');
  render();
}

function sellBagItem(idx) {
  const p = gameState.player;
  const item = p.bag[idx];
  if (!item) return;
  let unitPrice = 15;
  if (item.kind === 'mat') unitPrice = Math.max(5, Math.round((MATERIALS[item.itemId]?.price || 15) * 0.6));
  else if (item.kind === 'cons') unitPrice = Math.max(10, Math.round((CONSUMABLES[item.itemId]?.price || 30) * 0.55));
  else if (item.kind === 'equip') unitPrice = Math.max(25, Math.round((EQUIPMENTS[item.itemId]?.price || 60) * 0.55));

  const totalGold = unitPrice * (item.count || 1);
  p.bag.splice(idx, 1);
  p.gold += totalGold;
  autoSave();
  showToast(`出售獲得 ${totalGold} 金幣`);
  render();
}

/**
 * =========================================================================
 * 世界地圖探索（每日單圖 3 次、全天 10 次、22 事件）與秘境副本（每日 7 場）
 * =========================================================================
 */
function doMapExplore(mapId) {
  const p = gameState.player;
  const map = MAPS.find(m => m.id === mapId);
  if (!map) return;

  if (gameState.runState || gameState.combatState) {
    showToast('請先完成當前秘境或戰鬥', 'error');
    return;
  }

  if (p.dailyExploreTotal >= 10) {
    showToast('今日全天探索次數已達上限（10 / 10 次）', 'error');
    return;
  }
  const mapCnt = p.dailyExploreByMap[mapId] || 0;
  if (mapCnt >= 3) {
    showToast(`「${map.name}」今日探索次數已達上限（3 / 3 次）`, 'error');
    return;
  }

  const stats = computeCharacterStats(p);
  const spiritCost = Math.max(2, Math.round(6 * (1 - stats.exploreCostRedPct)));
  if (p.spirit < spiritCost) {
    showToast(`探索需要 ${spiritCost} 點靈氣，請先調息或恢復靈氣`, 'error');
    return;
  }

  p.spirit -= spiritCost;
  p.dailyExploreTotal += 1;
  p.dailyExploreByMap[mapId] = mapCnt + 1;
  p.currentMapId = mapId;

  // 採集 1 份地圖素材
  const dropMatId = map.exploreMats[Math.floor(Math.random() * map.exploreMats.length)];
  const matCount = 1 + (Math.random() < stats.lootBonusPct ? 1 : 0);
  const res = addBagItem({ kind: 'mat', itemId: dropMatId, count: matCount });
  const gainedExp = grantExp(16 + map.tier * 8);

  // 72% 機率觸發 22 種非戰鬥事件之一，其餘直接遭遇小怪戰鬥
  if (Math.random() < 0.72) {
    const ev = EXPLORE_EVENTS[Math.floor(Math.random() * EXPLORE_EVENTS.length)];
    gameState.eventModal = {
      mapId,
      event: ev,
      baseMsg: `採集獲得「${MATERIALS[dropMatId].name}」×${matCount}，修為 +${gainedExp}`
    };
    autoSave();
    render();
  } else {
    autoSave();
    showToast(`採集「${MATERIALS[dropMatId].name}」×${matCount}，途中遭遇妖靈！`);
    startMobEncounter(map, null, false);
  }
}

function resolveEventChoice(choiceIdx) {
  const modal = gameState.eventModal;
  if (!modal) return;
  const ev = modal.event;
  const ch = ev.choices[choiceIdx];
  if (!ch) return;

  const p = gameState.player;
  const stats = computeCharacterStats(p);
  const eff = ch.effect || {};
  const notes = [];

  if (eff.goldCost) {
    if (p.gold < eff.goldCost) {
      showToast(`金幣不足（需 ${eff.goldCost} 金幣）`, 'error');
      return;
    }
    p.gold -= eff.goldCost;
  }

  if (eff.hp) {
    const healed = Math.round(eff.hp * (1 + stats.healBonusPct));
    p.hp = Math.min(stats.maxHp, p.hp + healed);
    notes.push(`回血 +${healed}`);
  }
  if (eff.spirit) {
    p.spirit = Math.min(stats.maxSpirit, p.spirit + eff.spirit);
    notes.push(`回靈 +${eff.spirit}`);
  }
  if (eff.gold) {
    const g = Math.round(eff.gold * (1 + stats.goldGainPct));
    p.gold += g;
    notes.push(`金幣 +${g}`);
  }
  if (eff.exp) {
    const e = grantExp(eff.exp);
    notes.push(`修為 +${e}`);
  }
  if (eff.mat) {
    addBagItem({ kind: 'mat', itemId: eff.mat, count: eff.count || 1 });
    notes.push(`獲得 ${MATERIALS[eff.mat].name} ×${eff.count || 1}`);
  }
  if (eff.stoneChance && Math.random() < 0.35 + stats.eventBonusPct) {
    p.spiritStone += 1;
    notes.push('機緣獲得靈石 ×1');
  }

  // 風險選項判定
  if (eff.riskMat) {
    if (Math.random() < 0.65 + stats.eventBonusPct * 0.5) {
      addBagItem({ kind: 'mat', itemId: eff.riskMat, count: 1 });
      notes.push(`運氣不錯！獲得 ${MATERIALS[eff.riskMat].name} ×1`);
    } else {
      const loss = Math.max(3, Math.round((eff.riskHpLoss || 12) * (1 - stats.dmgReducePct)));
      p.hp = Math.max(1, p.hp - loss);
      notes.push(`觸發小波動，損失 ${loss} 氣血`);
    }
  }
  if (eff.riskGold) {
    if (Math.random() < 0.65 + stats.eventBonusPct * 0.5) {
      const g = Math.round(eff.riskGold * (1 + stats.goldGainPct));
      p.gold += g;
      notes.push(`收穫 ${g} 金幣`);
    } else {
      const loss = Math.max(3, Math.round((eff.riskHpLoss || 14) * (1 - stats.dmgReducePct)));
      p.hp = Math.max(1, p.hp - loss);
      notes.push(`遭遇小干擾，損失 ${loss} 氣血`);
    }
  }
  if (eff.riskExp) {
    const e = grantExp(eff.riskExp);
    notes.push(`領悟修為 +${e}`);
    if (Math.random() < 0.35) {
      const loss = eff.riskHpLoss || 15;
      p.hp = Math.max(1, p.hp - loss);
      notes.push(`寒暑淬體消耗 ${loss} 氣血`);
    }
  }
  if (eff.riskSpirit) {
    p.spirit = Math.min(stats.maxSpirit, p.spirit + eff.riskSpirit);
    notes.push(`引導靈氣 +${eff.riskSpirit}`);
  }

  gameState.eventModal = null;
  autoSave();
  showToast(`【${ev.name}】${notes.join('、') || '平安無事'}`);
  render();
}

function isDungeonUnlocked(dg) {
  const p = gameState.player;
  if (dg.initialOpen || p.unlockedDungeons.includes(dg.id)) return true;
  const realmOk = p.realmIdx >= (dg.reqRealm || 0);
  const secretOk = !dg.reqSecret || p.clearedDungeons.includes(dg.reqSecret);
  return realmOk && secretOk;
}

function enterDungeon(mapId, dgId) {
  const p = gameState.player;
  const map = MAPS.find(m => m.id === mapId);
  const dg = map?.dungeons.find(d => d.id === dgId);
  if (!map || !dg) return;

  if (gameState.runState || gameState.combatState) {
    showToast('已在秘境或戰鬥中', 'error');
    return;
  }

  if (!isDungeonUnlocked(dg)) {
    showToast('尚未滿足此秘境的解鎖條件', 'error');
    return;
  }

  if (p.dailyDungeonCount >= 7) {
    showToast('今日副本挑戰次數已達上限（7 / 7 場，含連刷）', 'error');
    return;
  }

  p.dailyDungeonCount += 1;
  p.currentMapId = mapId;
  const isRepeat = p.clearedDungeons.includes(dg.id);

  gameState.runState = {
    mode: 'dungeon',
    mapId,
    dungeonId: dg.id,
    step: 1,
    maxSteps: dg.steps || 7,
    consUsed: 0,
    isRepeat,
    logs: [`踏入秘境「${map.name}・${dg.name}」（今日副本 ${p.dailyDungeonCount}/7，本趟消耗品上限 2 次）`]
  };

  autoSave();
  render();
}

function advanceDungeonStep() {
  const run = gameState.runState;
  if (!run || gameState.combatState) return;
  const map = MAPS.find(m => m.id === run.mapId);
  const dg = map?.dungeons.find(d => d.id === run.dungeonId);
  if (!map || !dg) return;

  const p = gameState.player;
  const stats = computeCharacterStats(p);

  // 最終一步迎戰 BOSS
  if (run.step >= run.maxSteps) {
    run.logs.push(`抵達秘境深處，遭遇鎮守 BOSS「${dg.boss.name}」！`);
    startMobEncounter(map, dg.boss, true);
    return;
  }

  // 中段步數遇精英，其餘步數遇小怪或採集
  const isEliteStep = run.step === Math.max(2, run.maxSteps - 2);
  if (isEliteStep) {
    run.logs.push(`第 ${run.step}/${run.maxSteps} 步：精英守關「${dg.elite.name}」現身！`);
    startMobEncounter(map, dg.elite, false);
    return;
  }

  if (Math.random() < 0.65) {
    run.logs.push(`第 ${run.step}/${run.maxSteps} 步：遭遇「${dg.mob.name}」！`);
    startMobEncounter(map, dg.mob, false);
  } else {
    const matId = dg.mob.matDrop || map.exploreMats[0];
    addBagItem({ kind: 'mat', itemId: matId, count: 1 });
    const expG = grantExp(15 * dg.tier);
    run.step += 1;
    run.logs.push(`第 ${run.step - 1} 步：尋得素材「${MATERIALS[matId].name}」×1，修為 +${expG}。`);
    if (stats.hpRegen > 0) {
      p.hp = Math.min(stats.maxHp, p.hp + stats.hpRegen);
    }
    autoSave();
    render();
  }
}

/**
 * =========================================================================
 * 介面渲染 (UI Render)
 * =========================================================================
 */
function renderWuxingBadge(wx) {
  const map = {
    wood: 'wuxing-badge-wood',
    fire: 'wuxing-badge-fire',
    earth: 'wuxing-badge-earth',
    metal: 'wuxing-badge-metal',
    water: 'wuxing-badge-water'
  };
  const cls = map[wx] || 'border-amber-500/30 tone-gold bg-amber-500/15';
  return `<span class="text-xs px-2 py-0.5 rounded border font-ui ${cls}">${WUXING_NAMES[wx] || '無相'}</span>`;
}

function renderTopBar() {
  const p = gameState.player;
  const stats = computeCharacterStats(p);
  const realm = REALMS[p.realmIdx] || REALMS[0];
  const subRealm = SUB_REALMS[p.subRealmIdx] || '初期';
  const sect = SECTS[p.sectId] || SECTS.wood;
  const race = RACES.find(r => r.id === p.raceId) || RACES[0];
  const expNeed = getExpNeeded(p);
  const overCap = isOverBagCapacity(p);

  return `
    <header class="sticky top-0 z-30 ink-panel border-b border-amber-500/35 px-3 py-2.5 sm:px-5">
      <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2 sm:gap-3">
          <div class="flex items-center gap-2">
            ${portrait(p)}
            <span class="w-8 h-8 rounded-full flex items-center justify-center border border-amber-400/60 bg-amber-500/15 tone-gold font-bold text-sm">
              ${WUXING_NAMES[sect.wuxing]}
            </span>
            <div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="font-bold tone-gold text-base">${p.name}</span>
                <span class="text-xs tone-soft font-ui">(${p.gender}・${race.name}・${sect.name})</span>
                <span class="text-xs px-2 py-0.5 rounded bg-amber-500/20 tone-gold border border-amber-400/40 font-ui">
                  ${realm.name}・${subRealm}
                </span>
              </div>
              <div class="flex flex-wrap items-center gap-3 mt-1 text-xs font-ui">
                <span class="tone-red">氣血 ${p.hp}/${stats.maxHp}</span>
                <span class="tone-water">靈氣 ${p.spirit}/${stats.maxSpirit}</span>
                <span class="tone-jade">修為 ${p.exp}/${expNeed}</span>
                <span class="${overCap ? 'tone-red font-bold' : 'tone-soft'}">
                  行囊 ${p.bag.length}/${stats.totalBagCap}${overCap ? ' (超額!)' : ''}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2 text-xs font-ui">
          <span class="px-2.5 py-1 rounded ink-surface bg-stone-900/90 border border-amber-500/30 tone-gold">
            金幣 ${p.gold}
          </span>
          <span class="px-2.5 py-1 rounded ink-surface bg-stone-900/90 border border-sky-500/30 tone-water">
            靈石 ${p.spiritStone}
          </span>
          <span class="px-2.5 py-1 rounded ink-surface bg-stone-900/90 border border-emerald-500/30 tone-jade">
            探索 ${p.dailyExploreTotal}/10
          </span>
          <span class="px-2.5 py-1 rounded ink-surface bg-stone-900/90 border border-purple-500/30 tone-violet">
            副本 ${p.dailyDungeonCount}/7
          </span>
          <button id="btnToggleWarehouse" class="ink-btn px-2.5 py-1 text-xs ${gameState.warehouseOpen ? 'border-amber-300 tone-gold' : ''}">
            倉庫${(gameState.runState || gameState.combatState) ? ' (禁用)' : ''}
          </button>
          <button id="btnOpenSlots" class="ink-btn px-2.5 py-1 text-xs">存檔</button>
          <button id="btnOpenImport" class="ink-btn px-2.5 py-1 text-xs">存檔碼</button>
        </div>
      </div>
    </header>
  `;
}

function renderCreationScreen() {
  const cr = gameState.creation;
  return `
    <main class="creation-screen flex-1 max-w-5xl w-full mx-auto px-4 py-6 space-y-6">
      <div class="text-center space-y-2">
        <p class="text-xs tracking-[0.35em] tone-gold uppercase font-ui">WUXING IMMORTAL CHRONICLE</p>
        <h1 class="text-3xl sm:text-4xl font-black tone-gold tracking-wider">五行修仙：入夢初行</h1>
        <p class="text-sm tone-soft">擇命格、定種族、入五行門派，攜初行本命鐲踏入水墨仙途</p>
      </div>

      <div class="ink-panel p-5 space-y-5">
        <h2 class="text-lg font-bold tone-gold border-b border-amber-500/25 pb-2">壹、 姓名與性別</h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="sm:col-span-2 flex gap-2">
            <input id="inpCharName" type="text" maxlength="12" value="${cr.name}" placeholder="輸入道號或本名（可留白由系統生成）"
              class="flex-1 ink-surface bg-stone-950/80 border border-amber-500/35 rounded-lg px-3 py-2 text-sm tone-ink focus:outline-none focus:border-amber-300" />
            <button id="btnRandomName" class="ink-btn px-3 py-2 text-xs whitespace-nowrap">隨機道號</button>
          </div>
          <div class="flex gap-2">
            <button data-gender="男" class="btn-gender flex-1 py-2 rounded-lg border text-sm ${cr.gender === '男' ? 'tab-active' : 'ink-btn'}">男修</button>
            <button data-gender="女" class="btn-gender flex-1 py-2 rounded-lg border text-sm ${cr.gender === '女' ? 'tab-active' : 'ink-btn'}">女修</button>
          </div>
        </div>
      </div>

      <div class="ink-panel p-5 space-y-4">
        <div class="flex items-center justify-between flex-wrap gap-2 border-b border-amber-500/25 pb-2">
          <h2 class="text-lg font-bold tone-gold">貳、 開局天賦（抽 5 選 2・剩餘刷新 ${cr.rerollsLeft} 次）</h2>
          <button id="btnRerollTalents" class="ink-btn px-3 py-1.5 text-xs" ${cr.rerollsLeft <= 0 ? 'disabled' : ''}>
            刷新天賦（剩 ${cr.rerollsLeft} 次）
          </button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          ${cr.talentPool.map(t => {
            const picked = cr.selectedTalents.includes(t.id);
            return `
              <button aria-pressed="${picked}" data-talent="${t.id}" class="btn-talent text-left p-3 rounded-lg border transition ${
                picked
                  ? 'border-amber-300 bg-amber-500/20 shadow-md'
                  : 'border-stone-700/80 ink-surface bg-stone-900/70'
              }">
                <div class="flex items-center justify-between mb-1">
                  <span class="text-[11px] px-1.5 py-0.5 rounded ink-surface bg-stone-800 tone-gold font-ui">${t.cat}</span>
                  <span class="text-xs font-bold talent-action">${picked ? '已選' : '選取'}</span>
                </div>
                <div class="font-bold text-sm talent-name mb-1">${t.name}</div>
                <p class="text-xs talent-desc leading-relaxed">${t.desc}</p>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="ink-panel p-5 space-y-4">
        <h2 class="text-lg font-bold tone-gold border-b border-amber-500/25 pb-2">參、 種族與靈脈根骨（12 種族分支）</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${RACES.map(r => {
            const active = cr.raceId === r.id;
            return `
              <button data-race="${r.id}" class="btn-race text-left p-3 rounded-lg border transition ${
                active ? 'tab-active' : 'ink-card'
              }">
                ${portrait({raceId:r.id,gender:cr.gender})}
                <div class="flex items-center justify-between mb-1">
                  <span class="font-bold text-sm tone-ink">${r.name}</span>
                  ${renderWuxingBadge(r.wuxing)}
                </div>
                <p class="text-xs tone-soft leading-relaxed">${r.desc}</p>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="ink-panel p-5 space-y-4">
        <h2 class="text-lg font-bold tone-gold border-b border-amber-500/25 pb-2">肆、 五行五大門派（贈送初行本命鐲與入夢初行 7 件套）</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          ${Object.values(SECTS).map(s => {
            const active = cr.sectId === s.id;
            return `
              <button data-sect="${s.id}" class="btn-sect text-left p-3.5 rounded-lg border transition ${
                active ? 'tab-active' : 'ink-card'
              }">
                ${bangle(s.wuxing)}
                <div class="flex items-center justify-between mb-1">
                  <span class="font-bold text-base tone-gold">${s.name}</span>
                  ${renderWuxingBadge(s.wuxing)}
                </div>
                <div class="text-xs tone-gold mb-1 font-ui">專精：${s.specialty}</div>
                <p class="text-xs tone-soft leading-relaxed">${s.desc}</p>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button id="btnCreateLoadAuto" class="ink-btn px-4 py-2.5 text-sm">讀取自動存檔</button>
        <button id="btnStartJourney" class="gold-btn px-7 py-3 text-base" ${cr.selectedTalents.length !== 2 ? 'disabled' : ''}>
          踏入仙途（已選 ${cr.selectedTalents.length}/2 天賦）
        </button>
      </div>
    </main>
  `;
}

function renderWarehousePanel() {
  if (!gameState.warehouseOpen) return '';
  const p = gameState.player;
  const stats = computeCharacterStats(p);
  const disabled = Boolean(gameState.runState || gameState.combatState);

  return `
    <section class="ink-panel p-4 mb-4 border-amber-400/50">
      <div class="flex items-center justify-between flex-wrap gap-2 border-b border-amber-500/25 pb-2 mb-3">
        <div>
          <h3 class="font-bold tone-gold text-base">主畫面倉庫（行囊 ${p.bag.length}/${stats.totalBagCap}・倉庫 ${p.warehouse.length} 組）</h3>
          <p class="text-xs tone-soft">
            ${disabled ? '⚠️ 目前正在探索或副本戰鬥中，倉庫已禁用，僅可捨棄多餘物品或返回主畫面。' : '主畫面可用：可將超額行囊物品存入倉庫，或取出物資。'}
          </p>
        </div>
        <button id="btnCloseWarehouse" class="ink-btn px-3 py-1 text-xs">收起倉庫</button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="ink-surface bg-stone-950/70 p-3 rounded-lg border border-stone-800">
          <div class="text-xs font-bold tone-gold mb-2">隨身行囊（超額需存入倉庫或捨棄）</div>
          <div class="space-y-1.5 max-h-52 overflow-y-auto pr-1">
            ${p.bag.length === 0 ? '<div class="text-xs tone-soft">行囊空空如也</div>' : p.bag.map((it, idx) => {
              const name = it.kind === 'mat' ? MATERIALS[it.itemId]?.name : it.kind === 'cons' ? CONSUMABLES[it.itemId]?.name : EQUIPMENTS[it.itemId]?.name;
              return `
                <div class="flex items-center justify-between text-xs ink-surface bg-stone-900/90 px-2.5 py-1.5 rounded border border-stone-800">
                  <span class="tone-ink">${name || it.itemId} <span class="tone-gold font-ui">×${it.count || 1}</span></span>
                  <div class="flex gap-1.5 font-ui">
                    <button data-bag-to-wh="${idx}" class="btn-bag-to-wh px-2 py-0.5 rounded bg-amber-500/20 tone-gold border border-amber-500/40" ${disabled ? 'disabled' : ''}>入庫</button>
                    <button data-discard-bag="${idx}" class="btn-discard-bag px-2 py-0.5 rounded ink-surface bg-rose-950/60 tone-red border border-rose-700/50">捨棄</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="ink-surface bg-stone-950/70 p-3 rounded-lg border border-stone-800">
          <div class="text-xs font-bold tone-water mb-2">主畫面倉庫</div>
          <div class="space-y-1.5 max-h-52 overflow-y-auto pr-1">
            ${p.warehouse.length === 0 ? '<div class="text-xs tone-soft">倉庫尚無物品</div>' : p.warehouse.map((it, idx) => {
              const name = it.kind === 'mat' ? MATERIALS[it.itemId]?.name : it.kind === 'cons' ? CONSUMABLES[it.itemId]?.name : EQUIPMENTS[it.itemId]?.name;
              return `
                <div class="flex items-center justify-between text-xs ink-surface bg-stone-900/90 px-2.5 py-1.5 rounded border border-stone-800">
                  <span class="tone-ink">${name || it.itemId} <span class="tone-water font-ui">×${it.count || 1}</span></span>
                  <button data-wh-to-bag="${idx}" class="btn-wh-to-bag px-2 py-0.5 rounded bg-sky-500/20 tone-water border border-sky-500/40 font-ui" ${disabled ? 'disabled' : ''}>取出</button>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderMapTab() {
  const p = gameState.player;
  const curMap = MAPS.find(m => m.id === p.currentMapId) || MAPS[0];

  return `
    <div class="space-y-5">
      ${gameState.runState ? (() => {
        const rMap = MAPS.find(m => m.id === gameState.runState.mapId);
        const rDg = rMap?.dungeons.find(d => d.id === gameState.runState.dungeonId);
        return `
          <div class="ink-panel p-4 border-amber-400/60 run-panel space-y-3">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div>
                ${dungeonSeal(rDg?.id,rMap?.id)}
                <span class="text-xs px-2 py-0.5 rounded bg-amber-500/25 tone-gold font-ui">秘境探索中</span>
                <h3 class="text-lg font-bold tone-gold mt-1">${rMap?.name}・${rDg?.name}（第 ${gameState.runState.step}/${gameState.runState.maxSteps} 步）</h3>
                <p class="text-xs tone-soft font-ui">本趟消耗品已用 ${gameState.runState.consUsed}/2 次・${gameState.runState.isRepeat ? '重複挑戰' : '首次通關挑戰'}</p>
              </div>
              <button id="btnAdvanceStep" class="gold-btn px-4 py-2 text-sm">
                ${gameState.runState.step >= gameState.runState.maxSteps ? '迎戰秘境 BOSS' : '向前推進一步'}
              </button>
            </div>
            <div class="ink-surface bg-stone-950/75 rounded-lg p-2.5 text-xs tone-soft space-y-1 max-h-32 overflow-y-auto font-ui">
              ${gameState.runState.logs.slice(-6).map(l => `<div>• ${l}</div>`).join('')}
            </div>
          </div>
        `;
      })() : ''}

      <div class="ink-panel p-4 space-y-3">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h2 class="text-lg font-bold tone-gold">二十一張地形輿圖（每日單圖上限 3 次・全天上限 10 次）</h2>
            <p class="text-xs tone-soft">五行剋制：金剋木、木剋土、土剋水、水剋火、火剋金｜相生共鳴：金生水、水生木、木生火、火生土、土生金</p>
          </div>
          <span class="text-xs font-ui tone-jade">今日探索 ${p.dailyExploreTotal}/10 ・ 副本 ${p.dailyDungeonCount}/7</span>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 max-h-[26rem] overflow-y-auto pr-1">
          ${MAPS.map(m => {
            const used = p.dailyExploreByMap[m.id] || 0;
            const sel = m.id === curMap.id;
            return `
              <button data-select-map="${m.id}" class="btn-select-map text-left p-2.5 rounded-lg border transition ${
                sel ? 'tab-active' : 'ink-card'
              }">
                ${artwork(ART.landscapes[m.id],'map-tile')}
                <div class="flex items-center justify-between gap-1">
                  <span class="font-bold text-xs sm:text-sm tone-ink truncate">${m.name}</span>
                  ${renderWuxingBadge(m.wuxing)}
                </div>
                <div class="flex items-center justify-between mt-1.5 text-[11px] font-ui tone-soft">
                  <span>${m.category}・${m.tier}階</span>
                  <span class="${used >= 3 ? 'tone-red' : 'tone-jade'}">今日 ${used}/3</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="ink-panel p-5 space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-3 border-b border-amber-500/20 pb-3">
          <div>
            <div class="flex items-center gap-2">
              <h3 class="text-xl font-bold tone-gold">${curMap.name}</h3>
              ${renderWuxingBadge(curMap.wuxing)}
              <span class="text-xs tone-soft font-ui">${curMap.category}・${curMap.tier}階</span>
            </div>
            <p class="text-xs tone-soft mt-1">${curMap.desc}</p>
            <div class="text-xs tone-soft mt-1 font-ui">
              可採集素材：${curMap.exploreMats.map(id => MATERIALS[id]?.name).join('、')}
            </div>
          </div>
          <button id="btnExploreCurMap" class="gold-btn px-4 py-2 text-sm"
            ${(p.dailyExploreTotal >= 10 || (p.dailyExploreByMap[curMap.id] || 0) >= 3 || gameState.runState || gameState.combatState) ? 'disabled' : ''}>
            探索此地（今日 ${(p.dailyExploreByMap[curMap.id] || 0)}/3）
          </button>
        </div>

        <div class="space-y-3">
          <h4 class="font-bold tone-gold text-sm">地圖秘境副本（每日全副本上限 7 場・含連刷）</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${curMap.dungeons.map(dg => {
              const unlocked = isDungeonUnlocked(dg);
              const cleared = p.clearedDungeons.includes(dg.id);
              const eqDrop = EQUIPMENTS[dg.firstClear?.equip];
              return `
                <div class="ink-card p-3.5 space-y-2 ${unlocked ? '' : 'is-locked'}">
                  <div class="flex items-center justify-between gap-2">
                    ${dungeonSeal(dg.id,curMap.id)}
                    <span class="font-bold tone-gold text-sm">${dg.name}</span>
                    <span class="text-xs px-2 py-0.5 rounded font-ui ${
                      cleared ? 'ink-surface bg-emerald-950/80 tone-jade border border-emerald-500/40'
                      : unlocked ? 'bg-amber-500/20 tone-gold border border-amber-500/40'
                      : 'ink-surface bg-stone-800 tone-soft'
                    }">
                      ${cleared ? '已通關' : unlocked ? '可挑戰' : '未解鎖'}
                    </span>
                  </div>
                  <p class="text-xs tone-soft font-ui">機制：${dg.mech}</p>
                  <p class="text-xs tone-soft font-ui">
                    首領：${dg.boss.name}（HP ${dg.boss.hp} / 攻 ${dg.boss.atk} / 防 ${dg.boss.def}）
                  </p>
                  <p class="text-xs tone-gold font-ui">
                    首通禮包：金幣 ${dg.firstClear.gold}、靈石 ${dg.firstClear.stone}、修為 ${dg.firstClear.exp}${eqDrop ? `、${eqDrop.name}` : ''}
                  </p>
                  ${!unlocked ? `
                    <p class="text-xs tone-red font-ui">
                      解鎖條件：需達「${REALMS[dg.reqRealm || 0].name}」${dg.reqSecret ? `並通關前置秘境` : ''}
                    </p>
                  ` : `
                    <button data-enter-dg="${dg.id}" class="btn-enter-dg gold-btn w-full py-1.5 text-xs mt-1"
                      ${(p.dailyDungeonCount >= 7 || gameState.runState || gameState.combatState) ? 'disabled' : ''}>
                      ${cleared ? '再次挑戰／連刷秘境' : '踏入秘境挑戰'}（${p.dailyDungeonCount}/7）
                    </button>
                  `}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderCombatTab() {
  const p = gameState.player;
  const stats = computeCharacterStats(p);
  const c = gameState.combatState;

  if (!c) {
    return `
      <div class="ink-panel p-8 text-center space-y-3">
        <h2 class="text-xl font-bold tone-gold">目前無進行中的戰鬥</h2>
        <p class="text-sm tone-soft">前往「入夢地圖／秘境」探索或挑戰秘境，即可進入回合制對決。</p>
        <button id="btnGoMapFromCombat" class="gold-btn px-5 py-2 text-sm">前往地圖與秘境</button>
      </div>
    `;
  }

  const sect = SECTS[p.sectId];
  const pWx = sect.wuxing;
  const matchup = getMatchupMultiplier(pWx, c.enemy.wuxing, stats);
  const hpPct = Math.max(0, Math.min(100, Math.round((c.enemy.hp / c.enemy.maxHp) * 100)));
  const pHpPct = Math.max(0, Math.min(100, Math.round((p.hp / stats.maxHp) * 100)));
  const pSpPct = Math.max(0, Math.min(100, Math.round((p.spirit / stats.maxSpirit) * 100)));

  const consInBag = p.bag.filter(it => it.kind === 'cons' && it.count > 0);
  const runConsLeft = gameState.runState ? Math.max(0, 2 - gameState.runState.consUsed) : 2;

  return `
    <div class="space-y-4">
      ${battleScene(c,p)}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- 敵方狀態 -->
        <div data-fighter="enemy" class="ink-panel p-4 space-y-2 border-rose-500/35">
          <div class="flex items-center justify-between">
            <span class="font-bold text-lg tone-red">${c.enemy.name}</span>
            ${renderWuxingBadge(c.enemy.wuxing)}
          </div>
          <div class="text-xs tone-soft font-ui">
            攻 ${c.enemy.atk} ・ 防 ${c.enemy.def} ${c.enemy.shield > 0 ? `・ 護盾 ${c.enemy.shield}` : ''} ${c.enemy.burnTurns > 0 ? `・ 灼燒 ${c.enemy.burnDmg}/回` : ''}
          </div>
          <div class="combat-hp">
            <div class="combat-hp-fill" style="width:${hpPct}%"></div>
          </div>
          <div class="text-xs tone-red font-ui">氣血 ${c.enemy.hp} / ${c.enemy.maxHp}（第 ${c.turn} 回合）</div>
        </div>

        <!-- 我方狀態 -->
        <div data-fighter="player" class="ink-panel p-4 space-y-2 border-amber-500/40">
          <div class="flex items-center justify-between">
            <span class="font-bold text-lg tone-gold">${p.name}</span>
            <span class="text-xs tone-gold font-ui">${matchup.label}（共鳴 +${Math.round(stats.wuxingResonance * 100)}%）</span>
          </div>
          <div class="text-xs tone-soft font-ui">
            攻 ${stats.atk} ・ 防 ${stats.def} ・ 身法 ${stats.agi} ${c.playerShield > 0 ? `・ 護盾 ${c.playerShield}` : ''}
          </div>
          <div class="space-y-1">
            <div class="combat-hp">
              <div class="combat-hp-fill" style="width:${pHpPct}%"></div>
            </div>
            <div class="w-full h-2 bg-stone-900 rounded-full overflow-hidden border border-stone-700">
              <div class="h-full bg-sky-400 transition-all" style="width:${pSpPct}%"></div>
            </div>
          </div>
          <div class="flex justify-between text-xs font-ui">
            <span class="tone-jade">氣血 ${p.hp}/${stats.maxHp}</span>
            <span class="tone-water">靈氣 ${p.spirit}/${stats.maxSpirit}</span>
          </div>
        </div>
      </div>

      <!-- 5 選 1 行動區 -->
      <div class="ink-panel p-4 space-y-4">
        <div class="battle-menu">
          <button id="btnActBasic" class="gold-btn px-4 py-2 text-sm">1. 普攻（不耗靈）</button>
          <button id="btnActDefend" class="ink-btn px-4 py-2 text-sm">4. 防禦／調息（減傷＋回氣）</button>
          <button id="btnActFlee" class="ink-btn px-4 py-2 text-sm tone-gold">逃跑</button>
        </div>

        <div>
          <div class="text-xs font-bold tone-gold mb-2 font-ui">2. 門派上場技能（已備戰 ${p.equippedSkills.length} 招）</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            ${p.equippedSkills.map(skId => {
              const sk = sect.skills.find(s => s.id === skId);
              if (!sk) return '';
              const cd = c.skillCooldowns[sk.id] || 0;
              const cost = Math.max(1, Math.round(sk.cost * (1 - stats.spiritCostRedPct)));
              const canUse = cd === 0 && p.spirit >= cost;
              return `
                <button data-use-skill="${sk.id}" class="btn-use-skill ink-card p-3 text-left" ${canUse ? '' : 'disabled'}>
                  <div class="flex items-center justify-between">
                    <span class="font-bold text-sm tone-gold">${sk.name}</span>
                    ${renderWuxingBadge(sk.wuxing)}
                  </div>
                  <div class="text-xs tone-water mt-1 font-ui">
                    耗靈 ${cost} ・ 冷卻 ${sk.cd}回 ${cd > 0 ? `(剩 ${cd}回)` : ''}
                  </div>
                  <p class="text-xs tone-soft mt-1">${sk.desc}</p>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div>
          <div class="text-xs font-bold tone-water mb-2 font-ui">
            5. 使用消耗品（丹藥／符籙／陣法・本趟剩餘 ${runConsLeft}/2 次）
          </div>
          <div class="flex flex-wrap gap-2">
            ${consInBag.length === 0 ? '<span class="text-xs tone-soft">行囊中無可用消耗品</span>' : consInBag.map(it => {
              const item = CONSUMABLES[it.itemId];
              if (!item) return '';
              const cd = c.consCooldowns[it.itemId] || 0;
              const disabled = cd > 0 || (gameState.runState && gameState.runState.consUsed >= 2) || p.spirit < (item.spiritCost || 0);
              return `
                <button data-use-cons="${it.itemId}" class="btn-use-cons ink-btn px-3 py-2 text-xs text-left" ${disabled ? 'disabled' : ''}>
                  <div class="font-bold tone-gold">${item.name} ×${it.count}</div>
                  <div class="text-[11px] tone-soft font-ui">耗靈 ${item.spiritCost || 0}・冷卻 ${item.cd}回${cd > 0 ? `(剩${cd})` : ''}</div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>

      <div class="ink-panel p-4">
        <div class="text-xs font-bold tone-gold mb-2 font-ui">戰況卷軸</div>
        <div class="space-y-1 text-xs tone-soft max-h-44 overflow-y-auto font-ui">
          ${c.logs.slice().reverse().map(line => `<div class="py-0.5 border-b border-stone-800/60">${line}</div>`).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderEquipTab() {
  const p = gameState.player;
  const stats = computeCharacterStats(p);
  const slotLabels = {
    bangle_main: '右一・本命鐲（鎖定）',
    bangle_r2: '右二・替換鐲',
    bangle_l1: '左一・替換鐲',
    bangle_l2: '左二・替換鐲',
    pendant: '佩飾／玉佩',
    robe: '法衣／披帛',
    bag: '行囊／乾坤袋'
  };

  const bTier = p.bangleTier || 1;
  const bGoldCost = 100 * bTier;
  const bStoneCost = bTier >= 4 ? Math.floor(bTier / 2) : 0;
  const bShardCost = bTier <= 4 ? 2 : 0;

  return `
    <div class="space-y-5">
      <!-- 本命鐲升階卡片 -->
      <div class="ink-panel p-4 flex flex-wrap items-center justify-between gap-3 border-amber-400/50">
        ${bangle(SECTS[p.sectId].wuxing)}
        <div>
          <div class="text-xs tone-gold font-ui">右一本命鐲（鎖定不可摘・最高 10 階）</div>
          <h3 class="text-lg font-bold tone-gold">初行本命鐲（第 ${bTier} / 10 階）</h3>
          <p class="text-xs tone-soft font-ui">
            當前全五行共鳴 +${Math.round(stats.wuxingResonance * 100)}%（含相生共鳴 ${stats.shengPairs} 組）・靈氣上限 ${stats.maxSpirit}・每回回氣 +${stats.spiritRegen}
          </p>
        </div>
        <button id="btnUpgradeMainBangle" class="gold-btn px-4 py-2 text-xs" ${bTier >= 10 ? 'disabled' : ''}>
          ${bTier >= 10 ? '已達 10 階圓滿' : `升階（${bGoldCost}金${bStoneCost > 0 ? `・${bStoneCost}靈石` : ''}${bShardCost > 0 ? `・${bShardCost}碎屑` : ''}）`}
        </button>
      </div>

      <!-- 7 格裝備欄 -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        ${Object.entries(slotLabels).map(([slotKey, label]) => {
          const inst = p.equipment[slotKey];
          const item = inst?.itemId ? EQUIPMENTS[inst.itemId] : null;
          return `
            <div class="ink-card p-3.5 flex flex-col justify-between space-y-2.5">
              <div>
                <div class="flex items-center justify-between">
                  ${slotKey==='bangle_main'?bangle(SECTS[p.sectId].wuxing):''}
                  <span class="text-xs tone-gold font-ui">${label}</span>
                  ${item ? renderWuxingBadge(item.wuxing) : '<span class="text-xs tone-soft">空位</span>'}
                </div>
                ${item ? `
                  <div class="font-bold text-sm tone-ink mt-1">
                    ${item.name} ${inst.enhance > 0 ? `<span class="tone-gold font-ui">+${inst.enhance}</span>` : ''}
                  </div>
                  <p class="text-xs tone-soft mt-1">${item.desc}</p>
                  ${inst.affix ? `<div class="text-xs tone-jade mt-1 font-ui">副詞綴：${inst.affix.label}</div>` : ''}
                  <div class="text-[11px] tone-soft mt-1 font-ui">耐久 ${inst.dura ?? 100}/${inst.maxDura ?? 100}</div>
                ` : `<div class="text-xs tone-soft mt-2">尚未穿戴裝備</div>`}
              </div>

              ${item ? `
                <div class="flex flex-wrap gap-1.5 font-ui text-xs">
                  <button data-enh-slot="${slotKey}" class="btn-enh-slot ink-btn px-2 py-1" ${(inst.enhance || 0) >= 10 ? 'disabled' : ''}>
                    強化(${45 + (inst.enhance || 0) * 35}金)
                  </button>
                  <button data-affix-slot="${slotKey}" class="btn-affix-slot ink-btn px-2 py-1">洗詞綴(60金)</button>
                  ${(inst.dura ?? 100) < 100 ? `<button data-rep-slot="${slotKey}" class="btn-rep-slot ink-btn px-2 py-1 tone-water">修復(20金)</button>` : ''}
                  ${slotKey !== 'bangle_main' ? `<button data-unequip-slot="${slotKey}" class="btn-unequip-slot ink-btn px-2 py-1 tone-red">卸下</button>` : ''}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>

      <!-- 行囊中的裝備 -->
      <div class="ink-panel p-4 space-y-2">
        <h4 class="font-bold tone-gold text-sm">行囊內可穿戴裝備</h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          ${p.bag.filter(it => it.kind === 'equip').length === 0
            ? '<div class="text-xs tone-soft">行囊中暫無備用裝備</div>'
            : p.bag.map((it, idx) => {
              if (it.kind !== 'equip') return '';
              const eq = EQUIPMENTS[it.itemId];
              if (!eq) return '';
              return `
                <div class="ink-card p-3 flex items-center justify-between gap-2">
                  <div>
                    <div class="font-bold text-xs tone-ink">${eq.name} ${it.enhance > 0 ? `+${it.enhance}` : ''}</div>
                    <div class="text-[11px] tone-soft">${eq.desc}</div>
                  </div>
                  <button data-equip-idx="${idx}" class="btn-equip-idx gold-btn px-3 py-1.5 text-xs whitespace-nowrap">穿戴</button>
                </div>
              `;
            }).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderWorkshopTab() {
  const p = gameState.player;
  const mySect = SECTS[p.sectId];
  const availableRecipes = RECIPES.filter(r => r.sect === p.sectId || p.learnedRecipes.includes(r.id));

  return `
    <div class="space-y-5">
      <div class="ink-panel p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-lg font-bold tone-gold">百藝工坊（本門專精：${mySect.specialty}・已掌握 ${availableRecipes.length}/75 方子）</h2>
          <p class="text-xs tone-soft">可消耗材料與金幣煉製丹藥、陣法、符籙或打造裝備；亦可用 10 靈石碎屑 + 50 金幣聚靈合成 1 靈石。</p>
        </div>
        <button id="btnRefineShard" class="gold-btn px-4 py-2 text-xs">聚靈合石（10碎屑+50金 → 1靈石）</button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        ${availableRecipes.map(rc => {
          const matText = Object.entries(rc.mats).map(([mId, cnt]) => {
            const have = p.bag.find(it => it.kind === 'mat' && it.itemId === mId)?.count || 0;
            return `${MATERIALS[mId]?.name || mId} ${have}/${cnt}`;
          }).join('、');

          return `
            <div class="ink-card p-3.5 flex flex-col justify-between space-y-2.5">
              <div>
                <div class="flex items-center justify-between">
                  <span class="font-bold text-sm tone-gold">${rc.name}</span>
                  ${renderWuxingBadge(rc.sect)}
                </div>
                <div class="text-xs tone-soft mt-1 font-ui">
                  ${rc.tier}階・產出 ×${rc.count}・耗 ${rc.goldCost} 金幣
                </div>
                <div class="text-xs tone-soft mt-1 font-ui">素材：${matText}</div>
              </div>
              <button data-craft-rc="${rc.id}" class="btn-craft-rc gold-btn w-full py-1.5 text-xs">執行煉製／打造</button>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderMarketTab() {
  const p = gameState.player;
  const otherRecipes = RECIPES.filter(r => r.sect !== p.sectId).slice(0, 12);
  const shopCons = ['pill_qingmu_qi', 'pill_cuiya_hp', 'arr_fengmang_weiju', 'talisman_juqi_huiling', 'pill_zizhi_peiyuan'];

  return `
    <div class="space-y-5">
      <div class="ink-panel p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-lg font-bold tone-gold">跨派交易行與仙市</h2>
          <p class="text-xs tone-soft">購得其他門派方子即可在百藝工坊煉製；亦可兌換靈石或出售行囊冗物。</p>
        </div>
        <button id="btnExchangeStone" class="gold-btn px-4 py-2 text-xs" ${p.marketStoneBoughtToday >= 8 ? 'disabled' : ''}>
          金幣換靈石（250金 → 1靈石・今日 ${p.marketStoneBoughtToday}/8）
        </button>
      </div>

      <div class="ink-panel p-4 space-y-3">
        <h3 class="font-bold tone-gold text-sm">跨門派方子貨架</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${otherRecipes.map(rc => {
            const owned = p.learnedRecipes.includes(rc.id);
            const price = 120 + rc.tier * 130;
            return `
              <div class="ink-card p-3 flex items-center justify-between gap-2">
                <div>
                  <div class="font-bold text-xs tone-ink">${rc.name} ${renderWuxingBadge(rc.sect)}</div>
                  <div class="text-[11px] tone-soft font-ui">${rc.tier}階方子・售價 ${price} 金幣</div>
                </div>
                <button data-buy-rc="${rc.id}" class="btn-buy-rc ${owned ? 'ink-btn' : 'gold-btn'} px-3 py-1.5 text-xs" ${owned ? 'disabled' : ''}>
                  ${owned ? '已習得' : '購入'}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="ink-panel p-4 space-y-3">
        <h3 class="font-bold tone-water text-sm">仙市消耗品補給</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          ${shopCons.map(cId => {
            const item = CONSUMABLES[cId];
            if (!item) return '';
            return `
              <div class="ink-card p-3 flex items-center justify-between gap-2">
                <div>
                  <div class="font-bold text-xs tone-ink">${item.name}</div>
                  <div class="text-[11px] tone-soft font-ui">售價 ${item.price} 金幣</div>
                </div>
                <button data-buy-cons="${cId}" class="btn-buy-cons ink-btn px-3 py-1.5 text-xs">購買</button>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="ink-panel p-4 space-y-2">
        <h3 class="font-bold tone-ink text-sm">出售行囊物品換金幣</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          ${p.bag.length === 0 ? '<div class="text-xs tone-soft">無可出售物品</div>' : p.bag.map((it, idx) => {
            const name = it.kind === 'mat' ? MATERIALS[it.itemId]?.name : it.kind === 'cons' ? CONSUMABLES[it.itemId]?.name : EQUIPMENTS[it.itemId]?.name;
            return `
              <div class="flex items-center justify-between text-xs ink-surface bg-stone-900/80 px-2.5 py-1.5 rounded border border-stone-800">
                <span>${name || it.itemId} ×${it.count || 1}</span>
                <button data-sell-idx="${idx}" class="btn-sell-idx ink-btn px-2 py-0.5 tone-gold font-ui">出售</button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderCultivateTab() {
  const p = gameState.player;
  const stats = computeCharacterStats(p);
  const sect = SECTS[p.sectId];
  const realm = REALMS[p.realmIdx];
  const subRealm = SUB_REALMS[p.subRealmIdx];
  const expNeed = getExpNeeded(p);
  const isMajor = p.subRealmIdx === 3;
  const maxSkillSlots = getMaxSkillsAllowed(p.realmIdx);
  const subHeartOpen = hasSubHeartSlot(p.realmIdx);

  return `
    <div class="space-y-5">
      <!-- 境界突破與打坐 -->
      <div class="ink-panel p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-xs tone-gold font-ui">當前修為 ${p.exp} / ${expNeed} ${p.breakCooldownBattles > 0 ? `・ 突破冷卻剩 ${p.breakCooldownBattles} 戰` : ''}</div>
            <h2 class="text-xl font-bold tone-gold">${realm.name}・${subRealm}</h2>
            <p class="text-xs tone-soft font-ui">
              面板：氣血 ${stats.maxHp}・靈氣 ${stats.maxSpirit}・攻勢 ${stats.atk}・防禦 ${stats.def}・身法 ${stats.agi}・暴擊 ${Math.round(stats.critRate * 100)}%・穿透 ${Math.round(stats.penRate * 100)}%
            </p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button id="btnMeditate" class="ink-btn px-4 py-2 text-xs">打坐調息（${25 + p.realmIdx * 20}金）</button>
            <button id="btnBreakthrough" class="gold-btn px-4 py-2 text-xs">
              ${isMajor ? `渡劫破境（需${realm.breakCostStone}靈石）` : `小階突破（${40 + p.realmIdx * 45 + p.subRealmIdx * 20}金）`}
            </button>
            ${isMajor && p.realmIdx < REALMS.length - 1 ? `
              <button id="btnBreakExtraStone" class="ink-btn px-3 py-2 text-xs tone-water">
                添石破境（+${realm.breakCostStone + 2}靈石墊高機率）
              </button>
            ` : ''}
          </div>
        </div>
        ${isMajor ? `<p class="text-xs tone-gold ink-surface bg-stone-950/70 p-2.5 rounded border border-amber-500/25 font-ui">${realm.tribulation}</p>` : ''}
      </div>

      <!-- 心法（主修 100% + 化靈境開啟輔修 60%） -->
      <div class="ink-panel p-5 space-y-3">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <h3 class="text-lg font-bold tone-gold">門派心法（主修 100%・輔修 ${subHeartOpen ? '已開 60%' : '化靈境解鎖'}）</h3>
          <span class="text-xs tone-soft font-ui">
            主修：${sect.heartMethods.find(h => h.id === p.mainHeartMethod)?.name || '無'}
            ${subHeartOpen ? `・ 輔修：${sect.heartMethods.find(h => h.id === p.subHeartMethod)?.name || '未掛載'}` : ''}
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          ${sect.heartMethods.map(hm => {
            const unlocked = p.unlockedHeartMethods.includes(hm.id);
            const learned = p.learnedHeartMethods.includes(hm.id);
            const lv = Math.floor(p.heartMethodLevels[hm.id] || 1);
            const isMain = p.mainHeartMethod === hm.id;
            const isSub = p.subHeartMethod === hm.id;

            return `
              <div class="ink-card p-3.5 space-y-2 ${unlocked ? '' : 'is-locked'}">
                <div class="flex items-center justify-between">
                  <span class="font-bold text-sm tone-gold">${hm.name}</span>
                  <span class="text-xs tone-water font-ui">${learned ? `${lv}/5重` : unlocked ? '可習得' : `${REALMS[hm.unlockRealm].name}解鎖`}</span>
                </div>
                <p class="text-xs tone-soft">${hm.desc}</p>
                <div class="flex flex-wrap gap-1.5 font-ui text-xs">
                  ${!learned ? `
                    <button data-learn-hm="${hm.id}" class="btn-learn-hm gold-btn px-2.5 py-1" ${unlocked ? '' : 'disabled'}>習得</button>
                  ` : `
                    <button data-set-main-hm="${hm.id}" class="btn-set-main-hm ${isMain ? 'tab-active' : 'ink-btn'} px-2 py-1">${isMain ? '主修中' : '設為主修'}</button>
                    ${subHeartOpen && !isMain ? `
                      <button data-set-sub-hm="${hm.id}" class="btn-set-sub-hm ${isSub ? 'tab-active' : 'ink-btn'} px-2 py-1">${isSub ? '輔修中' : '設為輔修'}</button>
                    ` : ''}
                    <button data-prac-hm="${hm.id}" class="btn-prac-hm ink-btn px-2 py-1" ${lv >= 5 ? 'disabled' : ''}>修行(${45 * lv}修為)</button>
                  `}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- 門派技能（15 招・備戰上限 4/5/6） -->
      <div class="ink-panel p-5 space-y-3">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <h3 class="text-lg font-bold tone-gold">門派技能（已備戰 ${p.equippedSkills.length}/${maxSkillSlots} 招）</h3>
          <span class="text-xs tone-soft font-ui">已解鎖 ${p.unlockedSkills.length}/15 招</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          ${sect.skills.map(sk => {
            const unlocked = p.unlockedSkills.includes(sk.id);
            const learned = p.learnedSkills.includes(sk.id);
            const eq = p.equippedSkills.includes(sk.id);
            const lv = Math.floor(p.skillLevels[sk.id] || 1);

            return `
              <div class="ink-card p-3.5 space-y-2 ${unlocked ? '' : 'is-locked'}">
                <div class="flex items-center justify-between">
                  <span class="font-bold text-sm tone-ink">${sk.name}</span>
                  <span class="text-xs tone-gold font-ui">${learned ? `${lv}/5重` : unlocked ? '可習得' : `${REALMS[sk.unlockRealm].name}解鎖`}</span>
                </div>
                <div class="text-xs tone-water font-ui">耗靈 ${sk.cost} ・ 冷卻 ${sk.cd}回</div>
                <p class="text-xs tone-soft">${sk.desc}</p>
                <div class="flex flex-wrap gap-1.5 font-ui text-xs">
                  ${!learned ? `
                    <button data-learn-sk="${sk.id}" class="btn-learn-sk gold-btn px-2.5 py-1" ${unlocked ? '' : 'disabled'}>習得(${50 + sk.unlockRealm * 65}金)</button>
                  ` : `
                    <button data-eq-sk="${sk.id}" class="btn-eq-sk ${eq ? 'tab-active' : 'ink-btn'} px-2 py-1">${eq ? '已上場' : '備戰'}</button>
                    <button data-prac-sk="${sk.id}" class="btn-prac-sk ink-btn px-2 py-1" ${lv >= 5 ? 'disabled' : ''}>修行(${35 * lv}修為)</button>
                  `}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- 天賦一覽 -->
      <div class="ink-panel p-4 space-y-2">
        <h3 class="font-bold tone-gold text-sm">開局天賦</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${(p.talents || []).map(tid => {
            const t = TALENTS.find(x => x.id === tid);
            if (!t) return '';
            return `
              <div class="ink-card p-3">
                <div class="font-bold text-sm tone-gold">${t.name} <span class="text-xs tone-soft font-ui">[${t.cat}]</span></div>
                <p class="text-xs tone-soft mt-1">${t.desc}</p>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderEventModal() {
  const modal = gameState.eventModal;
  if (!modal) return '';
  const ev = modal.event;
  return `
    <div class="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
      <div class="ink-panel max-w-lg w-full p-5 space-y-4 border-amber-400/60">
        <div class="text-xs tone-gold font-ui">${modal.baseMsg || '探索奇遇'}</div>
        <h3 class="text-xl font-bold tone-gold">【${ev.name}】</h3>
        <p class="text-sm tone-soft leading-relaxed">${ev.desc}</p>
        <div class="space-y-2">
          ${ev.choices.map((ch, idx) => `
            <button data-ev-choice="${idx}" class="btn-ev-choice gold-btn w-full py-2.5 px-4 text-sm text-left">
              ${idx + 1}. ${ch.label}
            </button>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderSaveModals() {
  let html = '';
  if (gameState.saveSlotModalOpen) {
    const slots = getSaveSlots();
    html += `
      <div class="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
        <div class="ink-panel max-w-lg w-full p-5 space-y-4 border-amber-400/60">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-bold tone-gold">手動存檔／讀檔槽</h3>
            <button id="btnCloseSlots" class="ink-btn px-2.5 py-1 text-xs">關閉</button>
          </div>
          <div class="space-y-2.5">
            ${[0, 1, 2].map(idx => {
              const s = slots[idx];
              return `
                <div class="ink-card p-3 flex items-center justify-between gap-2">
                  <div>
                    <div class="font-bold text-sm tone-gold">存檔槽 ${idx + 1} ${s ? `・${s.name}（${s.realm}・${s.sect}）` : '・空槽'}</div>
                    <div class="text-xs tone-soft font-ui">${s ? s.savedAt : '尚無紀錄'}</div>
                  </div>
                  <div class="flex gap-1.5 font-ui text-xs">
                    <button data-save-slot="${idx}" class="btn-save-slot gold-btn px-2.5 py-1">存入</button>
                    <button data-load-slot="${idx}" class="btn-load-slot ink-btn px-2.5 py-1" ${s ? '' : 'disabled'}>讀取</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  if (gameState.importModalOpen) {
    const code = exportSaveCode();
    html += `
      <div class="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
        <div class="ink-panel max-w-lg w-full p-5 space-y-3 border-amber-400/60">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-bold tone-gold">存檔碼匯出／匯入</h3>
            <button id="btnCloseImport" class="ink-btn px-2.5 py-1 text-xs">關閉</button>
          </div>
          <div class="text-xs tone-soft font-ui">目前存檔碼（可複製備份）：</div>
          <textarea id="txtExportCode" readonly rows="3" class="w-full ink-surface bg-stone-950 border border-stone-700 rounded p-2 text-xs tone-soft font-ui">${code}</textarea>
          <button id="btnCopyCode" class="ink-btn px-3 py-1.5 text-xs">複製存檔碼</button>
          <div class="text-xs tone-soft font-ui pt-2">貼上存檔碼還原進度：</div>
          <textarea id="txtImportCode" rows="3" placeholder="在此貼上存檔碼..." class="w-full ink-surface bg-stone-950 border border-amber-500/35 rounded p-2 text-xs tone-ink font-ui"></textarea>
          <button id="btnDoImportCode" class="gold-btn w-full py-2 text-xs">確認匯入存檔碼</button>
        </div>
      </div>
    `;
  }
  return html;
}

let lastCombatFrame;
function updateHitFeedback(root) {
  const combat = gameState.combatState;
  if (!combat || !root.querySelector('[data-fighter]')) {
    lastCombatFrame = null;
    return;
  }
  const frame = { combat, player: gameState.player.hp, enemy: combat.enemy.hp };
  if (lastCombatFrame?.combat === combat) {
    for (const side of ['player', 'enemy']) {
      if (frame[side] < lastCombatFrame[side]) {
        root.querySelector('.duel')?.classList.add(side + '-hurt');
        root.querySelector('[data-fighter="' + side + '"]').classList.add('combat-hit');
      }
    }
  }
  lastCombatFrame = frame;
}

function render() {
  const root = document.getElementById('app');
  if (!root) return;

  const toastHtml = gameState.toast ? `
    <div class="fixed bottom-4 right-4 z-50 max-w-sm px-4 py-3 rounded-lg border shadow-xl text-xs sm:text-sm font-ui ${
      gameState.toast.type === 'error'
        ? 'ink-surface bg-rose-950/95 border-rose-400/60 tone-red'
        : 'ink-surface bg-stone-900/95 border-amber-400/60 tone-gold'
    }">
      ${gameState.toast.msg}
    </div>
  ` : '';

  if (gameState.phase !== 'playing') {
    root.innerHTML = renderCreationScreen() + renderSaveModals() + toastHtml;
    bindCreationEvents();
    return;
  }

  const tabs = [
    { id: 'map', label: '入夢地圖／秘境' },
    { id: 'combat', label: '回合戰鬥區' },
    { id: 'equip', label: '裝備與本命' },
    { id: 'workshop', label: '百藝工坊' },
    { id: 'market', label: '交易行' },
    { id: 'cultivate', label: '修煉與天賦' }
  ];

  let bodyHtml = '';
  if (gameState.activeTab === 'map') bodyHtml = renderMapTab();
  else if (gameState.activeTab === 'combat') bodyHtml = renderCombatTab();
  else if (gameState.activeTab === 'equip') bodyHtml = renderEquipTab();
  else if (gameState.activeTab === 'workshop') bodyHtml = renderWorkshopTab();
  else if (gameState.activeTab === 'market') bodyHtml = renderMarketTab();
  else if (gameState.activeTab === 'cultivate') bodyHtml = renderCultivateTab();

  root.innerHTML = `
    ${renderTopBar()}
    <main class="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-5 py-4">
      <nav class="flex flex-wrap gap-2 mb-4">
        ${tabs.map(t => `
          <button data-tab="${t.id}" class="btn-tab px-3.5 py-2 text-xs sm:text-sm font-bold border rounded-lg transition ${
            gameState.activeTab === t.id ? 'tab-active' : 'ink-btn'
          }">
            ${t.label}
          </button>
        `).join('')}
      </nav>
      ${renderWarehousePanel()}
      ${bodyHtml}
    </main>
    ${renderEventModal()}
    ${renderSaveModals()}
    ${toastHtml}
  `;

  updateHitFeedback(root);
  bindPlayingEvents();
}

/**
 * =========================================================================
 * 事件綁定
 * =========================================================================
 */
function bindCommonModalEvents() {
  document.getElementById('btnOpenSlots')?.addEventListener('click', () => {
    gameState.saveSlotModalOpen = true;
    render();
  });
  document.getElementById('btnCloseSlots')?.addEventListener('click', () => {
    gameState.saveSlotModalOpen = false;
    render();
  });
  document.querySelectorAll('.btn-save-slot').forEach(btn => {
    btn.addEventListener('click', () => saveToSlot(Number(btn.dataset.saveSlot)));
  });
  document.querySelectorAll('.btn-load-slot').forEach(btn => {
    btn.addEventListener('click', () => loadFromSlot(Number(btn.dataset.loadSlot)));
  });

  document.getElementById('btnOpenImport')?.addEventListener('click', () => {
    gameState.importModalOpen = true;
    render();
  });
  document.getElementById('btnCloseImport')?.addEventListener('click', () => {
    gameState.importModalOpen = false;
    render();
  });
  document.getElementById('btnCopyCode')?.addEventListener('click', () => {
    const ta = document.getElementById('txtExportCode');
    if (ta) {
      ta.select();
      try { document.execCommand('copy'); } catch {}
      showToast('已選取／複製存檔碼');
    }
  });
  document.getElementById('btnDoImportCode')?.addEventListener('click', () => {
    const ta = document.getElementById('txtImportCode');
    if (ta) importSaveCode(ta.value);
  });
}

function bindCreationEvents() {
  bindCommonModalEvents();
  const cr = gameState.creation;

  document.getElementById('inpCharName')?.addEventListener('input', e => {
    cr.name = e.target.value;
  });
  document.getElementById('btnRandomName')?.addEventListener('click', () => {
    const s = SURNAMES[Math.floor(Math.random() * SURNAMES.length)];
    const g = GIVEN_NAMES[Math.floor(Math.random() * GIVEN_NAMES.length)];
    cr.name = s + g;
    render();
  });
  document.querySelectorAll('.btn-gender').forEach(btn => {
    btn.addEventListener('click', () => {
      cr.gender = btn.dataset.gender;
      render();
    });
  });
  document.getElementById('btnRerollTalents')?.addEventListener('click', () => {
    if (cr.rerollsLeft <= 0) return;
    cr.rerollsLeft -= 1;
    cr.talentPool = rollFiveTalents();
    cr.selectedTalents = [];
    render();
  });
  document.querySelectorAll('.btn-talent').forEach(btn => {
    btn.addEventListener('click', () => {
      const tid = btn.dataset.talent;
      const idx = cr.selectedTalents.indexOf(tid);
      if (idx >= 0) {
        cr.selectedTalents.splice(idx, 1);
      } else {
        if (cr.selectedTalents.length >= 2) {
          showToast('最多只能選擇 2 個開局天賦', 'error');
          return;
        }
        cr.selectedTalents.push(tid);
      }
      render();
    });
  });
  document.querySelectorAll('.btn-race').forEach(btn => {
    btn.addEventListener('click', () => {
      cr.raceId = btn.dataset.race;
      render();
    });
  });
  document.querySelectorAll('.btn-sect').forEach(btn => {
    btn.addEventListener('click', () => {
      cr.sectId = btn.dataset.sect;
      render();
    });
  });
  document.getElementById('btnCreateLoadAuto')?.addEventListener('click', () => {
    if (!loadAutoSave()) {
      showToast('目前尚無自動存檔紀錄', 'error');
    } else {
      showToast('已讀取自動存檔');
      render();
    }
  });
  document.getElementById('btnStartJourney')?.addEventListener('click', () => {
    if (cr.selectedTalents.length !== 2) {
      showToast('請先選擇 2 個開局天賦', 'error');
      return;
    }
    const s = SURNAMES[Math.floor(Math.random() * SURNAMES.length)];
    const g = GIVEN_NAMES[Math.floor(Math.random() * GIVEN_NAMES.length)];
    const finalName = (cr.name || '').trim() || (s + g);

    const fresh = createDefaultState();
    const p = fresh.player;
    p.name = finalName;
    p.gender = cr.gender;
    p.raceId = cr.raceId;
    p.sectId = cr.sectId;
    p.talents = [...cr.selectedTalents];

    const sect = SECTS[p.sectId];
    p.unlockedHeartMethods = [sect.heartMethods[0].id];
    p.learnedHeartMethods = [sect.heartMethods[0].id];
    p.mainHeartMethod = sect.heartMethods[0].id;
    p.heartMethodLevels = { [sect.heartMethods[0].id]: 1 };

    const initSkIds = sect.skills.slice(0, 3).map(x => x.id);
    p.unlockedSkills = [...initSkIds];
    p.learnedSkills = [...initSkIds];
    p.equippedSkills = [...initSkIds];
    p.skillLevels = { [initSkIds[0]]: 1, [initSkIds[1]]: 1, [initSkIds[2]]: 1 };

    // 贈送門派初階消耗品
    const starterCons = RECIPES.filter(r => r.sect === p.sectId && r.tier === 1 && r.outType === 'consumable').slice(0, 2);
    starterCons.forEach(rc => addBagItem({ kind: 'cons', itemId: rc.outId, count: 2 }, p));

    const initStats = computeCharacterStats(p);
    p.hp = initStats.maxHp;
    p.spirit = initStats.maxSpirit;

    fresh.phase = 'playing';
    fresh.activeTab = 'map';
    gameState = fresh;
    autoSave();
    showToast(`歡迎 ${p.name} 加入「${sect.name}」，初行本命鐲已認主！`);
    render();
  });
}

function bindPlayingEvents() {
  bindCommonModalEvents();

  document.querySelectorAll('.btn-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      gameState.activeTab = btn.dataset.tab;
      render();
    });
  });

  document.getElementById('btnToggleWarehouse')?.addEventListener('click', () => {
    gameState.warehouseOpen = !gameState.warehouseOpen;
    render();
  });
  document.getElementById('btnCloseWarehouse')?.addEventListener('click', () => {
    gameState.warehouseOpen = false;
    render();
  });
  document.querySelectorAll('.btn-bag-to-wh').forEach(btn => {
    btn.addEventListener('click', () => moveBagToWarehouse(Number(btn.dataset.bagToWh)));
  });
  document.querySelectorAll('.btn-wh-to-bag').forEach(btn => {
    btn.addEventListener('click', () => moveWarehouseToBag(Number(btn.dataset.whToBag)));
  });
  document.querySelectorAll('.btn-discard-bag').forEach(btn => {
    btn.addEventListener('click', () => discardBagItem(Number(btn.dataset.discardBag)));
  });

  // 地圖與秘境
  document.querySelectorAll('.btn-select-map').forEach(btn => {
    btn.addEventListener('click', () => {
      gameState.player.currentMapId = btn.dataset.selectMap;
      render();
    });
  });
  document.getElementById('btnExploreCurMap')?.addEventListener('click', () => {
    doMapExplore(gameState.player.currentMapId);
  });
  document.querySelectorAll('.btn-enter-dg').forEach(btn => {
    btn.addEventListener('click', () => {
      enterDungeon(gameState.player.currentMapId, btn.dataset.enterDg);
    });
  });
  document.getElementById('btnAdvanceStep')?.addEventListener('click', () => {
    advanceDungeonStep();
  });
  document.querySelectorAll('.btn-ev-choice').forEach(btn => {
    btn.addEventListener('click', () => {
      resolveEventChoice(Number(btn.dataset.evChoice));
    });
  });

  // 戰鬥
  document.getElementById('btnGoMapFromCombat')?.addEventListener('click', () => {
    gameState.activeTab = 'map';
    render();
  });
  document.getElementById('btnActBasic')?.addEventListener('click', () => showAction(playerActionBasicAttack, {name:'普攻',mult:1,wuxing:'basic'}));
  document.getElementById('btnActDefend')?.addEventListener('click', () => showAction(playerActionDefend, {name:'防禦調息',shield:true,wuxing:SECTS[gameState.player.sectId].wuxing}));
  document.getElementById('btnActFlee')?.addEventListener('click', playerActionFlee);
  document.querySelectorAll('.btn-use-skill').forEach(btn => {
    btn.addEventListener('click', () => {
      const skill = SECTS[gameState.player.sectId].skills.find(sk => sk.id === btn.dataset.useSkill);
      if (skill) showAction(() => playerActionSkill(skill.id), skill);
    });
  });
  document.querySelectorAll('.btn-use-cons').forEach(btn => {
    btn.addEventListener('click', () => playerActionUseConsumable(btn.dataset.useCons));
  });

  // 裝備與本命
  document.getElementById('btnUpgradeMainBangle')?.addEventListener('click', upgradeMainBangle);
  document.querySelectorAll('.btn-enh-slot').forEach(btn => {
    btn.addEventListener('click', () => enhanceEquip(btn.dataset.enhSlot));
  });
  document.querySelectorAll('.btn-affix-slot').forEach(btn => {
    btn.addEventListener('click', () => rerollAffix(btn.dataset.affixSlot));
  });
  document.querySelectorAll('.btn-rep-slot').forEach(btn => {
    btn.addEventListener('click', () => repairEquip(btn.dataset.repSlot));
  });
  document.querySelectorAll('.btn-unequip-slot').forEach(btn => {
    btn.addEventListener('click', () => unequipSlot(btn.dataset.unequipSlot));
  });
  document.querySelectorAll('.btn-equip-idx').forEach(btn => {
    btn.addEventListener('click', () => equipFromBag(Number(btn.dataset.equipIdx)));
  });

  // 工坊與交易行
  document.getElementById('btnRefineShard')?.addEventListener('click', refineShardsToStone);
  document.querySelectorAll('.btn-craft-rc').forEach(btn => {
    btn.addEventListener('click', () => craftRecipe(btn.dataset.craftRc));
  });
  document.querySelectorAll('.btn-buy-rc').forEach(btn => {
    btn.addEventListener('click', () => buyMarketRecipe(btn.dataset.buyRc));
  });
  document.querySelectorAll('.btn-buy-cons').forEach(btn => {
    btn.addEventListener('click', () => buyMarketConsumable(btn.dataset.buyCons));
  });
  document.getElementById('btnExchangeStone')?.addEventListener('click', exchangeGoldForStone);
  document.querySelectorAll('.btn-sell-idx').forEach(btn => {
    btn.addEventListener('click', () => sellBagItem(Number(btn.dataset.sellIdx)));
  });

  // 修煉與功法
  document.getElementById('btnMeditate')?.addEventListener('click', meditateCultivate);
  document.getElementById('btnBreakthrough')?.addEventListener('click', () => attemptBreakthrough(0));
  document.getElementById('btnBreakExtraStone')?.addEventListener('click', () => attemptBreakthrough(2));
  document.querySelectorAll('.btn-learn-hm').forEach(btn => {
    btn.addEventListener('click', () => learnHeartMethod(btn.dataset.learnHm));
  });
  document.querySelectorAll('.btn-set-main-hm').forEach(btn => {
    btn.addEventListener('click', () => {
      gameState.player.mainHeartMethod = btn.dataset.setMainHm;
      autoSave();
      render();
    });
  });
  document.querySelectorAll('.btn-set-sub-hm').forEach(btn => {
    btn.addEventListener('click', () => {
      gameState.player.subHeartMethod = btn.dataset.setSubHm;
      autoSave();
      render();
    });
  });
  document.querySelectorAll('.btn-prac-hm').forEach(btn => {
    btn.addEventListener('click', () => practiceHeartMethod(btn.dataset.pracHm));
  });
  document.querySelectorAll('.btn-learn-sk').forEach(btn => {
    btn.addEventListener('click', () => learnSkill(btn.dataset.learnSk));
  });
  document.querySelectorAll('.btn-eq-sk').forEach(btn => {
    btn.addEventListener('click', () => toggleEquipSkill(btn.dataset.eqSk));
  });
  document.querySelectorAll('.btn-prac-sk').forEach(btn => {
    btn.addEventListener('click', () => practiceSkill(btn.dataset.pracSk));
  });
}

// 啟動初始化
window.addEventListener('DOMContentLoaded', () => {
  render();
});
