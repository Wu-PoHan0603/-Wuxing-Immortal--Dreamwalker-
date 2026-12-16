// 原圖座標以 1344 × 756 為基準。用百分比取景，不改動 JPG。
const ART = {
  faces: {
    human: [[121,143],[220,157]], deer_yao: [[394,160],[465,171]],
    merfolk_yao: [[592,151],[658,168]], lingzhi_yao: [[780,163],[849,183]],
    mirror_yao: [[967,150],[1035,166]], fox_yao: [[1168,147],[1233,168]],
    tortoise_yao: [[111,504],[189,520]], phoenix_immortal: [[329,501],[399,521]],
    qilin_immortal: [[527,507],[592,528]], sword_immortal: [[728,510],[797,525]],
    qingluan_immortal: [[923,510],[985,525]], demon_race: [[1146,497],[1234,517]]
  },
  rings: {wood:168,fire:421,earth:674,metal:925,water:1176},
  landscapes: {},
  seals: {}
};

function registerArtwork() {
  const rows = [
    [56,132,209,189,102,'qingyun luming chaoxi zhiling zhaoying danfeng'],
    [56,274,209,189,137,'xuanjia danwu xiangrui lingxiao qingluan youming'],
    [57,481,250,228,83,'qingmu_sea chiyan_valley houtu_mtn ruijin_edge xuanshui_marsh'],
    [57,631,313,290,83,'hanyu_mtn liusha_ruins yunmeng_forest xingluo_cliff']
  ];
  for (const [x,y,step,w,h,ids] of rows) {
    ids.split(' ').forEach((id,i)=> ART.landscapes['map_'+id]=['地圖背景',x+i*step,y,w,h]);
  }
  const seals = [
    ['地圖ICON',142,226,[197,514,831,1147],'tingchao yanbo linglu jiaozi'],
    ['地圖ICON',379,226,[197,514,831,1147],'shenyin xianzhi gujing shuijing'],
    ['地圖ICON',615,226,[197,514,831,1147],'hongyan zhengui guicang niepan'],
    ['地圖ICON-2',211,292,[194,513,831,1149],'guteng yanxin ronglu zhenyue'],
    ['地圖ICON-2',547,292,[341,672,1003],'duanbing jinsha hantan'],
    ['地圖ICON-3',211,322,[267,672,1076],'bingpo hanyu_pool chensha'],
    ['地圖ICON-3',554,322,[267,672,1076],'huanwu zhuixing canya']
  ];
  for (const [sheet,y,size,xs,ids] of seals) {
    ids.split(' ').forEach((id,i)=> ART.seals['dg_'+id]=[sheet,xs[i]-size/2,y-size/2,size,size]);
  }
}
registerArtwork();

function artwork(rect, cls, label='') {
  if (!rect) return '';
  const [sheet,x,y,w,h]=rect;
  const style = 'background-image:url(assets/'+sheet+'.jpg);background-size:'+
    (134400/w)+'% '+(75600/h)+'%;background-position:'+(100*x/(1344-w))+'% '+(100*y/(756-h))+'%;--aspect:'+w+'/'+h;
  return '<span class="art '+cls+'" '+(label?'role="img" aria-label="'+label+'"':'aria-hidden="true"')+' style="'+style+'"></span>';
}

function portrait(person) {
  const [x,y]=(ART.faces[person.raceId] || ART.faces.human)[person.gender==='女'?1:0];
  return artwork(['人物',x-36,y-33,72,72],'portrait');
}

function bangle(wx) {
  return artwork(['戒指',(ART.rings[wx] || ART.rings.wood)-121,207,242,350],'bangle',WUXING_NAMES[wx]+'系本命鐲');
}

function dungeonSeal(id,mapId) {
  if (ART.seals[id]) return artwork(ART.seals[id],'seal-art');
  const [sheet,x,y,w,h]=ART.landscapes[mapId] || ART.landscapes.map_qingyun;
  return artwork([sheet,x+(w-h)/2,y,h,h],'seal-art landscape-seal');
}

function battleScene(c,p) {
  const map=MAPS.find(m=>m.id===c.mapId) || MAPS[0];
  const landscape=ART.landscapes[map.id];
  return '<div class="duel" aria-hidden="true">'+artwork(landscape,'scenery haze')+
    artwork(landscape,'scenery vista')+
    '<div class="enemy-token">'+dungeonSeal(gameState.runState?.dungeonId,map.id)+'</div>'+
    '<div class="hero-token">'+portrait(p)+'</div></div>';
}

// 只在動作確實結算後播放，不改回合、冷卻或存檔。
function showAction(action,skill) {
  const combat=gameState.combatState;
  if (!combat) return;
  const turn=combat.turn;
  const before=document.querySelector('.duel');
  action();
  if (combat.turn===turn && gameState.combatState===combat) return;
  let stage=document.querySelector('.duel');
  const headerBottom=document.querySelector('header')?.getBoundingClientRect().bottom || 0;
  if (stage && stage.getBoundingClientRect().top < headerBottom) {
    stage=stage.cloneNode(true);
  }
  if (!stage || !stage.isConnected) {
    stage=stage || before;
    if (!stage) return;
    stage.classList.add('finisher');
    stage.style.top=Math.max(12,headerBottom+4)+'px';
    document.body.append(stage);
    setTimeout(()=>stage.remove(),800);
  }
  const mode=skill.shield || skill.dmgReducePct ? 'ward' :
    (skill.healSelf && skill.mult<1 || !skill.mult) ? 'restore' : 'strike';
  stage.dataset.element=skill.wuxing;
  stage.dataset.cast=mode;
  const effect=document.createElement('span');
  effect.className='cast';
  const name=document.createElement('strong');
  name.textContent=skill.name;
  effect.append(name);
  for(let i=0;i<12;i++) {
    const spark=document.createElement('i');
    spark.style.setProperty('--angle',i*30+'deg');
    spark.style.setProperty('--reach',(32+i%3*12)+'px');
    effect.append(spark);
  }
  stage.append(effect);
  setTimeout(()=>{effect.remove();delete stage.dataset.cast;},850);
}

