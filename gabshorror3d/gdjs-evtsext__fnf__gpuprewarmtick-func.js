
if (typeof gdjs.evtsExt__FNF__GPUPrewarmTick !== "undefined") {
  gdjs.evtsExt__FNF__GPUPrewarmTick.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__FNF__GPUPrewarmTick = {};
gdjs.evtsExt__FNF__GPUPrewarmTick.idToCallbackMap = new Map();


gdjs.evtsExt__FNF__GPUPrewarmTick.userFunc0x15ce3d8 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
try {
/* FNF GPU prewarm v2d-r2: all chart textures warm before music; release after last use; unique texture identities, bounded uploads and real actor render warmup
 * Called once per gameplay tick BEFORE GameBasicV3 music-start gates.
 * Renders every unique texture used by current/future character animations,
 * generated stage sprites, and native GDevelop gameplay Sprite animations.
 * Death/game-over animation groups are never enumerated.
 * A batch is counted only on the NEXT tick after it has been on stage.
 */
(() => {
  const scene = runtimeScene;
  const game = scene.getGame();
  const globalVars = game.getVariables();
  const sceneVars = scene.getVariables();
  const loading = sceneVars.get("FNFLoad");
  const token = globalVars.get("FNF_Loading").getChild("Token").getAsNumber();
  const status = (phase, percent = 0) => {
    loading.getChild("GPUWarmStatus").setString(String(phase));
    loading.getChild("GPUWarmPercent").setNumber(percent);
  };
  const complete = value => loading.getChild("GPUWarmComplete").setBoolean(Boolean(value));
  const reportCount = (done, total) => {
    loading.getChild("GPUWarmDone").setNumber(done);
    loading.getChild("GPUWarmTotal").setNumber(total);
    status("Renderizacao GPU", total ? Math.round(100 * done / total) : 0);
  };
  let state = scene._fnfGPUPrewarmSession;
  if (!state || state.token !== token) {
    if (state && typeof state.cleanup === "function") state.cleanup();
    state = scene._fnfGPUPrewarmSession = {
      token, phase: "waiting", shown: 0, submitted: 0, queue: [], errors: [], skipped: 0,
      slots: [], cover: null, label: null, keepGC: false, originalGCIdle: null,
      pending: 0, confirmedRenderIds: new Set(), resident: new Set(), createdAt: Date.now()
    };
    state.cleanup = function () {
      try {
        if (this.cover && this.cover.parent) this.cover.parent.removeChild(this.cover);
        if (this.cover && !this.cover.destroyed) this.cover.destroy({ children: true, texture: false, baseTexture: false });
      } catch (e) {}
      this.cover = null;
      if(this.warmTarget){this.warmTarget.destroy(true);this.warmTarget=null;}
      this.cancelled=true;
      if(this.fence&&this.renderer?.gl){try{this.renderer.gl.deleteSync(this.fence);}catch(_){}this.fence=null;}
      this.queue.length=0;if(this.nativeDrawQueue)this.nativeDrawQueue.length=0;this.drawActors=null;this.loadOne=null;this.fillDecode=null;this.resourceNamesByFile=null;

      if (this.keepGC && this.renderer && this.renderer.textureGC && this.originalGCIdle !== null) {
        try { this.renderer.textureGC.maxIdle = this.originalGCIdle; } catch (e) {}
      }
      this.keepGC = false;
    };
    complete(false);
    reportCount(0, 0);
  }
  
  // v0.2: failures and excessive preparation time can never lock the song forever.
  const failOpen = reason => {
    if (state.phase === "complete" || state.phase === "degraded") return;
    state.phase = "degraded";
    state.errors.push(String(reason));
    loading.getChild("GPUWarmDegraded").setBoolean(true);
    loading.getChild("GPUWarmError").setString(String(reason));
    status("Pre-warm parcial: " + String(reason), loading.getChild("GPUWarmPercent").getAsNumber());
    try { state.cleanup(); } catch (_) {}
    complete(true);
    console.warn("[SundayGPUPrewarm] Recovering from GPU warmup failure:", reason);
  };
  if (state.phase === "error") {
    failOpen(state.errors[state.errors.length - 1] || "erro de textura");
    return;
  }
  if (state.phase === "degraded" || state.phase === "complete" || state.phase === "reused") return;
  if (Date.now() - state.createdAt > (typeof navigator !== "undefined" && /Android|Mobile/i.test(navigator.userAgent || "") ? 75000 : 25000)) {
    failOpen("limite de tempo excedido");
    return;
  }
  if (loading.getChild("MusicStarted").getAsBoolean()) return;

  const PIXI = globalThis.PIXI || (typeof gdjs !== "undefined" && gdjs.PIXI) || null;
  if (!PIXI || !PIXI.Sprite || !PIXI.Container) {
    state.phase = "error";
    status("ERRO: PIXI indisponivel", 0);
    loading.getChild("GPUWarmError").setString("PIXI indisponivel");
    return;
  }
  const available = () => (
    loading.getChild("ChartReady").getAsBoolean() &&
    globalVars.get("FNF_Loading").getChild("Stage").getChild("Loaded").getAsBoolean() &&
    globalVars.get("FNF_Loading").getChild("Characters").getChild("Loaded").getAsBoolean()
  );
  if (state.phase === "waiting") {
    if (!available()) return;
    const settings = globalVars.get("OptOptions");
    const loaders = globalVars.get("FNF_Loading");
    const song = globalVars.get("SongName").getAsString();
    const difficulty = globalVars.get("ResolvedDifficulty").getAsString();
    const sceneName = scene.getName();
    const key = JSON.stringify([
      sceneName, song, difficulty, globalVars.get("NoteSkin").getAsString(),globalVars.get("MobileLayout").getAsBoolean(),
      loaders.getChild("Stage").getChild("ResolutionPercent").getAsNumber(),
      loaders.getChild("Characters").getChild("ResolutionPercent").getAsNumber(),
      ...[8, 16, 17].map(i => settings.getChild(i).getAsString())
    ]);
    const renderer = game.getRenderer().getPIXIRenderer();
    const uid = renderer && renderer.CONTEXT_UID;
    const saved = game._fnfCompletedGPUPrewarm;
    if (!game._fnfGPUPrewarmHooks) {
      game._fnfGPUPrewarmHooks = true;
      gdjs.registerRuntimeSceneUnloadingCallback(oldScene => {
        if (oldScene.getGame() !== game) return;
        const warm = oldScene._fnfGPUPrewarmSession;
        oldScene._fnfTimelineWarm?.stop();
        oldScene._fnfTimelineWarm=null;
        if (!warm) return;
        oldScene._fnfGPUPrewarmSession = null;
        warm.cleanup();
      });
      gdjs.registerRuntimeScenePostEventsCallback(activeScene => {
        if (activeScene.getGame() !== game) return;
        try{activeScene._fnfTimelineWarm?.tick();}catch(error){
          const tl=activeScene._fnfTimelineWarm;if(tl){tl.metrics.errors.push(String(error?.message||error));tl.active=false;}
          console.warn("[FNF timeline warm]",error);
        }
        const cache = game._fnfCompletedGPUPrewarm;
        const gc = cache && cache.renderer.textureGC;
        if (!gc || gc.count - cache.lastTouch < 60) return;
        cache.lastTouch = gc.count;
        // Keep only this chart's uploaded textures resident for subsequent attempts.
        for (const base of cache.resident.keys()) if (!base.destroyed) base.touched = gc.count;
      });
    }
    state.retrySameChart=!!(saved&&saved.key===key&&saved.renderer===renderer&&saved.uid===uid);
    // A restart can recreate optimized canvas textures or reload a resource.
    // Enumerate the actual current task list again; valid GPU identities skip upload.
    game._fnfCompletedGPUPrewarm = null;
    state.identity = { key, song, difficulty, sceneName, renderer, uid };
    const uiLayer = scene.getLayer("PauseMenu");
    const layerContainer = uiLayer && uiLayer.getRenderer && uiLayer.getRenderer().getRendererObject();
    if (!layerContainer || typeof layerContainer.addChild !== "function") {
      state.phase = "error";
      status("ERRO: camada PIXI de loading indisponivel", 0);
      loading.getChild("GPUWarmError").setString("Camada PIXI de loading indisponivel");
      return;
    }

    const isMobile = typeof navigator !== "undefined" && /Android|Mobile|iPhone|iPad/i.test(navigator.userAgent || "");
    state.mobile = isMobile;
    state.mobile= isMobile || globalVars.get("MobileLayout").getAsBoolean();
    const low=state.mobile&&(!navigator.deviceMemory||navigator.deviceMemory<=4);
    state.maxSlots=state.mobile?(low?12:16):32;
    state.minSlots=state.mobile?2:4;
    state.maxBatch=state.maxSlots;
    state.targetMs=state.mobile?12:16;
    state.byteCap=(state.mobile?(low?5:8):24)*1024*1024;
    state.bytesPerTick=state.byteCap;
    state.metrics={uploads:0,alreadyResident:0,draws:0,drawSkipped:0,peakTickMs:0,workMs:0,batches:0,peakBatch:0,peakBytes:0};
    const cover = new PIXI.Container();
    cover.name = "SundayGPUPrewarm";
    cover.x = 14;
    cover.y = 16;
    // The GDevelop BlackScreen is created on the PauseMenu layer at scene
    // startup. This direct Pixi overlay must sort ABOVE that sprite.
    cover.zIndex = 2147483646;
    state.cover = cover;
    const style = { fontFamily: "Arial", fontSize: 15, fill: 0xffffff, stroke: 0x000000, strokeThickness: 2 };
    const title = new PIXI.Text("GPU PRE-WARM  ·  Preparando texturas...", style);
    title.x = 2;
    title.y = 2;
    cover.addChild(title);
    state.label = title;
    layerContainer.addChild(cover);

    state.phase = "preparing";
    status("Baixando e preparando frames", 0);

    const resources = game.getGameData().resources.resources || [];
    const resourceByName = new Map();
    for (const resource of resources) {
      const clean = String(resource.name || "").replace(/\\/g, "/").toLowerCase();
      resourceByName.set(clean, resource);
    }
    const tasks = [];
    const timelineTasks=[],tvBanks=new Map(),futureWindows=new Map();
    const qtSong=String(song||"").toLowerCase().trim()==="termination";
    const taskKeys = new Set();
    const addTask = (key, makeTexture, meta) => {
      if (!key || taskKeys.has(key)) return;
      taskKeys.add(key);
      tasks.push({ key, makeTexture, meta });
    };
    const timelineKeys=new Map();
    const addTimeline=(key,makeTexture,meta,windows)=>{
      if(taskKeys.has(key))return;
      if(!windows?.length){addTask(key,makeTexture,meta);return;}
      let e=timelineKeys.get(key);
      if(e){e.meta.windows.push(...windows);e.meta.windows.sort((a,b)=>a[0]-b[0]);return;}
      e={key,makeTexture,meta:{...meta,windows:windows.map(w=>w.slice()).sort((a,b)=>a[0]-b[0])},texture:null};
      timelineKeys.set(key,e);timelineTasks.push(e);
      addTask(key,makeTexture,{...meta,timelineEntry:e});
    };
    const resolution = Math.max(0.05, Math.min(1,
      globalVars.get("FNF_Loading").getChild("Characters").getChild("ResolutionPercent").getAsNumber() / 100 || 1
    ));
    const maxFrameOpt = globalVars.get("OptOptions");
    const frameLimit = maxFrameOpt.getChild(17).getAsString() === "OneFrame" ? 1
      : maxFrameOpt.getChild(16).getAsString() === "TwoFrames" ? 2 : Infinity;
    const isDeathAnimation = name => /(?:death|dead|dies|dying|game.?over|lose|first.?death)/i.test(String(name || ""));
    const prime = (path, scale) => {
      if (typeof scene._fnfPrimeCharacterTexture === "function") return scene._fnfPrimeCharacterTexture(path, scale);
      return Promise.resolve(PIXI.Texture.from(path));
    };
    const addCharacterTexture = (path, scale, meta) => {
      if (!path || !meta) return;
      const factor = Number(scale) || 1;
      const key = "char:" + String(path) + "@" + Math.round(factor * 1000);
      const windows=qtSong?futureWindows.get(String(meta.identity).toLowerCase()):null;
      if(windows?.length)addTimeline(key,()=>prime(path,factor),meta,windows);
      else addTask(key, () => prime(path, factor), meta);
    };

    const addAtlasPage = (path) => {
      if (!path) return;
      addTask("atlas-page:"+path,async()=>{
        const entry=resources.find(r=>String(r.file||r.name)===path);
        if(entry&&imageManager){await imageManager.loadResource(entry.name);const t=imageManager.getPIXITexture(entry.name);if(t&&t.valid){try{PIXI.Texture.addToCache(t,path);}catch(_){}return t;}}
        return PIXI.Texture.from(path);
      },{kind:"atlas",path});
    };
    // Current actors (already loaded and decoded by FNF_Character_Animator).
    for (const objectName of ["BF", "Sarvente2", "gf"]) {
      for (const object of scene.getObjects(objectName)) {
        const animations = object.modAnimData || null;
        if (!animations) continue;
        if(object._fnfAdobe){
          for(const frames of Object.values(animations))for(const frame of frames)if(frame&&frame.path)addAtlasPage(frame.path);
          continue;
        }
        const factor = object._charResolutionScale || resolution;
        for (const [animName, frames] of Object.entries(animations)) {
          if (isDeathAnimation(animName) || !Array.isArray(frames)) continue;
          for (let i = 0; i < frames.length; i++) {
            const frame = frames[i];
            if (frame && frame.path) addCharacterTexture(frame.path, factor, {
              kind: "character", identity: objectName, animData: animations,
              animName, frameIndex: i, resolution: factor,
              charScale: object._charScale || 1, flipX: Boolean(object._charFlipX)
            });
          }
        }
      }
    }

    // Stages may have animated frames or standalone textures.
    for (const object of scene.getObjects("STAGE")) {
      const factor = object._stageResolutionScale || 1;
      const stageMeta = path => ({
        kind: "stage", path, resolution: factor,
        scaleX: object._stageScaleX || 1, scaleY: object._stageScaleY || 1,
        opacity: object._stageOpacity, tint: object._stageTint,
        blendMode: object._stageBlendMode, angle: object._stageAngle,
        flipX: Boolean(object._stageFlipX), flipY: Boolean(object._stageFlipY)
      });
      if(qtSong&&object._stageTag==="qtTV"){
        const frames=object._qtAllFrames||object._frames||[];
        const prefixes=["TV_Instructions-Normal","TV_GoodLuck","TV_Watchout","TV_Bluescreen","TV_Attention","TV_brutality","TV_Error","TV_Idle","TV_End","TV_Drop","TV_sus"];
        for(const frame of frames){
          const path=frame&&(frame.exactImage||frame.path||frame.image);
          const name=String(frame?.image||path||"").replace(/\\/g,"/").split("/").pop();
          const prefix=prefixes.find(p=>name.startsWith(p));
          if(!path||!prefix)continue;
          if(!tvBanks.has(prefix))tvBanks.set(prefix,[]);
          tvBanks.get(prefix).push({path,factor,meta:stageMeta(path)});
        }
        continue;
      }
      if (Array.isArray(object._frames)) {
        for (const frame of object._frames) {
          const path = frame && (frame.exactImage || frame.path || frame.image);
          if (path) addTask("stage:" + path + "@" + factor, () => prime(path, factor), stageMeta(path));
        }
      }
      if (object._exactImage) addTask("stage:" + object._exactImage + "@" + factor,
        () => prime(object._exactImage, factor), stageMeta(object._exactImage));
    }

    // Native GDevelop Sprite frames: notes, receptors, splash animations, icons,
    // hold covers and gameplay sprites that may only be instantiated later.
    const project = game.getGameData();
    const sceneData = (project.layouts || []).find(s => s.name === scene.getName());
    const objectDefs = [...(project.objects || []), ...((sceneData && sceneData.objects) || [])];
    const imageManager = game.getImageManager && game.getImageManager();
    // Native assets must be selected by the active song. Do not render
    // QT saws in Happy, Bacon jumpscare in Cuidado, or all unrelated icons.
    const songKey = String(globalVars.get("SongName").getAsString() || "").toLowerCase().trim();
    const activeSongSpecific = new Set(
      songKey === "termination" ? [
        "QTWarningVisual", "QTBladeVisual", "QTClampVisual", "QTKillVisual",
        "QTAlarmGradientLeft", "QTAlarmGradientRight", "HitboxSpace"
      ] : songKey === "bacon" ? ["BaconJumpscare"] : []
    );
    const nonNativeActors = new Set(["BF", "Sarvente2", "gf", "STAGE", "Sarvente"]);
    const optionalSongSpecific = new Set([
      "BaconJumpscare", "QTWarningVisual", "QTBladeVisual", "QTClampVisual",
      "QTKillVisual", "QTAlarmGradientLeft", "QTAlarmGradientRight", "HitboxSpace"
    ]);
    const liveIconNames = new Set();
    const normalizeIcon = raw => String(raw || "").trim().toLowerCase()
      .replace(/\\/g, "/").replace(/\.png$/i, "").split("/").pop().replace(/^icon-/, "");
    const iconsVariable = globalVars.get("Icons");
    for (const side of [0, 1]) {
      const normalized = normalizeIcon(iconsVariable.getChild(side).getAsString());
      if (normalized) liveIconNames.add(normalized);
    }
    const nativeStats = { ignoredTypes: [], selectedTypes: [], selectedImages: 0,
      ignoredFrames: 0, iconNames: [], song: songKey };
    const addNativeResource=(name,panel=false)=>{
      if(!name)return;
      const key="native:"+name.toLowerCase();
      if(taskKeys.has(key)){const task=tasks.find(t=>t.key===key);if(task&&panel)task.meta.panel=true;return;}
      addTask(key,async()=>{
        await imageManager.loadResource(name);
        const tex=imageManager.getPIXITexture(name);
        if(tex===imageManager.getInvalidPIXITexture?.())throw Error("Imagem nativa invalida: "+name);
        return tex;
      },{kind:"native",path:name,panel});
      nativeStats.selectedImages++;
    };
    const addNativeTasksForSong = (futureIcons) => {
      const iconNames = new Set(liveIconNames);
      for (const name of futureIcons) if (normalizeIcon(name)) iconNames.add(normalizeIcon(name));
      nativeStats.iconNames = Array.from(iconNames);
      const noIcons = String(globalVars.get("OptOptions").getChild(8).getAsString()).toLowerCase() === "noicons";
      for (const definition of objectDefs) {
        const panel=definition.type==="PanelSpriteObject::PanelSprite"&&["LongNote","LongNoteOpp"].includes(definition.name);
        if ((!panel&&definition.type !== "Sprite") || String(definition.name).startsWith("FNF_GPUWarm")) continue;
        const type = String(definition.name);
        if ((nonNativeActors.has(type) && type !== "STAGE") ||
            (optionalSongSpecific.has(type) && !activeSongSpecific.has(type)) ||
            ((type === "BFIcon" || type === "OppIcon") && noIcons)) {
          nativeStats.ignoredTypes.push(type);
          continue;
        }
        let selected = false;
        if(panel){
          for(const name of [definition.texture,"PurpleLongNote.png","BlueLongNote.png","GreenLongNote.png","RedLongNote.png",...(songKey==="termination"?["QT_HURT_OG_LONG_PANEL.png"]:[]),...(songKey==="endless"?["purple","blue","green","red"].map(n=>"mods/VsGabs/Images/endless/native_skin/hold_"+n+".png"):[]),...(songKey==="mydoll"?["purple","blue","green","red"].map(n=>"mods/VsGabs/Images/mydoll/native_skin/hold_"+n+".png"):[])])addNativeResource(name,true);
          nativeStats.selectedTypes.push(type);
          continue;
        }
        const isHealthIcon = type === "BFIcon" || type === "OppIcon";
        for (const animation of definition.animations || []) {
          if (String(animation.name || "").startsWith("Endless") && songKey!=="endless") continue;
          if (String(animation.name || "").startsWith("MyDoll") && songKey!=="mydoll") continue;
          // Native gameplay animations are not character death animations. In particular close and losing health icons must be warmed.
          if (type === "NotesSplash" && String(animation.name || "").startsWith("MonoSplash") && songKey !== "monochrome") continue;
          if (isHealthIcon) {
            const name = String(animation.name || "").toLowerCase();
            const withoutLose = name.replace(/lose$/, "");
            if (!iconNames.has(withoutLose)) { nativeStats.ignoredFrames += 1; continue; }
          }
          for (const direction of animation.directions || []) {
            for (const nativeFrame of direction.sprites || []) {
              const name = String(nativeFrame.image || "");
              if (!name) continue;

              addNativeResource(name);
              selected = true;
            }
          }
        }
        if (selected) nativeStats.selectedTypes.push(type);
      }
      // Monochrome substitutes these resources at runtime, outside the native object definitions.
      if(songKey==="monochrome")for(const res of resources){
        if(res.kind!=="image")continue;
        const n=String(res.name||"").replace(/\\/g,"/").toLowerCase();
        if(n.startsWith("mods/vsgabs/images/monochrome/native_skin/")||n.startsWith("mods/vsgabs/images/monochrome/native_skin_v2/"))addNativeResource(res.name,/\/longnote(?:opp)?_/.test(n));
      }
      state.selection = nativeStats;
    };

    // Scheduled Change Character event names are known before the music starts.
    // Resource format: [time, "Change Character", side, character, ...].
    const eventArray = globalVars.get("EventsArray");
    const eventLength = eventArray.getChildrenCount ? eventArray.getChildrenCount() : 0;
    const future = new Map();
    for (let i = 0; i + 3 < eventLength; i += 4) {
      const eventName = String(eventArray.getChild(i + 1).getAsString()).trim().toLowerCase();
      if(!["change character","changecharacter","change character optional","changecharacteroptional"].includes(eventName))continue;
      const rawName = String(eventArray.getChild(i + 3).getAsString()).trim();
      if (!rawName || rawName === "null") continue;
      future.set(rawName.toLowerCase(), rawName);
    }

    if (!scene._fnfGPUWarmCharacterJSON) scene._fnfGPUWarmCharacterJSON = Object.create(null);
    const jsonManager = game.getJsonManager();
    const fetchCharacterJSON = (resourceName) => new Promise((resolve, reject) => {
      try {
        jsonManager.loadJson(resourceName, (error, content) => {
          if (error || !content) reject(error || new Error("JSON vazio: " + resourceName));
          else resolve(content);
        });
      } catch (e) { reject(e); }
    });

    state.futureCharacterCount = future.size;
    const prepare = async () => {
      const futureIconNames = new Set();
      if(qtSong){
        const diff=String(difficulty||"normal").toLowerCase().trim();
        const qDiff=["normal","hard","harder","extreme","insane","impossible"].includes(diff)?diff:"normal";
        const qtRes=resourceByName.get("mods/vsgabs/songs/termination/"+qDiff+"/termination"+(qDiff==="normal"?"":"-"+qDiff)+" qtevents.json");
        if(!qtRes)throw Error("QT timeline resource missing: "+qDiff);
        const qt=await fetchCharacterJSON(qtRes.name);
        if(!Array.isArray(qt.events))throw Error("Invalid QT timeline");
        const ev=qt.events.filter(e=>Array.isArray(e)&&Number.isFinite(Number(e[0]))).slice().sort((a,b)=>Number(a[0])-Number(b[0]));
        const chars=new Map(),tvs=[];
        const prefixes={0:"TV_Idle",1:"TV_Attention",2:"TV_Instructions-Normal",3:"TV_GoodLuck",4:"TV_Watchout",5:"TV_brutality",6:"TV_Error",7:"TV_Bluescreen",8:"TV_End",9:"TV_Drop",69:"TV_sus",420:"TV_sus"};
        for(const e of ev){
          const t=Number(e[0]),name=String(e[1]).trim().toLowerCase(),a=String(e[2]||"").toLowerCase(),b=String(e[3]||"").trim();
          if(name==="change character optional"||name==="change character"){
            const role=({"0":"bf","1":"dad","2":"gf"})[a]||a;
            if(!["bf","dad","gf"].includes(role)||!b)continue;
            if(!chars.has(role))chars.set(role,[]);
            chars.get(role).push([t,b]);future.set(b.toLowerCase(),b);
          }
          if(name==="streettv state")tvs.push([t,prefixes[Number(e[2])]||"TV_Idle"]);
        }
        for(const changes of chars.values())for(let i=0;i<changes.length;i++){
          const [t,name]=changes[i],k=name.toLowerCase(),end=changes[i+1]?.[0]??1e9;
          if(!futureWindows.has(k))futureWindows.set(k,[]);
          futureWindows.get(k).push([t,end]);
        }
        const tvWindows=new Map();
        // The current bank can be drawn before the first chart event.
        for(const o of scene.getObjects("STAGE")){
          if(o._stageTag!=="qtTV")continue;
          const fr=o._frames?.[Math.floor(o._frameIdx||0)];
          const file=String(fr?.image||fr?.exactImage||"").replace(/\\/g,"/").split("/").pop();
          const prefix=o._qtCurrentPrefix||[...tvBanks.keys()].find(p=>file.startsWith(p));
          if(prefix)tvWindows.set(prefix,[[-5,Math.max(0,tvs[0]?.[0]||0)]]);
        }
        for(let i=0;i<tvs.length;i++){
          const [t,prefix]=tvs[i],end=tvs[i+1]?.[0]??1e9;
          if(!tvWindows.has(prefix))tvWindows.set(prefix,[]);
          tvWindows.get(prefix).push([t,end]);
        }
        for(const [prefix,bank] of tvBanks){
          const wins=tvWindows.get(prefix);
          if(!wins?.length)continue;
          for(const {path,factor,meta} of bank)addTimeline("stage:"+path+"@"+factor,()=>prime(path,factor),meta,wins);
        }
        state.timelineAudit={difficulty:qDiff,characters:Object.fromEntries(futureWindows),tv:Object.fromEntries([...tvWindows].map(([k,v])=>[k,{windows:v,frames:tvBanks.get(k)?.length||0}]))};
        state.futureCharacterCount=future.size;
      }
      for (const [key, humanName] of future) {
        const charPrefix = "mods/vsgabs/characters/" + key + "/";
        const frameMap = Object.create(null);
        let jsonRes = "";
        for (const [resourceName, res] of resourceByName) {
          if (!resourceName.startsWith(charPrefix)) continue;
          if (resourceName.endsWith(".png")) frameMap[resourceName.slice(charPrefix.length)] = res.file || res.name;
          if (resourceName.endsWith(".json")) jsonRes = res.name;
        }
        if (!jsonRes) {
          throw new Error("Personagem da timeline nao encontrado: " + humanName);
        }
        const cacheKey = "vsgabs/" + key;
        const data = await fetchCharacterJSON(jsonRes);
        scene._fnfGPUWarmCharacterJSON[cacheKey] = data;
        futureIconNames.add(String(data.healthicon || key));
        const richAnims = Object.create(null);
        for (const animation of data.animations || []) {
          if (isDeathAnimation(animation.anim)) continue;
          const animName = String(animation.anim || "").toLowerCase().replace("sing", "");
          richAnims[animName] = (animation.frames || []).slice(0, frameLimit).map(frame => {
            const path = frameMap[String(frame.file || "").toLowerCase()];
            if (!path) throw new Error("Frame da timeline nao encontrado: " + key + "/" + String(frame.file));
            const trim = frame._fnf_trim || null;
            return {
              path, tX: frame.frameX || 0, tY: frame.frameY || 0,
              frameW: frame.frameWidth || frame.width || (trim ? trim.originalWidth : 0),
              frameH: frame.frameHeight || frame.height || (trim ? trim.originalHeight : 0),
              trim, gX: animation.offsets ? animation.offsets[0] : 0,
              gY: animation.offsets ? animation.offsets[1] : 0
            };
          });
        }
        if (richAnims.danceleft && richAnims.danceleft.length > 15 &&
            (!richAnims.danceright || !richAnims.danceright.length)) {
          richAnims.danceright = richAnims.danceleft.slice(15, 30);
          richAnims.danceleft = richAnims.danceleft.slice(0, 15);
        }
        for (const [animName, frames] of Object.entries(richAnims)) {
          for (let i = 0; i < frames.length; i++) {
            addCharacterTexture(frames[i].path, resolution, {
              kind: "character", identity: key, animData: richAnims,
              animName, frameIndex: i, resolution,
              charScale: Number(data.scale) || 1, flipX: Boolean(data.flip_x)
            });
          }
        }
      }

      // Resolve native render tasks only after the current/future song icons are known.
      if (imageManager && typeof imageManager.loadResource === "function") addNativeTasksForSong(futureIconNames);

      // Streaming: keep task metadata only. Load at most one small batch, draw on
      // actual GDevelop sprites, confirm GPU _render, then load the next batch.
      // This avoids keeping hundreds of decoded textures in a separate JS array.
      if (scene._fnfGPUPrewarmSession !== state) return;
      state.warmNativeTypes=nativeStats.selectedTypes.slice();
      state.timelineTasks=timelineTasks;
      state.timelineAudit=state.timelineAudit||null;
      state.permanentBases=new Set();
      state.queue = tasks;
      state.nativeDrawQueue=[];state.nativeDrawCursor=0;state.metrics.nativeFramesDrawn=0;state.metrics.nativePanelsDrawn=0;state.metrics.nativeDrawFailures=[];
      state.phase = "drawing";
      state.batchLoading = false;
      reportCount(0, tasks.length);
      loading.getChild("GPUWarmFutureCharacters").setNumber(state.futureCharacterCount);
      state.renderer = game.getRenderer && game.getRenderer().getPIXIRenderer();
      const gc = state.renderer && state.renderer.textureGC;
      if (gc && typeof gc.maxIdle === "number") {
        // Keep early batches resident until every batch has been drawn.
        state.originalGCIdle = gc.maxIdle;
        gc.maxIdle = Math.max(gc.maxIdle, 18000);
        state.keepGC = true;
      }
    };
    prepare().catch(error => {
      if (scene._fnfGPUPrewarmSession !== state) return;
      state.phase = "error";
      const message = String(error && error.message || error);
      state.errors.push(message);
      status("ERRO no pre-warm: " + message, 0);
      loading.getChild("GPUWarmError").setString(message);
      if (state.label) state.label.text = "GPU PRE-WARM FALHOU: " + message;
      console.error("[SundayGPUPrewarm]", error);
    });
    return;
  }
  if (state.phase === "preparing") {
    if (state.label) state.label.text = "GPU PRE-WARM  ·  Preparando frames (" +
      loading.getChild("GPUWarmDecoded").getAsNumber() + ")...";
    return;
  }
  if (state.phase !== "drawing") return;

  // Decode ahead with bounded outstanding tasks, but submit strictly in original order.
  if (!state.loadOne) {
    const manager = game.getImageManager && game.getImageManager();
    if (!state.resourceNamesByFile) {
      state.resourceNamesByFile = new Map();
      for (const resource of game.getGameData().resources.resources || []) {
        if (resource.kind === "image" && resource.file) {
          state.resourceNamesByFile.set(String(resource.file).replace(/\\/g, "/").toLowerCase(), resource.name);
        }
      }
    }
    const active=()=>!state.cancelled&&scene._fnfGPUPrewarmSession===state&&state.phase==="drawing"&&state.token===globalVars.get("FNF_Loading").getChild("Token").getAsNumber();
    const usable=t=>!!(t&&!t.destroyed&&t.valid&&t.baseTexture?.valid&&t!==manager?.getInvalidPIXITexture?.()&&t!==PIXI.Texture.EMPTY);
    const bounded=async(fn,ms)=>{
      let timer;
      try{return await Promise.race([Promise.resolve().then(fn),new Promise(resolve=>{timer=setTimeout(()=>resolve(null),ms);})]);}
      catch(_){return null;}
      finally{clearTimeout(timer);}
    };
    const loadOne = state.loadOne = async task => {
      let texture=await bounded(()=>task.makeTexture(),state.mobile?10000:5000);
      if(!active())return;
      if(!usable(texture)){
        const rawPath=(task.meta.kind==="stage"||task.meta.kind==="atlas")?task.meta.path:(task.key.startsWith("char:")?task.key.slice(5).split("@")[0]:"");
        const resourceName=task.meta.kind==="native"?task.meta.path:state.resourceNamesByFile.get(String(rawPath).replace(/\\/g,"/").toLowerCase());
        // On transient decode failure retry the canonical loader, which removes failed URL cache entries.
        // Never evict a valid texture or manufacture a placeholder. Existing valid identities are kept.
        if(manager&&resourceName){
          for(let attempt=0;attempt<3&&active()&&!usable(texture);attempt++){
            if(attempt){await new Promise(resolve=>setTimeout(resolve,100*attempt));state.metrics.decodeRetries=(state.metrics.decodeRetries||0)+1;}
            if(!active())return;
            const candidate=await bounded(async()=>{await manager.loadResource(resourceName);return manager.getPIXITexture(resourceName);},state.mobile?10000:5000);
            if(!active())return;
            if(usable(candidate)){
              texture=candidate;
              if(PIXI.Texture.addToCache&&Number(task.meta.resolution||1)>=.999){
                try{PIXI.Texture.addToCache(texture,rawPath);}catch(_){}
              }
            }
          }
        }
      }
      if(!active())return;
      if(!usable(texture))throw new Error("Textura nao carregou nem via ResourceManager: "+task.key);
      task.texture = texture;
      task.makeTexture = null;
      loading.getChild("GPUWarmDecoded").setNumber(
        loading.getChild("GPUWarmDecoded").getAsNumber() + 1);
    };
    state.decodeCursor=state.submitted;state.decodeActive=0;
    state.metrics.decodePeakOutstanding=0;state.metrics.decodeIdleTicks=0;
    state.fillDecode=()=>{
      const concurrency=state.mobile?4:8,highWater=state.mobile?16:32;
      const valid=()=>!state.cancelled&&scene._fnfGPUPrewarmSession===state&&state.phase==="drawing"&&state.token===globalVars.get("FNF_Loading").getChild("Token").getAsNumber();
      while(valid()&&state.decodeActive<concurrency&&state.decodeCursor<state.queue.length&&state.decodeCursor-state.submitted<highWater){
        const task=state.queue[state.decodeCursor++];
        state.decodeActive++;state.metrics.decodePeakOutstanding=Math.max(state.metrics.decodePeakOutstanding,state.decodeCursor-state.submitted);
        state.loadOne(task).catch(error=>{
          if(!valid())return;
          state.errors.push(String(error&&error.message||error));state.phase="error";
        }).finally(()=>{
          state.decodeActive--;
          if(valid()&&state.fillDecode)state.fillDecode();
        });
      }
    };
  }
  state.fillDecode();
  if(state.submitted<state.queue.length&&!state.queue[state.submitted].texture){
    state.metrics.decodeIdleTicks++;
    status("Decodificando textura "+state.submitted+"/"+state.queue.length,state.queue.length?Math.round(100*state.shown/state.queue.length):0);
    return;
  }

  if (state.shown >= state.queue.length) {
    const rr=state.renderer, gl=rr.gl, m=state.metrics;
    if(!state.warmTarget)state.warmTarget=PIXI.RenderTexture.create({width:64,height:64});
    // Texture residency alone does not exercise sprite batching or the PanelSprite tiling shader.
    // Draw every native resource in a bounded offscreen pass before gameplay starts.
    if(state.nativeDrawCursor<state.nativeDrawQueue.length){
      const start=performance.now(),batch=new PIXI.Container();let frames=0,panels=0;
      try{
        while(state.nativeDrawCursor<state.nativeDrawQueue.length&&frames<(state.mobile?8:16)&&(!frames||performance.now()-start<state.targetMs)){
          const item=state.nativeDrawQueue[state.nativeDrawCursor++],sp=new PIXI.Sprite(item.tex);
          sp.position.set(8,8);sp.width=32;sp.height=32;batch.addChild(sp);frames++;
          if(item.panel&&PIXI.TilingSprite){const t=new PIXI.TilingSprite(item.tex,32,32);t.position.set(8,8);batch.addChild(t);panels++;}
        }
        rr.render(batch,{renderTexture:state.warmTarget,clear:true});
        m.nativeFramesDrawn+=frames;m.nativePanelsDrawn+=panels;
      }catch(error){m.nativeDrawFailures.push(String(error?.message||error));throw error;}
      finally{batch.destroy({children:true,texture:false,baseTexture:false});rr.batch.flush();rr.renderTexture.bind(null);rr.texture.reset();}
      return;
    }
    if(state.nativeDrawQueue.length)state.nativeDrawQueue.length=0;
    if(!state.drawActors){
      const names=new Set(["BF","Sarvente2","gf","STAGE","BFIcon","OppIcon",...(state.warmNativeTypes||[])]);
      state.drawActors=[];const seen=new Set();
      for(const name of names)for(const obj of scene.getObjects(name)){
        const ro=obj.getRendererObject?.();if(ro&&!seen.has(ro)){seen.add(ro);state.drawActors.push({obj,ro,name});}
      }
      state.drawCursor=0;m.drawFiltered=0;m.drawMasked=0;m.drawFailed=[];m.drawSkippedReasons=[];m.drawPeakTickMs=0;m.retrySameChart=state.retrySameChart;
    }
    if(state.drawCursor<state.drawActors.length){
      const drawStart=performance.now();let n=0;
      const isUnder=(node,root)=>{while(node){if(node===root)return true;node=node.parent;}return false;};
      const scan=(root)=>{let filters=0,masks=0,external=false;const visit=x=>{filters+=x.filters?.length||0;if(x.mask){masks++;if(!isUnder(x.mask,root))external=true;}for(const c of x.children||[])visit(c);};visit(root);return {filters,masks,external};};
      while(state.drawCursor<state.drawActors.length&&n<(state.mobile?4:8)&&(!n||performance.now()-drawStart<state.targetMs)){
        const {obj,ro,name}=state.drawActors[state.drawCursor++];n++;
        const skip=reason=>{m.drawSkipped++;m.drawSkippedReasons.push({name,reason});};
        if(ro.destroyed||!ro.parent){skip("detached");continue;}
        if(!ro.texture?.valid&&!ro.children?.length){skip("no-current-texture");continue;}
        if(ro.texture===PIXI.Texture.EMPTY&&!ro.children?.length){skip("empty");continue;}
        const fx=scan(ro);if(fx.external){skip("external-mask");continue;}
        const old={visible:ro.visible,renderable:ro.renderable,alpha:ro.alpha,hasUpdate:Object.hasOwn(obj,"_updateIfNotVisible"),update:obj._updateIfNotVisible,x:ro.x,y:ro.y,sx:ro.scale.x,sy:ro.scale.y,px:ro.pivot.x,py:ro.pivot.y,kx:ro.skew.x,ky:ro.skew.y,rot:ro.rotation,filterArea:ro.filterArea,width:ro._width,height:ro._height};
        try{
          if(old.hasUpdate)obj._updateIfNotVisible=true;
          ro.visible=true;ro.renderable=true;ro.alpha=1;
          const bounds=ro.getLocalBounds(),k=Math.min(1,48/Math.max(1,bounds.width,bounds.height));
          if(!Number.isFinite(k)||!Number.isFinite(bounds.x)||!Number.isFinite(bounds.y)){skip("invalid-bounds");continue;}
          // Temporarily fit the actual renderer object into a bounded offscreen target.
          // No logical Sprite dimensions, animator frame, position or gameplay variables are changed.
          ro.pivot.set(0,0);ro.skew.set(0,0);ro.rotation=0;ro.scale.set(k,k);ro.position.set(8-bounds.x*k,8-bounds.y*k);
          if(ro.filters?.length)ro.filterArea=new PIXI.Rectangle(0,0,64,64);
          rr.render(ro,{renderTexture:state.warmTarget,clear:true});m.draws++;if(fx.filters)m.drawFiltered++;if(fx.masks)m.drawMasked++;
        }catch(error){m.drawFailed.push({name,error:String(error?.message||error)});}
        finally{
          ro.visible=old.visible;ro.renderable=old.renderable;ro.alpha=old.alpha;ro.filterArea=old.filterArea;
          ro.pivot.set(old.px,old.py);ro.skew.set(old.kx,old.ky);ro.rotation=old.rot;ro.scale.set(old.sx,old.sy);ro.position.set(old.x,old.y);ro._width=old.width;ro._height=old.height;
          if(old.hasUpdate)obj._updateIfNotVisible=old.update;else delete obj._updateIfNotVisible;
        }
      }
      rr.batch.flush();rr.renderTexture.bind(null);rr.texture.reset();
      m.drawPeakTickMs=Math.max(m.drawPeakTickMs,performance.now()-drawStart);
      if(gl.isContextLost())throw new Error("Contexto WebGL perdido durante desenho inicial");
      return;
    }
    if(!state.fenceSubmitted){
      state.fenceSubmitted=true;
      if(typeof gl.fenceSync==="function"){state.fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();if(state.fence)return;}
      gl.finish();m.fenceMode="finish";
    }
    if(state.fence){
      const wait=gl.clientWaitSync(state.fence,0,0);
      if(wait===gl.TIMEOUT_EXPIRED)return;
      if(wait===gl.WAIT_FAILED)throw Error("Falha ao confirmar comandos GPU");
      gl.deleteSync(state.fence);state.fence=null;m.fenceMode="sync";
    }
    if(gl.isContextLost())throw new Error("Contexto WebGL perdido durante prewarm");
    m.resident=state.resident.size;
    scene._fnfGPUPrewarmMetrics={...m};
    state.phase = "complete";
    if (state.label) state.label.text = "GPU PRE-WARM  ·  100%";
    complete(true);
    loading.getChild("GPUWarmDegraded").setBoolean(false);
    status("Concluido", 100);
    const {renderer, uid} = state.identity;
    const resident = new Map();
    for (const base of state.resident) {
      const gpu = base._glTextures && base._glTextures[uid];
      if (gpu && base.valid && !base.destroyed) resident.set(base, gpu);
    }
    if (renderer && renderer.context && !renderer.context.isLost &&
        resident.size > 0 && resident.size === state.resident.size) {
      const count = renderer.textureGC.count;
      for (const base of resident.keys()) base.touched = count;
      game._fnfCompletedGPUPrewarm = {
        ...state.identity, resident, lastTouch: count,
        characterJSON: scene._fnfGPUWarmCharacterJSON || Object.create(null),
        optimized: scene._fnfOptimizedTextureCache || {}
      };
    }
    if(state.timelineTasks?.length){
      for(const e of state.timelineTasks){
        const b=e.texture?.baseTexture;
        if(b&&!state.permanentBases.has(b))game._fnfCompletedGPUPrewarm?.resident.delete(b);
      }
// Timeline residency scheduler. Only GPU allocations of deferred resources are released.
// CPU sources and Pixi texture identities stay intact, including shared aliases.
const installTimeline = () => {
 const rr=state.renderer,uid=rr.CONTEXT_UID,gc=rr.textureGC;
 const entries=state.timelineTasks||[];
 if(!entries.length)return;
 const valid=b=>b&&!b.destroyed&&b.valid&&b._glTextures?.[uid]?.dirtyId===b.dirtyId;
 const size=b=>b.realWidth*b.realHeight*4;
 const bases=new Map();
 for(const e of entries){
   const b=e.texture?.baseTexture;
   if(!b||state.permanentBases.has(b))continue;
   const end=Math.max(...e.meta.windows.map(w=>w[1]));
   const old=bases.get(b);
   if(old)old.end=Math.max(old.end,end);
   else bases.set(b,{end,key:e.key});
 }
 const metrics={initialBytes:[...bases.keys()].reduce((n,b)=>n+(valid(b)?size(b):0),0),bytes:0,peakBytes:0,releases:0,releaseBytes:0,uploads:0,errors:[],events:[]};
 metrics.bytes=metrics.peakBytes=metrics.initialBytes;
 const tl={entries,metrics,active:true,last:-Infinity,rr,uid};
 const live=new Set(),actorNames=["BF","Sarvente2","gf","STAGE","BFIcon","OppIcon"];
 const visit=ro=>{if(!ro)return;if(ro.texture?.baseTexture)live.add(ro.texture.baseTexture);const children=ro.children;if(children)for(let i=0;i<children.length;i++)visit(children[i]);};
 scene._fnfTimelineWarm=tl;
 tl.tick=()=>{
   if(!tl.active||!loading.getChild("MusicStarted").getAsBoolean()||rr.gl.isContextLost())return;
   const t=globalVars.get("Timer1").getAsNumber();
   // No upload work in gameplay. Only touch resident textures and release
   // those whose last scheduled use has finished. No speculative eviction.
   if(!Number.isFinite(t)||t<tl.last||t-tl.last<.25)return;
   tl.last=t;
   live.clear();
   for(let i=0;i<actorNames.length;i++){const objects=scene.getObjects(actorNames[i]);for(let j=0;j<objects.length;j++)visit(objects[j].getRendererObject?.());}
   let n=0,bytes=0;
   for(const b of bases.keys()){
     const e=bases.get(b);
     if(!valid(b)){if(!e.lost){e.lost=true;metrics.errors.push("resident lost "+e.key);}continue;}
     if(t>e.end+2&&!live.has(b)&&n<1){
       b.dispose();bases.delete(b);metrics.releases++;metrics.releaseBytes+=size(b);metrics.events.push({kind:"release",key:e.key,t,bytes:size(b)});n++;
     }else{b.touched=gc.count;bytes+=size(b);}
   }
   // Disposal can synchronously notify listeners. Recount on those rare ticks.
   if(n){bytes=0;for(const b of bases.keys())if(valid(b))bytes+=size(b);}
   metrics.bytes=bytes;live.clear();
 };
 // Scene restart must revalidate all current allocations as V2b did.
 tl.stop=()=>{
    tl.active=false;
    // Exit-only release. A same-chart retry keeps the original reuse behavior.
    if(scene.getRequestedScene?.()==="Vs Gabs - Freeplay"){
      const audit=game._fnfTransitionAudit||(game._fnfTransitionAudit={menuRetained:0,menuReleased:0,menuRejected:0,timelineReleased:0,timelineBytes:0,timelineErrors:0});
      for(const b of bases.keys()){
        if(!valid(b))continue;
        const bytes=size(b);
        try{b.dispose();if(b._glTextures?.[uid])throw Error("GPU allocation still present");audit.timelineReleased++;audit.timelineBytes+=bytes;}
        catch(e){audit.timelineErrors++;}
      }
    }
    bases.clear();entries.length=0;
  };
};
      installTimeline();
      scene._fnfGPUPrewarmTimelineAudit=state.timelineAudit;
    }
    state.resident.clear();
    state.cleanup();
    state.queue.length = 0;
    state.resourceNamesByFile = null;
    return;
  }

  // Upload the exact base texture returned by the existing character/image cache.
  const rr=state.renderer,uid=rr.CONTEXT_UID,start=performance.now();
  let used=0,bytes=0;
  rr.batch.flush();
  while(state.submitted<state.queue.length&&used<state.maxSlots){
    const record=state.queue[state.submitted],tex=record.texture;if(!tex)break;
    const b=tex.baseTexture,size=b.realWidth*b.realHeight*4;
    if(used&&(bytes+size>state.bytesPerTick||performance.now()-start>=state.targetMs))break;
    const existing=b._glTextures?.[uid];
    if(!existing||existing.dirtyId!==b.dirtyId){rr.texture.bind(b);state.metrics.uploads++;}
    else state.metrics.alreadyResident++;
    const gpu=b._glTextures?.[uid];
    if(!gpu||gpu.dirtyId!==b.dirtyId||rr.gl.isContextLost())throw new Error("Textura GPU nao confirmada: "+record.key);
    b.touched=rr.textureGC.count;state.resident.add(b);
    if(record.meta.timelineEntry){record.meta.timelineEntry.texture=tex;record.meta.timelineEntry.owned=true;}
    else state.permanentBases.add(b);
    if(record.meta.kind==="native")state.nativeDrawQueue.push({tex,panel:!!record.meta.panel});
    record.texture=null;state.submitted++;state.shown++;used++;bytes+=size;
  }
  rr.texture.reset();
  const ms=performance.now()-start,m=state.metrics;
  m.workMs+=ms;m.peakTickMs=Math.max(m.peakTickMs,ms);m.batches++;m.peakBatch=Math.max(m.peakBatch,used);m.peakBytes=Math.max(m.peakBytes,bytes);
  if(ms>state.targetMs*1.4){state.maxSlots=Math.max(state.minSlots,Math.floor(state.maxSlots*.75));state.bytesPerTick=Math.max(1024*1024,Math.floor(state.bytesPerTick*.75));}
  else if(ms<state.targetMs*.65){state.maxSlots=Math.min(state.maxBatch,state.maxSlots+2);state.bytesPerTick=Math.min(state.byteCap,Math.floor(state.bytesPerTick*1.15));}
  loading.getChild("GPUWarmDrawConfirmed").setNumber(state.shown);
  reportCount(state.shown,state.queue.length);
  if(state.label)state.label.text="GPU PRE-WARM  ·  "+state.shown+"/"+state.queue.length+" texturas";
  if(state.fillDecode)state.fillDecode();
})();

} catch (__fnfWarmFatal) {

  // A failed shader, PIXI API mismatch, unloaded image, or unexpected type
  // must not leave Happy stuck on a permanent black screen.
  try {
    const __load = runtimeScene.getVariables().get("FNFLoad");
    const __msg = String(__fnfWarmFatal && __fnfWarmFatal.message || __fnfWarmFatal);
    __load.getChild("GPUWarmError").setString(__msg);
    __load.getChild("GPUWarmStatus").setString("Fallback apos excecao no prewarm");
    if (runtimeScene._fnfGPUPrewarmSession) {
      runtimeScene._fnfGPUPrewarmSession.phase = "degraded";
      try { runtimeScene._fnfGPUPrewarmSession.cleanup(); } catch (_) {}
    }
    __load.getChild("GPUWarmDegraded").setBoolean(true);
    __load.getChild("GPUWarmComplete").setBoolean(true);
    console.error("[SundayGPUPrewarm] fail-open after exception:", __fnfWarmFatal);
  } catch (__) {
    // Fail-safe cannot recover if even the scene variable container is gone.
    console.error("[SundayGPUPrewarm] fatal fallback error", __);
  }
}
};
gdjs.evtsExt__FNF__GPUPrewarmTick.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__FNF__GPUPrewarmTick.userFunc0x15ce3d8(runtimeScene, eventsFunctionContext);

}


};

gdjs.evtsExt__FNF__GPUPrewarmTick.func = function(runtimeScene, parentEventsFunctionContext) {
let scopeInstanceContainer = null;
var eventsFunctionContext = {
  _objectsMap: {
},
  _objectArraysMap: {
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("FNF"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("FNF"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};


gdjs.evtsExt__FNF__GPUPrewarmTick.eventsList0(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__FNF__GPUPrewarmTick.registeredGdjsCallbacks = [];