// 遊戲資料。每個常數右側為 JSON，怪物在 MAPS 的 dungeons 中，技能在 SECTS 中。

const WUXING_NAMES = {
  "wood": "木",
  "fire": "火",
  "earth": "土",
  "metal": "金",
  "water": "水",
  "none": "無相"
};

const SHENG_MAP = {
  "metal": "water",
  "water": "wood",
  "wood": "fire",
  "fire": "earth",
  "earth": "metal"
};

const KE_MAP = {
  "metal": "wood",
  "wood": "earth",
  "earth": "water",
  "water": "fire",
  "fire": "metal"
};

const SUB_REALMS = [
  "初期",
  "中期",
  "後期",
  "圓滿"
];

const REALMS = [
  {
    "id": 0,
    "name": "入夢境",
    "hpBonus": 0,
    "maxSpirit": 0,
    "atkBonus": 0,
    "defBonus": 0,
    "breakCostStone": 2,
    "breakBaseRate": 0.85,
    "tribulation": "心夢初醒：引靈入脈，凝聚第一道五行真氣即可破境。"
  },
  {
    "id": 1,
    "name": "凝脈境",
    "hpBonus": 90,
    "maxSpirit": 25,
    "atkBonus": 12,
    "defBonus": 8,
    "breakCostStone": 5,
    "breakBaseRate": 0.78,
    "tribulation": "百脈歸流：需以靈石穩固經脈，抵禦靈氣逆衝。"
  },
  {
    "id": 2,
    "name": "化靈境",
    "hpBonus": 220,
    "maxSpirit": 55,
    "atkBonus": 28,
    "defBonus": 18,
    "breakCostStone": 10,
    "breakBaseRate": 0.7,
    "tribulation": "靈海化形：心魔幻象考驗道心，破境後開啟輔修心法槽。"
  },
  {
    "id": 3,
    "name": "破虛境",
    "hpBonus": 420,
    "maxSpirit": 95,
    "atkBonus": 50,
    "defBonus": 32,
    "breakCostStone": 18,
    "breakBaseRate": 0.62,
    "tribulation": "虛空雷淬：引天雷淬鍊法體與本命鐲，打破虛實壁障。"
  },
  {
    "id": 4,
    "name": "太虛境",
    "hpBonus": 720,
    "maxSpirit": 150,
    "atkBonus": 80,
    "defBonus": 50,
    "breakCostStone": 30,
    "breakBaseRate": 0.55,
    "tribulation": "太虛圓融：五行輪轉生生不息，已登此界巔峰。"
  }
];

const TALENTS = [
  {
    "id": "tal_w_1",
    "cat": "五行根骨",
    "name": "青木靈根",
    "desc": "木系攻擊 +5，氣血上限 +20，回血效果 +8%。",
    "stats": {
      "wuxingAtk": {
        "wood": 5
      },
      "maxHp": 20,
      "healBonusPct": 0.08
    }
  },
  {
    "id": "tal_w_2",
    "cat": "五行根骨",
    "name": "離火靈根",
    "desc": "火系攻擊 +5，暴擊率 +4%，極熱抗性 +12%。",
    "stats": {
      "wuxingAtk": {
        "fire": 5
      },
      "critRate": 0.04,
      "heatResist": 0.12
    }
  },
  {
    "id": "tal_w_3",
    "cat": "五行根骨",
    "name": "厚土靈根",
    "desc": "土系攻擊 +4，防禦 +8，抗震盪 +12%。",
    "stats": {
      "wuxingAtk": {
        "earth": 4
      },
      "def": 8,
      "knockResist": 0.12
    }
  },
  {
    "id": "tal_w_4",
    "cat": "五行根骨",
    "name": "銳金靈根",
    "desc": "金系攻擊 +5，穿透率 +7%，暴擊傷害 +10%。",
    "stats": {
      "wuxingAtk": {
        "metal": 5
      },
      "penRate": 0.07,
      "critDmgBonus": 0.1
    }
  },
  {
    "id": "tal_w_5",
    "cat": "五行根骨",
    "name": "玄水靈根",
    "desc": "水系攻擊 +5，每回合回氣 +2，極寒抗性 +12%。",
    "stats": {
      "wuxingAtk": {
        "water": 5
      },
      "spiritRegen": 2,
      "coldResist": 0.12
    }
  },
  {
    "id": "tal_c_1",
    "cat": "戰意鋒芒",
    "name": "先聲奪人",
    "desc": "首回合攻勢 +18%，身法 +4。",
    "stats": {
      "firstTurnAtkPct": 0.18,
      "agi": 4
    }
  },
  {
    "id": "tal_c_2",
    "cat": "戰意鋒芒",
    "name": "五行相剋精通",
    "desc": "五行剋制額外傷害 +12%，穿透率 +5%。",
    "stats": {
      "keExtraPct": 0.12,
      "penRate": 0.05
    }
  },
  {
    "id": "tal_c_3",
    "cat": "戰意鋒芒",
    "name": "凌波微步",
    "desc": "閃避率 +7%，身法 +5。",
    "stats": {
      "dodgeRate": 0.07,
      "agi": 5
    }
  },
  {
    "id": "tal_c_4",
    "cat": "戰意鋒芒",
    "name": "不動如山",
    "desc": "受擊減傷 +7%，防禦 +6。",
    "stats": {
      "dmgReducePct": 0.07,
      "def": 6
    }
  },
  {
    "id": "tal_c_5",
    "cat": "戰意鋒芒",
    "name": "戰後調息",
    "desc": "戰勝後恢復 10% 最大氣血，每回合回氣 +1。",
    "stats": {
      "winHealPct": 0.1,
      "spiritRegen": 1
    }
  },
  {
    "id": "tal_m_1",
    "cat": "神識道心",
    "name": "明鏡止水",
    "desc": "幻象混亂抗性 +18%，煞氣抗性 +12%。",
    "stats": {
      "confuseResist": 0.18,
      "shaResist": 0.12
    }
  },
  {
    "id": "tal_m_2",
    "cat": "神識道心",
    "name": "悟道奇才",
    "desc": "修為獲取 +15%，突破機率 +5%。",
    "stats": {
      "expGainPct": 0.15,
      "breakBonusPct": 0.05
    }
  },
  {
    "id": "tal_m_3",
    "cat": "神識道心",
    "name": "氣海寬廣",
    "desc": "靈氣上限 +25，技能靈氣消耗 -6%。",
    "stats": {
      "maxSpirit": 25,
      "spiritCostRedPct": 0.06
    }
  },
  {
    "id": "tal_m_4",
    "cat": "神識道心",
    "name": "五氣朝元",
    "desc": "全五行共鳴 +7%，攻勢 +3，防禦 +3。",
    "stats": {
      "wuxingResonance": 0.07,
      "atk": 3,
      "def": 3
    }
  },
  {
    "id": "tal_m_5",
    "cat": "神識道心",
    "name": "破妄靈眸",
    "desc": "暴擊率 +5%，奇遇觸發率 +6%。",
    "stats": {
      "critRate": 0.05,
      "eventBonusPct": 0.06
    }
  },
  {
    "id": "tal_e_1",
    "cat": "山海機緣",
    "name": "福星高照",
    "desc": "奇遇觸發率 +10%，探索掉寶率 +8%。",
    "stats": {
      "eventBonusPct": 0.1,
      "lootBonusPct": 0.08
    }
  },
  {
    "id": "tal_e_2",
    "cat": "山海機緣",
    "name": "行腳老道",
    "desc": "探索靈氣消耗 -18%，身法 +3。",
    "stats": {
      "exploreCostRedPct": 0.18,
      "agi": 3
    }
  },
  {
    "id": "tal_e_3",
    "cat": "山海機緣",
    "name": "避水靈體",
    "desc": "水下適應 +25%，極寒抗性 +10%。",
    "stats": {
      "waterAdapt": 0.25,
      "coldResist": 0.1
    }
  },
  {
    "id": "tal_e_4",
    "cat": "山海機緣",
    "name": "尋寶鼠嗅",
    "desc": "戰鬥與事件金幣 +12%，掉寶率 +6%。",
    "stats": {
      "goldGainPct": 0.12,
      "lootBonusPct": 0.06
    }
  },
  {
    "id": "tal_e_5",
    "cat": "山海機緣",
    "name": "山野藥童",
    "desc": "回血效果 +12%，每回合回血 +4。",
    "stats": {
      "healBonusPct": 0.12,
      "hpRegen": 4
    }
  },
  {
    "id": "tal_a_1",
    "cat": "百藝商賈",
    "name": "百藝巧手",
    "desc": "一／二階煉製產出雙倍機率 +18%。",
    "stats": {
      "craftDoublePct": 0.18
    }
  },
  {
    "id": "tal_a_2",
    "cat": "百藝商賈",
    "name": "玲瓏商心",
    "desc": "交易行購買折扣 +10%，金幣獲取 +8%。",
    "stats": {
      "shopDiscountPct": 0.1,
      "goldGainPct": 0.08
    }
  },
  {
    "id": "tal_a_3",
    "cat": "百藝商賈",
    "name": "乾坤納物",
    "desc": "基礎行囊容量 +3，防禦 +4。",
    "stats": {
      "bagCapBonus": 3,
      "def": 4
    }
  },
  {
    "id": "tal_a_4",
    "cat": "百藝商賈",
    "name": "器靈親和",
    "desc": "全五行共鳴 +6%，靈氣上限 +15。",
    "stats": {
      "wuxingResonance": 0.06,
      "maxSpirit": 15
    }
  },
  {
    "id": "tal_a_5",
    "cat": "百藝商賈",
    "name": "丹火純青",
    "desc": "每回合回氣 +2，回血效果 +10%。",
    "stats": {
      "spiritRegen": 2,
      "healBonusPct": 0.1
    }
  }
];

const RACES = [
  {
    "id": "human",
    "group": "人族",
    "name": "人族・百藝靈脈",
    "wuxing": "metal",
    "desc": "悟性均衡，修為獲取 +10%，全五行共鳴 +4%。",
    "mods": {
      "expGainPct": 0.1,
      "wuxingResonance": 0.04
    }
  },
  {
    "id": "deer_yao",
    "group": "妖脈",
    "name": "鹿妖・仙泉靈鹿",
    "wuxing": "wood",
    "desc": "草木親和，氣血上限 +25，回血效果 +12%。",
    "mods": {
      "maxHp": 25,
      "healBonusPct": 0.12,
      "wuxingAtk": {
        "wood": 3
      }
    }
  },
  {
    "id": "merfolk_yao",
    "group": "妖脈",
    "name": "鮫人・潮汐海裔",
    "wuxing": "water",
    "desc": "深海靈脈，水下適應 +30%，水系攻擊 +5。",
    "mods": {
      "waterAdapt": 0.3,
      "wuxingAtk": {
        "water": 5
      },
      "spiritRegen": 1
    }
  },
  {
    "id": "lingzhi_yao",
    "group": "妖脈",
    "name": "靈芝精・紫蓋仙株",
    "wuxing": "wood",
    "desc": "生機醇厚，每回合回血 +5，奇遇率 +6%。",
    "mods": {
      "hpRegen": 5,
      "eventBonusPct": 0.06,
      "maxHp": 20
    }
  },
  {
    "id": "mirror_yao",
    "group": "妖脈",
    "name": "鏡妖・照影靈魄",
    "wuxing": "water",
    "desc": "洞察虛實，幻象混亂抗性 +22%，閃避率 +5%。",
    "mods": {
      "confuseResist": 0.22,
      "dodgeRate": 0.05
    }
  },
  {
    "id": "fox_yao",
    "group": "妖脈",
    "name": "赤狐・丹楓火狐",
    "wuxing": "fire",
    "desc": "狐火靈動，火系攻擊 +5，暴擊率 +5%，金幣 +6%。",
    "mods": {
      "wuxingAtk": {
        "fire": 5
      },
      "critRate": 0.05,
      "goldGainPct": 0.06
    }
  },
  {
    "id": "tortoise_yao",
    "group": "妖脈",
    "name": "玄龜・鎮淵重甲",
    "wuxing": "earth",
    "desc": "甲厚如山，防禦 +10，受擊減傷 +6%，抗震盪 +15%。",
    "mods": {
      "def": 10,
      "dmgReducePct": 0.06,
      "knockResist": 0.15
    }
  },
  {
    "id": "phoenix_immortal",
    "group": "仙脈",
    "name": "鳳凰・丹梧神裔",
    "wuxing": "fire",
    "desc": "涅槃火脈，火系攻擊 +6，極熱抗性 +20%，回氣 +2。",
    "mods": {
      "wuxingAtk": {
        "fire": 6
      },
      "heatResist": 0.2,
      "spiritRegen": 2
    }
  },
  {
    "id": "qilin_immortal",
    "group": "仙脈",
    "name": "麒麟・祥瑞仙裔",
    "wuxing": "earth",
    "desc": "瑞氣護身，奇遇與掉寶各 +8%，全五行共鳴 +5%。",
    "mods": {
      "eventBonusPct": 0.08,
      "lootBonusPct": 0.08,
      "wuxingResonance": 0.05
    }
  },
  {
    "id": "sword_immortal",
    "group": "仙脈",
    "name": "劍仙靈・凌霄劍靈",
    "wuxing": "metal",
    "desc": "劍意通天，金系攻勢、穿透與暴擊凌厲。",
    "mods": {
      "wuxingAtk": {
        "metal": 6
      },
      "penRate": 0.1,
      "critRate": 0.05
    }
  },
  {
    "id": "qingluan_immortal",
    "group": "仙脈",
    "name": "青鸞・翠谷神鸞",
    "wuxing": "wood",
    "desc": "身法如風，閃避與木系回氣節奏輕快。",
    "mods": {
      "agi": 5,
      "dodgeRate": 0.07,
      "wuxingAtk": {
        "wood": 4
      }
    }
  },
  {
    "id": "demon_race",
    "group": "魔族",
    "name": "魔族・幽冥煞魔",
    "wuxing": "fire",
    "desc": "煞氣淬體，攻擊與暴擊極高，但需留意煞氣反噬。",
    "mods": {
      "atk": 7,
      "critDmgBonus": 0.18,
      "shaResist": 0.12,
      "healBonusPct": -0.05
    }
  }
];

const SECTS = {
  "wood": {
    "id": "wood",
    "name": "青木門",
    "wuxing": "wood",
    "specialty": "煉丹",
    "title": "木・青木門",
    "desc": "專精草木生機、氣血續航、煉丹調理與五行調和。",
    "heartMethods": [
      {
        "id": "hm_wood_1",
        "name": "青木歸元心法",
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "氣血上限 +25，每次回血 +10%，木系攻擊 +4。",
        "bonus": {
          "maxHp": 25,
          "healBonusPct": 0.1,
          "wuxingAtk": {
            "wood": 4
          }
        }
      },
      {
        "id": "hm_wood_2",
        "name": "靈露養脈訣",
        "unlockRealm": 1,
        "unlockSecretCount": 1,
        "desc": "每回合回氣 +3、回血 +6，探索靈氣消耗 -5%。",
        "bonus": {
          "spiritRegen": 3,
          "hpRegen": 6,
          "exploreCostRedPct": 0.05
        }
      },
      {
        "id": "hm_wood_3",
        "name": "百草通靈功",
        "unlockRealm": 2,
        "unlockSecretCount": 1,
        "desc": "奇遇觸發率 +10%，探索掉寶 +8%，木系共鳴 +6%。",
        "bonus": {
          "eventBonusPct": 0.1,
          "lootBonusPct": 0.08,
          "wuxingResonance": 0.06
        }
      },
      {
        "id": "hm_wood_4",
        "name": "枯木逢春定神法",
        "unlockRealm": 3,
        "unlockSecretCount": 8,
        "desc": "防禦 +12，幻象混亂抗性 +18%，煞氣抗性 +15%。",
        "bonus": {
          "def": 12,
          "confuseResist": 0.18,
          "shaResist": 0.15
        }
      },
      {
        "id": "hm_wood_5",
        "name": "萬木長青典",
        "unlockRealm": 4,
        "unlockSecretCount": 15,
        "desc": "氣血上限 +80，每回合回氣 +5，全五行共鳴 +10%。",
        "bonus": {
          "maxHp": 80,
          "spiritRegen": 5,
          "wuxingResonance": 0.1
        }
      }
    ],
    "skills": [
      {
        "id": "sk_w_1",
        "name": "青木抽芽擊",
        "cost": 8,
        "cd": 0,
        "wuxing": "wood",
        "mult": 1.15,
        "healSelf": 8,
        "spiritGain": 2,
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "基礎木系攻擊，恢復自身 8 氣血與 2 靈氣。"
      },
      {
        "id": "sk_w_2",
        "name": "翠蔓纏身",
        "cost": 10,
        "cd": 2,
        "wuxing": "wood",
        "mult": 1.35,
        "enemyDebuff": {
          "atkPct": -0.12,
          "turns": 2
        },
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "木藤纏繞敵人造成傷害，並降低其 12% 攻擊 2 回合。"
      },
      {
        "id": "sk_w_3",
        "name": "生息回春術",
        "cost": 12,
        "cd": 2,
        "wuxing": "wood",
        "mult": 0.4,
        "healSelf": 42,
        "hot": {
          "amount": 14,
          "turns": 2
        },
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "恢復 42 氣血並附帶 2 回合每回合 14 點回春。"
      },
      {
        "id": "sk_w_4",
        "name": "柔木護體",
        "cost": 10,
        "cd": 2,
        "wuxing": "wood",
        "mult": 0.5,
        "shield": 32,
        "knockResist": 0.15,
        "unlockRealm": 0,
        "unlockSecretCount": 1,
        "desc": "凝聚木靈護盾吸收 32 點傷害，並提升抗震盪。"
      },
      {
        "id": "sk_w_5",
        "name": "清心拂露",
        "cost": 10,
        "cd": 3,
        "wuxing": "wood",
        "mult": 0.6,
        "healSelf": 20,
        "cleanse": true,
        "confuseResist": 0.2,
        "unlockRealm": 0,
        "unlockSecretCount": 1,
        "desc": "淨化干擾狀態，恢復 20 氣血並提升 20% 混亂抗性。"
      },
      {
        "id": "sk_w_6",
        "name": "靈谷聚氣引",
        "cost": 8,
        "cd": 3,
        "wuxing": "wood",
        "mult": 0.8,
        "spiritGain": 22,
        "spiritRegenBuff": {
          "amount": 4,
          "turns": 3
        },
        "unlockRealm": 1,
        "unlockSecretCount": 0,
        "desc": "立即恢復 22 靈氣，接下來 3 回合每回合額外回氣 4。"
      },
      {
        "id": "sk_w_7",
        "name": "百草穿刺",
        "cost": 16,
        "cd": 2,
        "wuxing": "wood",
        "mult": 1.75,
        "penBonus": 0.12,
        "unlockRealm": 1,
        "unlockSecretCount": 0,
        "desc": "凝木成刺突擊，造成 1.75 倍木系傷害並附帶 12% 穿透。"
      },
      {
        "id": "sk_w_8",
        "name": "紫芝培元氣",
        "cost": 18,
        "cd": 3,
        "wuxing": "wood",
        "mult": 0.5,
        "healSelf": 78,
        "hot": {
          "amount": 20,
          "turns": 3
        },
        "unlockRealm": 1,
        "unlockSecretCount": 0,
        "desc": "大幅恢復 78 氣血，並附帶 3 回合每回合 20 點回血。"
      },
      {
        "id": "sk_w_9",
        "name": "山林聽木語",
        "cost": 12,
        "cd": 4,
        "wuxing": "wood",
        "mult": 1.2,
        "spiritGain": 15,
        "eventBonusPct": 0.15,
        "unlockRealm": 2,
        "unlockSecretCount": 0,
        "desc": "共鳴草木靈韻，恢復 15 靈氣並提升奇遇與掉寶手感。"
      },
      {
        "id": "sk_w_10",
        "name": "青木化煞咒",
        "cost": 16,
        "cd": 3,
        "wuxing": "wood",
        "mult": 1.45,
        "cleanse": true,
        "dmgReducePct": 0.18,
        "unlockRealm": 2,
        "unlockSecretCount": 0,
        "desc": "驅散煞氣干擾，造成 1.45 倍傷害並獲得 18% 減傷 2 回合。"
      },
      {
        "id": "sk_w_11",
        "name": "萬木逢春斬",
        "cost": 24,
        "cd": 3,
        "wuxing": "wood",
        "mult": 2.25,
        "healSelf": 45,
        "unlockRealm": 3,
        "unlockSecretCount": 0,
        "desc": "引動萬木生機斬擊，造成 2.25 倍木系傷害並回復 45 氣血。"
      },
      {
        "id": "sk_w_12",
        "name": "仙泉湧靈",
        "cost": 20,
        "cd": 4,
        "wuxing": "wood",
        "mult": 0.8,
        "healSelf": 110,
        "spiritGain": 32,
        "unlockRealm": 3,
        "unlockSecretCount": 0,
        "desc": "仙泉湧動，恢復 110 氣血與 32 靈氣。"
      },
      {
        "id": "sk_w_13",
        "name": "古藤絞殺式",
        "cost": 26,
        "cd": 4,
        "wuxing": "wood",
        "mult": 2.45,
        "enemyDebuff": {
          "defPct": -0.2,
          "turns": 2
        },
        "unlockRealm": 3,
        "unlockSecretCount": 0,
        "desc": "古藤絞殺重創目標，造成 2.45 倍傷害並降低其 20% 防禦。"
      },
      {
        "id": "sk_w_14",
        "name": "涅槃生機引",
        "cost": 30,
        "cd": 5,
        "wuxing": "wood",
        "mult": 1.5,
        "healSelf": 165,
        "shield": 70,
        "unlockRealm": 4,
        "unlockSecretCount": 0,
        "desc": "激發深層生機，恢復 165 氣血並生成 70 點護盾。"
      },
      {
        "id": "sk_w_15",
        "name": "青木太虛印",
        "cost": 36,
        "cd": 5,
        "wuxing": "wood",
        "mult": 2.95,
        "healSelf": 140,
        "spiritGain": 35,
        "unlockRealm": 4,
        "unlockSecretCount": 12,
        "desc": "青木鎮派秘印，造成 2.95 倍木系共鳴傷害並恢復氣血靈氣。"
      }
    ]
  },
  "fire": {
    "id": "fire",
    "name": "離火閣",
    "wuxing": "fire",
    "specialty": "煉器",
    "title": "火・離火閣",
    "desc": "專精控火凝靈、煉器共鳴、火系爆發與高溫環境適應。",
    "heartMethods": [
      {
        "id": "hm_fire_1",
        "name": "離火凝靈心法",
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "火系攻擊 +5，極熱抗性 +15%，暴擊率 +4%。",
        "bonus": {
          "wuxingAtk": {
            "fire": 5
          },
          "heatResist": 0.15,
          "critRate": 0.04
        }
      },
      {
        "id": "hm_fire_2",
        "name": "控火養器訣",
        "unlockRealm": 1,
        "unlockSecretCount": 1,
        "desc": "全五行共鳴 +6%，每回合回氣 +2，攻勢 +4。",
        "bonus": {
          "wuxingResonance": 0.06,
          "spiritRegen": 2,
          "atk": 4
        }
      },
      {
        "id": "hm_fire_3",
        "name": "赤霞流焰功",
        "unlockRealm": 2,
        "unlockSecretCount": 1,
        "desc": "身法 +6，閃避率 +6%，暴擊傷害 +14%。",
        "bonus": {
          "agi": 6,
          "dodgeRate": 0.06,
          "critDmgBonus": 0.14
        }
      },
      {
        "id": "hm_fire_4",
        "name": "餘燼不滅定神法",
        "unlockRealm": 3,
        "unlockSecretCount": 8,
        "desc": "混亂抗性 +16%，極熱抗性 +20%，回氣 +3。",
        "bonus": {
          "confuseResist": 0.16,
          "heatResist": 0.2,
          "spiritRegen": 3
        }
      },
      {
        "id": "hm_fire_5",
        "name": "九陽離火典",
        "unlockRealm": 4,
        "unlockSecretCount": 15,
        "desc": "火系攻擊 +14，暴擊率 +10%，全五行共鳴 +10%。",
        "bonus": {
          "wuxingAtk": {
            "fire": 14
          },
          "critRate": 0.1,
          "wuxingResonance": 0.1
        }
      }
    ],
    "skills": [
      {
        "id": "sk_f_1",
        "name": "赤焰掌",
        "cost": 8,
        "cd": 0,
        "wuxing": "fire",
        "mult": 1.22,
        "burnDmg": 10,
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "基礎火系掌擊，造成 1.22 倍傷害並附帶灼燒。"
      },
      {
        "id": "sk_f_2",
        "name": "引火聚靈",
        "cost": 8,
        "cd": 2,
        "wuxing": "fire",
        "mult": 1.05,
        "spiritGain": 18,
        "stackGain": {
          "name": "火靈共鳴",
          "max": 3
        },
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "引動器火回氣 18 點，並疊加 1 層「火靈共鳴」。"
      },
      {
        "id": "sk_f_3",
        "name": "燎原突襲",
        "cost": 12,
        "cd": 2,
        "wuxing": "fire",
        "mult": 1.45,
        "dodgeBonus": 0.12,
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "身法突進造成 1.45 倍火系傷害，提升 12% 閃避。"
      },
      {
        "id": "sk_f_4",
        "name": "炎盾護身",
        "cost": 12,
        "cd": 2,
        "wuxing": "fire",
        "mult": 0.6,
        "shield": 28,
        "heatResist": 0.15,
        "unlockRealm": 0,
        "unlockSecretCount": 1,
        "desc": "燃起炎盾吸收 28 點傷害並強化火抗。"
      },
      {
        "id": "sk_f_5",
        "name": "朱雀凝心",
        "cost": 10,
        "cd": 3,
        "wuxing": "fire",
        "mult": 0.7,
        "cleanse": true,
        "confuseResist": 0.2,
        "spiritGain": 10,
        "unlockRealm": 0,
        "unlockSecretCount": 1,
        "desc": "凝神破幻，清除干擾並恢復 10 靈氣。"
      },
      {
        "id": "sk_f_6",
        "name": "烈焰飛刃",
        "cost": 16,
        "cd": 2,
        "wuxing": "fire",
        "mult": 1.82,
        "penBonus": 0.1,
        "unlockRealm": 1,
        "unlockSecretCount": 0,
        "desc": "凝火成刃斬擊，造成 1.82 倍火系傷害。"
      },
      {
        "id": "sk_f_7",
        "name": "器靈共鳴擊",
        "cost": 18,
        "cd": 3,
        "wuxing": "fire",
        "mult": 1.95,
        "resonanceBoost": true,
        "unlockRealm": 1,
        "unlockSecretCount": 0,
        "desc": "引動身上法器共鳴，依五行共鳴放大傷害。"
      },
      {
        "id": "sk_f_8",
        "name": "赤楓燃脈",
        "cost": 14,
        "cd": 3,
        "wuxing": "fire",
        "mult": 1.3,
        "spiritGain": 20,
        "burnDmg": 14,
        "unlockRealm": 1,
        "unlockSecretCount": 0,
        "desc": "燃動經脈回氣 20 點，並灼燒目標。"
      },
      {
        "id": "sk_f_9",
        "name": "熔爐淬鋒",
        "cost": 16,
        "cd": 3,
        "wuxing": "fire",
        "mult": 1.5,
        "penBonus": 0.2,
        "critDmgBonus": 0.2,
        "unlockRealm": 2,
        "unlockSecretCount": 0,
        "desc": "高溫淬鍊攻勢，造成 1.5 倍傷害並提升 20% 穿透。"
      },
      {
        "id": "sk_f_10",
        "name": "炎心爆裂",
        "cost": 22,
        "cd": 3,
        "wuxing": "fire",
        "mult": 2.25,
        "burnDmg": 24,
        "unlockRealm": 2,
        "unlockSecretCount": 0,
        "desc": "引爆炎心造成 2.25 倍火系重創與高額灼燒。"
      },
      {
        "id": "sk_f_11",
        "name": "赤陽破陣式",
        "cost": 24,
        "cd": 4,
        "wuxing": "fire",
        "mult": 2.4,
        "penBonus": 0.28,
        "unlockRealm": 3,
        "unlockSecretCount": 0,
        "desc": "赤陽貫陣，造成 2.4 倍傷害並無視 28% 防禦。"
      },
      {
        "id": "sk_f_12",
        "name": "流火歸元",
        "cost": 20,
        "cd": 4,
        "wuxing": "fire",
        "mult": 1.2,
        "healSelf": 70,
        "spiritGain": 30,
        "unlockRealm": 3,
        "unlockSecretCount": 0,
        "desc": "收斂流火恢復 70 氣血與 30 靈氣。"
      },
      {
        "id": "sk_f_13",
        "name": "梧桐生炎擊",
        "cost": 26,
        "cd": 4,
        "wuxing": "fire",
        "mult": 2.55,
        "healSelf": 45,
        "spiritGain": 15,
        "unlockRealm": 3,
        "unlockSecretCount": 0,
        "desc": "火木相生共鳴重擊，造成 2.55 倍傷害並回血回氣。"
      },
      {
        "id": "sk_f_14",
        "name": "涅槃焚天",
        "cost": 32,
        "cd": 5,
        "wuxing": "fire",
        "mult": 2.9,
        "burnDmg": 35,
        "unlockRealm": 4,
        "unlockSecretCount": 0,
        "desc": "焚天烈焰重擊，造成 2.9 倍火系傷害與烈焰灼燒。"
      },
      {
        "id": "sk_f_15",
        "name": "離火神爐訣",
        "cost": 38,
        "cd": 5,
        "wuxing": "fire",
        "mult": 3.25,
        "penBonus": 0.3,
        "resonanceBoost": true,
        "unlockRealm": 4,
        "unlockSecretCount": 12,
        "desc": "離火閣鎮派秘訣，引動神爐之火打出極致共鳴傷害。"
      }
    ]
  },
  "earth": {
    "id": "earth",
    "name": "厚土宗",
    "wuxing": "earth",
    "specialty": "鍛造",
    "title": "土・厚土宗",
    "desc": "專精堅甲重器、實體防禦、抗震盪、受擊減傷與乾坤擴容。",
    "heartMethods": [
      {
        "id": "hm_earth_1",
        "name": "厚土鎮岳心法",
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "防禦 +10，土系攻擊 +4，抗震盪 +15%。",
        "bonus": {
          "def": 10,
          "wuxingAtk": {
            "earth": 4
          },
          "knockResist": 0.15
        }
      },
      {
        "id": "hm_earth_2",
        "name": "磐石固本訣",
        "unlockRealm": 1,
        "unlockSecretCount": 1,
        "desc": "氣血上限 +45，受擊減傷 +6%，防禦 +6。",
        "bonus": {
          "maxHp": 45,
          "dmgReducePct": 0.06,
          "def": 6
        }
      },
      {
        "id": "hm_earth_3",
        "name": "地脈承載功",
        "unlockRealm": 2,
        "unlockSecretCount": 1,
        "desc": "基礎儲物格數 +2，防禦 +10，全五行共鳴 +5%。",
        "bonus": {
          "bagCapBonus": 2,
          "def": 10,
          "wuxingResonance": 0.05
        }
      },
      {
        "id": "hm_earth_4",
        "name": "古篆鎮煞定神法",
        "unlockRealm": 3,
        "unlockSecretCount": 8,
        "desc": "煞氣侵蝕抗性 +22%，混亂抗性 +15%，受擊減傷 +6%。",
        "bonus": {
          "shaResist": 0.22,
          "confuseResist": 0.15,
          "dmgReducePct": 0.06
        }
      },
      {
        "id": "hm_earth_5",
        "name": "萬載歸藏典",
        "unlockRealm": 4,
        "unlockSecretCount": 15,
        "desc": "防禦 +28，氣血上限 +110，受擊減傷 +10%，全五行共鳴 +8%。",
        "bonus": {
          "def": 28,
          "maxHp": 110,
          "dmgReducePct": 0.1,
          "wuxingResonance": 0.08
        }
      }
    ],
    "skills": [
      {
        "id": "sk_e_1",
        "name": "厚土重拳",
        "cost": 8,
        "cd": 0,
        "wuxing": "earth",
        "mult": 1.2,
        "shield": 10,
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "沉穩土系重拳，造成 1.2 倍傷害並附帶 10 點護盾。"
      },
      {
        "id": "sk_e_2",
        "name": "鎮身鐵壁",
        "cost": 10,
        "cd": 2,
        "wuxing": "earth",
        "mult": 0.7,
        "shield": 45,
        "dmgReducePct": 0.15,
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "生成 45 點岩盾並獲得 15% 減傷 2 回合。"
      },
      {
        "id": "sk_e_3",
        "name": "地脈撼擊",
        "cost": 12,
        "cd": 2,
        "wuxing": "earth",
        "mult": 1.42,
        "enemyDebuff": {
          "atkPct": -0.1,
          "turns": 2
        },
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "震動地脈造成 1.42 倍土系傷害，削弱敵方攻勢。"
      },
      {
        "id": "sk_e_4",
        "name": "石髓護盾",
        "cost": 14,
        "cd": 3,
        "wuxing": "earth",
        "mult": 0.6,
        "shield": 60,
        "cleanse": true,
        "unlockRealm": 0,
        "unlockSecretCount": 1,
        "desc": "凝聚厚重石髓盾吸收 60 點傷害並淨化輕微干擾。"
      },
      {
        "id": "sk_e_5",
        "name": "歸藏穩氣",
        "cost": 10,
        "cd": 3,
        "wuxing": "earth",
        "mult": 0.6,
        "healSelf": 32,
        "spiritGain": 14,
        "unlockRealm": 0,
        "unlockSecretCount": 1,
        "desc": "穩固氣海，恢復 32 氣血與 14 靈氣。"
      },
      {
        "id": "sk_e_6",
        "name": "山岳壓頂",
        "cost": 18,
        "cd": 3,
        "wuxing": "earth",
        "mult": 1.85,
        "enemyDebuff": {
          "defPct": -0.15,
          "turns": 2
        },
        "unlockRealm": 1,
        "unlockSecretCount": 0,
        "desc": "如山岳壓頂造成 1.85 倍土系傷害並降低目標防禦。"
      },
      {
        "id": "sk_e_7",
        "name": "玄甲反震",
        "cost": 16,
        "cd": 3,
        "wuxing": "earth",
        "mult": 1.35,
        "shield": 65,
        "dmgReducePct": 0.14,
        "unlockRealm": 1,
        "unlockSecretCount": 0,
        "desc": "玄甲護體並反震，獲得 65 護盾與 14% 減傷。"
      },
      {
        "id": "sk_e_8",
        "name": "地氣通靈",
        "cost": 12,
        "cd": 4,
        "wuxing": "earth",
        "mult": 1.1,
        "spiritGain": 20,
        "lootBonusPct": 0.1,
        "unlockRealm": 1,
        "unlockSecretCount": 0,
        "desc": "感應地脈靈氣，恢復 20 靈氣並提升掉寶手感。"
      },
      {
        "id": "sk_e_9",
        "name": "碎岩裂甲",
        "cost": 20,
        "cd": 3,
        "wuxing": "earth",
        "mult": 2.05,
        "penBonus": 0.22,
        "unlockRealm": 2,
        "unlockSecretCount": 0,
        "desc": "以重勁裂甲，造成 2.05 倍傷害並附帶 22% 穿透。"
      },
      {
        "id": "sk_e_10",
        "name": "厚土鎮煞印",
        "cost": 18,
        "cd": 4,
        "wuxing": "earth",
        "mult": 1.4,
        "cleanse": true,
        "shield": 85,
        "unlockRealm": 2,
        "unlockSecretCount": 0,
        "desc": "鎮壓煞氣並凝聚 85 點護盾。"
      },
      {
        "id": "sk_e_11",
        "name": "鎮岳崩山擊",
        "cost": 26,
        "cd": 4,
        "wuxing": "earth",
        "mult": 2.5,
        "penBonus": 0.25,
        "unlockRealm": 3,
        "unlockSecretCount": 0,
        "desc": "崩山重擊，造成 2.5 倍土系傷害與 25% 穿透。"
      },
      {
        "id": "sk_e_12",
        "name": "古道守望",
        "cost": 22,
        "cd": 4,
        "wuxing": "earth",
        "mult": 0.8,
        "healSelf": 125,
        "shield": 110,
        "unlockRealm": 3,
        "unlockSecretCount": 0,
        "desc": "恢復 125 氣血並生成 110 點厚盾。"
      },
      {
        "id": "sk_e_13",
        "name": "地脈歸流",
        "cost": 24,
        "cd": 4,
        "wuxing": "earth",
        "mult": 1.5,
        "spiritGain": 34,
        "healSelf": 65,
        "unlockRealm": 3,
        "unlockSecretCount": 0,
        "desc": "引動地脈回流，恢復 34 靈氣與 65 氣血。"
      },
      {
        "id": "sk_e_14",
        "name": "不動明王式",
        "cost": 30,
        "cd": 5,
        "wuxing": "earth",
        "mult": 1.8,
        "shield": 160,
        "dmgReducePct": 0.22,
        "unlockRealm": 4,
        "unlockSecretCount": 0,
        "desc": "不動如山，獲得 160 護盾與 22% 減傷。"
      },
      {
        "id": "sk_e_15",
        "name": "大歸藏鎮岳訣",
        "cost": 36,
        "cd": 5,
        "wuxing": "earth",
        "mult": 3.05,
        "shield": 140,
        "penBonus": 0.25,
        "unlockRealm": 4,
        "unlockSecretCount": 12,
        "desc": "厚土宗鎮派秘訣，重創敵人並凝聚歸藏巨盾。"
      }
    ]
  },
  "metal": {
    "id": "metal",
    "name": "銳金殿",
    "wuxing": "metal",
    "specialty": "陣法",
    "title": "金・銳金殿",
    "desc": "專精鋒芒攻伐、陣勢壓制、破防穿透與高暴擊連擊。",
    "heartMethods": [
      {
        "id": "hm_metal_1",
        "name": "銳金破陣心法",
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "金系攻擊 +5，穿透率 +8%，暴擊率 +5%。",
        "bonus": {
          "wuxingAtk": {
            "metal": 5
          },
          "penRate": 0.08,
          "critRate": 0.05
        }
      },
      {
        "id": "hm_metal_2",
        "name": "陣勢通明訣",
        "unlockRealm": 1,
        "unlockSecretCount": 1,
        "desc": "全五行共鳴 +6%，攻勢 +5，每回合回氣 +2。",
        "bonus": {
          "wuxingResonance": 0.06,
          "atk": 5,
          "spiritRegen": 2
        }
      },
      {
        "id": "hm_metal_3",
        "name": "金戈凌厲功",
        "unlockRealm": 2,
        "unlockSecretCount": 1,
        "desc": "身法 +7，暴擊傷害 +18%，暴擊率 +5%。",
        "bonus": {
          "agi": 7,
          "critDmgBonus": 0.18,
          "critRate": 0.05
        }
      },
      {
        "id": "hm_metal_4",
        "name": "劍心守正定神法",
        "unlockRealm": 3,
        "unlockSecretCount": 8,
        "desc": "幻象混亂抗性 +20%，穿透率 +10%，攻勢 +8。",
        "bonus": {
          "confuseResist": 0.2,
          "penRate": 0.1,
          "atk": 8
        }
      },
      {
        "id": "hm_metal_5",
        "name": "九天銳金典",
        "unlockRealm": 4,
        "unlockSecretCount": 15,
        "desc": "金系攻擊 +15，穿透率 +16%，暴擊傷害 +25%。",
        "bonus": {
          "wuxingAtk": {
            "metal": 15
          },
          "penRate": 0.16,
          "critDmgBonus": 0.25
        }
      }
    ],
    "skills": [
      {
        "id": "sk_m_1",
        "name": "鋒芒刺擊",
        "cost": 8,
        "cd": 0,
        "wuxing": "metal",
        "mult": 1.25,
        "penBonus": 0.1,
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "基礎金系刺擊，造成 1.25 倍傷害並附帶 10% 穿透。"
      },
      {
        "id": "sk_m_2",
        "name": "聚陣起式",
        "cost": 10,
        "cd": 2,
        "wuxing": "metal",
        "mult": 1.1,
        "critBonus": 0.15,
        "stackGain": {
          "name": "銳金鋒勢",
          "max": 3
        },
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "起陣聚鋒，疊加 1 層「銳金鋒勢」並提升 15% 暴擊率。"
      },
      {
        "id": "sk_m_3",
        "name": "破甲斬",
        "cost": 12,
        "cd": 2,
        "wuxing": "metal",
        "mult": 1.45,
        "enemyDebuff": {
          "defPct": -0.18,
          "turns": 2
        },
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "破甲斬擊，造成 1.45 倍傷害並降低目標 18% 防禦。"
      },
      {
        "id": "sk_m_4",
        "name": "金戈護身",
        "cost": 10,
        "cd": 2,
        "wuxing": "metal",
        "mult": 0.8,
        "shield": 26,
        "defBonus": 8,
        "unlockRealm": 0,
        "unlockSecretCount": 1,
        "desc": "金氣護身生成 26 點護盾並提升防禦。"
      },
      {
        "id": "sk_m_5",
        "name": "破霧尋鋒",
        "cost": 10,
        "cd": 3,
        "wuxing": "metal",
        "mult": 1.15,
        "cleanse": true,
        "eventBonusPct": 0.1,
        "unlockRealm": 0,
        "unlockSecretCount": 1,
        "desc": "鋒芒破霧，清除干擾並提升探索奇遇手感。"
      },
      {
        "id": "sk_m_6",
        "name": "連鋒雙斬",
        "cost": 16,
        "cd": 2,
        "wuxing": "metal",
        "mult": 1.85,
        "critBonus": 0.12,
        "unlockRealm": 1,
        "unlockSecretCount": 0,
        "desc": "雙段金刃連斬，造成 1.85 倍傷害與額外暴擊率。"
      },
      {
        "id": "sk_m_7",
        "name": "陣紋鎖敵",
        "cost": 18,
        "cd": 3,
        "wuxing": "metal",
        "mult": 1.75,
        "enemyDebuff": {
          "defPct": -0.22,
          "atkPct": -0.1,
          "turns": 2
        },
        "unlockRealm": 1,
        "unlockSecretCount": 0,
        "desc": "陣紋鎖敵，削弱目標防禦與攻擊 2 回合。"
      },
      {
        "id": "sk_m_8",
        "name": "戰意沸騰",
        "cost": 14,
        "cd": 3,
        "wuxing": "metal",
        "mult": 1.35,
        "spiritGain": 18,
        "critDmgBonus": 0.18,
        "unlockRealm": 1,
        "unlockSecretCount": 0,
        "desc": "戰意高昂，恢復 18 靈氣並提升暴擊傷害。"
      },
      {
        "id": "sk_m_9",
        "name": "斷兵裂刃",
        "cost": 20,
        "cd": 3,
        "wuxing": "metal",
        "mult": 2.15,
        "penBonus": 0.28,
        "unlockRealm": 2,
        "unlockSecretCount": 0,
        "desc": "高穿透裂刃斬，造成 2.15 倍傷害與 28% 穿透。"
      },
      {
        "id": "sk_m_10",
        "name": "劍氣縱橫",
        "cost": 22,
        "cd": 3,
        "wuxing": "metal",
        "mult": 2.3,
        "critBonus": 0.18,
        "unlockRealm": 2,
        "unlockSecretCount": 0,
        "desc": "劍氣縱橫交錯，造成 2.3 倍金系傷害與高暴擊率。"
      },
      {
        "id": "sk_m_11",
        "name": "破陣一擊",
        "cost": 26,
        "cd": 4,
        "wuxing": "metal",
        "mult": 2.6,
        "penBonus": 0.32,
        "unlockRealm": 3,
        "unlockSecretCount": 0,
        "desc": "集中鋒芒破陣，造成 2.6 倍重擊與 32% 穿透。"
      },
      {
        "id": "sk_m_12",
        "name": "金煞凝神",
        "cost": 18,
        "cd": 4,
        "wuxing": "metal",
        "mult": 1.3,
        "cleanse": true,
        "spiritGain": 28,
        "unlockRealm": 3,
        "unlockSecretCount": 0,
        "desc": "凝神散煞，恢復 28 靈氣並淨化異常。"
      },
      {
        "id": "sk_m_13",
        "name": "天罡破陣式",
        "cost": 28,
        "cd": 4,
        "wuxing": "metal",
        "mult": 2.75,
        "penBonus": 0.3,
        "resonanceBoost": true,
        "unlockRealm": 3,
        "unlockSecretCount": 0,
        "desc": "天罡破陣，結合五行共鳴造成 2.75 倍重創。"
      },
      {
        "id": "sk_m_14",
        "name": "凌霄斬魔",
        "cost": 32,
        "cd": 5,
        "wuxing": "metal",
        "mult": 3,
        "critDmgBonus": 0.35,
        "unlockRealm": 4,
        "unlockSecretCount": 0,
        "desc": "凌霄一斬，造成 3.0 倍金系傷害與高暴擊倍率。"
      },
      {
        "id": "sk_m_15",
        "name": "銳金歸元破陣訣",
        "cost": 38,
        "cd": 5,
        "wuxing": "metal",
        "mult": 3.4,
        "penBonus": 0.38,
        "critBonus": 0.2,
        "unlockRealm": 4,
        "unlockSecretCount": 12,
        "desc": "銳金殿鎮派秘訣，鋒芒貫穿敵陣打出極致破防傷害。"
      }
    ]
  },
  "water": {
    "id": "water",
    "name": "玄水派",
    "wuxing": "water",
    "specialty": "符修",
    "title": "水・玄水派",
    "desc": "專精水澤靈流、靈符通玄、破幻定神、水下適應與控場。",
    "heartMethods": [
      {
        "id": "hm_water_1",
        "name": "玄水通玄心法",
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "水系攻擊 +5，水下適應 +20%，每回合回氣 +2。",
        "bonus": {
          "wuxingAtk": {
            "water": 5
          },
          "waterAdapt": 0.2,
          "spiritRegen": 2
        }
      },
      {
        "id": "hm_water_2",
        "name": "靈符化境訣",
        "unlockRealm": 1,
        "unlockSecretCount": 1,
        "desc": "技能靈氣消耗 -8%，每回合回氣 +3，全五行共鳴 +5%。",
        "bonus": {
          "spiritCostRedPct": 0.08,
          "spiritRegen": 3,
          "wuxingResonance": 0.05
        }
      },
      {
        "id": "hm_water_3",
        "name": "鏡水無波功",
        "unlockRealm": 2,
        "unlockSecretCount": 1,
        "desc": "幻象混亂抗性 +24%，閃避率 +6%，煞氣抗性 +12%。",
        "bonus": {
          "confuseResist": 0.24,
          "dodgeRate": 0.06,
          "shaResist": 0.12
        }
      },
      {
        "id": "hm_water_4",
        "name": "寒潭養氣定神法",
        "unlockRealm": 3,
        "unlockSecretCount": 8,
        "desc": "極寒抗性 +22%，每回合回氣 +4，氣血上限 +50。",
        "bonus": {
          "coldResist": 0.22,
          "spiritRegen": 4,
          "maxHp": 50
        }
      },
      {
        "id": "hm_water_5",
        "name": "太陰玄水典",
        "unlockRealm": 4,
        "unlockSecretCount": 15,
        "desc": "水系攻擊 +14，混亂抗性 +25%，每回合回氣 +6，共鳴 +10%。",
        "bonus": {
          "wuxingAtk": {
            "water": 14
          },
          "confuseResist": 0.25,
          "spiritRegen": 6,
          "wuxingResonance": 0.1
        }
      }
    ],
    "skills": [
      {
        "id": "sk_wt_1",
        "name": "寒流擊",
        "cost": 8,
        "cd": 0,
        "wuxing": "water",
        "mult": 1.2,
        "enemyDebuff": {
          "atkPct": -0.08,
          "turns": 1
        },
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "基礎水系寒流攻擊，微幅遲滯敵人攻勢。"
      },
      {
        "id": "sk_wt_2",
        "name": "通玄聚靈",
        "cost": 8,
        "cd": 2,
        "wuxing": "water",
        "mult": 1,
        "spiritGain": 20,
        "stackGain": {
          "name": "玄水通玄",
          "max": 3
        },
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "引水聚靈恢復 20 靈氣，並疊加 1 層「玄水通玄」。"
      },
      {
        "id": "sk_wt_3",
        "name": "水幕護體",
        "cost": 10,
        "cd": 2,
        "wuxing": "water",
        "mult": 0.6,
        "shield": 34,
        "confuseResist": 0.12,
        "unlockRealm": 0,
        "unlockSecretCount": 0,
        "desc": "凝聚水幕護盾吸收 34 點傷害並穩固心神。"
      },
      {
        "id": "sk_wt_4",
        "name": "破幻清神",
        "cost": 10,
        "cd": 2,
        "wuxing": "water",
        "mult": 0.8,
        "cleanse": true,
        "confuseResist": 0.24,
        "unlockRealm": 0,
        "unlockSecretCount": 1,
        "desc": "水鏡破幻，解除干擾並提升 24% 混亂抗性。"
      },
      {
        "id": "sk_wt_5",
        "name": "避水游身",
        "cost": 10,
        "cd": 3,
        "wuxing": "water",
        "mult": 0.9,
        "dodgeBonus": 0.15,
        "waterAdapt": 0.2,
        "unlockRealm": 0,
        "unlockSecretCount": 1,
        "desc": "身法如游魚，提升 15% 閃避與水下適應。"
      },
      {
        "id": "sk_wt_6",
        "name": "冰魄寒刺",
        "cost": 16,
        "cd": 2,
        "wuxing": "water",
        "mult": 1.8,
        "enemyDebuff": {
          "atkPct": -0.14,
          "turns": 2
        },
        "unlockRealm": 1,
        "unlockSecretCount": 0,
        "desc": "寒冰凝刺突襲，造成 1.8 倍水系傷害並削弱目標。"
      },
      {
        "id": "sk_wt_7",
        "name": "靈符附魔",
        "cost": 16,
        "cd": 3,
        "wuxing": "water",
        "mult": 1.55,
        "spiritGain": 15,
        "resonanceBoost": true,
        "unlockRealm": 1,
        "unlockSecretCount": 0,
        "desc": "符意附魔共鳴攻擊，恢復 15 靈氣。"
      },
      {
        "id": "sk_wt_8",
        "name": "寒潭定波",
        "cost": 14,
        "cd": 3,
        "wuxing": "water",
        "mult": 1.1,
        "cleanse": true,
        "healSelf": 42,
        "spiritGain": 16,
        "unlockRealm": 1,
        "unlockSecretCount": 0,
        "desc": "平息躁動，恢復 42 氣血與 16 靈氣並淨化異常。"
      },
      {
        "id": "sk_wt_9",
        "name": "潮汐湧流",
        "cost": 20,
        "cd": 3,
        "wuxing": "water",
        "mult": 2.1,
        "enemyDebuff": {
          "defPct": -0.16,
          "turns": 2
        },
        "unlockRealm": 2,
        "unlockSecretCount": 0,
        "desc": "潮汐巨浪衝擊，造成 2.1 倍傷害並削弱敵防。"
      },
      {
        "id": "sk_wt_10",
        "name": "玄水通靈眼",
        "cost": 14,
        "cd": 4,
        "wuxing": "water",
        "mult": 1.2,
        "eventBonusPct": 0.14,
        "lootBonusPct": 0.1,
        "spiritGain": 14,
        "unlockRealm": 2,
        "unlockSecretCount": 0,
        "desc": "通靈眼看穿虛實，提升奇遇、掉寶與回氣。"
      },
      {
        "id": "sk_wt_11",
        "name": "霜華封脈",
        "cost": 24,
        "cd": 4,
        "wuxing": "water",
        "mult": 2.4,
        "enemyDebuff": {
          "atkPct": -0.2,
          "turns": 2
        },
        "unlockRealm": 3,
        "unlockSecretCount": 0,
        "desc": "霜華封脈重擊，造成 2.4 倍水系傷害並重創敵方攻勢。"
      },
      {
        "id": "sk_wt_12",
        "name": "清音回氣",
        "cost": 20,
        "cd": 4,
        "wuxing": "water",
        "mult": 0.9,
        "healSelf": 85,
        "spiritGain": 36,
        "unlockRealm": 3,
        "unlockSecretCount": 0,
        "desc": "清音滌心，恢復 85 氣血與 36 靈氣。"
      },
      {
        "id": "sk_wt_13",
        "name": "深淵渦流擊",
        "cost": 26,
        "cd": 4,
        "wuxing": "water",
        "mult": 2.55,
        "penBonus": 0.18,
        "unlockRealm": 3,
        "unlockSecretCount": 0,
        "desc": "捲動深淵渦流造成 2.55 倍傷害與 18% 穿透。"
      },
      {
        "id": "sk_wt_14",
        "name": "太陰護靈",
        "cost": 28,
        "cd": 5,
        "wuxing": "water",
        "mult": 1.4,
        "shield": 135,
        "spiritGain": 28,
        "confuseResist": 0.25,
        "unlockRealm": 4,
        "unlockSecretCount": 0,
        "desc": "太陰護體生成 135 護盾，回氣 28 並大幅抗混亂。"
      },
      {
        "id": "sk_wt_15",
        "name": "玄水太虛通玄訣",
        "cost": 36,
        "cd": 5,
        "wuxing": "water",
        "mult": 3.15,
        "spiritGain": 40,
        "resonanceBoost": true,
        "unlockRealm": 4,
        "unlockSecretCount": 12,
        "desc": "玄水派鎮派秘訣，引動太陰通玄之力打出極致水靈重擊。"
      }
    ]
  }
};

const MATERIALS = {
  "qinglu_grass": {
    "id": "qinglu_grass",
    "name": "清露草",
    "tier": 1,
    "source": "explore",
    "price": 18,
    "desc": "林地溪畔常見，偏回氣回血與溫和調理。"
  },
  "spirit_shard": {
    "id": "spirit_shard",
    "name": "靈石碎屑",
    "tier": 1,
    "source": "explore",
    "price": 22,
    "desc": "碎石斷崖易撿，10 顆可合成 1 顆靈石或作煉製基礎。"
  },
  "ancient_vine": {
    "id": "ancient_vine",
    "name": "古藤纖維",
    "tier": 1,
    "source": "explore",
    "price": 20,
    "desc": "韌性極高，適合製衣、捆縛與穩固器胚。"
  },
  "pure_spring": {
    "id": "pure_spring",
    "name": "淨心泉水",
    "tier": 1,
    "source": "explore",
    "price": 18,
    "desc": "清潭渡口可取，能降躁洗去輕微干擾。"
  },
  "earth_sand": {
    "id": "earth_sand",
    "name": "地脈砂石",
    "tier": 1,
    "source": "explore",
    "price": 20,
    "desc": "山脈古道常見，帶厚重氣息，適合塑形與鎮壓。"
  },
  "ink_paper": {
    "id": "ink_paper",
    "name": "古墨靈紙",
    "tier": 1,
    "source": "explore",
    "price": 24,
    "desc": "渡口古碑可尋，畫符與刻陣的基礎紙材。"
  },
  "immortal_dew": {
    "id": "immortal_dew",
    "name": "仙泉靈露",
    "tier": 2,
    "source": "explore",
    "price": 55,
    "desc": "清靈泉眼可取，滋陰補氣、提純與穩固經脈。"
  },
  "bamboo_core": {
    "id": "bamboo_core",
    "name": "翠竹嫩芯",
    "tier": 2,
    "source": "explore",
    "price": 52,
    "desc": "柔韌帶靈性，適合器胚、共鳴與調理。"
  },
  "mirage_kelp": {
    "id": "mirage_kelp",
    "name": "蜃氣海藻",
    "tier": 2,
    "source": "explore",
    "price": 58,
    "desc": "潮汐迷霧水畔可採，帶清神破幻之氣。"
  },
  "wood_resin": {
    "id": "wood_resin",
    "name": "青木樹脂",
    "tier": 2,
    "source": "explore",
    "price": 54,
    "desc": "古木深處可刮取，生肌續脈與木系調理。"
  },
  "seal_stone": {
    "id": "seal_stone",
    "name": "古篆石髓",
    "tier": 2,
    "source": "explore",
    "price": 65,
    "desc": "古墟石窟可採，蘊含禁制與擴容靈紋。"
  },
  "qiongzhou_herb": {
    "id": "qiongzhou_herb",
    "name": "仙洲瓊草",
    "tier": 3,
    "source": "explore",
    "price": 140,
    "desc": "仙洲淨地稀有採集，藥效純淨綿長，高階丹陣主材。"
  },
  "jade_dew_bud": {
    "id": "jade_dew_bud",
    "name": "玉露花蕊",
    "tier": 3,
    "source": "explore",
    "price": 145,
    "desc": "靈脈源頭稀有採集，洗髓伐毛，高階續航核心。"
  },
  "starlight_herb": {
    "id": "starlight_herb",
    "name": "星輝草",
    "tier": 3,
    "source": "explore",
    "price": 150,
    "desc": "星落斷崖稀有採集，通靈悟道，高階丹符關鍵。"
  },
  "obsidian_stone": {
    "id": "obsidian_stone",
    "name": "黑曜海石",
    "tier": 2,
    "source": "dungeon",
    "price": 62,
    "desc": "深海暗流副本掉落，質地沉凝，適合鎮煞與重鍛。"
  },
  "purple_lingzhi": {
    "id": "purple_lingzhi",
    "name": "千年紫芝孢子",
    "tier": 2,
    "source": "dungeon",
    "price": 68,
    "desc": "芝靈古坡副本掉落，藥力醇厚，偏回血培元。"
  },
  "mirror_shard": {
    "id": "mirror_shard",
    "name": "古鏡殘片",
    "tier": 2,
    "source": "dungeon",
    "price": 66,
    "desc": "照影鏡湖副本掉落，映照虛實，適合破妄器陣。"
  },
  "cold_mercury": {
    "id": "cold_mercury",
    "name": "寒潭水銀",
    "tier": 2,
    "source": "dungeon",
    "price": 64,
    "desc": "寒潭深淵副本掉落，冷冽通脈與鎮火寒陣。"
  },
  "maple_leaf": {
    "id": "maple_leaf",
    "name": "赤楓靈葉",
    "tier": 2,
    "source": "dungeon",
    "price": 62,
    "desc": "丹楓狐嶺副本掉落，溫陽散寒，帶火木靈氣。"
  },
  "tortoise_shell": {
    "id": "tortoise_shell",
    "name": "玄龜甲片",
    "tier": 2,
    "source": "dungeon",
    "price": 72,
    "desc": "玄甲龜潭副本掉落，厚重堅韌，頂級防禦與抗震盪。"
  },
  "broken_sword_iron": {
    "id": "broken_sword_iron",
    "name": "古劍殘鐵",
    "tier": 2,
    "source": "dungeon",
    "price": 70,
    "desc": "凌霄劍崖副本掉落，殘留劍意，適合鋒銳破陣。"
  },
  "qingluan_plume": {
    "id": "qingluan_plume",
    "name": "青鸞落羽",
    "tier": 2,
    "source": "dungeon",
    "price": 68,
    "desc": "青鸞翠谷副本掉落，輕靈御風，適合身法閃避。"
  },
  "flame_ore": {
    "id": "flame_ore",
    "name": "赤炎礦石",
    "tier": 2,
    "source": "dungeon",
    "price": 70,
    "desc": "赤焰熔谷副本掉落，蘊含熾熱火氣，適合火系煉器。"
  },
  "furnace_iron": {
    "id": "furnace_iron",
    "name": "熔爐黑鐵",
    "tier": 2,
    "source": "dungeon",
    "price": 74,
    "desc": "赤焰熔谷副本掉落，耐高溫核心，適合重甲鎮火。"
  },
  "thick_earth_stone": {
    "id": "thick_earth_stone",
    "name": "厚土精石",
    "tier": 2,
    "source": "dungeon",
    "price": 72,
    "desc": "厚土山脈副本掉落，厚重沉穩，強化土防與氣血。"
  },
  "phoenix_ash": {
    "id": "phoenix_ash",
    "name": "鳳羽灰燼",
    "tier": 3,
    "source": "dungeon",
    "price": 175,
    "desc": "丹梧炎峰高階副本掉落，帶涅槃火意，高階珍材。"
  },
  "wutong_branch": {
    "id": "wutong_branch",
    "name": "梧桐神木枝",
    "tier": 3,
    "source": "dungeon",
    "price": 170,
    "desc": "丹梧炎峰高階副本掉落，木火雙靈俱足。"
  },
  "qilin_fur": {
    "id": "qilin_fur",
    "name": "瑞獸靈毛",
    "tier": 3,
    "source": "dungeon",
    "price": 185,
    "desc": "祥瑞仙洲高階副本掉落，祥瑞氣息濃郁，提升奇遇掉寶。"
  },
  "cloud_crystal": {
    "id": "cloud_crystal",
    "name": "凝雲靈晶",
    "tier": 3,
    "source": "dungeon",
    "price": 190,
    "desc": "祥雲靈脈源高階副本掉落，聚靈核心，強化回氣與共鳴。"
  },
  "ice_core": {
    "id": "ice_core",
    "name": "冰魄晶核",
    "tier": 3,
    "source": "dungeon",
    "price": 180,
    "desc": "寒玉雪山高階副本掉落，寒冰靈氣凝結，極寒與水系高階料。"
  },
  "snow_lotus": {
    "id": "snow_lotus",
    "name": "雪山冰蓮",
    "tier": 3,
    "source": "dungeon",
    "price": 185,
    "desc": "寒玉雪山高階副本掉落，鎮心寒藥，抗混亂封魔聖品。"
  },
  "star_meteor_stone": {
    "id": "star_meteor_stone",
    "name": "星隕碎石",
    "tier": 3,
    "source": "dungeon",
    "price": 200,
    "desc": "星落斷崖高階副本掉落，稀有星鐵，全五行共鳴重寶。"
  }
};

const EQUIPMENTS = {
  "init_bangle_main": {
    "id": "init_bangle_main",
    "slot": "bangle_main",
    "name": "初行本命鐲",
    "wuxing": "none",
    "tier": 1,
    "price": 0,
    "locked": true,
    "desc": "右一本命鐲（鎖定可升 1～10 階）：靈氣上限 +20、每回合回氣 +2、全屬性共鳴 +3%。",
    "stats": {
      "maxSpirit": 20,
      "spiritRegen": 2,
      "wuxingResonance": 0.03
    }
  },
  "init_bangle_r2": {
    "id": "init_bangle_r2",
    "slot": "bangle",
    "name": "初行素環鐲",
    "wuxing": "none",
    "tier": 1,
    "price": 40,
    "desc": "初始右二鐲：氣血上限 +15、每回合回氣 +1。",
    "stats": {
      "maxHp": 15,
      "spiritRegen": 1
    }
  },
  "init_bangle_l1": {
    "id": "init_bangle_l1",
    "slot": "bangle",
    "name": "初行游心鐲",
    "wuxing": "none",
    "tier": 1,
    "price": 40,
    "desc": "初始左一鐲：探索靈氣消耗 -2%、閃避率 +3%。",
    "stats": {
      "exploreCostRedPct": 0.02,
      "dodgeRate": 0.03
    }
  },
  "init_bangle_l2": {
    "id": "init_bangle_l2",
    "slot": "bangle",
    "name": "初行守拙鐲",
    "wuxing": "none",
    "tier": 1,
    "price": 40,
    "desc": "初始左二鐲：防禦 +4、戰鬥結束金幣 +3%。",
    "stats": {
      "def": 4,
      "goldGainPct": 0.03
    }
  },
  "init_pendant": {
    "id": "init_pendant",
    "slot": "pendant",
    "name": "初行定心佩",
    "wuxing": "none",
    "tier": 1,
    "price": 45,
    "desc": "初始玉佩：幻象混亂抗性 +8%、奇遇觸發機率 +3%。",
    "stats": {
      "confuseResist": 0.08,
      "eventBonusPct": 0.03
    }
  },
  "init_robe": {
    "id": "init_robe",
    "slot": "robe",
    "name": "初行布道袍",
    "wuxing": "none",
    "tier": 1,
    "price": 45,
    "desc": "初始法衣：防禦 +6、環境抗性（極熱／極寒） +5%。",
    "stats": {
      "def": 6,
      "heatResist": 0.05,
      "coldResist": 0.05
    }
  },
  "init_bag": {
    "id": "init_bag",
    "slot": "bag",
    "name": "初行布囊",
    "wuxing": "none",
    "tier": 1,
    "price": 45,
    "bagCap": 6,
    "desc": "初始行囊：可攜帶物品格數 +6、行囊內五行物件金幣加成 +2%。",
    "stats": {
      "bagCap": 6,
      "goldGainPct": 0.02
    }
  },
  "mt_diezhang": {
    "id": "mt_diezhang",
    "slot": "bangle",
    "name": "疊嶂鎮岳鐲",
    "wuxing": "earth",
    "tier": 2,
    "price": 240,
    "desc": "山川系鐲：土系防禦 +14%、抗擊退／震盪 +10%。",
    "stats": {
      "wuxingDefPct": {
        "earth": 0.14
      },
      "knockResist": 0.1
    }
  },
  "mt_qianren": {
    "id": "mt_qianren",
    "slot": "bangle",
    "name": "千仞斷崖鐲",
    "wuxing": "metal",
    "tier": 2,
    "price": 250,
    "desc": "山川系鐲：金系攻擊 +13%、暴擊傷害 +10%。",
    "stats": {
      "wuxingAtkPct": {
        "metal": 0.13
      },
      "critDmgBonus": 0.1
    }
  },
  "mt_hangu": {
    "id": "mt_hangu",
    "slot": "bangle",
    "name": "寒谷冰魄鐲",
    "wuxing": "water",
    "tier": 2,
    "price": 250,
    "desc": "山川系鐲：水系傷害 +12%、極寒抗性 +18%。",
    "stats": {
      "wuxingAtkPct": {
        "water": 0.12
      },
      "coldResist": 0.18
    }
  },
  "mt_chibi": {
    "id": "mt_chibi",
    "slot": "bangle",
    "name": "赤壁熔岩鐲",
    "wuxing": "fire",
    "tier": 2,
    "price": 260,
    "desc": "山川系鐲：火系攻擊 +15%、極熱抗性 +18%，但回氣 -5。",
    "stats": {
      "wuxingAtkPct": {
        "fire": 0.15
      },
      "heatResist": 0.18,
      "spiritRegen": -5
    }
  },
  "pl_guteng": {
    "id": "pl_guteng",
    "slot": "bangle",
    "name": "古藤纏靈鐲",
    "wuxing": "wood",
    "tier": 2,
    "price": 250,
    "desc": "草木系鐲：木系效果 +14%、每回合回氣 +4，草木奇遇 +6%。",
    "stats": {
      "wuxingAtkPct": {
        "wood": 0.14
      },
      "spiritRegen": 4,
      "eventBonusPct": 0.06
    }
  },
  "pl_lingzhi": {
    "id": "pl_lingzhi",
    "slot": "bangle",
    "name": "靈芝蘊氣鐲",
    "wuxing": "wood",
    "tier": 2,
    "price": 245,
    "desc": "草木系鐲：氣血上限 +35、每次回血效果 +10%。",
    "stats": {
      "maxHp": 35,
      "healBonusPct": 0.1
    }
  },
  "pl_hongfeng": {
    "id": "pl_hongfeng",
    "slot": "bangle",
    "name": "紅楓棲焰鐲",
    "wuxing": "fire",
    "tier": 2,
    "price": 255,
    "desc": "草木系鐲：火系與木系共鳴 +10%、戰鬥結束金幣 +6%。",
    "stats": {
      "wuxingResonance": 0.1,
      "goldGainPct": 0.06
    }
  },
  "pl_qingluo": {
    "id": "pl_qingluo",
    "slot": "bangle",
    "name": "青蘿垂露鐲",
    "wuxing": "water",
    "tier": 2,
    "price": 255,
    "desc": "草木系鐲：水系回氣 +6、幻象混亂抗性 +10%。",
    "stats": {
      "spiritRegen": 6,
      "confuseResist": 0.1
    }
  },
  "eq_qingyun_pendant": {
    "id": "eq_qingyun_pendant",
    "slot": "pendant",
    "name": "青雲殘卷佩",
    "wuxing": "metal",
    "tier": 1,
    "price": 180,
    "desc": "玉佩：奇遇機率 +8%、回氣 +3。",
    "stats": {
      "eventBonusPct": 0.08,
      "spiritRegen": 3
    }
  },
  "eq_yanbo_robe": {
    "id": "eq_yanbo_robe",
    "slot": "robe",
    "name": "煙波輕紗袍",
    "wuxing": "water",
    "tier": 1,
    "price": 185,
    "desc": "法衣：閃避 +6%、探索消耗 -4%。",
    "stats": {
      "dodgeRate": 0.06,
      "exploreCostRedPct": 0.04
    }
  },
  "eq_lujiao_bangle": {
    "id": "eq_lujiao_bangle",
    "slot": "bangle",
    "name": "鹿角清泉鐲",
    "wuxing": "wood",
    "tier": 1,
    "price": 190,
    "desc": "鐲：木系效果 +12%、每回合回氣 +5。",
    "stats": {
      "wuxingAtkPct": {
        "wood": 0.12
      },
      "spiritRegen": 5
    }
  },
  "eq_jiaozhu_bangle": {
    "id": "eq_jiaozhu_bangle",
    "slot": "bangle",
    "name": "鮫珠凝波鐲",
    "wuxing": "water",
    "tier": 2,
    "price": 310,
    "desc": "鐲：水系技能 +14%、水下適應 +25%。",
    "stats": {
      "wuxingAtkPct": {
        "water": 0.14
      },
      "waterAdapt": 0.25
    }
  },
  "eq_dinghai_robe": {
    "id": "eq_dinghai_robe",
    "slot": "robe",
    "name": "定海蜃紗披帛",
    "wuxing": "water",
    "tier": 2,
    "price": 320,
    "desc": "法衣：幻象混亂抗性 +16%、水系抗性 +12%。",
    "stats": {
      "confuseResist": 0.16,
      "coldResist": 0.12
    }
  },
  "eq_zizhi_bangle": {
    "id": "eq_zizhi_bangle",
    "slot": "bangle",
    "name": "紫芝蘊靈鐲",
    "wuxing": "wood",
    "tier": 2,
    "price": 310,
    "desc": "鐲：氣血上限 +45、回血效果 +14%。",
    "stats": {
      "maxHp": 45,
      "healBonusPct": 0.14
    }
  },
  "eq_wanmu_bangle": {
    "id": "eq_wanmu_bangle",
    "slot": "bangle",
    "name": "萬木盤根鐲",
    "wuxing": "wood",
    "tier": 2,
    "price": 320,
    "desc": "鐲：木系效果 +15%、草木奇遇 +8%。",
    "stats": {
      "wuxingAtkPct": {
        "wood": 0.15
      },
      "eventBonusPct": 0.08
    }
  },
  "eq_zhaoying_pendant": {
    "id": "eq_zhaoying_pendant",
    "slot": "pendant",
    "name": "照影破妄佩",
    "wuxing": "water",
    "tier": 2,
    "price": 360,
    "desc": "玉佩：幻象混亂抗性 +20%、五行共鳴 +5%。",
    "stats": {
      "confuseResist": 0.2,
      "wuxingResonance": 0.05
    }
  },
  "eq_shuijing_bangle": {
    "id": "eq_shuijing_bangle",
    "slot": "bangle",
    "name": "水鏡流光鐲",
    "wuxing": "water",
    "tier": 2,
    "price": 360,
    "desc": "鐲：水系穿透 +11%、閃避 +6%。",
    "stats": {
      "penRate": 0.11,
      "dodgeRate": 0.06
    }
  },
  "eq_danfeng_bangle": {
    "id": "eq_danfeng_bangle",
    "slot": "bangle",
    "name": "丹楓狐火鐲",
    "wuxing": "fire",
    "tier": 2,
    "price": 350,
    "desc": "鐲：火系攻擊 +15%、戰鬥金幣 +8%。",
    "stats": {
      "wuxingAtkPct": {
        "fire": 0.15
      },
      "goldGainPct": 0.08
    }
  },
  "eq_xuanjia_bangle": {
    "id": "eq_xuanjia_bangle",
    "slot": "bangle",
    "name": "玄甲鎮岳鐲",
    "wuxing": "earth",
    "tier": 2,
    "price": 380,
    "desc": "鐲：土系防禦 +18%、受擊減傷 +8%、抗震盪 +12%。",
    "stats": {
      "wuxingDefPct": {
        "earth": 0.18
      },
      "dmgReducePct": 0.08,
      "knockResist": 0.12
    }
  },
  "eq_guizang_bag": {
    "id": "eq_guizang_bag",
    "slot": "bag",
    "name": "歸藏乾坤袋",
    "wuxing": "earth",
    "tier": 2,
    "price": 420,
    "bagCap": 10,
    "desc": "行囊：容量 +10、行囊內五行物件加成 +5%。",
    "stats": {
      "bagCap": 10,
      "goldGainPct": 0.05
    }
  },
  "eq_qingluan_bangle": {
    "id": "eq_qingluan_bangle",
    "slot": "bangle",
    "name": "青鸞聽風鐲",
    "wuxing": "wood",
    "tier": 2,
    "price": 360,
    "desc": "鐲：閃避 +9%、木系回氣 +5。",
    "stats": {
      "dodgeRate": 0.09,
      "spiritRegen": 5
    }
  },
  "eq_mingqin_pendant": {
    "id": "eq_mingqin_pendant",
    "slot": "pendant",
    "name": "鳴琴清音佩",
    "wuxing": "wood",
    "tier": 2,
    "price": 350,
    "desc": "玉佩：混亂抗性 +14%、回氣 +4。",
    "stats": {
      "confuseResist": 0.14,
      "spiritRegen": 4
    }
  },
  "eq_xuanshui_bangle": {
    "id": "eq_xuanshui_bangle",
    "slot": "bangle",
    "name": "玄水寒淵鐲",
    "wuxing": "water",
    "tier": 2,
    "price": 370,
    "desc": "鐲：水系傷害 +15%、水下適應 +25%。",
    "stats": {
      "wuxingAtkPct": {
        "water": 0.15
      },
      "waterAdapt": 0.25
    }
  },
  "eq_chensha_bangle": {
    "id": "eq_chensha_bangle",
    "slot": "bangle",
    "name": "沉沙古紋鐲",
    "wuxing": "earth",
    "tier": 2,
    "price": 370,
    "desc": "鐲：土系與金系共鳴 +8%、探索掉寶 +6%。",
    "stats": {
      "wuxingResonance": 0.08,
      "lootBonusPct": 0.06
    }
  },
  "eq_yunmeng_robe": {
    "id": "eq_yunmeng_robe",
    "slot": "robe",
    "name": "雲夢迷蹤袍",
    "wuxing": "water",
    "tier": 2,
    "price": 375,
    "desc": "法衣：閃避 +10%、幻象混亂抗性 +18%。",
    "stats": {
      "dodgeRate": 0.1,
      "confuseResist": 0.18
    }
  },
  "eq_duanjian_bangle": {
    "id": "eq_duanjian_bangle",
    "slot": "bangle",
    "name": "斷劍凌霄鐲",
    "wuxing": "metal",
    "tier": 3,
    "price": 520,
    "desc": "鐲：金系攻擊 +16%、暴擊率 +7%。",
    "stats": {
      "wuxingAtkPct": {
        "metal": 0.16
      },
      "critRate": 0.07
    }
  },
  "eq_yanxin_bangle": {
    "id": "eq_yanxin_bangle",
    "slot": "bangle",
    "name": "炎心聚火鐲",
    "wuxing": "fire",
    "tier": 3,
    "price": 530,
    "desc": "鐲：火系傷害 +16%、極熱抗性 +15%。",
    "stats": {
      "wuxingAtkPct": {
        "fire": 0.16
      },
      "heatResist": 0.15
    }
  },
  "eq_ronglu_robe": {
    "id": "eq_ronglu_robe",
    "slot": "robe",
    "name": "熔爐鎮火袍",
    "wuxing": "fire",
    "tier": 3,
    "price": 550,
    "desc": "法衣：火系抗性 +20%、防禦 +10。",
    "stats": {
      "heatResist": 0.2,
      "def": 10
    }
  },
  "eq_duanbing_bangle": {
    "id": "eq_duanbing_bangle",
    "slot": "bangle",
    "name": "斷兵鋒芒鐲",
    "wuxing": "metal",
    "tier": 3,
    "price": 620,
    "desc": "鐲：金系穿透 +15%、暴擊傷害 +12%。",
    "stats": {
      "penRate": 0.15,
      "critDmgBonus": 0.12
    }
  },
  "eq_jinsha_pendant": {
    "id": "eq_jinsha_pendant",
    "slot": "pendant",
    "name": "金煞戰意佩",
    "wuxing": "metal",
    "tier": 3,
    "price": 620,
    "desc": "玉佩：金系攻擊 +12%、擊殺回氣 +4。",
    "stats": {
      "wuxingAtkPct": {
        "metal": 0.12
      },
      "spiritRegen": 4
    }
  },
  "eq_bingpo_bangle": {
    "id": "eq_bingpo_bangle",
    "slot": "bangle",
    "name": "冰魄寒玉鐲",
    "wuxing": "water",
    "tier": 3,
    "price": 650,
    "desc": "鐲：水系技能 +14%、極寒抗性 +22%。",
    "stats": {
      "wuxingAtkPct": {
        "water": 0.14
      },
      "coldResist": 0.22
    }
  },
  "eq_hanyu_pendant": {
    "id": "eq_hanyu_pendant",
    "slot": "pendant",
    "name": "寒玉凝神佩",
    "wuxing": "water",
    "tier": 3,
    "price": 660,
    "desc": "玉佩：混亂抗性 +18%、回氣 +5。",
    "stats": {
      "confuseResist": 0.18,
      "spiritRegen": 5
    }
  },
  "eq_danwu_bangle": {
    "id": "eq_danwu_bangle",
    "slot": "bangle",
    "name": "丹梧浴火鐲",
    "wuxing": "fire",
    "tier": 3,
    "price": 820,
    "desc": "鐲：火系爆發 +18%、每回合回氣 +6。",
    "stats": {
      "wuxingAtkPct": {
        "fire": 0.18
      },
      "spiritRegen": 6
    }
  },
  "eq_qilin_pendant": {
    "id": "eq_qilin_pendant",
    "slot": "pendant",
    "name": "祥瑞麒麟佩",
    "wuxing": "earth",
    "tier": 3,
    "price": 880,
    "desc": "玉佩：全屬性共鳴 +8%、奇遇與掉寶 +10%。",
    "stats": {
      "wuxingResonance": 0.08,
      "eventBonusPct": 0.1,
      "lootBonusPct": 0.1
    }
  },
  "eq_xiangyun_bangle": {
    "id": "eq_xiangyun_bangle",
    "slot": "bangle",
    "name": "祥雲御氣鐲",
    "wuxing": "earth",
    "tier": 3,
    "price": 860,
    "desc": "鐲：每回合回氣 +6、五系共鳴 +7%。",
    "stats": {
      "spiritRegen": 6,
      "wuxingResonance": 0.07
    }
  },
  "eq_youming_bangle": {
    "id": "eq_youming_bangle",
    "slot": "bangle",
    "name": "幽冥蝕影鐲",
    "wuxing": "fire",
    "tier": 3,
    "price": 890,
    "desc": "鐲：火系攻擊 +17%、戰鬥金幣 +10%，但回血 -8%。",
    "stats": {
      "wuxingAtkPct": {
        "fire": 0.17
      },
      "goldGainPct": 0.1,
      "healBonusPct": -0.08
    }
  },
  "eq_zhuixing_bangle": {
    "id": "eq_zhuixing_bangle",
    "slot": "bangle",
    "name": "墜星聚靈鐲",
    "wuxing": "metal",
    "tier": 3,
    "price": 920,
    "desc": "鐲：全五行共鳴 +7%、靈氣上限 +25。",
    "stats": {
      "wuxingResonance": 0.07,
      "maxSpirit": 25
    }
  },
  "eq_canya_pendant": {
    "id": "eq_canya_pendant",
    "slot": "pendant",
    "name": "殘崖星輝佩",
    "wuxing": "metal",
    "tier": 3,
    "price": 900,
    "desc": "玉佩：奇遇機率 +9%、暴擊率 +5%。",
    "stats": {
      "eventBonusPct": 0.09,
      "critRate": 0.05
    }
  },
  "eq_lihuo_bangle": {
    "id": "eq_lihuo_bangle",
    "slot": "bangle",
    "name": "離火聚靈鐲",
    "wuxing": "fire",
    "tier": 1,
    "price": 160,
    "desc": "煉器鐲：每回合回氣 +3，火系共鳴 +6%。",
    "stats": {
      "spiritRegen": 3,
      "wuxingResonance": 0.06
    }
  },
  "eq_weiyan_pendant": {
    "id": "eq_weiyan_pendant",
    "slot": "pendant",
    "name": "微焰護心佩",
    "wuxing": "fire",
    "tier": 1,
    "price": 160,
    "desc": "煉器佩：幻象混亂抗性 +10%，火系抗性 +6%。",
    "stats": {
      "confuseResist": 0.1,
      "heatResist": 0.06
    }
  },
  "eq_chiyu_robe": {
    "id": "eq_chiyu_robe",
    "slot": "robe",
    "name": "赤羽輕行袍",
    "wuxing": "fire",
    "tier": 1,
    "price": 165,
    "desc": "煉器袍：閃避 +4%，探索消耗 -3%。",
    "stats": {
      "dodgeRate": 0.04,
      "exploreCostRedPct": 0.03
    }
  },
  "eq_yinhuo_ring": {
    "id": "eq_yinhuo_ring",
    "slot": "bangle",
    "name": "引火導靈環",
    "wuxing": "fire",
    "tier": 1,
    "price": 165,
    "desc": "煉器鐲：技能靈氣消耗 -5%，火系傷害 +5%。",
    "stats": {
      "spiritCostRedPct": 0.05,
      "wuxingAtkPct": {
        "fire": 0.05
      }
    }
  },
  "eq_rongshi_bag": {
    "id": "eq_rongshi_bag",
    "slot": "bag",
    "name": "熔石納物囊",
    "wuxing": "fire",
    "tier": 1,
    "price": 175,
    "bagCap": 6,
    "desc": "煉器囊：容量 +6，火系共鳴 +3%。",
    "stats": {
      "bagCap": 6,
      "wuxingResonance": 0.03
    }
  },
  "eq_liuhuo_robe": {
    "id": "eq_liuhuo_robe",
    "slot": "robe",
    "name": "流火御風披帛",
    "wuxing": "fire",
    "tier": 2,
    "price": 360,
    "desc": "煉器袍：閃避 +8%，每回合回氣 +3。",
    "stats": {
      "dodgeRate": 0.08,
      "spiritRegen": 3
    }
  },
  "eq_guzhuan_bangle": {
    "id": "eq_guzhuan_bangle",
    "slot": "bangle",
    "name": "古篆共鳴鐲",
    "wuxing": "metal",
    "tier": 2,
    "price": 390,
    "desc": "煉器鐲：全五行共鳴 +8%，攻勢 +5。",
    "stats": {
      "wuxingResonance": 0.08,
      "atk": 5
    }
  },
  "eq_wutong_robe": {
    "id": "eq_wutong_robe",
    "slot": "robe",
    "name": "梧桐涅槃法袍",
    "wuxing": "fire",
    "tier": 3,
    "price": 850,
    "desc": "煉器袍：火抗 +15%，回血 +12%，每回合回氣 +4。",
    "stats": {
      "heatResist": 0.15,
      "healBonusPct": 0.12,
      "spiritRegen": 4
    }
  },
  "eq_lihuo_bag": {
    "id": "eq_lihuo_bag",
    "slot": "bag",
    "name": "離火神爐乾坤袋",
    "wuxing": "fire",
    "tier": 3,
    "price": 880,
    "bagCap": 12,
    "desc": "煉器囊：容量 +12，全五行共鳴 +8%。",
    "stats": {
      "bagCap": 12,
      "wuxingResonance": 0.08
    }
  },
  "eq_houtu_bangle": {
    "id": "eq_houtu_bangle",
    "slot": "bangle",
    "name": "厚土鎮身鐲",
    "wuxing": "earth",
    "tier": 1,
    "price": 165,
    "desc": "鍛造鐲：防禦 +8，抗擊退／震盪 +8%。",
    "stats": {
      "def": 8,
      "knockResist": 0.08
    }
  },
  "eq_shanchuan_pendant": {
    "id": "eq_shanchuan_pendant",
    "slot": "pendant",
    "name": "山川護心佩",
    "wuxing": "earth",
    "tier": 1,
    "price": 165,
    "desc": "鍛造佩：防禦 +5，混亂抗性 +8%，奇遇 +3%。",
    "stats": {
      "def": 5,
      "confuseResist": 0.08,
      "eventBonusPct": 0.03
    }
  },
  "eq_cushi_robe": {
    "id": "eq_cushi_robe",
    "slot": "robe",
    "name": "粗石重行袍",
    "wuxing": "earth",
    "tier": 1,
    "price": 170,
    "desc": "鍛造袍：防禦 +12，極熱／極寒抗性各 +8%。",
    "stats": {
      "def": 12,
      "heatResist": 0.08,
      "coldResist": 0.08
    }
  },
  "eq_dimai_ring": {
    "id": "eq_dimai_ring",
    "slot": "bangle",
    "name": "地脈聚氣環",
    "wuxing": "earth",
    "tier": 1,
    "price": 170,
    "desc": "鍛造鐲：氣血上限 +20，每回合回氣 +2。",
    "stats": {
      "maxHp": 20,
      "spiritRegen": 2
    }
  },
  "eq_houtu_bag": {
    "id": "eq_houtu_bag",
    "slot": "bag",
    "name": "厚土儲物囊",
    "wuxing": "earth",
    "tier": 1,
    "price": 180,
    "bagCap": 8,
    "desc": "鍛造囊：容量 +8，受擊減傷 +4%。",
    "stats": {
      "bagCap": 8,
      "dmgReducePct": 0.04
    }
  },
  "eq_heiyao_pendant": {
    "id": "eq_heiyao_pendant",
    "slot": "pendant",
    "name": "黑曜鎮煞佩",
    "wuxing": "earth",
    "tier": 2,
    "price": 370,
    "desc": "鍛造佩：煞氣抗性 +18%，防禦 +8，混亂抗性 +10%。",
    "stats": {
      "shaResist": 0.18,
      "def": 8,
      "confuseResist": 0.1
    }
  },
  "eq_houtu_robe": {
    "id": "eq_houtu_robe",
    "slot": "robe",
    "name": "厚土鎮煞重袍",
    "wuxing": "earth",
    "tier": 2,
    "price": 390,
    "desc": "鍛造袍：防禦 +22，極熱抗性 +15%，減傷 +7%。",
    "stats": {
      "def": 22,
      "heatResist": 0.15,
      "dmgReducePct": 0.07
    }
  },
  "eq_guzhuan_earth_bangle": {
    "id": "eq_guzhuan_earth_bangle",
    "slot": "bangle",
    "name": "古篆歸藏鐲",
    "wuxing": "earth",
    "tier": 2,
    "price": 385,
    "desc": "鍛造鐲：土防 +12%，氣血 +25，共鳴 +5%。",
    "stats": {
      "wuxingDefPct": {
        "earth": 0.12
      },
      "maxHp": 25,
      "wuxingResonance": 0.05
    }
  },
  "eq_guizang_exp_bag": {
    "id": "eq_guizang_exp_bag",
    "slot": "bag",
    "name": "歸藏擴容囊",
    "wuxing": "earth",
    "tier": 2,
    "price": 430,
    "bagCap": 14,
    "desc": "鍛造囊：容量 +14，掉寶率 +6%。",
    "stats": {
      "bagCap": 14,
      "lootBonusPct": 0.06
    }
  },
  "eq_zhenyue_god_bangle": {
    "id": "eq_zhenyue_god_bangle",
    "slot": "bangle",
    "name": "鎮岳厚土神鐲",
    "wuxing": "earth",
    "tier": 3,
    "price": 890,
    "desc": "鍛造神鐲：土防 +26%，氣血 +50，減傷 +12%。",
    "stats": {
      "wuxingDefPct": {
        "earth": 0.26
      },
      "maxHp": 50,
      "dmgReducePct": 0.12
    }
  },
  "eq_xingqiong_robe": {
    "id": "eq_xingqiong_robe",
    "slot": "robe",
    "name": "星穹鎮煞重袍",
    "wuxing": "earth",
    "tier": 3,
    "price": 920,
    "desc": "鍛造重袍：防禦 +32，全環境抗性 +18%，減傷 +10%。",
    "stats": {
      "def": 32,
      "heatResist": 0.18,
      "coldResist": 0.18,
      "shaResist": 0.18,
      "dmgReducePct": 0.1
    }
  },
  "eq_ruishou_pendant": {
    "id": "eq_ruishou_pendant",
    "slot": "pendant",
    "name": "瑞獸鎮山佩",
    "wuxing": "earth",
    "tier": 3,
    "price": 870,
    "desc": "鍛造佩：防禦 +14，共鳴 +7%，奇遇 +10%。",
    "stats": {
      "def": 14,
      "wuxingResonance": 0.07,
      "eventBonusPct": 0.1
    }
  },
  "eq_dimai_return_bangle": {
    "id": "eq_dimai_return_bangle",
    "slot": "bangle",
    "name": "地脈歸元鐲",
    "wuxing": "earth",
    "tier": 3,
    "price": 900,
    "desc": "鍛造鐲：氣血 +45，防禦 +18，全五行共鳴 +8%。",
    "stats": {
      "maxHp": 45,
      "def": 18,
      "wuxingResonance": 0.08
    }
  },
  "eq_wanzai_bag": {
    "id": "eq_wanzai_bag",
    "slot": "bag",
    "name": "萬載歸藏乾坤囊",
    "wuxing": "earth",
    "tier": 3,
    "price": 980,
    "bagCap": 18,
    "desc": "鍛造乾坤囊：容量 +18，防禦 +10，全共鳴 +10%。",
    "stats": {
      "bagCap": 18,
      "def": 10,
      "wuxingResonance": 0.1
    }
  }
};

const CONSUMABLES = {
  "pill_qingmu_qi": {
    "id": "pill_qingmu_qi",
    "kind": "pill",
    "sect": "wood",
    "wuxing": "wood",
    "tier": 1,
    "spiritCost": 0,
    "cd": 2,
    "maxStack": 1,
    "price": 45,
    "healSpirit": 25,
    "hotSpirit": {
      "amount": 3,
      "turns": 3
    },
    "desc": "丹藥：立即回靈氣 25，3 回合每回合額外回氣 3。",
    "name": "青木回氣丸"
  },
  "pill_cuiya_hp": {
    "id": "pill_cuiya_hp",
    "kind": "pill",
    "sect": "wood",
    "wuxing": "wood",
    "tier": 1,
    "spiritCost": 0,
    "cd": 2,
    "maxStack": 1,
    "price": 45,
    "healHp": 30,
    "healBonusPct": 0.08,
    "desc": "丹藥：立即回氣血 30，回血效果 +8%。",
    "name": "翠芽續命丹"
  },
  "pill_qingxin_san": {
    "id": "pill_qingxin_san",
    "kind": "pill",
    "sect": "wood",
    "wuxing": "wood",
    "tier": 1,
    "spiritCost": 0,
    "cd": 3,
    "maxStack": 1,
    "price": 50,
    "confuseResist": 0.12,
    "cleanse": true,
    "desc": "丹藥：混亂抗性 +12% 並解除輕微干擾。",
    "name": "清心定神散"
  },
  "pill_roumu_lu": {
    "id": "pill_roumu_lu",
    "kind": "pill",
    "sect": "wood",
    "wuxing": "wood",
    "tier": 1,
    "spiritCost": 0,
    "cd": 3,
    "maxStack": 3,
    "stackName": "通脈",
    "desc": "丹藥：靈氣消耗降低 8%，可疊加「通脈」（上限 3 層）。",
    "name": "柔木通脈露"
  },
  "pill_bishui_dan": {
    "id": "pill_bishui_dan",
    "kind": "pill",
    "sect": "wood",
    "wuxing": "water",
    "tier": 1,
    "spiritCost": 0,
    "cd": 3,
    "maxStack": 1,
    "price": 55,
    "waterAdapt": 0.2,
    "coldResist": 0.08,
    "desc": "丹藥：水下適應 +20%、水/寒抗性 +8%。",
    "name": "避水清氣丹"
  },
  "pill_zizhi_peiyuan": {
    "id": "pill_zizhi_peiyuan",
    "kind": "pill",
    "sect": "wood",
    "wuxing": "wood",
    "tier": 2,
    "spiritCost": 0,
    "cd": 3,
    "maxStack": 1,
    "price": 130,
    "healHp": 75,
    "healBonusPct": 0.15,
    "desc": "中階丹：立即回氣血 75，回血效果 +15%。",
    "name": "紫芝培元丹"
  },
  "pill_qingmu_shengxi": {
    "id": "pill_qingmu_shengxi",
    "kind": "pill",
    "sect": "wood",
    "wuxing": "wood",
    "tier": 2,
    "spiritCost": 0,
    "cd": 4,
    "maxStack": 3,
    "stackName": "生息",
    "hotHp": {
      "amount": 15,
      "turns": 5
    },
    "hotSpirit": {
      "amount": 5,
      "turns": 5
    },
    "desc": "中階丹：5 回合每回合回血 15、回氣 5，可疊加「生息」。",
    "name": "青木生息丹"
  },
  "pill_powang_wan": {
    "id": "pill_powang_wan",
    "kind": "pill",
    "sect": "wood",
    "wuxing": "water",
    "tier": 2,
    "spiritCost": 0,
    "cd": 4,
    "maxStack": 1,
    "price": 145,
    "confuseResist": 0.22,
    "cleanse": true,
    "desc": "中階丹：混亂抗性 +22% 並破除幻象干擾。",
    "name": "破妄清靈丸"
  },
  "pill_chifeng_wenyang": {
    "id": "pill_chifeng_wenyang",
    "kind": "pill",
    "sect": "wood",
    "wuxing": "fire",
    "tier": 2,
    "spiritCost": 0,
    "cd": 4,
    "maxStack": 1,
    "price": 140,
    "coldResist": 0.2,
    "heatResist": 0.12,
    "desc": "中階丹：極寒抗性 +20%、火抗 +12%。",
    "name": "赤楓溫陽丹"
  },
  "pill_linggu_huasha": {
    "id": "pill_linggu_huasha",
    "kind": "pill",
    "sect": "wood",
    "wuxing": "wood",
    "tier": 2,
    "spiritCost": 0,
    "cd": 4,
    "maxStack": 1,
    "price": 145,
    "shaResist": 0.15,
    "dmgReducePct": 0.06,
    "cleanse": true,
    "desc": "中階丹：煞氣抗性 +15%、減傷 +6%。",
    "name": "靈谷化煞丹"
  },
  "pill_xianzhou_qionglu": {
    "id": "pill_xianzhou_qionglu",
    "kind": "pill",
    "sect": "wood",
    "wuxing": "wood",
    "tier": 3,
    "spiritCost": 0,
    "cd": 4,
    "maxStack": 1,
    "price": 340,
    "healHp": 140,
    "healSpirit": 70,
    "desc": "高階丹：立即恢復 140 氣血與 70 靈氣。",
    "name": "仙洲瓊露丹"
  },
  "pill_wanmu_fengchun": {
    "id": "pill_wanmu_fengchun",
    "kind": "pill",
    "sect": "wood",
    "wuxing": "wood",
    "tier": 3,
    "spiritCost": 0,
    "cd": 5,
    "maxStack": 2,
    "stackName": "逢春",
    "hotHp": {
      "amount": 25,
      "turns": 6
    },
    "hotSpirit": {
      "amount": 8,
      "turns": 6
    },
    "desc": "高階丹：6 回合每回合回血 25、回氣 8，可疊加「逢春」（上限 2 層）。",
    "name": "萬木逢春丸"
  },
  "pill_xinghui_wudao": {
    "id": "pill_xinghui_wudao",
    "kind": "pill",
    "sect": "wood",
    "wuxing": "metal",
    "tier": 3,
    "spiritCost": 0,
    "cd": 5,
    "maxStack": 1,
    "price": 360,
    "healSpirit": 50,
    "wuxingResonance": 0.1,
    "eventBonusPct": 0.12,
    "desc": "高階丹：回靈氣 50、全五行共鳴 +10%、奇遇率 +12%。",
    "name": "星輝悟道丹"
  },
  "pill_niepan_shengji": {
    "id": "pill_niepan_shengji",
    "kind": "pill",
    "sect": "wood",
    "wuxing": "fire",
    "tier": 3,
    "spiritCost": 0,
    "cd": 5,
    "maxStack": 1,
    "price": 380,
    "healHp": 120,
    "healSpirit": 40,
    "shield": 60,
    "desc": "高階丹：立即回血 120、回氣 40 並生成 60 護盾。",
    "name": "涅槃生機丹"
  },
  "pill_qingmu_guiyuan": {
    "id": "pill_qingmu_guiyuan",
    "kind": "pill",
    "sect": "wood",
    "wuxing": "wood",
    "tier": 3,
    "spiritCost": 0,
    "cd": 6,
    "maxStack": 3,
    "stackName": "歸元",
    "healHp": 160,
    "healSpirit": 90,
    "cleanse": true,
    "desc": "高階仙丹：回血 160、回氣 90、淨化狀態，可疊加「歸元」。",
    "name": "青木歸元仙丹"
  },
  "arr_fengmang_weiju": {
    "id": "arr_fengmang_weiju",
    "kind": "array",
    "sect": "metal",
    "wuxing": "metal",
    "tier": 1,
    "spiritCost": 10,
    "cd": 4,
    "maxStack": 3,
    "stackName": "銳意",
    "price": 55,
    "wuxingAtkPct": {
      "metal": 0.08
    },
    "critBonus": 0.04,
    "desc": "陣法（耗靈 10）：金傷 +8%、暴擊 +4%，可疊「銳意」。",
    "name": "鋒芒微聚陣"
  },
  "arr_ruijin_shouxin": {
    "id": "arr_ruijin_shouxin",
    "kind": "array",
    "sect": "metal",
    "wuxing": "metal",
    "tier": 1,
    "spiritCost": 10,
    "cd": 4,
    "maxStack": 1,
    "price": 55,
    "defBonus": 8,
    "confuseResist": 0.1,
    "desc": "陣法（耗靈 10）：防禦 +8、混亂抗性 +10%。",
    "name": "銳金守心陣"
  },
  "arr_powu_xunfeng": {
    "id": "arr_powu_xunfeng",
    "kind": "array",
    "sect": "metal",
    "wuxing": "metal",
    "tier": 1,
    "spiritCost": 10,
    "cd": 5,
    "maxStack": 1,
    "price": 60,
    "eventBonusPct": 0.05,
    "dodgeBonus": 0.05,
    "desc": "陣法（耗靈 10）：奇遇率 +5%、閃避 +5%。",
    "name": "破霧尋鋒陣"
  },
  "arr_juqi_lianfeng": {
    "id": "arr_juqi_lianfeng",
    "kind": "array",
    "sect": "metal",
    "wuxing": "metal",
    "tier": 1,
    "spiritCost": 12,
    "cd": 4,
    "maxStack": 1,
    "price": 60,
    "hotSpirit": {
      "amount": 4,
      "turns": 4
    },
    "desc": "陣法（耗靈 12）：4 回合每回合額外回氣 4。",
    "name": "聚氣連鋒陣"
  },
  "arr_houtu_guzhen": {
    "id": "arr_houtu_guzhen",
    "kind": "array",
    "sect": "metal",
    "wuxing": "earth",
    "tier": 1,
    "spiritCost": 12,
    "cd": 4,
    "maxStack": 3,
    "stackName": "固陣",
    "price": 65,
    "dmgReducePct": 0.06,
    "knockResist": 0.1,
    "desc": "陣法（耗靈 12）：減傷 +6%、抗震盪 +10%，可疊「固陣」。",
    "name": "厚土固陣盤"
  },
  "arr_jinsha_pojia": {
    "id": "arr_jinsha_pojia",
    "kind": "array",
    "sect": "metal",
    "wuxing": "metal",
    "tier": 2,
    "spiritCost": 18,
    "cd": 5,
    "maxStack": 3,
    "stackName": "破甲",
    "price": 155,
    "penBonus": 0.15,
    "critDmgBonus": 0.14,
    "desc": "中階陣（耗靈 18）：金穿透 +15%、暴傷 +14%，可疊「破甲」。",
    "name": "金煞破甲陣"
  },
  "arr_zhaoying_pohuan": {
    "id": "arr_zhaoying_pohuan",
    "kind": "array",
    "sect": "metal",
    "wuxing": "water",
    "tier": 2,
    "spiritCost": 18,
    "cd": 5,
    "maxStack": 1,
    "price": 160,
    "confuseResist": 0.22,
    "cleanse": true,
    "desc": "中階陣（耗靈 18）：混亂抗性 +22% 並淨化干擾。",
    "name": "照影破幻陣"
  },
  "arr_xuanjia_zhensha": {
    "id": "arr_xuanjia_zhensha",
    "kind": "array",
    "sect": "metal",
    "wuxing": "earth",
    "tier": 2,
    "spiritCost": 20,
    "cd": 5,
    "maxStack": 1,
    "price": 165,
    "shaResist": 0.18,
    "defBonus": 14,
    "desc": "中階陣（耗靈 20）：煞氣抗性 +18%、防禦 +14。",
    "name": "玄甲鎮煞陣"
  },
  "arr_shuangzhuo_gongming": {
    "id": "arr_shuangzhuo_gongming",
    "kind": "array",
    "sect": "metal",
    "wuxing": "metal",
    "tier": 2,
    "spiritCost": 20,
    "cd": 5,
    "maxStack": 1,
    "price": 170,
    "wuxingResonance": 0.1,
    "critBonus": 0.06,
    "desc": "中階陣（耗靈 20）：全五行共鳴 +10%、暴擊 +6%。",
    "name": "雙鐲共鳴陣"
  },
  "arr_chiyan_liefeng": {
    "id": "arr_chiyan_liefeng",
    "kind": "array",
    "sect": "metal",
    "wuxing": "fire",
    "tier": 2,
    "spiritCost": 22,
    "cd": 5,
    "maxStack": 2,
    "stackName": "烈焰",
    "price": 175,
    "wuxingAtkPct": {
      "fire": 0.12,
      "metal": 0.12
    },
    "critBonus": 0.06,
    "desc": "中階陣（耗靈 22）：火金傷各 +12%、暴擊 +6%，可疊「烈焰」。",
    "name": "赤焰烈鋒陣"
  },
  "arr_xingqiong_wenjian": {
    "id": "arr_xingqiong_wenjian",
    "kind": "array",
    "sect": "metal",
    "wuxing": "metal",
    "tier": 3,
    "spiritCost": 28,
    "cd": 6,
    "maxStack": 4,
    "stackName": "劍勢",
    "price": 370,
    "critBonus": 0.12,
    "critDmgBonus": 0.24,
    "penBonus": 0.2,
    "desc": "高階陣（耗靈 28）：暴擊 +12%、暴傷 +24%、穿透 +20%，可疊「劍勢」。",
    "name": "星穹問劍大陣"
  },
  "arr_wuxing_guizang": {
    "id": "arr_wuxing_guizang",
    "kind": "array",
    "sect": "metal",
    "wuxing": "earth",
    "tier": 3,
    "spiritCost": 30,
    "cd": 6,
    "maxStack": 3,
    "stackName": "歸元",
    "price": 390,
    "wuxingResonance": 0.12,
    "defBonus": 18,
    "hotSpirit": {
      "amount": 6,
      "turns": 6
    },
    "desc": "高階陣（耗靈 30）：共鳴 +12%、防禦 +18、回氣 6，可疊「歸元」。",
    "name": "五行歸藏大陣"
  },
  "arr_xiangrui_poe": {
    "id": "arr_xiangrui_poe",
    "kind": "array",
    "sect": "metal",
    "wuxing": "earth",
    "tier": 3,
    "spiritCost": 28,
    "cd": 6,
    "maxStack": 1,
    "price": 380,
    "eventBonusPct": 0.15,
    "lootBonusPct": 0.12,
    "dmgReducePct": 0.1,
    "desc": "高階陣（耗靈 28）：奇遇 +15%、掉寶 +12%、減傷 +10%。",
    "name": "祥瑞破厄陣"
  },
  "arr_danwu_lieyang": {
    "id": "arr_danwu_lieyang",
    "kind": "array",
    "sect": "metal",
    "wuxing": "fire",
    "tier": 3,
    "spiritCost": 32,
    "cd": 6,
    "maxStack": 3,
    "stackName": "焚天",
    "price": 410,
    "wuxingAtkPct": {
      "fire": 0.16,
      "metal": 0.16
    },
    "burnDmg": 18,
    "hotSpirit": {
      "amount": 5,
      "turns": 6
    },
    "desc": "高階陣（耗靈 32）：火金傷 +16%、灼燒 18、回氣 5，可疊「焚天」。",
    "name": "丹梧烈陽破陣"
  },
  "arr_tiangang_suisha": {
    "id": "arr_tiangang_suisha",
    "kind": "array",
    "sect": "metal",
    "wuxing": "metal",
    "tier": 3,
    "spiritCost": 34,
    "cd": 6,
    "maxStack": 1,
    "price": 420,
    "shaResist": 0.25,
    "confuseResist": 0.25,
    "allAtkPct": 0.12,
    "desc": "高階陣（耗靈 34）：抗煞/混亂各 +25%、全系傷害 +12%。",
    "name": "天罡碎煞大陣"
  },
  "talisman_bishui_xingzhou": {
    "id": "talisman_bishui_xingzhou",
    "kind": "talisman",
    "sect": "water",
    "wuxing": "water",
    "tier": 1,
    "spiritCost": 4,
    "cd": 4,
    "maxStack": 1,
    "price": 50,
    "waterAdapt": 0.25,
    "coldResist": 0.1,
    "desc": "符籙（耗靈 4）：水下適應 +25%、水/寒抗性 +10%。",
    "name": "避水行舟符"
  },
  "talisman_qingxin_dingshen": {
    "id": "talisman_qingxin_dingshen",
    "kind": "talisman",
    "sect": "water",
    "wuxing": "water",
    "tier": 1,
    "spiritCost": 5,
    "cd": 3,
    "maxStack": 1,
    "price": 50,
    "confuseResist": 0.14,
    "cleanse": true,
    "desc": "符籙（耗靈 5）：混亂抗性 +14% 並定神。",
    "name": "清心定神符"
  },
  "talisman_juqi_huiling": {
    "id": "talisman_juqi_huiling",
    "kind": "talisman",
    "sect": "water",
    "wuxing": "water",
    "tier": 1,
    "spiritCost": 5,
    "cd": 3,
    "maxStack": 1,
    "price": 52,
    "healSpirit": 30,
    "hotSpirit": {
      "amount": 3,
      "turns": 3
    },
    "desc": "符籙（耗靈 5）：立即回靈氣 30，3 回合每回合回氣 3。",
    "name": "聚氣回靈符"
  },
  "talisman_powu_tongxuan": {
    "id": "talisman_powu_tongxuan",
    "kind": "talisman",
    "sect": "water",
    "wuxing": "water",
    "tier": 1,
    "spiritCost": 6,
    "cd": 5,
    "maxStack": 3,
    "stackName": "通玄",
    "price": 58,
    "eventBonusPct": 0.06,
    "dodgeBonus": 0.05,
    "desc": "符籙（耗靈 6）：奇遇率 +6%、閃避 +5%，可疊「通玄」。",
    "name": "破霧通玄符"
  },
  "talisman_hanshui_huti": {
    "id": "talisman_hanshui_huti",
    "kind": "talisman",
    "sect": "water",
    "wuxing": "water",
    "tier": 1,
    "spiritCost": 6,
    "cd": 3,
    "maxStack": 1,
    "price": 58,
    "shield": 25,
    "coldResist": 0.08,
    "desc": "符籙（耗靈 6）：生成 25 點護盾並提升 8% 抗性。",
    "name": "寒水護體符"
  },
  "talisman_powang_zhaoying": {
    "id": "talisman_powang_zhaoying",
    "kind": "talisman",
    "sect": "water",
    "wuxing": "water",
    "tier": 2,
    "spiritCost": 9,
    "cd": 4,
    "maxStack": 1,
    "price": 145,
    "confuseResist": 0.25,
    "critBonus": 0.06,
    "cleanse": true,
    "desc": "中階符（耗靈 9）：混亂抗性 +25%、暴擊 +6%。",
    "name": "破妄照影符"
  },
  "talisman_hantan_zhenhuo": {
    "id": "talisman_hantan_zhenhuo",
    "kind": "talisman",
    "sect": "water",
    "wuxing": "water",
    "tier": 2,
    "spiritCost": 10,
    "cd": 4,
    "maxStack": 1,
    "price": 150,
    "heatResist": 0.25,
    "dmgReducePct": 0.08,
    "desc": "中階符（耗靈 10）：極熱抗性 +25%、減傷 +8%。",
    "name": "寒潭鎮火符"
  },
  "talisman_chifeng_nuanmai": {
    "id": "talisman_chifeng_nuanmai",
    "kind": "talisman",
    "sect": "water",
    "wuxing": "fire",
    "tier": 2,
    "spiritCost": 10,
    "cd": 4,
    "maxStack": 1,
    "price": 150,
    "coldResist": 0.22,
    "hotSpirit": {
      "amount": 4,
      "turns": 5
    },
    "desc": "中階符（耗靈 10）：極寒抗性 +22%、5 回合回氣 4。",
    "name": "赤楓暖脈符"
  },
  "talisman_qingyin_ningshen": {
    "id": "talisman_qingyin_ningshen",
    "kind": "talisman",
    "sect": "water",
    "wuxing": "water",
    "tier": 2,
    "spiritCost": 11,
    "cd": 4,
    "maxStack": 3,
    "stackName": "寧神",
    "price": 155,
    "confuseResist": 0.18,
    "dodgeBonus": 0.08,
    "shaResist": 0.12,
    "desc": "中階符（耗靈 11）：混亂抗性 +18%、閃避 +8%，可疊「寧神」。",
    "name": "清音寧神符"
  },
  "talisman_xuanshui_tongling": {
    "id": "talisman_xuanshui_tongling",
    "kind": "talisman",
    "sect": "water",
    "wuxing": "water",
    "tier": 2,
    "spiritCost": 12,
    "cd": 4,
    "maxStack": 1,
    "price": 160,
    "wuxingAtkPct": {
      "water": 0.14
    },
    "lootBonusPct": 0.06,
    "desc": "中階符（耗靈 12）：水系傷害 +14%、掉寶 +6%。",
    "name": "玄水通靈符"
  },
  "talisman_bingpo_fengmo": {
    "id": "talisman_bingpo_fengmo",
    "kind": "talisman",
    "sect": "water",
    "wuxing": "water",
    "tier": 3,
    "spiritCost": 16,
    "cd": 5,
    "maxStack": 1,
    "price": 365,
    "shaResist": 0.28,
    "confuseResist": 0.28,
    "coldResist": 0.22,
    "shield": 60,
    "desc": "高階符（耗靈 16）：抗煞/混亂 +28%、極寒 +22%、護盾 60。",
    "name": "冰魄封魔符"
  },
  "talisman_wuqi_chaoyuan": {
    "id": "talisman_wuqi_chaoyuan",
    "kind": "talisman",
    "sect": "water",
    "wuxing": "water",
    "tier": 3,
    "spiritCost": 18,
    "cd": 5,
    "maxStack": 3,
    "stackName": "朝元",
    "price": 385,
    "wuxingResonance": 0.14,
    "hotSpirit": {
      "amount": 8,
      "turns": 5
    },
    "allAtkPct": 0.1,
    "desc": "高階符（耗靈 18）：共鳴 +14%、回氣 8、全系傷 +10%，可疊「朝元」。",
    "name": "五氣朝元符"
  },
  "talisman_xinghui_yinlu": {
    "id": "talisman_xinghui_yinlu",
    "kind": "talisman",
    "sect": "water",
    "wuxing": "metal",
    "tier": 3,
    "spiritCost": 16,
    "cd": 6,
    "maxStack": 1,
    "price": 375,
    "eventBonusPct": 0.18,
    "lootBonusPct": 0.15,
    "dodgeBonus": 0.1,
    "desc": "高階符（耗靈 16）：奇遇 +18%、掉寶 +15%、閃避 +10%。",
    "name": "星輝引路符"
  },
  "talisman_niepan_huming": {
    "id": "talisman_niepan_huming",
    "kind": "talisman",
    "sect": "water",
    "wuxing": "fire",
    "tier": 3,
    "spiritCost": 20,
    "cd": 6,
    "maxStack": 1,
    "price": 410,
    "healHp": 130,
    "healSpirit": 50,
    "shield": 80,
    "desc": "高階符（耗靈 20）：立即回血 130、回氣 50 並生成 80 護盾。",
    "name": "涅槃護命符"
  },
  "talisman_taiyin_tongxuan": {
    "id": "talisman_taiyin_tongxuan",
    "kind": "talisman",
    "sect": "water",
    "wuxing": "water",
    "tier": 3,
    "spiritCost": 20,
    "cd": 5,
    "maxStack": 3,
    "stackName": "太陰",
    "price": 430,
    "wuxingAtkPct": {
      "water": 0.22
    },
    "coldResist": 0.25,
    "confuseResist": 0.3,
    "hotSpirit": {
      "amount": 6,
      "turns": 6
    },
    "desc": "高階神符（耗靈 20）：水傷 +22%、極寒 +25%、抗混亂 +30%，可疊「太陰」。",
    "name": "太陰通玄神符"
  }
};

const RECIPES = [
  {
    "id": "rc_w_1",
    "sect": "wood",
    "type": "pill",
    "tier": 1,
    "name": "青木回氣丸",
    "outType": "consumable",
    "outId": "pill_qingmu_qi",
    "count": 2,
    "goldCost": 15,
    "mats": {
      "qinglu_grass": 1,
      "pure_spring": 1,
      "spirit_shard": 1
    }
  },
  {
    "id": "rc_w_2",
    "sect": "wood",
    "type": "pill",
    "tier": 1,
    "name": "翠芽續命丹",
    "outType": "consumable",
    "outId": "pill_cuiya_hp",
    "count": 2,
    "goldCost": 15,
    "mats": {
      "qinglu_grass": 1,
      "ancient_vine": 1,
      "pure_spring": 1
    }
  },
  {
    "id": "rc_w_3",
    "sect": "wood",
    "type": "pill",
    "tier": 1,
    "name": "清心定神散",
    "outType": "consumable",
    "outId": "pill_qingxin_san",
    "count": 2,
    "goldCost": 18,
    "mats": {
      "pure_spring": 1,
      "qinglu_grass": 1,
      "earth_sand": 1
    }
  },
  {
    "id": "rc_w_4",
    "sect": "wood",
    "type": "pill",
    "tier": 1,
    "name": "柔木通脈露",
    "outType": "consumable",
    "outId": "pill_roumu_lu",
    "count": 2,
    "goldCost": 20,
    "mats": {
      "qinglu_grass": 1,
      "pure_spring": 1,
      "ancient_vine": 1
    }
  },
  {
    "id": "rc_w_5",
    "sect": "wood",
    "type": "pill",
    "tier": 1,
    "name": "避水清氣丹",
    "outType": "consumable",
    "outId": "pill_bishui_dan",
    "count": 2,
    "goldCost": 20,
    "mats": {
      "pure_spring": 1,
      "qinglu_grass": 1,
      "spirit_shard": 1
    }
  },
  {
    "id": "rc_w_6",
    "sect": "wood",
    "type": "pill",
    "tier": 2,
    "name": "紫芝培元丹",
    "outType": "consumable",
    "outId": "pill_zizhi_peiyuan",
    "count": 1,
    "goldCost": 55,
    "mats": {
      "purple_lingzhi": 1,
      "immortal_dew": 1,
      "bamboo_core": 1
    }
  },
  {
    "id": "rc_w_7",
    "sect": "wood",
    "type": "pill",
    "tier": 2,
    "name": "青木生息丹",
    "outType": "consumable",
    "outId": "pill_qingmu_shengxi",
    "count": 1,
    "goldCost": 55,
    "mats": {
      "bamboo_core": 1,
      "immortal_dew": 1,
      "qinglu_grass": 1
    }
  },
  {
    "id": "rc_w_8",
    "sect": "wood",
    "type": "pill",
    "tier": 2,
    "name": "破妄清靈丸",
    "outType": "consumable",
    "outId": "pill_powang_wan",
    "count": 1,
    "goldCost": 60,
    "mats": {
      "mirage_kelp": 1,
      "cold_mercury": 1,
      "immortal_dew": 1
    }
  },
  {
    "id": "rc_w_9",
    "sect": "wood",
    "type": "pill",
    "tier": 2,
    "name": "赤楓溫陽丹",
    "outType": "consumable",
    "outId": "pill_chifeng_wenyang",
    "count": 1,
    "goldCost": 60,
    "mats": {
      "maple_leaf": 1,
      "immortal_dew": 1,
      "obsidian_stone": 1
    }
  },
  {
    "id": "rc_w_10",
    "sect": "wood",
    "type": "pill",
    "tier": 2,
    "name": "靈谷化煞丹",
    "outType": "consumable",
    "outId": "pill_linggu_huasha",
    "count": 1,
    "goldCost": 65,
    "mats": {
      "wood_resin": 1,
      "immortal_dew": 1,
      "seal_stone": 1
    }
  },
  {
    "id": "rc_w_11",
    "sect": "wood",
    "type": "pill",
    "tier": 3,
    "name": "仙洲瓊露丹",
    "outType": "consumable",
    "outId": "pill_xianzhou_qionglu",
    "count": 1,
    "goldCost": 150,
    "mats": {
      "qiongzhou_herb": 1,
      "jade_dew_bud": 1,
      "purple_lingzhi": 1
    }
  },
  {
    "id": "rc_w_12",
    "sect": "wood",
    "type": "pill",
    "tier": 3,
    "name": "萬木逢春丸",
    "outType": "consumable",
    "outId": "pill_wanmu_fengchun",
    "count": 1,
    "goldCost": 160,
    "mats": {
      "wutong_branch": 1,
      "jade_dew_bud": 1,
      "immortal_dew": 1
    }
  },
  {
    "id": "rc_w_13",
    "sect": "wood",
    "type": "pill",
    "tier": 3,
    "name": "星輝悟道丹",
    "outType": "consumable",
    "outId": "pill_xinghui_wudao",
    "count": 1,
    "goldCost": 165,
    "mats": {
      "starlight_herb": 1,
      "jade_dew_bud": 1,
      "qilin_fur": 1
    }
  },
  {
    "id": "rc_w_14",
    "sect": "wood",
    "type": "pill",
    "tier": 3,
    "name": "涅槃生機丹",
    "outType": "consumable",
    "outId": "pill_niepan_shengji",
    "count": 1,
    "goldCost": 180,
    "mats": {
      "phoenix_ash": 1,
      "qiongzhou_herb": 1,
      "jade_dew_bud": 1
    }
  },
  {
    "id": "rc_w_15",
    "sect": "wood",
    "type": "pill",
    "tier": 3,
    "name": "青木歸元仙丹",
    "outType": "consumable",
    "outId": "pill_qingmu_guiyuan",
    "count": 1,
    "goldCost": 200,
    "mats": {
      "wutong_branch": 1,
      "qiongzhou_herb": 1,
      "cloud_crystal": 1
    }
  },
  {
    "id": "rc_f_1",
    "sect": "fire",
    "type": "craft",
    "tier": 1,
    "name": "離火聚靈鐲",
    "outType": "equipment",
    "outId": "eq_lihuo_bangle",
    "count": 1,
    "goldCost": 40,
    "mats": {
      "spirit_shard": 1,
      "qinglu_grass": 1,
      "pure_spring": 1
    }
  },
  {
    "id": "rc_f_2",
    "sect": "fire",
    "type": "craft",
    "tier": 1,
    "name": "微焰護心佩",
    "outType": "equipment",
    "outId": "eq_weiyan_pendant",
    "count": 1,
    "goldCost": 40,
    "mats": {
      "earth_sand": 1,
      "spirit_shard": 1,
      "qinglu_grass": 1
    }
  },
  {
    "id": "rc_f_3",
    "sect": "fire",
    "type": "craft",
    "tier": 1,
    "name": "赤羽輕行袍",
    "outType": "equipment",
    "outId": "eq_chiyu_robe",
    "count": 1,
    "goldCost": 45,
    "mats": {
      "ancient_vine": 1,
      "qinglu_grass": 1,
      "spirit_shard": 1
    }
  },
  {
    "id": "rc_f_4",
    "sect": "fire",
    "type": "craft",
    "tier": 1,
    "name": "引火導靈環",
    "outType": "equipment",
    "outId": "eq_yinhuo_ring",
    "count": 1,
    "goldCost": 45,
    "mats": {
      "spirit_shard": 1,
      "ancient_vine": 1,
      "earth_sand": 1
    }
  },
  {
    "id": "rc_f_5",
    "sect": "fire",
    "type": "craft",
    "tier": 1,
    "name": "熔石納物囊",
    "outType": "equipment",
    "outId": "eq_rongshi_bag",
    "count": 1,
    "goldCost": 50,
    "mats": {
      "ancient_vine": 1,
      "earth_sand": 1,
      "spirit_shard": 1
    }
  },
  {
    "id": "rc_f_6",
    "sect": "fire",
    "type": "craft",
    "tier": 2,
    "name": "丹楓狐火鐲",
    "outType": "equipment",
    "outId": "eq_danfeng_bangle",
    "count": 1,
    "goldCost": 120,
    "mats": {
      "maple_leaf": 1,
      "flame_ore": 1,
      "spirit_shard": 1
    }
  },
  {
    "id": "rc_f_7",
    "sect": "fire",
    "type": "craft",
    "tier": 2,
    "name": "照影破妄鏡佩",
    "outType": "equipment",
    "outId": "eq_zhaoying_pendant",
    "count": 1,
    "goldCost": 130,
    "mats": {
      "mirror_shard": 1,
      "flame_ore": 1,
      "immortal_dew": 1
    }
  },
  {
    "id": "rc_f_8",
    "sect": "fire",
    "type": "craft",
    "tier": 2,
    "name": "熔爐鎮火袍",
    "outType": "equipment",
    "outId": "eq_ronglu_robe",
    "count": 1,
    "goldCost": 135,
    "mats": {
      "furnace_iron": 1,
      "flame_ore": 1,
      "earth_sand": 1
    }
  },
  {
    "id": "rc_f_9",
    "sect": "fire",
    "type": "craft",
    "tier": 2,
    "name": "流火御風披帛",
    "outType": "equipment",
    "outId": "eq_liuhuo_robe",
    "count": 1,
    "goldCost": 135,
    "mats": {
      "qingluan_plume": 1,
      "maple_leaf": 1,
      "ancient_vine": 1
    }
  },
  {
    "id": "rc_f_10",
    "sect": "fire",
    "type": "craft",
    "tier": 2,
    "name": "古篆共鳴鐲",
    "outType": "equipment",
    "outId": "eq_guzhuan_bangle",
    "count": 1,
    "goldCost": 145,
    "mats": {
      "seal_stone": 1,
      "flame_ore": 1,
      "bamboo_core": 1
    }
  },
  {
    "id": "rc_f_11",
    "sect": "fire",
    "type": "craft",
    "tier": 3,
    "name": "丹梧浴火鐲",
    "outType": "equipment",
    "outId": "eq_danwu_bangle",
    "count": 1,
    "goldCost": 260,
    "mats": {
      "phoenix_ash": 1,
      "wutong_branch": 1,
      "flame_ore": 1
    }
  },
  {
    "id": "rc_f_12",
    "sect": "fire",
    "type": "craft",
    "tier": 3,
    "name": "祥瑞麒麟玉佩",
    "outType": "equipment",
    "outId": "eq_qilin_pendant",
    "count": 1,
    "goldCost": 280,
    "mats": {
      "qilin_fur": 1,
      "star_meteor_stone": 1,
      "cloud_crystal": 1
    }
  },
  {
    "id": "rc_f_13",
    "sect": "fire",
    "type": "craft",
    "tier": 3,
    "name": "墜星聚靈鐲",
    "outType": "equipment",
    "outId": "eq_zhuixing_bangle",
    "count": 1,
    "goldCost": 290,
    "mats": {
      "star_meteor_stone": 1,
      "cloud_crystal": 1,
      "seal_stone": 1
    }
  },
  {
    "id": "rc_f_14",
    "sect": "fire",
    "type": "craft",
    "tier": 3,
    "name": "梧桐涅槃法袍",
    "outType": "equipment",
    "outId": "eq_wutong_robe",
    "count": 1,
    "goldCost": 295,
    "mats": {
      "phoenix_ash": 1,
      "wutong_branch": 1,
      "jade_dew_bud": 1
    }
  },
  {
    "id": "rc_f_15",
    "sect": "fire",
    "type": "craft",
    "tier": 3,
    "name": "離火神爐乾坤袋",
    "outType": "equipment",
    "outId": "eq_lihuo_bag",
    "count": 1,
    "goldCost": 320,
    "mats": {
      "star_meteor_stone": 1,
      "phoenix_ash": 1,
      "seal_stone": 1
    }
  },
  {
    "id": "rc_e_1",
    "sect": "earth",
    "type": "forge",
    "tier": 1,
    "name": "厚土鎮身鐲",
    "outType": "equipment",
    "outId": "eq_houtu_bangle",
    "count": 1,
    "goldCost": 42,
    "mats": {
      "earth_sand": 1,
      "spirit_shard": 1,
      "pure_spring": 1
    }
  },
  {
    "id": "rc_e_2",
    "sect": "earth",
    "type": "forge",
    "tier": 1,
    "name": "山川護心佩",
    "outType": "equipment",
    "outId": "eq_shanchuan_pendant",
    "count": 1,
    "goldCost": 42,
    "mats": {
      "earth_sand": 1,
      "spirit_shard": 1,
      "ancient_vine": 1
    }
  },
  {
    "id": "rc_e_3",
    "sect": "earth",
    "type": "forge",
    "tier": 1,
    "name": "粗石重行袍",
    "outType": "equipment",
    "outId": "eq_cushi_robe",
    "count": 1,
    "goldCost": 45,
    "mats": {
      "earth_sand": 1,
      "ancient_vine": 1,
      "spirit_shard": 1
    }
  },
  {
    "id": "rc_e_4",
    "sect": "earth",
    "type": "forge",
    "tier": 1,
    "name": "地脈聚氣環",
    "outType": "equipment",
    "outId": "eq_dimai_ring",
    "count": 1,
    "goldCost": 45,
    "mats": {
      "earth_sand": 1,
      "qinglu_grass": 1,
      "spirit_shard": 1
    }
  },
  {
    "id": "rc_e_5",
    "sect": "earth",
    "type": "forge",
    "tier": 1,
    "name": "厚土儲物囊",
    "outType": "equipment",
    "outId": "eq_houtu_bag",
    "count": 1,
    "goldCost": 50,
    "mats": {
      "ancient_vine": 1,
      "earth_sand": 1,
      "pure_spring": 1
    }
  },
  {
    "id": "rc_e_6",
    "sect": "earth",
    "type": "forge",
    "tier": 2,
    "name": "玄甲鎮岳鐲",
    "outType": "equipment",
    "outId": "eq_xuanjia_bangle",
    "count": 1,
    "goldCost": 125,
    "mats": {
      "tortoise_shell": 1,
      "thick_earth_stone": 1,
      "earth_sand": 1
    }
  },
  {
    "id": "rc_e_7",
    "sect": "earth",
    "type": "forge",
    "tier": 2,
    "name": "黑曜鎮煞佩",
    "outType": "equipment",
    "outId": "eq_heiyao_pendant",
    "count": 1,
    "goldCost": 130,
    "mats": {
      "obsidian_stone": 1,
      "thick_earth_stone": 1,
      "seal_stone": 1
    }
  },
  {
    "id": "rc_e_8",
    "sect": "earth",
    "type": "forge",
    "tier": 2,
    "name": "厚土鎮煞重袍",
    "outType": "equipment",
    "outId": "eq_houtu_robe",
    "count": 1,
    "goldCost": 140,
    "mats": {
      "tortoise_shell": 1,
      "furnace_iron": 1,
      "earth_sand": 1
    }
  },
  {
    "id": "rc_e_9",
    "sect": "earth",
    "type": "forge",
    "tier": 2,
    "name": "古篆歸藏鐲",
    "outType": "equipment",
    "outId": "eq_guzhuan_earth_bangle",
    "count": 1,
    "goldCost": 135,
    "mats": {
      "seal_stone": 1,
      "thick_earth_stone": 1,
      "bamboo_core": 1
    }
  },
  {
    "id": "rc_e_10",
    "sect": "earth",
    "type": "forge",
    "tier": 2,
    "name": "歸藏擴容囊",
    "outType": "equipment",
    "outId": "eq_guizang_exp_bag",
    "count": 1,
    "goldCost": 150,
    "mats": {
      "seal_stone": 1,
      "obsidian_stone": 1,
      "ancient_vine": 1
    }
  },
  {
    "id": "rc_e_11",
    "sect": "earth",
    "type": "forge",
    "tier": 3,
    "name": "鎮岳厚土神鐲",
    "outType": "equipment",
    "outId": "eq_zhenyue_god_bangle",
    "count": 1,
    "goldCost": 270,
    "mats": {
      "thick_earth_stone": 1,
      "tortoise_shell": 1,
      "star_meteor_stone": 1
    }
  },
  {
    "id": "rc_e_12",
    "sect": "earth",
    "type": "forge",
    "tier": 3,
    "name": "星穹鎮煞重袍",
    "outType": "equipment",
    "outId": "eq_xingqiong_robe",
    "count": 1,
    "goldCost": 295,
    "mats": {
      "star_meteor_stone": 1,
      "phoenix_ash": 1,
      "tortoise_shell": 1
    }
  },
  {
    "id": "rc_e_13",
    "sect": "earth",
    "type": "forge",
    "tier": 3,
    "name": "瑞獸鎮山佩",
    "outType": "equipment",
    "outId": "eq_ruishou_pendant",
    "count": 1,
    "goldCost": 275,
    "mats": {
      "qilin_fur": 1,
      "thick_earth_stone": 1,
      "cloud_crystal": 1
    }
  },
  {
    "id": "rc_e_14",
    "sect": "earth",
    "type": "forge",
    "tier": 3,
    "name": "地脈歸元鐲",
    "outType": "equipment",
    "outId": "eq_dimai_return_bangle",
    "count": 1,
    "goldCost": 285,
    "mats": {
      "star_meteor_stone": 1,
      "seal_stone": 1,
      "thick_earth_stone": 1
    }
  },
  {
    "id": "rc_e_15",
    "sect": "earth",
    "type": "forge",
    "tier": 3,
    "name": "萬載歸藏乾坤囊",
    "outType": "equipment",
    "outId": "eq_wanzai_bag",
    "count": 1,
    "goldCost": 330,
    "mats": {
      "star_meteor_stone": 1,
      "cloud_crystal": 1,
      "tortoise_shell": 1
    }
  },
  {
    "id": "rc_m_1",
    "sect": "metal",
    "type": "array",
    "tier": 1,
    "name": "鋒芒微聚陣",
    "outType": "consumable",
    "outId": "arr_fengmang_weiju",
    "count": 2,
    "goldCost": 18,
    "mats": {
      "spirit_shard": 1,
      "ink_paper": 1,
      "earth_sand": 1
    }
  },
  {
    "id": "rc_m_2",
    "sect": "metal",
    "type": "array",
    "tier": 1,
    "name": "銳金守心陣",
    "outType": "consumable",
    "outId": "arr_ruijin_shouxin",
    "count": 2,
    "goldCost": 18,
    "mats": {
      "ink_paper": 1,
      "earth_sand": 1,
      "pure_spring": 1
    }
  },
  {
    "id": "rc_m_3",
    "sect": "metal",
    "type": "array",
    "tier": 1,
    "name": "破霧尋鋒陣",
    "outType": "consumable",
    "outId": "arr_powu_xunfeng",
    "count": 2,
    "goldCost": 20,
    "mats": {
      "ink_paper": 1,
      "qinglu_grass": 1,
      "spirit_shard": 1
    }
  },
  {
    "id": "rc_m_4",
    "sect": "metal",
    "type": "array",
    "tier": 1,
    "name": "聚氣連鋒陣",
    "outType": "consumable",
    "outId": "arr_juqi_lianfeng",
    "count": 2,
    "goldCost": 20,
    "mats": {
      "spirit_shard": 1,
      "qinglu_grass": 1,
      "ink_paper": 1
    }
  },
  {
    "id": "rc_m_5",
    "sect": "metal",
    "type": "array",
    "tier": 1,
    "name": "厚土固陣盤",
    "outType": "consumable",
    "outId": "arr_houtu_guzhen",
    "count": 2,
    "goldCost": 22,
    "mats": {
      "earth_sand": 1,
      "spirit_shard": 1,
      "ancient_vine": 1
    }
  },
  {
    "id": "rc_m_6",
    "sect": "metal",
    "type": "array",
    "tier": 2,
    "name": "金煞破甲陣",
    "outType": "consumable",
    "outId": "arr_jinsha_pojia",
    "count": 1,
    "goldCost": 65,
    "mats": {
      "broken_sword_iron": 1,
      "spirit_shard": 1,
      "ink_paper": 1
    }
  },
  {
    "id": "rc_m_7",
    "sect": "metal",
    "type": "array",
    "tier": 2,
    "name": "照影破幻陣",
    "outType": "consumable",
    "outId": "arr_zhaoying_pohuan",
    "count": 1,
    "goldCost": 70,
    "mats": {
      "mirror_shard": 1,
      "mirage_kelp": 1,
      "immortal_dew": 1
    }
  },
  {
    "id": "rc_m_8",
    "sect": "metal",
    "type": "array",
    "tier": 2,
    "name": "玄甲鎮煞陣",
    "outType": "consumable",
    "outId": "arr_xuanjia_zhensha",
    "count": 1,
    "goldCost": 70,
    "mats": {
      "tortoise_shell": 1,
      "obsidian_stone": 1,
      "earth_sand": 1
    }
  },
  {
    "id": "rc_m_9",
    "sect": "metal",
    "type": "array",
    "tier": 2,
    "name": "雙鐲共鳴陣",
    "outType": "consumable",
    "outId": "arr_shuangzhuo_gongming",
    "count": 1,
    "goldCost": 75,
    "mats": {
      "seal_stone": 1,
      "broken_sword_iron": 1,
      "spirit_shard": 1
    }
  },
  {
    "id": "rc_m_10",
    "sect": "metal",
    "type": "array",
    "tier": 2,
    "name": "赤焰烈鋒陣",
    "outType": "consumable",
    "outId": "arr_chiyan_liefeng",
    "count": 1,
    "goldCost": 80,
    "mats": {
      "flame_ore": 1,
      "broken_sword_iron": 1,
      "immortal_dew": 1
    }
  },
  {
    "id": "rc_m_11",
    "sect": "metal",
    "type": "array",
    "tier": 3,
    "name": "星穹問劍大陣",
    "outType": "consumable",
    "outId": "arr_xingqiong_wenjian",
    "count": 1,
    "goldCost": 175,
    "mats": {
      "star_meteor_stone": 1,
      "broken_sword_iron": 1,
      "starlight_herb": 1
    }
  },
  {
    "id": "rc_m_12",
    "sect": "metal",
    "type": "array",
    "tier": 3,
    "name": "五行歸藏大陣",
    "outType": "consumable",
    "outId": "arr_wuxing_guizang",
    "count": 1,
    "goldCost": 185,
    "mats": {
      "star_meteor_stone": 1,
      "seal_stone": 1,
      "cloud_crystal": 1
    }
  },
  {
    "id": "rc_m_13",
    "sect": "metal",
    "type": "array",
    "tier": 3,
    "name": "祥瑞破厄陣",
    "outType": "consumable",
    "outId": "arr_xiangrui_poe",
    "count": 1,
    "goldCost": 180,
    "mats": {
      "qilin_fur": 1,
      "qiongzhou_herb": 1,
      "cloud_crystal": 1
    }
  },
  {
    "id": "rc_m_14",
    "sect": "metal",
    "type": "array",
    "tier": 3,
    "name": "丹梧烈陽破陣",
    "outType": "consumable",
    "outId": "arr_danwu_lieyang",
    "count": 1,
    "goldCost": 195,
    "mats": {
      "phoenix_ash": 1,
      "wutong_branch": 1,
      "flame_ore": 1
    }
  },
  {
    "id": "rc_m_15",
    "sect": "metal",
    "type": "array",
    "tier": 3,
    "name": "天罡碎煞大陣",
    "outType": "consumable",
    "outId": "arr_tiangang_suisha",
    "count": 1,
    "goldCost": 210,
    "mats": {
      "star_meteor_stone": 1,
      "ice_core": 1,
      "seal_stone": 1
    }
  },
  {
    "id": "rc_wt_1",
    "sect": "water",
    "type": "talisman",
    "tier": 1,
    "name": "避水行舟符",
    "outType": "consumable",
    "outId": "talisman_bishui_xingzhou",
    "count": 2,
    "goldCost": 16,
    "mats": {
      "ink_paper": 1,
      "pure_spring": 1,
      "ancient_vine": 1
    }
  },
  {
    "id": "rc_wt_2",
    "sect": "water",
    "type": "talisman",
    "tier": 1,
    "name": "清心定神符",
    "outType": "consumable",
    "outId": "talisman_qingxin_dingshen",
    "count": 2,
    "goldCost": 16,
    "mats": {
      "ink_paper": 1,
      "pure_spring": 1,
      "qinglu_grass": 1
    }
  },
  {
    "id": "rc_wt_3",
    "sect": "water",
    "type": "talisman",
    "tier": 1,
    "name": "聚氣回靈符",
    "outType": "consumable",
    "outId": "talisman_juqi_huiling",
    "count": 2,
    "goldCost": 18,
    "mats": {
      "ink_paper": 1,
      "spirit_shard": 1,
      "qinglu_grass": 1
    }
  },
  {
    "id": "rc_wt_4",
    "sect": "water",
    "type": "talisman",
    "tier": 1,
    "name": "破霧通玄符",
    "outType": "consumable",
    "outId": "talisman_powu_tongxuan",
    "count": 2,
    "goldCost": 20,
    "mats": {
      "ink_paper": 1,
      "qinglu_grass": 1,
      "earth_sand": 1
    }
  },
  {
    "id": "rc_wt_5",
    "sect": "water",
    "type": "talisman",
    "tier": 1,
    "name": "寒水護體符",
    "outType": "consumable",
    "outId": "talisman_hanshui_huti",
    "count": 2,
    "goldCost": 20,
    "mats": {
      "ink_paper": 1,
      "pure_spring": 1,
      "earth_sand": 1
    }
  },
  {
    "id": "rc_wt_6",
    "sect": "water",
    "type": "talisman",
    "tier": 2,
    "name": "破妄照影符",
    "outType": "consumable",
    "outId": "talisman_powang_zhaoying",
    "count": 1,
    "goldCost": 60,
    "mats": {
      "ink_paper": 1,
      "mirror_shard": 1,
      "mirage_kelp": 1
    }
  },
  {
    "id": "rc_wt_7",
    "sect": "water",
    "type": "talisman",
    "tier": 2,
    "name": "寒潭鎮火符",
    "outType": "consumable",
    "outId": "talisman_hantan_zhenhuo",
    "count": 1,
    "goldCost": 65,
    "mats": {
      "ink_paper": 1,
      "cold_mercury": 1,
      "tortoise_shell": 1
    }
  },
  {
    "id": "rc_wt_8",
    "sect": "water",
    "type": "talisman",
    "tier": 2,
    "name": "赤楓暖脈符",
    "outType": "consumable",
    "outId": "talisman_chifeng_nuanmai",
    "count": 1,
    "goldCost": 65,
    "mats": {
      "ink_paper": 1,
      "maple_leaf": 1,
      "immortal_dew": 1
    }
  },
  {
    "id": "rc_wt_9",
    "sect": "water",
    "type": "talisman",
    "tier": 2,
    "name": "清音寧神符",
    "outType": "consumable",
    "outId": "talisman_qingyin_ningshen",
    "count": 1,
    "goldCost": 70,
    "mats": {
      "ink_paper": 1,
      "qingluan_plume": 1,
      "immortal_dew": 1
    }
  },
  {
    "id": "rc_wt_10",
    "sect": "water",
    "type": "talisman",
    "tier": 2,
    "name": "玄水通靈符",
    "outType": "consumable",
    "outId": "talisman_xuanshui_tongling",
    "count": 1,
    "goldCost": 75,
    "mats": {
      "ink_paper": 1,
      "cold_mercury": 1,
      "bamboo_core": 1
    }
  },
  {
    "id": "rc_wt_11",
    "sect": "water",
    "type": "talisman",
    "tier": 3,
    "name": "冰魄封魔符",
    "outType": "consumable",
    "outId": "talisman_bingpo_fengmo",
    "count": 1,
    "goldCost": 170,
    "mats": {
      "ink_paper": 1,
      "ice_core": 1,
      "snow_lotus": 1
    }
  },
  {
    "id": "rc_wt_12",
    "sect": "water",
    "type": "talisman",
    "tier": 3,
    "name": "五氣朝元符",
    "outType": "consumable",
    "outId": "talisman_wuqi_chaoyuan",
    "count": 1,
    "goldCost": 180,
    "mats": {
      "ink_paper": 1,
      "star_meteor_stone": 1,
      "cloud_crystal": 1
    }
  },
  {
    "id": "rc_wt_13",
    "sect": "water",
    "type": "talisman",
    "tier": 3,
    "name": "星輝引路符",
    "outType": "consumable",
    "outId": "talisman_xinghui_yinlu",
    "count": 1,
    "goldCost": 175,
    "mats": {
      "ink_paper": 1,
      "starlight_herb": 1,
      "qilin_fur": 1
    }
  },
  {
    "id": "rc_wt_14",
    "sect": "water",
    "type": "talisman",
    "tier": 3,
    "name": "涅槃護命符",
    "outType": "consumable",
    "outId": "talisman_niepan_huming",
    "count": 1,
    "goldCost": 195,
    "mats": {
      "ink_paper": 1,
      "phoenix_ash": 1,
      "qiongzhou_herb": 1
    }
  },
  {
    "id": "rc_wt_15",
    "sect": "water",
    "type": "talisman",
    "tier": 3,
    "name": "太陰通玄神符",
    "outType": "consumable",
    "outId": "talisman_taiyin_tongxuan",
    "count": 1,
    "goldCost": 215,
    "mats": {
      "ink_paper": 1,
      "ice_core": 1,
      "jade_dew_bud": 1
    }
  }
];

const MAPS = [
  {
    "id": "map_qingyun",
    "category": "種族領地",
    "name": "青雲渡口",
    "wuxing": "metal",
    "tier": 1,
    "desc": "人族水路咽喉，古碑林立、靈氣氤氳。",
    "exploreMats": [
      "ink_paper",
      "pure_spring",
      "spirit_shard"
    ],
    "dungeons": [
      {
        "id": "dg_tingchao",
        "name": "聽潮書樓",
        "steps": 7,
        "tier": 1,
        "initialOpen": true,
        "reqRealm": 0,
        "reqSecret": null,
        "mech": "幻音迷心・古籍殘魂低語干擾心神",
        "mob": {
          "name": "渡口游俠",
          "hp": 95,
          "atk": 12,
          "def": 5,
          "wuxing": "metal",
          "matDrop": "ink_paper"
        },
        "elite": {
          "name": "古碑守衛・精英",
          "hp": 210,
          "atk": 21,
          "def": 12,
          "wuxing": "earth",
          "matDrop": "spirit_shard",
          "skillName": "石碑鎮擊",
          "skillMult": 1.3
        },
        "boss": {
          "name": "書樓殘魂・墨淵",
          "hp": 480,
          "atk": 28,
          "def": 16,
          "wuxing": "metal",
          "matDrop": "ink_paper",
          "skill1": "墨韻點殺",
          "skill2": "殘卷迷心"
        },
        "firstClear": {
          "gold": 300,
          "stone": 2,
          "exp": 120,
          "equip": "eq_qingyun_pendant",
          "mats": {
            "ink_paper": 3
          }
        },
        "drops": [
          "eq_qingyun_pendant",
          "mt_qianren"
        ],
        "unlocks": [
          "dg_yanbo",
          "dg_guteng"
        ]
      },
      {
        "id": "dg_yanbo",
        "name": "烟波古渡",
        "steps": 7,
        "tier": 1,
        "initialOpen": false,
        "reqRealm": 0,
        "reqSecret": "dg_tingchao",
        "mech": "水霧迷航・江霧瀰漫考驗身法與洞察",
        "mob": {
          "name": "渡口水卒",
          "hp": 105,
          "atk": 13,
          "def": 6,
          "wuxing": "water",
          "matDrop": "pure_spring"
        },
        "elite": {
          "name": "江霧舵手・精英",
          "hp": 225,
          "atk": 22,
          "def": 13,
          "wuxing": "water",
          "matDrop": "spirit_shard",
          "skillName": "霧鎖江流",
          "skillMult": 1.3
        },
        "boss": {
          "name": "渡口擺渡靈・霧舟翁",
          "hp": 520,
          "atk": 26,
          "def": 18,
          "wuxing": "water",
          "matDrop": "pure_spring",
          "skill1": "煙波迷霧",
          "skill2": "渡江篙擊"
        },
        "firstClear": {
          "gold": 320,
          "stone": 2,
          "exp": 130,
          "equip": "eq_yanbo_robe",
          "mats": {
            "pure_spring": 4
          }
        },
        "drops": [
          "eq_yanbo_robe",
          "pl_qingluo"
        ],
        "unlocks": [
          "dg_jiaozi"
        ]
      }
    ]
  },
  {
    "id": "map_luming",
    "category": "種族領地",
    "name": "鹿鳴翠原",
    "wuxing": "wood",
    "tier": 1,
    "desc": "鹿妖棲息之翠原，仙泉湧動、草木繁茂。",
    "exploreMats": [
      "qinglu_grass",
      "ancient_vine",
      "immortal_dew"
    ],
    "dungeons": [
      {
        "id": "dg_linglu",
        "name": "靈鹿仙泉",
        "steps": 7,
        "tier": 1,
        "initialOpen": true,
        "reqRealm": 0,
        "reqSecret": null,
        "mech": "靈泉回潤・草木靈氣濃郁，適合續航對決",
        "mob": {
          "name": "翠林跳鹿",
          "hp": 85,
          "atk": 11,
          "def": 5,
          "wuxing": "wood",
          "matDrop": "qinglu_grass"
        },
        "elite": {
          "name": "林間巡鹿衛・精英",
          "hp": 200,
          "atk": 22,
          "def": 12,
          "wuxing": "wood",
          "matDrop": "immortal_dew",
          "skillName": "靈角衝撞",
          "skillMult": 1.35
        },
        "boss": {
          "name": "仙泉靈鹿・青角",
          "hp": 500,
          "atk": 27,
          "def": 17,
          "wuxing": "wood",
          "matDrop": "immortal_dew",
          "skill1": "仙泉回潤",
          "skill2": "青角躍擊"
        },
        "firstClear": {
          "gold": 350,
          "stone": 3,
          "exp": 140,
          "equip": "eq_lujiao_bangle",
          "mats": {
            "immortal_dew": 2
          }
        },
        "drops": [
          "eq_lujiao_bangle",
          "pl_lingzhi",
          "pl_guteng"
        ],
        "unlocks": [
          "dg_xianzhi"
        ]
      }
    ]
  },
  {
    "id": "map_chaoxi",
    "category": "種族領地",
    "name": "潮汐鱗灣",
    "wuxing": "water",
    "tier": 2,
    "desc": "鮫人海灣，潮汐起落與深海蜃音交織。",
    "exploreMats": [
      "mirage_kelp",
      "pure_spring",
      "obsidian_stone"
    ],
    "dungeons": [
      {
        "id": "dg_jiaozi",
        "name": "鮫珠珊瑚礁",
        "steps": 8,
        "tier": 2,
        "initialOpen": false,
        "reqRealm": 0,
        "reqSecret": "dg_yanbo",
        "mech": "水下暗流・考驗水下適應與水系抗性",
        "mob": {
          "name": "鱗灣蟹卒",
          "hp": 140,
          "atk": 16,
          "def": 9,
          "wuxing": "water",
          "matDrop": "mirage_kelp"
        },
        "elite": {
          "name": "深海巡潮衛・精英",
          "hp": 310,
          "atk": 29,
          "def": 18,
          "wuxing": "water",
          "matDrop": "obsidian_stone",
          "skillName": "潮湧拍擊",
          "skillMult": 1.35
        },
        "boss": {
          "name": "珊瑚守望者・汐瀾",
          "hp": 680,
          "atk": 36,
          "def": 24,
          "wuxing": "water",
          "matDrop": "mirage_kelp",
          "skill1": "珊瑚刺陣",
          "skill2": "潮汐捲流"
        },
        "firstClear": {
          "gold": 500,
          "stone": 4,
          "exp": 220,
          "equip": "eq_jiaozhu_bangle",
          "mats": {
            "mirage_kelp": 2
          }
        },
        "drops": [
          "eq_jiaozhu_bangle",
          "mt_hangu"
        ],
        "unlocks": [
          "dg_shenyin"
        ]
      },
      {
        "id": "dg_shenyin",
        "name": "蜃音深海洞",
        "steps": 8,
        "tier": 2,
        "initialOpen": false,
        "reqRealm": 1,
        "reqSecret": "dg_jiaozi",
        "mech": "蜃音惑心・深海幻音易引發混亂",
        "mob": {
          "name": "蜃海妖魚",
          "hp": 155,
          "atk": 18,
          "def": 10,
          "wuxing": "water",
          "matDrop": "mirage_kelp"
        },
        "elite": {
          "name": "深淵歌靈・精英",
          "hp": 335,
          "atk": 31,
          "def": 19,
          "wuxing": "water",
          "matDrop": "obsidian_stone",
          "skillName": "蜃歌擾神",
          "skillMult": 1.4
        },
        "boss": {
          "name": "蜃樓海妖・迷歌",
          "hp": 760,
          "atk": 38,
          "def": 25,
          "wuxing": "water",
          "matDrop": "obsidian_stone",
          "skill1": "蜃音惑心",
          "skill2": "深淵渦流"
        },
        "firstClear": {
          "gold": 550,
          "stone": 4,
          "exp": 240,
          "equip": "eq_dinghai_robe",
          "mats": {
            "obsidian_stone": 2
          }
        },
        "drops": [
          "eq_dinghai_robe",
          "eq_zhaoying_pendant"
        ],
        "unlocks": [
          "dg_gujing"
        ]
      }
    ]
  },
  {
    "id": "map_zhiling",
    "category": "種族領地",
    "name": "芝靈古坡",
    "wuxing": "wood",
    "tier": 2,
    "desc": "靈芝精聚居之古坡，孢子與紫氣盤繞。",
    "exploreMats": [
      "bamboo_core",
      "qinglu_grass",
      "purple_lingzhi"
    ],
    "dungeons": [
      {
        "id": "dg_xianzhi",
        "name": "仙芝石室",
        "steps": 8,
        "tier": 2,
        "initialOpen": false,
        "reqRealm": 0,
        "reqSecret": "dg_linglu",
        "mech": "孢子生息・敵方具備菌蓋護體與回血",
        "mob": {
          "name": "孢子小精",
          "hp": 130,
          "atk": 15,
          "def": 8,
          "wuxing": "wood",
          "matDrop": "bamboo_core"
        },
        "elite": {
          "name": "古芝守衛・精英",
          "hp": 320,
          "atk": 28,
          "def": 18,
          "wuxing": "wood",
          "matDrop": "purple_lingzhi",
          "skillName": "孢子散佈",
          "skillMult": 1.35
        },
        "boss": {
          "name": "千年芝精・紫蓋",
          "hp": 780,
          "atk": 35,
          "def": 28,
          "wuxing": "wood",
          "matDrop": "purple_lingzhi",
          "skill1": "菌蓋護體",
          "skill2": "紫芝吐息"
        },
        "firstClear": {
          "gold": 520,
          "stone": 4,
          "exp": 230,
          "equip": "eq_zizhi_bangle",
          "mats": {
            "purple_lingzhi": 2
          }
        },
        "drops": [
          "eq_zizhi_bangle",
          "pl_lingzhi"
        ],
        "unlocks": [
          "dg_hongyan"
        ]
      }
    ]
  },
  {
    "id": "map_zhaoying",
    "category": "種族領地",
    "name": "照影鏡湖",
    "wuxing": "water",
    "tier": 2,
    "desc": "鏡妖湖域，湖面如鏡映照真假虛實。",
    "exploreMats": [
      "mirage_kelp",
      "seal_stone",
      "mirror_shard"
    ],
    "dungeons": [
      {
        "id": "dg_gujing",
        "name": "古鏡迴廊",
        "steps": 8,
        "tier": 2,
        "initialOpen": false,
        "reqRealm": 1,
        "reqSecret": "dg_shenyin",
        "mech": "鏡像折射・考驗破妄定神與命中",
        "mob": {
          "name": "鏡面殘影",
          "hp": 240,
          "atk": 27,
          "def": 16,
          "wuxing": "water",
          "matDrop": "mirror_shard"
        },
        "elite": {
          "name": "幻鏡衛士・精英",
          "hp": 480,
          "atk": 41,
          "def": 26,
          "wuxing": "water",
          "matDrop": "cold_mercury",
          "skillName": "鏡像折射",
          "skillMult": 1.4
        },
        "boss": {
          "name": "照影鏡靈・雙生像",
          "hp": 1120,
          "atk": 54,
          "def": 38,
          "wuxing": "water",
          "matDrop": "mirror_shard",
          "skill1": "雙生倒影",
          "skill2": "破鏡寒光"
        },
        "firstClear": {
          "gold": 750,
          "stone": 6,
          "exp": 340,
          "equip": "eq_zhaoying_pendant",
          "mats": {
            "mirror_shard": 2
          }
        },
        "drops": [
          "eq_zhaoying_pendant",
          "eq_shuijing_bangle"
        ],
        "unlocks": [
          "dg_shuijing"
        ]
      },
      {
        "id": "dg_shuijing",
        "name": "虛實水鏡台",
        "steps": 8,
        "tier": 2,
        "initialOpen": false,
        "reqRealm": 2,
        "reqSecret": "dg_gujing",
        "mech": "虛實難辨・干擾命中與混亂抗性",
        "mob": {
          "name": "水鏡妖靈",
          "hp": 250,
          "atk": 28,
          "def": 17,
          "wuxing": "water",
          "matDrop": "cold_mercury"
        },
        "elite": {
          "name": "鏡台守靈・精英",
          "hp": 500,
          "atk": 43,
          "def": 28,
          "wuxing": "water",
          "matDrop": "mirror_shard",
          "skillName": "水鏡反照",
          "skillMult": 1.45
        },
        "boss": {
          "name": "水鏡幻主・漪瀾",
          "hp": 1200,
          "atk": 56,
          "def": 40,
          "wuxing": "water",
          "matDrop": "cold_mercury",
          "skill1": "虛實難辨",
          "skill2": "水鏡斬"
        },
        "firstClear": {
          "gold": 800,
          "stone": 6,
          "exp": 360,
          "equip": "eq_shuijing_bangle",
          "mats": {
            "cold_mercury": 2
          }
        },
        "drops": [
          "eq_shuijing_bangle",
          "eq_yunmeng_robe"
        ],
        "unlocks": [
          "dg_hantan",
          "dg_chensha"
        ]
      }
    ]
  },
  {
    "id": "map_danfeng",
    "category": "種族領地",
    "name": "丹楓狐嶺",
    "wuxing": "fire",
    "tier": 2,
    "desc": "赤狐妖山嶺，楓林如火、狐火流轉。",
    "exploreMats": [
      "bamboo_core",
      "spirit_shard",
      "maple_leaf"
    ],
    "dungeons": [
      {
        "id": "dg_hongyan",
        "name": "紅焰狐洞",
        "steps": 8,
        "tier": 2,
        "initialOpen": false,
        "reqRealm": 1,
        "reqSecret": "dg_xianzhi",
        "mech": "狐火灼熱・火系攻勢凌厲並附帶干擾",
        "mob": {
          "name": "紅尾小狐",
          "hp": 230,
          "atk": 29,
          "def": 15,
          "wuxing": "fire",
          "matDrop": "maple_leaf"
        },
        "elite": {
          "name": "赤狐斥候・精英",
          "hp": 460,
          "atk": 44,
          "def": 25,
          "wuxing": "fire",
          "matDrop": "flame_ore",
          "skillName": "狐火突襲",
          "skillMult": 1.45
        },
        "boss": {
          "name": "丹楓狐尊・赤焰尾",
          "hp": 1150,
          "atk": 60,
          "def": 36,
          "wuxing": "fire",
          "matDrop": "maple_leaf",
          "skill1": "赤焰尾擊",
          "skill2": "狐魅惑影"
        },
        "firstClear": {
          "gold": 780,
          "stone": 6,
          "exp": 350,
          "equip": "eq_danfeng_bangle",
          "mats": {
            "maple_leaf": 2
          }
        },
        "drops": [
          "eq_danfeng_bangle",
          "pl_hongfeng",
          "mt_chibi"
        ],
        "unlocks": [
          "dg_zhengui",
          "dg_qingyu"
        ]
      }
    ]
  },
  {
    "id": "map_xuanjia",
    "category": "種族領地",
    "name": "玄甲龜潭",
    "wuxing": "earth",
    "tier": 2,
    "desc": "靈龜鎮守之深潭，古篆石窟暗藏玄機。",
    "exploreMats": [
      "earth_sand",
      "seal_stone",
      "tortoise_shell"
    ],
    "dungeons": [
      {
        "id": "dg_zhengui",
        "name": "鎮龜古潭",
        "steps": 8,
        "tier": 2,
        "initialOpen": false,
        "reqRealm": 1,
        "reqSecret": "dg_hongyan",
        "mech": "玄甲震波・高防禦與抗震盪，考驗破防",
        "mob": {
          "name": "潭泥石怪",
          "hp": 260,
          "atk": 25,
          "def": 20,
          "wuxing": "earth",
          "matDrop": "tortoise_shell"
        },
        "elite": {
          "name": "玄甲巡衛・精英",
          "hp": 540,
          "atk": 39,
          "def": 32,
          "wuxing": "earth",
          "matDrop": "thick_earth_stone",
          "skillName": "硬甲縮殼",
          "skillMult": 1.35
        },
        "boss": {
          "name": "古潭玄龜・重甲",
          "hp": 1380,
          "atk": 52,
          "def": 48,
          "wuxing": "earth",
          "matDrop": "tortoise_shell",
          "skill1": "玄甲鎮壓",
          "skill2": "古潭震波"
        },
        "firstClear": {
          "gold": 850,
          "stone": 7,
          "exp": 380,
          "equip": "eq_xuanjia_bangle",
          "mats": {
            "tortoise_shell": 2
          }
        },
        "drops": [
          "eq_xuanjia_bangle",
          "mt_diezhang"
        ],
        "unlocks": [
          "dg_guicang"
        ]
      },
      {
        "id": "dg_guicang",
        "name": "玄石歸藏窟",
        "steps": 9,
        "tier": 2,
        "initialOpen": false,
        "reqRealm": 2,
        "reqSecret": "dg_zhengui",
        "mech": "石髓護盾・BOSS 具厚盾與土系重擊",
        "mob": {
          "name": "歸藏石傀",
          "hp": 270,
          "atk": 27,
          "def": 22,
          "wuxing": "earth",
          "matDrop": "thick_earth_stone"
        },
        "elite": {
          "name": "歸藏守庫・精英",
          "hp": 560,
          "atk": 42,
          "def": 34,
          "wuxing": "earth",
          "matDrop": "tortoise_shell",
          "skillName": "古篆封脈",
          "skillMult": 1.4
        },
        "boss": {
          "name": "歸藏石靈・鎮淵",
          "hp": 1420,
          "atk": 55,
          "def": 50,
          "wuxing": "earth",
          "matDrop": "thick_earth_stone",
          "skill1": "石髓護盾",
          "skill2": "地脈崩裂"
        },
        "firstClear": {
          "gold": 900,
          "stone": 7,
          "exp": 400,
          "equip": "eq_guizang_bag",
          "mats": {
            "seal_stone": 2
          }
        },
        "drops": [
          "eq_guizang_bag",
          "eq_xuanjia_bangle"
        ],
        "unlocks": [
          "dg_duanjian",
          "dg_yanxin"
        ]
      }
    ]
  },
  {
    "id": "map_danwu",
    "category": "種族領地",
    "name": "丹梧炎峰",
    "wuxing": "fire",
    "tier": 3,
    "desc": "鳳凰棲息之炎峰，梧桐神木與涅槃火意交融。",
    "exploreMats": [
      "immortal_dew",
      "jade_dew_bud",
      "phoenix_ash"
    ],
    "dungeons": [
      {
        "id": "dg_niepan",
        "name": "梧桐涅槃台",
        "steps": 9,
        "tier": 3,
        "initialOpen": false,
        "reqRealm": 3,
        "reqSecret": "dg_ronglu",
        "mech": "梧桐業火・高火傷灼燒與餘燼涅槃",
        "mob": {
          "name": "炎羽雛鳥",
          "hp": 500,
          "atk": 54,
          "def": 34,
          "wuxing": "fire",
          "matDrop": "wutong_branch"
        },
        "elite": {
          "name": "赤焰守峰者・精英",
          "hp": 980,
          "atk": 78,
          "def": 52,
          "wuxing": "fire",
          "matDrop": "phoenix_ash",
          "skillName": "烈羽焚空",
          "skillMult": 1.55
        },
        "boss": {
          "name": "涅槃炎鳥・丹梧靈影",
          "hp": 2500,
          "atk": 108,
          "def": 70,
          "wuxing": "fire",
          "matDrop": "phoenix_ash",
          "skill1": "梧桐業火",
          "skill2": "餘燼涅槃"
        },
        "firstClear": {
          "gold": 1800,
          "stone": 15,
          "exp": 850,
          "equip": "eq_danwu_bangle",
          "mats": {
            "phoenix_ash": 2,
            "wutong_branch": 2
          }
        },
        "drops": [
          "eq_danwu_bangle",
          "mt_chibi"
        ],
        "unlocks": [
          "dg_ruishou"
        ]
      }
    ]
  },
  {
    "id": "map_xiangrui",
    "category": "種族領地",
    "name": "祥瑞仙洲",
    "wuxing": "earth",
    "tier": 3,
    "desc": "麒麟仙洲，瑞氣與靈脈源頭匯聚之淨土。",
    "exploreMats": [
      "qiongzhou_herb",
      "jade_dew_bud",
      "qilin_fur"
    ],
    "dungeons": [
      {
        "id": "dg_ruishou",
        "name": "瑞獸古壇",
        "steps": 9,
        "tier": 3,
        "initialOpen": false,
        "reqRealm": 3,
        "reqSecret": "dg_niepan",
        "mech": "瑞氣震煞・全系共鳴重擊與靈氣干擾",
        "mob": {
          "name": "祥瑞雲獸",
          "hp": 520,
          "atk": 52,
          "def": 36,
          "wuxing": "earth",
          "matDrop": "qilin_fur"
        },
        "elite": {
          "name": "瑞獸護法・精英",
          "hp": 1020,
          "atk": 76,
          "def": 55,
          "wuxing": "earth",
          "matDrop": "cloud_crystal",
          "skillName": "祥雲護體",
          "skillMult": 1.5
        },
        "boss": {
          "name": "古壇瑞靈・祥麟",
          "hp": 2650,
          "atk": 105,
          "def": 76,
          "wuxing": "earth",
          "matDrop": "qilin_fur",
          "skill1": "瑞氣震煞",
          "skill2": "麒麟踏雲"
        },
        "firstClear": {
          "gold": 1900,
          "stone": 16,
          "exp": 900,
          "equip": "eq_qilin_pendant",
          "mats": {
            "qilin_fur": 2,
            "qiongzhou_herb": 2
          }
        },
        "drops": [
          "eq_qilin_pendant",
          "eq_xiangyun_bangle"
        ],
        "unlocks": [
          "dg_xiangyun"
        ]
      },
      {
        "id": "dg_xiangyun",
        "name": "祥雲靈脈源",
        "steps": 10,
        "tier": 3,
        "initialOpen": false,
        "reqRealm": 4,
        "reqSecret": "dg_ruishou",
        "mech": "靈脈倒灌・壓制玩家回氣並釋放氣爆",
        "mob": {
          "name": "雲氣精靈",
          "hp": 540,
          "atk": 55,
          "def": 38,
          "wuxing": "water",
          "matDrop": "cloud_crystal"
        },
        "elite": {
          "name": "靈脈守源・精英",
          "hp": 1060,
          "atk": 80,
          "def": 56,
          "wuxing": "water",
          "matDrop": "qilin_fur",
          "skillName": "靈脈倒灌",
          "skillMult": 1.55
        },
        "boss": {
          "name": "靈脈氣靈・雲華",
          "hp": 2750,
          "atk": 110,
          "def": 74,
          "wuxing": "water",
          "matDrop": "cloud_crystal",
          "skill1": "靈脈倒灌",
          "skill2": "雲華聚雷"
        },
        "firstClear": {
          "gold": 2000,
          "stone": 18,
          "exp": 950,
          "equip": "eq_xiangyun_bangle",
          "mats": {
            "cloud_crystal": 2,
            "jade_dew_bud": 2
          }
        },
        "drops": [
          "eq_xiangyun_bangle",
          "eq_qilin_pendant"
        ],
        "unlocks": [
          "dg_shiyin"
        ]
      }
    ]
  },
  {
    "id": "map_lingxiao",
    "category": "種族領地",
    "name": "凌霄劍崖",
    "wuxing": "metal",
    "tier": 2,
    "desc": "劍仙靈古崖，斷劍殘碑猶存凌厲劍意。",
    "exploreMats": [
      "spirit_shard",
      "seal_stone",
      "broken_sword_iron"
    ],
    "dungeons": [
      {
        "id": "dg_duanjian",
        "name": "斷劍古碑林",
        "steps": 9,
        "tier": 2,
        "initialOpen": false,
        "reqRealm": 2,
        "reqSecret": "dg_guicang",
        "mech": "無鋒劍意・高暴擊與破防斬擊",
        "mob": {
          "name": "殘劍靈",
          "hp": 360,
          "atk": 42,
          "def": 24,
          "wuxing": "metal",
          "matDrop": "broken_sword_iron"
        },
        "elite": {
          "name": "斷崖劍衛・精英",
          "hp": 720,
          "atk": 62,
          "def": 38,
          "wuxing": "metal",
          "matDrop": "broken_sword_iron",
          "skillName": "斷劍突刺",
          "skillMult": 1.5
        },
        "boss": {
          "name": "古碑劍靈・無鋒",
          "hp": 1850,
          "atk": 86,
          "def": 54,
          "wuxing": "metal",
          "matDrop": "broken_sword_iron",
          "skill1": "無鋒劍意",
          "skill2": "劍氣凌霄"
        },
        "firstClear": {
          "gold": 1100,
          "stone": 9,
          "exp": 500,
          "equip": "eq_duanjian_bangle",
          "mats": {
            "broken_sword_iron": 3
          }
        },
        "drops": [
          "eq_duanjian_bangle",
          "mt_qianren"
        ],
        "unlocks": [
          "dg_duanbing"
        ]
      }
    ]
  },
  {
    "id": "map_qingluan",
    "category": "種族領地",
    "name": "青鸞翠谷",
    "wuxing": "wood",
    "tier": 2,
    "desc": "青鸞山谷，山風清越、琴音繞谷。",
    "exploreMats": [
      "bamboo_core",
      "qinglu_grass",
      "qingluan_plume"
    ],
    "dungeons": [
      {
        "id": "dg_qingyu",
        "name": "青羽聽風洞",
        "steps": 8,
        "tier": 2,
        "initialOpen": false,
        "reqRealm": 1,
        "reqSecret": "dg_hongyan",
        "mech": "疾風掠影・BOSS 閃避高並干擾回氣",
        "mob": {
          "name": "青羽雀精",
          "hp": 230,
          "atk": 28,
          "def": 16,
          "wuxing": "wood",
          "matDrop": "qingluan_plume"
        },
        "elite": {
          "name": "翠谷巡風衛・精英",
          "hp": 470,
          "atk": 42,
          "def": 26,
          "wuxing": "wood",
          "matDrop": "qingluan_plume",
          "skillName": "疾風掠影",
          "skillMult": 1.4
        },
        "boss": {
          "name": "聽風青鸞・嵐羽",
          "hp": 1160,
          "atk": 57,
          "def": 37,
          "wuxing": "wood",
          "matDrop": "qingluan_plume",
          "skill1": "青羽旋風",
          "skill2": "聽風擾音"
        },
        "firstClear": {
          "gold": 800,
          "stone": 6,
          "exp": 360,
          "equip": "eq_qingluan_bangle",
          "mats": {
            "qingluan_plume": 2
          }
        },
        "drops": [
          "eq_qingluan_bangle",
          "pl_guteng"
        ],
        "unlocks": [
          "dg_mingqin"
        ]
      },
      {
        "id": "dg_mingqin",
        "name": "翠嵐鳴琴谷",
        "steps": 8,
        "tier": 2,
        "initialOpen": false,
        "reqRealm": 2,
        "reqSecret": "dg_qingyu",
        "mech": "清音攝魂・易附加混亂與干擾回氣",
        "mob": {
          "name": "翠嵐靈蝶",
          "hp": 240,
          "atk": 27,
          "def": 17,
          "wuxing": "wood",
          "matDrop": "bamboo_core"
        },
        "elite": {
          "name": "鳴琴守谷・精英",
          "hp": 490,
          "atk": 41,
          "def": 28,
          "wuxing": "wood",
          "matDrop": "qingluan_plume",
          "skillName": "琴音亂神",
          "skillMult": 1.4
        },
        "boss": {
          "name": "鳴琴谷靈・清弦",
          "hp": 1220,
          "atk": 55,
          "def": 39,
          "wuxing": "wood",
          "matDrop": "bamboo_core",
          "skill1": "清音攝魂",
          "skill2": "琴弦斷氣"
        },
        "firstClear": {
          "gold": 820,
          "stone": 6,
          "exp": 370,
          "equip": "eq_mingqin_pendant",
          "mats": {
            "bamboo_core": 3
          }
        },
        "drops": [
          "eq_mingqin_pendant",
          "pl_qingluo"
        ],
        "unlocks": [
          "dg_huanwu"
        ]
      }
    ]
  },
  {
    "id": "map_youming",
    "category": "種族領地",
    "name": "幽冥煞淵",
    "wuxing": "fire",
    "tier": 3,
    "desc": "魔族煞淵，煞氣翻湧、蝕影重重。",
    "exploreMats": [
      "seal_stone",
      "starlight_herb",
      "phoenix_ash"
    ],
    "dungeons": [
      {
        "id": "dg_shiyin",
        "name": "蝕影魔窟",
        "steps": 10,
        "tier": 3,
        "initialOpen": false,
        "reqRealm": 4,
        "reqSecret": "dg_xiangyun",
        "mech": "煞氣侵蝕・降低治療與回氣，高攻壓制",
        "mob": {
          "name": "蝕影魔卒",
          "hp": 540,
          "atk": 58,
          "def": 38,
          "wuxing": "fire",
          "matDrop": "phoenix_ash"
        },
        "elite": {
          "name": "幽冥魔將・精英",
          "hp": 1080,
          "atk": 84,
          "def": 58,
          "wuxing": "fire",
          "matDrop": "ice_core",
          "skillName": "煞氣侵蝕",
          "skillMult": 1.55
        },
        "boss": {
          "name": "煞淵魔主・蝕影",
          "hp": 2900,
          "atk": 120,
          "def": 78,
          "wuxing": "fire",
          "matDrop": "phoenix_ash",
          "skill1": "幽冥蝕魂",
          "skill2": "煞淵降臨"
        },
        "firstClear": {
          "gold": 2100,
          "stone": 18,
          "exp": 1000,
          "equip": "eq_youming_bangle",
          "mats": {
            "phoenix_ash": 1,
            "ice_core": 1
          }
        },
        "drops": [
          "eq_youming_bangle",
          "mt_chibi"
        ],
        "unlocks": [
          "dg_zhuixing"
        ]
      }
    ]
  },
  {
    "id": "map_qingmu_sea",
    "category": "五行地貌",
    "name": "青木林海",
    "wuxing": "wood",
    "tier": 2,
    "desc": "木靈匯聚之無邊林海，古藤盤根。",
    "exploreMats": [
      "qinglu_grass",
      "ancient_vine",
      "wood_resin"
    ],
    "dungeons": [
      {
        "id": "dg_guteng",
        "name": "古藤幽谷",
        "steps": 8,
        "tier": 2,
        "initialOpen": false,
        "reqRealm": 0,
        "reqSecret": "dg_tingchao",
        "mech": "盤根汲取・BOSS 攻擊附帶回血與纏繞",
        "mob": {
          "name": "藤蔓妖",
          "hp": 150,
          "atk": 17,
          "def": 10,
          "wuxing": "wood",
          "matDrop": "wood_resin"
        },
        "elite": {
          "name": "古林木衛・精英",
          "hp": 340,
          "atk": 30,
          "def": 19,
          "wuxing": "wood",
          "matDrop": "bamboo_core",
          "skillName": "古藤纏繞",
          "skillMult": 1.35
        },
        "boss": {
          "name": "千年古藤・盤根",
          "hp": 840,
          "atk": 39,
          "def": 30,
          "wuxing": "wood",
          "matDrop": "wood_resin",
          "skill1": "盤根汲取",
          "skill2": "萬藤絞殺"
        },
        "firstClear": {
          "gold": 550,
          "stone": 4,
          "exp": 240,
          "equip": "eq_wanmu_bangle",
          "mats": {
            "wood_resin": 3
          }
        },
        "drops": [
          "eq_wanmu_bangle",
          "pl_guteng"
        ],
        "unlocks": [
          "dg_xianzhi"
        ]
      }
    ]
  },
  {
    "id": "map_chiyan_valley",
    "category": "五行地貌",
    "name": "赤焰熔谷",
    "wuxing": "fire",
    "tier": 2,
    "desc": "火靈地脈翻騰之熔谷，高溫炙熱。",
    "exploreMats": [
      "earth_sand",
      "spirit_shard",
      "flame_ore"
    ],
    "dungeons": [
      {
        "id": "dg_yanxin",
        "name": "炎心石窟",
        "steps": 9,
        "tier": 2,
        "initialOpen": false,
        "reqRealm": 2,
        "reqSecret": "dg_guicang",
        "mech": "極熱灼燒・強化火系傷害與灼燒壓制",
        "mob": {
          "name": "熔岩小妖",
          "hp": 350,
          "atk": 40,
          "def": 24,
          "wuxing": "fire",
          "matDrop": "flame_ore"
        },
        "elite": {
          "name": "炎谷守衛・精英",
          "hp": 700,
          "atk": 60,
          "def": 38,
          "wuxing": "fire",
          "matDrop": "furnace_iron",
          "skillName": "熔岩噴濺",
          "skillMult": 1.5
        },
        "boss": {
          "name": "炎心火靈・赤爐",
          "hp": 1750,
          "atk": 82,
          "def": 52,
          "wuxing": "fire",
          "matDrop": "flame_ore",
          "skill1": "炎心爆裂",
          "skill2": "赤爐聚熱"
        },
        "firstClear": {
          "gold": 1150,
          "stone": 9,
          "exp": 520,
          "equip": "eq_yanxin_bangle",
          "mats": {
            "flame_ore": 3
          }
        },
        "drops": [
          "eq_yanxin_bangle",
          "mt_chibi"
        ],
        "unlocks": [
          "dg_ronglu"
        ]
      },
      {
        "id": "dg_ronglu",
        "name": "地脈熔爐道",
        "steps": 9,
        "tier": 2,
        "initialOpen": false,
        "reqRealm": 2,
        "reqSecret": "dg_yanxin",
        "mech": "高溫淬體・BOSS 高防禦並強化火抗",
        "mob": {
          "name": "火晶岩怪",
          "hp": 370,
          "atk": 39,
          "def": 26,
          "wuxing": "fire",
          "matDrop": "furnace_iron"
        },
        "elite": {
          "name": "熔爐鑄衛・精英",
          "hp": 740,
          "atk": 58,
          "def": 42,
          "wuxing": "fire",
          "matDrop": "flame_ore",
          "skillName": "熔爐錘擊",
          "skillMult": 1.5
        },
        "boss": {
          "name": "熔爐鑄靈・玄鐵",
          "hp": 1900,
          "atk": 80,
          "def": 62,
          "wuxing": "fire",
          "matDrop": "furnace_iron",
          "skill1": "熔爐重錘",
          "skill2": "高溫淬體"
        },
        "firstClear": {
          "gold": 1200,
          "stone": 10,
          "exp": 540,
          "equip": "eq_ronglu_robe",
          "mats": {
            "furnace_iron": 3
          }
        },
        "drops": [
          "eq_ronglu_robe",
          "eq_yanxin_bangle"
        ],
        "unlocks": [
          "dg_niepan",
          "dg_bingpo"
        ]
      }
    ]
  },
  {
    "id": "map_houtu_mtn",
    "category": "五行地貌",
    "name": "厚土山脈",
    "wuxing": "earth",
    "tier": 1,
    "desc": "土靈厚重之山脈，古道蜿蜒、石脈沉穩。",
    "exploreMats": [
      "earth_sand",
      "spirit_shard",
      "thick_earth_stone"
    ],
    "dungeons": [
      {
        "id": "dg_zhenyue",
        "name": "鎮岳古道",
        "steps": 7,
        "tier": 1,
        "initialOpen": true,
        "reqRealm": 0,
        "reqSecret": null,
        "mech": "山岳震盪・重擊與防禦壓制，考驗破防",
        "mob": {
          "name": "山岩怪",
          "hp": 160,
          "atk": 16,
          "def": 11,
          "wuxing": "earth",
          "matDrop": "earth_sand"
        },
        "elite": {
          "name": "鎮岳石衛・精英",
          "hp": 360,
          "atk": 29,
          "def": 22,
          "wuxing": "earth",
          "matDrop": "thick_earth_stone",
          "skillName": "巨岩砸擊",
          "skillMult": 1.35
        },
        "boss": {
          "name": "古道山靈・厚岳",
          "hp": 920,
          "atk": 38,
          "def": 34,
          "wuxing": "earth",
          "matDrop": "thick_earth_stone",
          "skill1": "山岳鎮壓",
          "skill2": "厚土撼地"
        },
        "firstClear": {
          "gold": 400,
          "stone": 3,
          "exp": 160,
          "equip": "mt_diezhang",
          "mats": {
            "thick_earth_stone": 2,
            "earth_sand": 4
          }
        },
        "drops": [
          "mt_diezhang",
          "eq_xuanjia_bangle"
        ],
        "unlocks": [
          "dg_jiaozi"
        ]
      }
    ]
  },
  {
    "id": "map_ruijin_edge",
    "category": "五行地貌",
    "name": "銳金古鋒",
    "wuxing": "metal",
    "tier": 3,
    "desc": "金煞劍氣縱橫之古鋒，斷兵與戰場煞氣並存。",
    "exploreMats": [
      "spirit_shard",
      "ink_paper",
      "broken_sword_iron"
    ],
    "dungeons": [
      {
        "id": "dg_duanbing",
        "name": "斷兵劍冢",
        "steps": 9,
        "tier": 3,
        "initialOpen": false,
        "reqRealm": 2,
        "reqSecret": "dg_duanjian",
        "mech": "斷兵裂甲・高穿透與降防斬擊",
        "mob": {
          "name": "金煞靈",
          "hp": 340,
          "atk": 43,
          "def": 24,
          "wuxing": "metal",
          "matDrop": "broken_sword_iron"
        },
        "elite": {
          "name": "古鋒劍衛・精英",
          "hp": 680,
          "atk": 64,
          "def": 38,
          "wuxing": "metal",
          "matDrop": "furnace_iron",
          "skillName": "鋒芒穿刺",
          "skillMult": 1.55
        },
        "boss": {
          "name": "劍冢殘魂・斷鋒",
          "hp": 1700,
          "atk": 88,
          "def": 50,
          "wuxing": "metal",
          "matDrop": "broken_sword_iron",
          "skill1": "斷兵裂甲",
          "skill2": "殘鋒連斬"
        },
        "firstClear": {
          "gold": 1300,
          "stone": 10,
          "exp": 600,
          "equip": "eq_duanbing_bangle",
          "mats": {
            "broken_sword_iron": 4
          }
        },
        "drops": [
          "eq_duanbing_bangle",
          "mt_qianren"
        ],
        "unlocks": [
          "dg_jinsha"
        ]
      },
      {
        "id": "dg_jinsha",
        "name": "金煞古戰場",
        "steps": 9,
        "tier": 3,
        "initialOpen": false,
        "reqRealm": 3,
        "reqSecret": "dg_duanbing",
        "mech": "金戈煞氣・附帶煞氣干擾與高穿透重擊",
        "mob": {
          "name": "戰場煞魂",
          "hp": 360,
          "atk": 45,
          "def": 26,
          "wuxing": "metal",
          "matDrop": "furnace_iron"
        },
        "elite": {
          "name": "古戰煞將・精英",
          "hp": 720,
          "atk": 66,
          "def": 40,
          "wuxing": "metal",
          "matDrop": "broken_sword_iron",
          "skillName": "煞氣破陣",
          "skillMult": 1.55
        },
        "boss": {
          "name": "古戰煞靈・金戈",
          "hp": 1850,
          "atk": 90,
          "def": 56,
          "wuxing": "metal",
          "matDrop": "furnace_iron",
          "skill1": "金戈煞氣",
          "skill2": "破陣一擊"
        },
        "firstClear": {
          "gold": 1350,
          "stone": 11,
          "exp": 620,
          "equip": "eq_jinsha_pendant",
          "mats": {
            "furnace_iron": 3
          }
        },
        "drops": [
          "eq_jinsha_pendant",
          "eq_duanbing_bangle"
        ],
        "unlocks": [
          "dg_niepan"
        ]
      }
    ]
  },
  {
    "id": "map_xuanshui_marsh",
    "category": "五行地貌",
    "name": "玄水幽澤",
    "wuxing": "water",
    "tier": 2,
    "desc": "寒潭幽澤，寒氣凝水、泥沼深邃。",
    "exploreMats": [
      "pure_spring",
      "mirage_kelp",
      "cold_mercury"
    ],
    "dungeons": [
      {
        "id": "dg_hantan",
        "name": "寒潭深淵",
        "steps": 8,
        "tier": 2,
        "initialOpen": false,
        "reqRealm": 2,
        "reqSecret": "dg_shuijing",
        "mech": "極寒凍脈・水系寒息干擾回氣與行動",
        "mob": {
          "name": "沼澤水妖",
          "hp": 230,
          "atk": 26,
          "def": 16,
          "wuxing": "water",
          "matDrop": "cold_mercury"
        },
        "elite": {
          "name": "幽澤守衛・精英",
          "hp": 470,
          "atk": 40,
          "def": 27,
          "wuxing": "water",
          "matDrop": "mirage_kelp",
          "skillName": "寒澤泥沼",
          "skillMult": 1.4
        },
        "boss": {
          "name": "深淵寒蛟・玄水",
          "hp": 1260,
          "atk": 58,
          "def": 42,
          "wuxing": "water",
          "matDrop": "cold_mercury",
          "skill1": "寒潭冰息",
          "skill2": "深淵擺尾"
        },
        "firstClear": {
          "gold": 850,
          "stone": 7,
          "exp": 380,
          "equip": "eq_xuanshui_bangle",
          "mats": {
            "cold_mercury": 2
          }
        },
        "drops": [
          "eq_xuanshui_bangle",
          "mt_hangu"
        ],
        "unlocks": [
          "dg_duanjian"
        ]
      }
    ]
  },
  {
    "id": "map_hanyu_mtn",
    "category": "特色地貌",
    "name": "寒玉雪山",
    "wuxing": "water",
    "tier": 3,
    "desc": "終年積雪之寒玉雪山，冰魄與雪蓮並存。",
    "exploreMats": [
      "immortal_dew",
      "jade_dew_bud",
      "ice_core"
    ],
    "dungeons": [
      {
        "id": "dg_bingpo",
        "name": "冰魄雪洞",
        "steps": 9,
        "tier": 3,
        "initialOpen": false,
        "reqRealm": 2,
        "reqSecret": "dg_ronglu",
        "mech": "極寒凍脈・冰魄封脈壓制回氣與節奏",
        "mob": {
          "name": "雪怪",
          "hp": 350,
          "atk": 39,
          "def": 25,
          "wuxing": "water",
          "matDrop": "ice_core"
        },
        "elite": {
          "name": "寒山守衛・精英",
          "hp": 720,
          "atk": 58,
          "def": 40,
          "wuxing": "water",
          "matDrop": "snow_lotus",
          "skillName": "寒冰吐息",
          "skillMult": 1.5
        },
        "boss": {
          "name": "冰魄雪靈・霜心",
          "hp": 1800,
          "atk": 80,
          "def": 55,
          "wuxing": "water",
          "matDrop": "ice_core",
          "skill1": "冰魄封脈",
          "skill2": "霜心寒爆"
        },
        "firstClear": {
          "gold": 1400,
          "stone": 11,
          "exp": 650,
          "equip": "eq_bingpo_bangle",
          "mats": {
            "ice_core": 2
          }
        },
        "drops": [
          "eq_bingpo_bangle",
          "mt_hangu"
        ],
        "unlocks": [
          "dg_hanyu_pool"
        ]
      },
      {
        "id": "dg_hanyu_pool",
        "name": "雪頂寒玉池",
        "steps": 9,
        "tier": 3,
        "initialOpen": false,
        "reqRealm": 3,
        "reqSecret": "dg_bingpo",
        "mech": "寒玉凝神・BOSS 具護盾與冰鏡折射",
        "mob": {
          "name": "玉池寒靈",
          "hp": 365,
          "atk": 41,
          "def": 26,
          "wuxing": "water",
          "matDrop": "snow_lotus"
        },
        "elite": {
          "name": "寒玉守池・精英",
          "hp": 750,
          "atk": 60,
          "def": 42,
          "wuxing": "water",
          "matDrop": "ice_core",
          "skillName": "寒玉凝氣",
          "skillMult": 1.5
        },
        "boss": {
          "name": "寒池玉靈・冰鏡",
          "hp": 1900,
          "atk": 82,
          "def": 58,
          "wuxing": "water",
          "matDrop": "snow_lotus",
          "skill1": "寒玉凝神",
          "skill2": "冰鏡折射"
        },
        "firstClear": {
          "gold": 1450,
          "stone": 12,
          "exp": 670,
          "equip": "eq_hanyu_pendant",
          "mats": {
            "snow_lotus": 2
          }
        },
        "drops": [
          "eq_hanyu_pendant",
          "eq_bingpo_bangle"
        ],
        "unlocks": [
          "dg_niepan"
        ]
      }
    ]
  },
  {
    "id": "map_liusha_ruins",
    "category": "特色地貌",
    "name": "流沙古墟",
    "wuxing": "earth",
    "tier": 2,
    "desc": "黃沙掩埋之古墟，古紋與流沙交錯。",
    "exploreMats": [
      "earth_sand",
      "seal_stone",
      "obsidian_stone"
    ],
    "dungeons": [
      {
        "id": "dg_chensha",
        "name": "沉沙遺殿",
        "steps": 8,
        "tier": 2,
        "initialOpen": false,
        "reqRealm": 2,
        "reqSecret": "dg_shuijing",
        "mech": "古紋封印・干擾共鳴與回氣，沉沙重壓",
        "mob": {
          "name": "沙蟲",
          "hp": 240,
          "atk": 29,
          "def": 17,
          "wuxing": "earth",
          "matDrop": "seal_stone"
        },
        "elite": {
          "name": "古墟守衛・精英",
          "hp": 490,
          "atk": 43,
          "def": 28,
          "wuxing": "earth",
          "matDrop": "obsidian_stone",
          "skillName": "流沙吞噬",
          "skillMult": 1.4
        },
        "boss": {
          "name": "遺殿沙靈・古紋",
          "hp": 1250,
          "atk": 59,
          "def": 43,
          "wuxing": "earth",
          "matDrop": "seal_stone",
          "skill1": "古紋封印",
          "skill2": "沉沙重壓"
        },
        "firstClear": {
          "gold": 860,
          "stone": 7,
          "exp": 390,
          "equip": "eq_chensha_bangle",
          "mats": {
            "seal_stone": 2
          }
        },
        "drops": [
          "eq_chensha_bangle",
          "mt_diezhang"
        ],
        "unlocks": [
          "dg_hantan"
        ]
      }
    ]
  },
  {
    "id": "map_yunmeng_forest",
    "category": "特色地貌",
    "name": "雲夢迷林",
    "wuxing": "water",
    "tier": 2,
    "desc": "幻霧籠罩之夢林，虛幻與真實難分。",
    "exploreMats": [
      "mirage_kelp",
      "bamboo_core",
      "wood_resin"
    ],
    "dungeons": [
      {
        "id": "dg_huanwu",
        "name": "幻霧深處",
        "steps": 8,
        "tier": 2,
        "initialOpen": false,
        "reqRealm": 2,
        "reqSecret": "dg_mingqin",
        "mech": "夢影迷離・高機率附加幻象混亂與降抗",
        "mob": {
          "name": "迷霧妖",
          "hp": 220,
          "atk": 27,
          "def": 16,
          "wuxing": "water",
          "matDrop": "mirage_kelp"
        },
        "elite": {
          "name": "雲夢巡衛・精英",
          "hp": 460,
          "atk": 41,
          "def": 26,
          "wuxing": "water",
          "matDrop": "mirage_kelp",
          "skillName": "迷霧惑眼",
          "skillMult": 1.4
        },
        "boss": {
          "name": "迷林幻妖・夢影",
          "hp": 1180,
          "atk": 56,
          "def": 38,
          "wuxing": "water",
          "matDrop": "mirage_kelp",
          "skill1": "夢影迷離",
          "skill2": "幻林突襲"
        },
        "firstClear": {
          "gold": 840,
          "stone": 7,
          "exp": 380,
          "equip": "eq_yunmeng_robe",
          "mats": {
            "mirage_kelp": 3
          }
        },
        "drops": [
          "eq_yunmeng_robe",
          "eq_zhaoying_pendant"
        ],
        "unlocks": [
          "dg_duanjian"
        ]
      }
    ]
  },
  {
    "id": "map_xingluo_cliff",
    "category": "特色地貌",
    "name": "星落斷崖",
    "wuxing": "metal",
    "tier": 3,
    "desc": "星辰墜落之斷崖，星隕碎石與星輝草生長其間。",
    "exploreMats": [
      "starlight_herb",
      "qiongzhou_herb",
      "star_meteor_stone"
    ],
    "dungeons": [
      {
        "id": "dg_zhuixing",
        "name": "墜星古台",
        "steps": 10,
        "tier": 3,
        "initialOpen": false,
        "reqRealm": 4,
        "reqSecret": "dg_shiyin",
        "mech": "星核震盪・高額傷害與靈氣流轉干擾",
        "mob": {
          "name": "星塵怪",
          "hp": 510,
          "atk": 56,
          "def": 36,
          "wuxing": "metal",
          "matDrop": "star_meteor_stone"
        },
        "elite": {
          "name": "斷崖守衛・精英",
          "hp": 1000,
          "atk": 80,
          "def": 55,
          "wuxing": "metal",
          "matDrop": "star_meteor_stone",
          "skillName": "星塵衝擊",
          "skillMult": 1.55
        },
        "boss": {
          "name": "墜星靈・星核",
          "hp": 2700,
          "atk": 115,
          "def": 75,
          "wuxing": "metal",
          "matDrop": "star_meteor_stone",
          "skill1": "星核震盪",
          "skill2": "墜星引力"
        },
        "firstClear": {
          "gold": 2200,
          "stone": 20,
          "exp": 1050,
          "equip": "eq_zhuixing_bangle",
          "mats": {
            "star_meteor_stone": 2,
            "starlight_herb": 2
          }
        },
        "drops": [
          "eq_zhuixing_bangle",
          "eq_canya_pendant"
        ],
        "unlocks": [
          "dg_canya"
        ]
      },
      {
        "id": "dg_canya",
        "name": "星辰殘崖徑",
        "steps": 10,
        "tier": 3,
        "initialOpen": false,
        "reqRealm": 4,
        "reqSecret": "dg_zhuixing",
        "mech": "夜輝星斬・高暴擊重擊與星界共鳴強化",
        "mob": {
          "name": "殘崖星影",
          "hp": 525,
          "atk": 58,
          "def": 37,
          "wuxing": "metal",
          "matDrop": "star_meteor_stone"
        },
        "elite": {
          "name": "星痕守徑・精英",
          "hp": 1040,
          "atk": 82,
          "def": 57,
          "wuxing": "metal",
          "matDrop": "cloud_crystal",
          "skillName": "星痕裂空",
          "skillMult": 1.6
        },
        "boss": {
          "name": "殘崖星靈・夜輝",
          "hp": 2800,
          "atk": 118,
          "def": 76,
          "wuxing": "metal",
          "matDrop": "star_meteor_stone",
          "skill1": "夜輝星斬",
          "skill2": "星界共鳴"
        },
        "firstClear": {
          "gold": 2300,
          "stone": 20,
          "exp": 1100,
          "equip": "eq_canya_pendant",
          "mats": {
            "star_meteor_stone": 2,
            "cloud_crystal": 2
          }
        },
        "drops": [
          "eq_canya_pendant",
          "eq_zhuixing_bangle"
        ],
        "unlocks": []
      }
    ]
  }
];

const EXPLORE_EVENTS = [
  {
    "id": "ev_1",
    "name": "清泉洗塵",
    "kind": "heal",
    "desc": "遇到一處清澈山泉，洗塵飲用可恢復氣血與靈氣，並洗去輕微干擾。",
    "choices": [
      {
        "label": "飲泉洗塵",
        "effect": {
          "hp": 25,
          "spirit": 12,
          "exp": 15,
          "cleanse": true
        }
      },
      {
        "label": "留泉入瓶",
        "effect": {
          "mat": "pure_spring",
          "count": 1,
          "exp": 10
        }
      }
    ]
  },
  {
    "id": "ev_2",
    "name": "古木靈息",
    "kind": "wood",
    "desc": "老樹古藤散發微光，靠近調息可獲回氣與草木素材。",
    "choices": [
      {
        "label": "古木調息",
        "effect": {
          "spirit": 16,
          "exp": 20,
          "mat": "qinglu_grass",
          "count": 1
        }
      },
      {
        "label": "採集靈木精華",
        "effect": {
          "mat": "ancient_vine",
          "count": 1,
          "exp": 15
        }
      }
    ]
  },
  {
    "id": "ev_3",
    "name": "殘碑拓印",
    "kind": "insight",
    "desc": "斑駁石碑刻有古修痕跡，辨讀可獲修為、靈氣或靈石。",
    "choices": [
      {
        "label": "凝神拓印",
        "effect": {
          "exp": 32,
          "spirit": 14,
          "stoneChance": 1
        }
      },
      {
        "label": "收錄拓片",
        "effect": {
          "mat": "ink_paper",
          "count": 1,
          "gold": 25
        }
      }
    ]
  },
  {
    "id": "ev_4",
    "name": "靈石礦脈",
    "kind": "mine",
    "desc": "岩縫露出靈石紋路，挖掘可獲得靈石碎屑或地脈砂石。",
    "choices": [
      {
        "label": "挖掘靈石碎屑",
        "effect": {
          "mat": "spirit_shard",
          "count": 2,
          "exp": 12
        }
      },
      {
        "label": "開採地脈砂石",
        "effect": {
          "mat": "earth_sand",
          "count": 2,
          "gold": 20
        }
      }
    ]
  },
  {
    "id": "ev_5",
    "name": "迷霧岔路",
    "kind": "maze",
    "desc": "濃霧湧起出現數條岔路，選對方向可撿素材，選錯則消耗氣血。",
    "choices": [
      {
        "label": "憑直覺走左徑",
        "effect": {
          "riskMat": "mirage_kelp",
          "riskHpLoss": 12,
          "exp": 18
        }
      },
      {
        "label": "依風勢走右徑",
        "effect": {
          "riskGold": 55,
          "riskSpiritLoss": 8,
          "exp": 18
        }
      }
    ]
  },
  {
    "id": "ev_6",
    "name": "古鏡倒影",
    "kind": "mirror",
    "desc": "水窪古鏡映出奇景，定神觀察可獲修為與素材，心神不穩則受干擾。",
    "choices": [
      {
        "label": "定神觀鏡",
        "effect": {
          "riskMat": "mirror_shard",
          "riskHpLoss": 15,
          "exp": 25
        }
      },
      {
        "label": "匆匆掠過",
        "effect": {
          "spirit": 10,
          "exp": 12
        }
      }
    ]
  },
  {
    "id": "ev_7",
    "name": "遺落行囊",
    "kind": "bag",
    "desc": "地上躺著前人破舊行囊，翻找可獲金幣與素材。",
    "choices": [
      {
        "label": "小心翻找",
        "effect": {
          "gold": 45,
          "mat": "spirit_shard",
          "count": 1,
          "exp": 12
        }
      },
      {
        "label": "取走貴重物",
        "effect": {
          "riskGold": 85,
          "riskHpLoss": 16,
          "exp": 15
        }
      }
    ]
  },
  {
    "id": "ev_8",
    "name": "仙禽引路",
    "kind": "guide",
    "desc": "靈鳥停枝鳴叫，隨行可尋得隱蔽靈草或修為機緣。",
    "choices": [
      {
        "label": "隨仙禽前行",
        "effect": {
          "mat": "qinglu_grass",
          "count": 2,
          "exp": 24,
          "stoneChance": 1
        }
      },
      {
        "label": "投喂靈果致謝",
        "effect": {
          "spirit": 18,
          "exp": 20
        }
      }
    ]
  },
  {
    "id": "ev_9",
    "name": "地脈震動",
    "kind": "quake",
    "desc": "腳下地面微顫，地氣湧動可撿礦石，晃倒則受輕微震盪。",
    "choices": [
      {
        "label": "穩住身形拾礦",
        "effect": {
          "riskMat": "earth_sand",
          "riskHpLoss": 14,
          "exp": 18
        }
      },
      {
        "label": "躍起借勢調息",
        "effect": {
          "spirit": 14,
          "exp": 18
        }
      }
    ]
  },
  {
    "id": "ev_10",
    "name": "殘陣遺跡",
    "kind": "array",
    "desc": "前人半截靈陣尚存餘韻，引導可獲修為與靈氣。",
    "choices": [
      {
        "label": "引靈入陣",
        "effect": {
          "spirit": 20,
          "exp": 28
        }
      },
      {
        "label": "拓取陣紋",
        "effect": {
          "mat": "ink_paper",
          "count": 1,
          "exp": 20
        }
      }
    ]
  },
  {
    "id": "ev_11",
    "name": "藥圃殘株",
    "kind": "herb",
    "desc": "荒廢藥草叢中藏有靈草，辨認採集可得草木素材。",
    "choices": [
      {
        "label": "仔細辨認採藥",
        "effect": {
          "mat": "qinglu_grass",
          "count": 2,
          "exp": 18
        }
      },
      {
        "label": "深處尋珍藥",
        "effect": {
          "riskMat": "bamboo_core",
          "riskHpLoss": 10,
          "exp": 22
        }
      }
    ]
  },
  {
    "id": "ev_12",
    "name": "古井／深潭回聲",
    "kind": "well",
    "desc": "深潭古井回聲幽幽，探取可獲水系素材或金幣。",
    "choices": [
      {
        "label": "探潭取物",
        "effect": {
          "mat": "pure_spring",
          "count": 2,
          "gold": 30,
          "exp": 16
        }
      },
      {
        "label": "臨淵悟水意",
        "effect": {
          "spirit": 18,
          "exp": 24
        }
      }
    ]
  },
  {
    "id": "ev_13",
    "name": "風雪／酷熱突變",
    "kind": "weather",
    "desc": "天氣驟變寒風或烈日炙烤，撐過考驗可獲修為與材料。",
    "choices": [
      {
        "label": "運功抗衡",
        "effect": {
          "riskExp": 35,
          "riskHpLoss": 18,
          "mat": "spirit_shard",
          "count": 1
        }
      },
      {
        "label": "避入岩縫調息",
        "effect": {
          "spirit": 12,
          "exp": 15
        }
      }
    ]
  },
  {
    "id": "ev_14",
    "name": "流浪行商／雲遊道人",
    "kind": "merchant",
    "desc": "偶遇雲遊道人擺攤，可花費 40 金幣換取素材與修為指點。",
    "choices": [
      {
        "label": "花 40 金幣請教",
        "effect": {
          "goldCost": 40,
          "exp": 35,
          "mat": "immortal_dew",
          "count": 1
        }
      },
      {
        "label": "拱手道別",
        "effect": {
          "exp": 10,
          "gold": 15
        }
      }
    ]
  },
  {
    "id": "ev_15",
    "name": "古塚／廢壇祭祀",
    "kind": "altar",
    "desc": "古老祭壇靜默矗立，祭拜或摸索各有機緣與煞氣試探。",
    "choices": [
      {
        "label": "上香祭拜",
        "effect": {
          "exp": 30,
          "stoneChance": 1,
          "gold": 30
        }
      },
      {
        "label": "摸索壇底",
        "effect": {
          "riskGold": 90,
          "riskHpLoss": 20,
          "exp": 20
        }
      }
    ]
  },
  {
    "id": "ev_16",
    "name": "星象異動",
    "kind": "star",
    "desc": "夜空星光璀璨，靜觀星象可獲修為、靈氣與靈石機緣。",
    "choices": [
      {
        "label": "靜觀星象",
        "effect": {
          "exp": 34,
          "spirit": 20,
          "stoneChance": 1
        }
      },
      {
        "label": "採集星露",
        "effect": {
          "mat": "spirit_shard",
          "count": 2,
          "exp": 18
        }
      }
    ]
  },
  {
    "id": "ev_17",
    "name": "靈脈泉眼噴湧",
    "kind": "spring_burst",
    "desc": "地底靈脈短暫噴發，引氣入體可快速回氣與修為。",
    "choices": [
      {
        "label": "引脈納氣",
        "effect": {
          "spirit": 28,
          "exp": 26
        }
      },
      {
        "label": "收集靈露",
        "effect": {
          "mat": "immortal_dew",
          "count": 1,
          "exp": 18
        }
      }
    ]
  },
  {
    "id": "ev_18",
    "name": "幻象市集／蜃樓殘影",
    "kind": "mirage",
    "desc": "虛幻蜃樓浮現眼前，破妄可獲金幣與素材。",
    "choices": [
      {
        "label": "破妄尋寶",
        "effect": {
          "riskGold": 75,
          "riskHpLoss": 14,
          "exp": 24
        }
      },
      {
        "label": "一笑置之",
        "effect": {
          "exp": 18,
          "spirit": 12
        }
      }
    ]
  },
  {
    "id": "ev_19",
    "name": "斷劍／古器插地",
    "kind": "sword",
    "desc": "石縫插著殘破古兵，參悟可獲金幣、素材與修為。",
    "choices": [
      {
        "label": "參悟劍意",
        "effect": {
          "exp": 30,
          "mat": "spirit_shard",
          "count": 2
        }
      },
      {
        "label": "收斂鋒芒",
        "effect": {
          "gold": 50,
          "exp": 18
        }
      }
    ]
  },
  {
    "id": "ev_20",
    "name": "妖靈互鬥現場",
    "kind": "clash",
    "desc": "兩股妖氣交戰，趁隙拾遺或觀戰皆有所得。",
    "choices": [
      {
        "label": "趁亂拾遺",
        "effect": {
          "riskGold": 80,
          "riskHpLoss": 18,
          "exp": 22
        }
      },
      {
        "label": "遠觀悟戰勢",
        "effect": {
          "exp": 28,
          "spirit": 12
        }
      }
    ]
  },
  {
    "id": "ev_21",
    "name": "靈氣漩渦",
    "kind": "vortex",
    "desc": "小型靈氣渦流旋轉，引導得當可獲大量靈氣與修為。",
    "choices": [
      {
        "label": "引導漩渦",
        "effect": {
          "riskSpirit": 32,
          "riskHpLoss": 15,
          "exp": 28
        }
      },
      {
        "label": "穩步繞行",
        "effect": {
          "exp": 14,
          "gold": 20
        }
      }
    ]
  },
  {
    "id": "ev_22",
    "name": "夢境回響",
    "kind": "dream",
    "desc": "本命鐲泛起微光，夢境回響加深道途領悟。",
    "choices": [
      {
        "label": "細品夢境",
        "effect": {
          "exp": 36,
          "spirit": 15,
          "stoneChance": 1
        }
      },
      {
        "label": "收攝心神",
        "effect": {
          "hp": 20,
          "spirit": 15,
          "exp": 20
        }
      }
    ]
  }
];

const SURNAMES = [
  "林",
  "沈",
  "蘇",
  "顧",
  "葉",
  "蕭",
  "陸",
  "雲",
  "秦",
  "楚",
  "白",
  "姜"
];

const GIVEN_NAMES = [
  "清玄",
  "墨塵",
  "青崖",
  "子衿",
  "星河",
  "晚照",
  "霜華",
  "臨淵",
  "明月",
  "歸真",
  "赤霄",
  "幽蘭"
];

const BASE_STATS = {
  "maxHp": 100,
  "maxSpirit": 50,
  "atk": 12,
  "def": 8,
  "agi": 10,
  "bagCapBase": 4
};
