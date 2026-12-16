/**
 * =========================================================================
 * 回合制戰鬥系統（五行相生相剋、身法先後手、5 選 1 行動、冷卻與層數）
 * =========================================================================
 */
function getMatchupMultiplier(atkWx, defWx, stats) {
  if (!atkWx || !defWx || atkWx === 'none' || defWx === 'none') {
    return { mult: 1.0, label: '無相剋', penBonus: 0 };
  }
  if (KE_MAP[atkWx] === defWx) {
    const extra = stats?.keExtraPct || 0;
    return { mult: 1.25 + extra, label: `剋制（${WUXING_NAMES[atkWx]}剋${WUXING_NAMES[defWx]}）`, penBonus: 0.10 };
  }
  if (KE_MAP[defWx] === atkWx) {
    return { mult: 0.80, label: `被剋（${WUXING_NAMES[defWx]}剋${WUXING_NAMES[atkWx]}）`, penBonus: 0 };
  }
  return { mult: 1.0, label: '同系／平穩', penBonus: 0 };
}

function startMobEncounter(map, customEnemy = null, isBoss = false) {
  const p = gameState.player;
  const stats = computeCharacterStats(p);
  const dg = gameState.runState ? map.dungeons.find(d => d.id === gameState.runState.dungeonId) : null;

  const template = customEnemy || (dg ? dg.mob : {
    name: `${map.name}妖靈`,
    hp: 85 + map.tier * 90,
    atk: 11 + map.tier * 12,
    def: 5 + map.tier * 8,
    wuxing: map.wuxing,
    matDrop: map.exploreMats[0]
  });

  const enemyMaxHp = Math.round(template.hp);
  const enemyAtk = Math.round(template.atk);
  const enemyDef = Math.round(template.def || (6 * map.tier));

  // 確保玩家氣血至少有基礎值
  if (p.hp <= 0) p.hp = Math.max(20, Math.round(stats.maxHp * 0.5));
  p.spirit = Math.min(stats.maxSpirit, Math.max(p.spirit, Math.round(stats.maxSpirit * 0.4)));

  gameState.activeTab = 'combat';
  gameState.combatState = {
    turn: 1,
    mapId: map.id,
    dungeonId: dg ? dg.id : null,
    isBoss,
    enemy: {
      name: template.name,
      wuxing: template.wuxing || map.wuxing,
      hp: enemyMaxHp,
      maxHp: enemyMaxHp,
      atk: enemyAtk,
      def: enemyDef,
      matDrop: template.matDrop || map.exploreMats[0],
      skill1: template.skill1 || template.skillName || '妖靈突襲',
      skill2: template.skill2 || '靈氣重擊',
      debuffAtkPct: 0,
      debuffDefPct: 0,
      debuffTurns: 0,
      burnDmg: 0,
      burnTurns: 0,
      shield: 0,
      bossRevived: false
    },
    playerShield: 0,
    defendActive: false,
    tempDmgReducePct: 0,
    tempCritBonus: 0,
    tempCritDmgBonus: 0,
    tempPenBonus: 0,
    tempDodgeBonus: 0,
    tempConfuseResist: 0,
    buffTurns: 0,
    hotHp: { amount: 0, turns: 0 },
    hotSpirit: { amount: 0, turns: 0 },
    skillCooldowns: {},
    consCooldowns: {},
    stacks: {},
    logs: [`遭遇「${template.name}」（${WUXING_NAMES[template.wuxing || map.wuxing]}系・HP ${enemyMaxHp}）！`]
  };

  // 身法決定先後手（同值玩家先攻）
  if (template.agi && template.agi > stats.agi) {
    gameState.combatState.logs.push(`${template.name} 身法較快，率先出手！`);
    enemyAct(gameState.combatState);
  }

  render();
}

function calculatePlayerHitDamage(combat, skillObj, isBasicAttack = false) {
  const p = gameState.player;
  const stats = computeCharacterStats(p);
  const enemy = combat.enemy;

  const skLv = skillObj ? Math.floor(p.skillLevels[skillObj.id] || 1) : 1;
  const lvMultBonus = (skLv - 1) * 0.12;
  const mult = isBasicAttack ? 1.0 : ((skillObj?.mult || 1.2) + lvMultBonus);

  const atkWx = isBasicAttack ? SECTS[p.sectId].wuxing : (skillObj?.wuxing || SECTS[p.sectId].wuxing);
  const wxFlat = stats.wuxingAtk?.[atkWx] || 0;
  const wxPct = stats.wuxingAtkPct?.[atkWx] || 0;

  const firstTurnBonus = (combat.turn === 1 && stats.firstTurnAtkPct > 0) ? stats.firstTurnAtkPct : 0;
  const stackBonus = Object.values(combat.stacks).reduce((acc, v) => acc + v * 0.04, 0);

  const effectiveAtk = stats.atk * (1 + wxPct + firstTurnBonus + stackBonus) + wxFlat;
  const basePower = isBasicAttack ? 4 : 10 + (skillObj?.tier || 1) * 4;

  const enemyDefMod = Math.max(0, enemy.def * (1 + (enemy.debuffTurns > 0 ? enemy.debuffDefPct : 0)));
  const totalPen = Math.min(0.75, stats.penRate + combat.tempPenBonus + (skillObj?.penBonus || 0));
  const effDef = enemyDefMod * (1 - totalPen);

  const matchup = getMatchupMultiplier(atkWx, enemy.wuxing, stats);
  const resonanceMult = 1 + stats.wuxingResonance + (skillObj?.resonanceBoost ? stats.wuxingResonance * 0.5 : 0);

  const critChance = Math.min(0.85, stats.critRate + combat.tempCritBonus + (skillObj?.critBonus || 0));
  const isCrit = Math.random() < critChance;
  const critMult = isCrit ? (1.5 + stats.critDmgBonus + combat.tempCritDmgBonus + (skillObj?.critDmgBonus || 0)) : 1.0;

  const raw = (basePower + effectiveAtk * mult - effDef) * matchup.mult * resonanceMult * critMult;
  const finalDmg = Math.max(1, Math.round(raw));

  return { finalDmg, isCrit, matchupLabel: matchup.label };
}

function applyDamageToEnemy(combat, dmg, label = '') {
  const enemy = combat.enemy;
  let rem = dmg;
  if (enemy.shield > 0) {
    const absorbed = Math.min(enemy.shield, rem);
    enemy.shield -= absorbed;
    rem -= absorbed;
    combat.logs.push(`敵方護盾吸收 ${absorbed} 點傷害${label ? `（${label}）` : ''}。`);
  }
  enemy.hp = Math.max(0, enemy.hp - rem);
  combat.logs.push(`對「${enemy.name}」造成 ${rem} 點傷害${label ? `（${label}）` : ''}！`);
}

function enemyAct(combat) {
  const p = gameState.player;
  const stats = computeCharacterStats(p);
  const enemy = combat.enemy;
  if (enemy.hp <= 0) return;

  // 灼燒 DOT
  if (enemy.burnTurns > 0 && enemy.burnDmg > 0) {
    enemy.hp = Math.max(0, enemy.hp - enemy.burnDmg);
    combat.logs.push(`「${enemy.name}」受到灼燒 ${enemy.burnDmg} 點傷害。`);
    enemy.burnTurns -= 1;
    if (enemy.hp <= 0) return;
  }

  // BOSS 低血量涅槃
  if (combat.isBoss && !enemy.bossRevived && enemy.hp > 0 && enemy.hp < enemy.maxHp * 0.25) {
    enemy.bossRevived = true;
    const healAmt = Math.round(enemy.maxHp * 0.18);
    enemy.hp = Math.min(enemy.maxHp, enemy.hp + healAmt);
    enemy.shield += 80;
    combat.logs.push(`「${enemy.name}」激發底蘊，恢復 ${healAmt} 氣血並凝聚 80 護盾！`);
  }

  // 幻象混亂判定
  const confuseRes = Math.min(0.85, stats.confuseResist + combat.tempConfuseResist);
  if (enemy.skill1 && (enemy.skill1.includes('迷心') || enemy.skill1.includes('惑心') || enemy.skill1.includes('攝魂') || enemy.skill1.includes('夢影')) && Math.random() < 0.25 * (1 - confuseRes)) {
    combat.logs.push(`「${enemy.name}」施展【${enemy.skill1}】，但你定神抗住混亂干擾！`);
  }

  // 閃避判定
  const dodgeChance = Math.min(0.65, stats.dodgeRate + combat.tempDodgeBonus + (combat.defendActive ? 0.10 : 0));
  if (Math.random() < dodgeChance) {
    combat.logs.push(`身法一閃，靈巧避開了「${enemy.name}」的攻擊！`);
    return;
  }

  const useSkill2 = combat.turn % 3 === 0;
  const skillMult = useSkill2 ? 1.45 : 1.15;
  const actName = useSkill2 ? enemy.skill2 : enemy.skill1;

  const enemyAtkMod = enemy.atk * (1 + (enemy.debuffTurns > 0 ? enemy.debuffAtkPct : 0));
  const pWx = SECTS[p.sectId].wuxing;
  const matchup = getMatchupMultiplier(enemy.wuxing, pWx, stats);
  const enemyKeMult = KE_MAP[enemy.wuxing] === pWx ? 1.15 : 1.0;

  const defMult = combat.defendActive ? 2.2 : 1.0;
  const rawDmg = enemyAtkMod * skillMult * enemyKeMult - stats.def * defMult * 0.55;
  const totalReduce = Math.min(0.75, stats.dmgReducePct + combat.tempDmgReducePct + (combat.defendActive ? 0.35 : 0));
  let dmg = Math.max(1, Math.round(Math.max(4, rawDmg) * (1 - totalReduce)));

  if (combat.playerShield > 0) {
    const abs = Math.min(combat.playerShield, dmg);
    combat.playerShield -= abs;
    dmg -= abs;
    combat.logs.push(`【${actName}】護盾吸收 ${abs} 點傷害！`);
  }

  p.hp = Math.max(0, p.hp - dmg);
  combat.logs.push(`「${enemy.name}」施展【${actName}】，對你造成 ${dmg} 點傷害。`);

  // 輕微消耗裝備耐久
  const slots = ['bangle_main', 'bangle_r2', 'bangle_l1', 'bangle_l2', 'pendant', 'robe', 'bag'];
  const rSlot = slots[Math.floor(Math.random() * slots.length)];
  if (p.equipment[rSlot]?.itemId && Math.random() < 0.35) {
    p.equipment[rSlot].dura = Math.max(0, (p.equipment[rSlot].dura ?? 100) - 2);
  }
}

function endOfTurnTick(combat) {
  const p = gameState.player;
  const stats = computeCharacterStats(p);

  // 減益與增益回合遞減
  if (combat.enemy.debuffTurns > 0) {
    combat.enemy.debuffTurns -= 1;
    if (combat.enemy.debuffTurns <= 0) {
      combat.enemy.debuffAtkPct = 0;
      combat.enemy.debuffDefPct = 0;
    }
  }
  if (combat.buffTurns > 0) {
    combat.buffTurns -= 1;
    if (combat.buffTurns <= 0) {
      combat.tempDmgReducePct = 0;
      combat.tempCritBonus = 0;
      combat.tempCritDmgBonus = 0;
      combat.tempPenBonus = 0;
      combat.tempDodgeBonus = 0;
      combat.tempConfuseResist = 0;
    }
  }

  // 回合回氣與回血
  let spGain = stats.spiritRegen;
  if (combat.defendActive) spGain += 5;
  if (combat.hotSpirit.turns > 0) {
    spGain += combat.hotSpirit.amount;
    combat.hotSpirit.turns -= 1;
  }
  p.spirit = Math.min(stats.maxSpirit, p.spirit + spGain);

  let hpGain = Math.round(stats.hpRegen * (1 + stats.healBonusPct));
  if (combat.defendActive) hpGain += Math.round(stats.maxHp * 0.06);
  if (combat.hotHp.turns > 0) {
    hpGain += Math.round(combat.hotHp.amount * (1 + stats.healBonusPct));
    combat.hotHp.turns -= 1;
  }
  p.hp = Math.min(stats.maxHp, p.hp + hpGain);

  // 冷卻遞減
  for (const k of Object.keys(combat.skillCooldowns)) {
    if (combat.skillCooldowns[k] > 0) combat.skillCooldowns[k] -= 1;
  }
  for (const k of Object.keys(combat.consCooldowns)) {
    if (combat.consCooldowns[k] > 0) combat.consCooldowns[k] -= 1;
  }

  combat.defendActive = false;
  combat.turn += 1;
}

function checkCombatOutcome(combat) {
  const p = gameState.player;
  const stats = computeCharacterStats(p);
  const map = MAPS.find(m => m.id === combat.mapId);
  const dg = combat.dungeonId ? map?.dungeons.find(d => d.id === combat.dungeonId) : null;

  if (combat.enemy.hp <= 0) {
    // 勝利
    const baseGold = (combat.isBoss ? 140 : 35) * (map?.tier || 1);
    const goldGain = Math.round(baseGold * (1 + stats.goldGainPct));
    const baseExp = (combat.isBoss ? 110 : 28) * (map?.tier || 1);
    const expGain = grantExp(baseExp);

    p.gold += goldGain;
    if (stats.winHealPct > 0) {
      p.hp = Math.min(stats.maxHp, p.hp + Math.round(stats.maxHp * stats.winHealPct));
    }

    // 掉落素材
    const matId = combat.enemy.matDrop || map.exploreMats[0];
    const matCnt = combat.isBoss ? 2 : 1;
    addBagItem({ kind: 'mat', itemId: matId, count: matCnt });

    // 掉落靈石（二/三階機率）
    if ((map?.tier || 1) >= 2 && Math.random() < (combat.isBoss ? 0.65 : 0.22)) {
      p.spiritStone += combat.isBoss ? 2 : 1;
    }

    // 機率掉落裝備／鐲子
    let droppedEquipName = null;
    const dropPool = dg?.drops || ['mt_diezhang', 'pl_guteng'];
    const dropChance = (combat.isBoss ? 0.28 : 0.08) + stats.lootBonusPct;
    if (Math.random() < dropChance) {
      const eqId = dropPool[Math.floor(Math.random() * dropPool.length)];
      if (EQUIPMENTS[eqId]) {
        addBagItem({ kind: 'equip', itemId: eqId, count: 1, enhance: 0, affix: null, dura: 100, maxDura: 100 });
        droppedEquipName = EQUIPMENTS[eqId].name;
      }
    }

    if (p.breakCooldownBattles > 0) p.breakCooldownBattles -= 1;

    // 若為秘境 BOSS 擊破 -> 通關秘境
    if (combat.isBoss && dg && gameState.runState) {
      const isFirstClear = !p.clearedDungeons.includes(dg.id);
      if (isFirstClear) {
        p.clearedDungeons.push(dg.id);
        const fc = dg.firstClear;
        p.gold += fc.gold;
        p.spiritStone += fc.stone;
        grantExp(fc.exp);
        if (fc.equip && EQUIPMENTS[fc.equip]) {
          addBagItem({ kind: 'equip', itemId: fc.equip, count: 1, enhance: 0, affix: null, dura: 100, maxDura: 100 });
        }
        if (fc.mats) {
          for (const [mId, mCnt] of Object.entries(fc.mats)) {
            addBagItem({ kind: 'mat', itemId: mId, count: mCnt });
          }
        }
        // 解鎖後續秘境
        (dg.unlocks || []).forEach(nextId => {
          if (!p.unlockedDungeons.includes(nextId)) p.unlockedDungeons.push(nextId);
        });
        syncUnlocks();
        showToast(`秘境首通！「${dg.name}」獲得首通禮包與 ${EQUIPMENTS[fc.equip]?.name || '珍寶'}！`);
      } else {
        showToast(`秘境通關！「${dg.name}」獲得金幣 +${goldGain}、修為 +${expGain}`);
      }
      gameState.runState = null;
    } else if (gameState.runState) {
      gameState.runState.step = Math.min(gameState.runState.maxSteps, gameState.runState.step + 1);
      gameState.runState.logs.push(`擊敗「${combat.enemy.name}」，獲得金幣 +${goldGain}、修為 +${expGain}、${MATERIALS[matId].name} ×${matCnt}${droppedEquipName ? `、裝備【${droppedEquipName}】` : ''}。`);
      showToast(`戰勝「${combat.enemy.name}」！金幣 +${goldGain}、修為 +${expGain}`);
    } else {
      showToast(`戰勝「${combat.enemy.name}」！金幣 +${goldGain}、修為 +${expGain}`);
    }

    gameState.combatState = null;
    autoSave();
    render();
    return true;
  }

  if (p.hp <= 0) {
    // 敗北：不刪檔、不掉大境界，回安全據點，扣部分金幣，重置當前副本進度
    const lostGold = Math.min(p.gold, Math.round(p.gold * 0.12));
    p.gold -= lostGold;
    p.hp = Math.max(25, Math.round(stats.maxHp * 0.5));
    p.spirit = Math.min(stats.maxSpirit, Math.max(p.spirit, Math.round(stats.maxSpirit * 0.4)));
    gameState.combatState = null;
    gameState.runState = null;
    gameState.activeTab = 'map';
    autoSave();
    showToast(`氣血耗盡，已撤回安全據點（損失 ${lostGold} 金幣，不掉境界）`, 'error');
    render();
    return true;
  }

  return false;
}

// 玩家行動已套用。攻擊先判勝負，敵人存活才反擊；道具不消耗回合。
function resolveTurn(combat, checkPlayerHit) {
  if (checkPlayerHit && checkCombatOutcome(combat)) return;
  enemyAct(combat);
  if (checkCombatOutcome(combat)) return;
  endOfTurnTick(combat);
  autoSave();
  render();
}

function playerActionBasicAttack() {
  const combat = gameState.combatState;
  if (!combat) return;
  const res = calculatePlayerHitDamage(combat, null, true);
  combat.logs.push(`【第 ${combat.turn} 回合】施展普攻${res.isCrit ? '（暴擊！）' : ''}。`);
  applyDamageToEnemy(combat, res.finalDmg, res.matchupLabel);

  resolveTurn(combat, true);
}

function playerActionSkill(skillId) {
  const combat = gameState.combatState;
  const p = gameState.player;
  const stats = computeCharacterStats(p);
  if (!combat) return;

  const sect = SECTS[p.sectId];
  const sk = sect.skills.find(s => s.id === skillId);
  if (!sk) return;

  if ((combat.skillCooldowns[sk.id] || 0) > 0) {
    showToast(`「${sk.name}」冷卻中（剩 ${combat.skillCooldowns[sk.id]} 回合）`, 'error');
    return;
  }

  const cost = Math.max(1, Math.round(sk.cost * (1 - stats.spiritCostRedPct)));
  if (p.spirit < cost) {
    showToast(`靈氣不足（需 ${cost} 靈氣）`, 'error');
    return;
  }

  p.spirit -= cost;
  combat.skillCooldowns[sk.id] = sk.cd || 0;
  combat.logs.push(`【第 ${combat.turn} 回合】施展「${sk.name}」（耗靈 ${cost}）。`);

  if (sk.mult > 0) {
    const res = calculatePlayerHitDamage(combat, sk, false);
    applyDamageToEnemy(combat, res.finalDmg, `${res.matchupLabel}${res.isCrit ? '・暴擊' : ''}`);
  }
  if (sk.healSelf) {
    const healed = Math.round(sk.healSelf * (1 + stats.healBonusPct));
    p.hp = Math.min(stats.maxHp, p.hp + healed);
    combat.logs.push(`恢復自身 ${healed} 點氣血。`);
  }
  if (sk.spiritGain) {
    p.spirit = Math.min(stats.maxSpirit, p.spirit + sk.spiritGain);
    combat.logs.push(`引動靈氣恢復 ${sk.spiritGain} 點。`);
  }
  if (sk.shield) {
    combat.playerShield += sk.shield;
    combat.logs.push(`凝聚 ${sk.shield} 點護盾。`);
  }
  if (sk.burnDmg) {
    combat.enemy.burnDmg = Math.max(combat.enemy.burnDmg, sk.burnDmg);
    combat.enemy.burnTurns = 2;
  }
  if (sk.enemyDebuff) {
    combat.enemy.debuffAtkPct = Math.min(combat.enemy.debuffAtkPct, sk.enemyDebuff.atkPct || 0);
    combat.enemy.debuffDefPct = Math.min(combat.enemy.debuffDefPct, sk.enemyDebuff.defPct || 0);
    combat.enemy.debuffTurns = Math.max(combat.enemy.debuffTurns, sk.enemyDebuff.turns || 2);
  }
  if (sk.dmgReducePct || sk.critBonus || sk.critDmgBonus || sk.penBonus || sk.dodgeBonus || sk.confuseResist) {
    combat.buffTurns = Math.max(combat.buffTurns, 2);
    combat.tempDmgReducePct += sk.dmgReducePct || 0;
    combat.tempCritBonus += sk.critBonus || 0;
    combat.tempCritDmgBonus += sk.critDmgBonus || 0;
    combat.tempPenBonus += sk.penBonus || 0;
    combat.tempDodgeBonus += sk.dodgeBonus || 0;
    combat.tempConfuseResist += sk.confuseResist || 0;
  }
  if (sk.stackGain) {
    const curS = combat.stacks[sk.stackGain.name] || 0;
    combat.stacks[sk.stackGain.name] = Math.min(sk.stackGain.max || 3, curS + 1);
    combat.logs.push(`疊加「${sk.stackGain.name}」至 ${combat.stacks[sk.stackGain.name]} 層。`);
  }

  // 實戰磨礪熟練度
  const curLv = p.skillLevels[sk.id] || 1;
  if (curLv < 5) {
    p.skillLevels[sk.id] = Math.min(5, Number((curLv + 0.25).toFixed(2)));
  }

  resolveTurn(combat, true);
}

function playerActionDefend() {
  const combat = gameState.combatState;
  if (!combat) return;
  combat.defendActive = true;
  combat.logs.push(`【第 ${combat.turn} 回合】採取「防禦／調息」，大幅提升防禦減傷並聚氣。`);
  resolveTurn(combat, false);
}

function playerActionUseConsumable(consId) {
  const combat = gameState.combatState;
  const p = gameState.player;
  const stats = computeCharacterStats(p);
  if (!combat) return;

  // 秘境整趟消耗品上限 2 次
  if (gameState.runState && gameState.runState.consUsed >= 2) {
    showToast('本趟秘境消耗品使用次數已達上限（2 / 2 次）！', 'error');
    return;
  }

  if ((combat.consCooldowns[consId] || 0) > 0) {
    showToast(`此消耗品冷卻中（剩 ${combat.consCooldowns[consId]} 回合）`, 'error');
    return;
  }

  const entry = p.bag.find(it => it.kind === 'cons' && it.itemId === consId);
  const item = CONSUMABLES[consId];
  if (!entry || entry.count <= 0 || !item) {
    showToast('行囊中無此消耗品', 'error');
    return;
  }

  if (item.spiritCost > 0 && p.spirit < item.spiritCost) {
    showToast(`施展需要 ${item.spiritCost} 靈氣`, 'error');
    return;
  }

  p.spirit -= item.spiritCost || 0;
  entry.count -= 1;
  if (entry.count <= 0) {
    p.bag = p.bag.filter(it => it !== entry);
  }

  if (gameState.runState) {
    gameState.runState.consUsed += 1;
  }
  combat.consCooldowns[consId] = item.cd || 2;

  if (item.healHp) {
    const h = Math.round(item.healHp * (1 + stats.healBonusPct));
    p.hp = Math.min(stats.maxHp, p.hp + h);
  }
  if (item.healSpirit) {
    p.spirit = Math.min(stats.maxSpirit, p.spirit + item.healSpirit);
  }
  if (item.shield) {
    combat.playerShield += item.shield;
  }
  if (item.hotHp) {
    combat.hotHp = { amount: item.hotHp.amount, turns: item.hotHp.turns };
  }
  if (item.hotSpirit) {
    combat.hotSpirit = { amount: item.hotSpirit.amount, turns: item.hotSpirit.turns };
  }
  if (item.stackName) {
    const curS = combat.stacks[item.stackName] || 0;
    combat.stacks[item.stackName] = Math.min(item.maxStack || 3, curS + 1);
  }
  if (item.dmgReducePct || item.critBonus || item.critDmgBonus || item.penBonus || item.dodgeBonus || item.confuseResist) {
    combat.buffTurns = Math.max(combat.buffTurns, 4);
    combat.tempDmgReducePct += item.dmgReducePct || 0;
    combat.tempCritBonus += item.critBonus || 0;
    combat.tempCritDmgBonus += item.critDmgBonus || 0;
    combat.tempPenBonus += item.penBonus || 0;
    combat.tempDodgeBonus += item.dodgeBonus || 0;
    combat.tempConfuseResist += item.confuseResist || 0;
  }

  combat.logs.push(`使用「${item.name}」${gameState.runState ? `（本趟消耗品 ${gameState.runState.consUsed}/2）` : ''}。`);
  autoSave();
  render();
}

function playerActionFlee() {
  const combat = gameState.combatState;
  const p = gameState.player;
  const stats = computeCharacterStats(p);
  if (!combat) return;

  const baseRate = combat.isBoss ? 0.35 : 0.72;
  const agiDiff = (stats.agi - (combat.enemy.agi || 10)) * 0.02;
  const fleeRate = Math.min(0.92, Math.max(0.15, baseRate + agiDiff));

  if (Math.random() < fleeRate) {
    gameState.combatState = null;
    if (gameState.runState) {
      gameState.runState.logs.push('成功脫離戰鬥，退回秘境當前步數。');
    }
    autoSave();
    showToast('成功逃離戰鬥！');
    render();
  } else {
    combat.logs.push('逃跑失敗，被敵人趁隙攻擊！');
    resolveTurn(combat, false);
  }
}
