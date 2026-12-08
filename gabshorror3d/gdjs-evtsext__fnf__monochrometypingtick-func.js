
if (typeof gdjs.evtsExt__FNF__MonochromeTypingTick !== "undefined") {
  gdjs.evtsExt__FNF__MonochromeTypingTick.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__FNF__MonochromeTypingTick = {};
gdjs.evtsExt__FNF__MonochromeTypingTick.idToCallbackMap = new Map();


gdjs.evtsExt__FNF__MonochromeTypingTick.userFunc0x5742750 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
if(runtimeScene.getGame().getVariables().get("SongName").getAsString().toLowerCase()!=="monochrome")return;
if(runtimeScene._monoTypingTickCached)return runtimeScene._monoTypingTickCached();
/* Monochrome original challenge rules, independent of renderer. Times in song seconds. */
class MonoTypingState {
  constructor(config, random=Math.random, seen=()=>false, mark=()=>{}) {
    this.config=config;this.random=random;this.seen=seen;this.mark=mark;this.used=new Set();this.next=0;this.forceNext=0;this.failures=0;this.current=null;this.lastTime=-1;this.status="idle";this.revision=0;this.failureEvents=[];
  }
  choose(list,custom){
    if(custom&&!this.seen(custom)){return custom;}
    const listKey=list.join("|");if(this.listKey!==listKey){this.used.clear();this.listKey=listKey;}
    const unused=list.filter(x=>!this.used.has(x));if(!unused.length)this.used.clear();
    const choices=unused.length?unused:list;const word=choices[Math.floor(this.random()*choices.length)];
    this.used.add(word);return word;
  }
  start(c,t){
    const word=this.choose(c.words,c.custom);
    // Adaptive time: 400 ms reaction + 250 ms per typed letter; spaces are automatic.
    // Never shorten the original window or move the original prompt/hide cutscene cues.
    const letters=word.replace(/ /g,"").length;
    const deadline=Math.max(c.end,Math.min(c.hide-0.3,c.prompt+0.4+letters*0.25));
    this.current={...c,word,index:0,deadline,nextAuto:t,wrong:0,typedAt:{},wrongAt:-100,completedAt:null,letterLayout:Array.from({length:word.length},()=>({scale:.6+this.random()*.1,x:this.random()*40-20,y:this.random()*120-60,enter:.125+this.random()*(1/3-.125),exit:this.random()*.2}))};
    this.status="preview";this.revision++;
    this.skipSpaces();
  }
  skipSpaces(){const c=this.current;if(c)while(c.word[c.index]===" ")c.index++;}
  input(ch,t){
    const c=this.current;if(!c||this.status!=="active"||t>=c.deadline)return false;
    if(ch.toLowerCase()!==c.word[c.index].toLowerCase()){
      c.deadline-=0.5;c.wrong++;c.wrongAt=t;this.revision++;if(t>=c.deadline)this.finish(false);return false;
    }
    c.typedAt[c.index]=t;c.index++;this.skipSpaces();this.revision++;if(c.index>=c.word.length)this.finish(true);return true;
  }
  finish(ok){if(this.status==="success"||this.status==="fail")return;this.status=ok?"success":"fail";if(this.current)this.current.completedAt=this.lastTime;if(!ok){this.failures++;this.failureEvents.push({time:this.lastTime,forced:false,stage:this.failures});}this.revision++;}
  tick(t,auto=false){
    if(t<this.lastTime-1){this.next=0;this.forceNext=0;this.failures=0;this.current=null;this.status="idle";this.used.clear();this.failureEvents=[];this.revision++;}
    this.lastTime=t;
    while(this.forceNext<this.config.forced.length&&t>=this.config.forced[this.forceNext]){
      if(this.failures<2){this.failures++;this.failureEvents.push({time:this.config.forced[this.forceNext],forced:true,stage:this.failures});}this.forceNext++;this.revision++;
    }
    while(this.next<this.config.challenges.length&&t>=this.config.challenges[this.next].start){
      const c=this.config.challenges[this.next++];
      if(t<c.hide)this.start(c,t);
    }
    const c=this.current;if(!c)return;
    if(this.status==="preview"&&t>=c.prompt){this.status="active";if(c.custom===c.word)this.mark(c.custom);c.nextAuto=c.prompt+0.2;this.revision++;}
    if(this.status==="active"){
      if(t>=c.deadline)this.finish(false);
      else if(auto)while(this.status==="active"&&t+1e-9>=c.nextAuto){const at=c.nextAuto;c.nextAuto+=0.2;this.input(c.word[c.index],at);}
    }
    if(t>=c.hide){this.current=null;this.status="idle";this.revision++;}
  }
}
if(typeof module!=="undefined")module.exports=MonoTypingState;
const MONO_UNOWN_MOTION={"active":{"Sprite:position":{"times":[0.0],"values":[[0.0,0.0]],"transitions":[1.0],"interp":0,"update":0},"Sprite:modulate":{"times":[0.0],"values":[[1.0,1.0,1.0,1.0]],"transitions":[1.0],"interp":1,"update":0},"Sprite:scale":{"times":[0.0,0.06666667],"values":[[1.0,1.0],[1.1,1.1]],"transitions":[1.0,1.0],"interp":1,"update":0},"Sprite:visible":{"times":[0.0],"values":[true],"transitions":[1.0],"interp":0,"update":0},"Glow:modulate":{"times":[0.0,0.06666667],"values":[[1.0,1.0,1.0,1.0],[1.0,1.0,1.0,1.0]],"transitions":[-2.0,1.0],"interp":1,"update":0}},"enter":{"Sprite:position":{"times":[0.0,0.083333336,0.16666667,0.25,0.33333334,0.41666666],"values":[[0.0,900.0],[0.0,540.0],[0.0,300.0],[0.0,100.0],[0.0,20.0],[0.0,0.0]],"transitions":[1.0,1.0,1.0,1.0,1.0,1.0],"interp":0,"update":0},"Sprite:modulate":{"times":[0.0],"values":[[1.0,1.0,1.0,1.0]],"transitions":[1.0],"interp":0,"update":0},"Sprite:scale":{"times":[0.0,0.16666667,0.25,0.33333334,0.41666666],"values":[[0.5,1.5],[0.75,1.25],[0.9,1.1],[0.975,1.025],[1.0,1.0]],"transitions":[1.0,1.0,1.0,1.0,1.0],"interp":0,"update":0},"Sprite:visible":{"times":[0.0],"values":[true],"transitions":[1.0],"interp":0,"update":0},"Glow:modulate":{"times":[0.0,0.33333334,0.5],"values":[[1.0,1.0,1.0,0.0],[1.0,1.0,1.0,0.0],[1.0,1.0,1.0,1.0]],"transitions":[1.0,1.0,1.0],"interp":1,"update":0}},"exit":{"Sprite:position":{"times":[0.0,0.083333336,0.16666667,0.25,0.33333334,0.41666666,0.5,0.5833333],"values":[[0.0,0.0],[0.0,20.0],[0.0,60.0],[0.0,160.0],[0.0,350.0],[0.0,700.0],[0.0,1200.0],[0.0,1800.0]],"transitions":[1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0],"interp":0,"update":0},"Sprite:modulate":{"times":[0.0],"values":[[0.28118682,0.28118688,0.2811868,1.0]],"transitions":[1.0],"interp":0,"update":0},"Sprite:scale":{"times":[0.0],"values":[[0.9,0.9]],"transitions":[1.0],"interp":0,"update":0},"Sprite:visible":{"times":[0.0,0.6666667],"values":[true,false],"transitions":[1.0,1.0],"interp":0,"update":0},"Glow:modulate":{"times":[0.0],"values":[[1.0,1.0,1.0,0.0]],"transitions":[1.0],"interp":1,"update":0}},"failure":{"Sprite:position":{"times":[0.0,0.06666667,0.13333334,0.20000002],"values":[[0.0,0.0],[3.0,0.0],[-3.0,0.0],[0.0,0.0]],"transitions":[1.0,1.0,1.0,1.0],"interp":1,"update":0},"Sprite:modulate":{"times":[0.0,0.06666667,0.13333334,0.20000002],"values":[[1.0,1.0,1.0,1.0],[0.74060166,0.0,0.0,1.0],[0.74060166,0.0,0.0,1.0],[1.0,1.0,1.0,1.0]],"transitions":[1.0,1.0,1.0,1.0],"interp":1,"update":0},"Sprite:scale":{"times":[0.0],"values":[[1.1,1.1]],"transitions":[1.0],"interp":0,"update":0},"Sprite:rotation":{"times":[0.0,0.06666667,0.13333334,0.2],"values":[0.0,0.08726646259971647,-0.08726646,0.0],"transitions":[1.0,1.0,1.0,1.0],"interp":0,"update":0},"Sprite:visible":{"times":[0.0],"values":[true],"transitions":[1.0],"interp":0,"update":0}},"idle":{"Sprite:position":{"times":[0.0],"values":[[0.0,0.0]],"transitions":[1.0],"interp":0,"update":0},"Sprite:modulate":{"times":[0.0],"values":[[1.0,1.0,1.0,1.0]],"transitions":[1.0],"interp":1,"update":0},"Sprite:scale":{"times":[0.0],"values":[[1.0,1.0]],"transitions":[1.0],"interp":1,"update":0},"Sprite:visible":{"times":[0.0],"values":[true],"transitions":[1.0],"interp":0,"update":0},"Glow:modulate":{"times":[0.0],"values":[[1.0,1.0,1.0,1.0]],"transitions":[1.0],"interp":1,"update":0}},"success":{"Sprite:position":{"times":[0.0],"values":[[0.0,0.0]],"transitions":[1.0],"interp":0,"update":0},"Sprite:modulate":{"times":[0.0,0.083333336],"values":[[1.0,1.0,1.0,1.0],[0.28118682,0.28118688,0.2811868,1.0]],"transitions":[1.0,1.0],"interp":1,"update":0},"Sprite:scale":{"times":[0.0,0.125],"values":[[1.1,1.1],[0.9,0.9]],"transitions":[0.5,1.0],"interp":1,"update":0},"Sprite:visible":{"times":[0.0],"values":[true],"transitions":[1.0],"interp":0,"update":0},"Glow:modulate":{"times":[0.0,0.25],"values":[[1.0,1.0,1.0,1.0],[1.0,1.0,1.0,0.0]],"transitions":[0.5,1.0],"interp":1,"update":0}}};
const MONO_CONFIG={"forced":[150,330.29166],"challenges":[{"start":73.0,"hide":84.0,"prompt":75.258,"end":82.0,"words":["exe","morte em negrito","verde","juh","gabs","vela","sonic","crash","delicias do leite","corsa","cbb","creepypasta brasil","vinte e nove","meia nove","sapo imundo","guinas","souzas","mochila molhada","John Monochrome"],"custom":"folginho"},{"start":110.25,"hide":121.0,"prompt":111.15909,"end":117.5,"words":["exe","morte em negrito","verde","juh","gabs","vela","sonic","crash","delicias do leite","corsa","cbb","creepypasta brasil","vinte e nove","meia nove","sapo imundo","guinas","souzas","mochila molhada","John Monochrome"],"custom":null},{"start":149.70833,"hide":155.79167,"prompt":150.29167,"end":154.5,"words":["exe","morte em negrito","verde","juh","gabs","vela","sonic","crash","delicias do leite","corsa","cbb","creepypasta brasil","vinte e nove","meia nove","sapo imundo","guinas","souzas","mochila molhada","John Monochrome"],"custom":"nyan cat"},{"start":187.72728,"hide":194.0,"prompt":189.75,"end":192.5,"words":["nao tem macaneta","exe","gatos","psx","miranha","verde","aura","dupla gg","os guri","burro","gabismo","gabssexy","scramocin","cuidado","lucyyuih","teger"],"custom":null},{"start":219.18182,"hide":226.0,"prompt":220.27272,"end":223.4,"words":["nao tem macaneta","exe","gatos","psx","miranha","verde","aura","dupla gg","os guri","burro","gabismo","gabssexy","scramocin","cuidado","lucyyuih","teger"],"custom":null}]};
const MONO_UNOWN={"textures":["mods/VsGabs/Images/monochrome/cinematics/typing_unown/atlas_0.png","mods/VsGabs/Images/monochrome/cinematics/typing_unown/atlas_1.png","mods/VsGabs/Images/monochrome/cinematics/typing_unown/atlas_2.png","mods/VsGabs/Images/monochrome/cinematics/typing_unown/atlas_3.png","mods/VsGabs/Images/monochrome/cinematics/typing_unown/atlas_4.png","mods/VsGabs/Images/monochrome/cinematics/typing_unown/atlas_5.png","mods/VsGabs/Images/monochrome/cinematics/typing_unown/atlas_6.png"],"regions":[[1,730,503,182,241,-92.0,-127.5],[5,178,767,175,179,-92.0,-103.0],[0,178,545,175,255,-94.5,-138.5],[5,1,206,215,194,-116.5,-113.0],[0,568,276,174,257,-91.0,-122.0],[4,390,219,191,214,-96.0,-108.5],[5,415,1,220,196,-111.0,-101.0],[2,709,707,175,227,-92.0,-114.0],[5,177,402,170,182,-87.5,-91.0],[6,353,1,174,179,-90.0,-71.5],[4,213,435,238,208,-120.5,-102.0],[0,1,545,175,255,-92.0,-126.0],[5,218,206,174,188,-91.0,-125.0],[1,546,748,175,241,-92.0,-127.0],[6,1,182,174,178,-90.5,-130.5],[1,716,254,175,246,-92.5,-133.0],[2,1,707,175,229,-92.0,-119.0],[1,553,503,175,242,-92.0,-128.0],[5,1,767,175,179,-92.0,-106.0],[5,707,767,174,179,-91.5,-92.5],[3,612,680,226,216,-114.5,-110.0],[4,685,1,194,214,-100.0,-110.5],[5,1,206,215,194,-109.5,-98.0],[1,769,1,174,248,-91.0,-131.0],[3,1,1,221,226,-112.0,-128.5],[3,419,680,191,217,-99.0,-111.5],[5,637,1,215,194,-109.5,-101.0],[4,825,647,194,205,-99.0,-104.0],[4,1,647,216,207,-109.5,-108.5],[3,1,1,221,226,-112.0,-113.5],[2,221,241,234,231,-115.5,-113.5],[5,570,206,175,183,-92.0,-119.0],[2,715,1,202,234,-100.0,-115.0],[0,503,802,196,220,-95.5,-108.0],[0,1,276,175,267,-92.0,-131.5],[0,178,276,175,266,-92.5,-127.0],[1,209,1,205,251,-104.5,-132.0],[0,178,1,174,272,-89.5,-129.5],[2,355,476,175,229,-92.0,-116.5],[1,539,254,175,246,-92.0,-130.0],[4,814,219,195,211,-98.5,-107.5],[1,716,254,175,246,-92.5,-136.0],[6,1,1,174,179,-91.5,-92.5],[1,185,254,175,246,-92.5,-136.0],[4,457,1,226,216,-114.5,-110.0],[1,769,1,174,248,-91.0,-128.0],[3,755,1,222,225,-110.5,-108.5],[3,196,456,193,222,-99.5,-112.5],[2,538,1,175,235,-92.0,-125.0],[0,354,1,175,268,-92.0,-140.0],[0,744,276,175,255,-94.5,-138.5],[0,354,1,175,268,-92.0,-140.0],[3,423,229,223,224,-110.0,-110.5],[1,362,254,175,246,-92.0,-130.0],[5,698,402,174,180,-93.5,-102.5],[4,1,435,210,210,-106.5,-97.5],[5,747,206,175,182,-92.0,-122.0],[5,355,767,174,179,-106.5,-104.5],[5,394,206,174,184,-94.0,-92.0],[5,1,1,205,203,-104.0,-107.5],[2,660,241,201,230,-100.0,-122.0],[0,247,802,254,220,-128.5,-121.0],[1,369,748,175,241,-92.0,-127.0],[5,521,402,175,181,-100.0,-103.0],[2,1,1,181,238,-92.0,-125.5],[3,586,456,195,220,-96.5,-111.5],[4,623,647,200,205,-102.0,-104.0],[6,177,1,174,179,-91.5,-92.5],[1,369,503,182,242,-92.0,-123.5],[2,361,1,175,235,-92.0,-124.0],[4,229,1,226,216,-114.5,-110.0],[1,546,748,175,241,-92.0,-124.0],[0,1,1,175,273,-92.0,-129.0],[0,531,1,175,267,-92.0,-135.0],[6,177,182,174,178,-95.5,-79.0],[4,1,219,193,214,-98.0,-108.0],[5,349,402,170,182,-89.0,-102.5],[5,1,586,175,179,-92.0,-67.0],[3,391,456,193,222,-99.5,-119.0],[0,701,802,195,220,-97.5,-114.0],[2,660,241,201,230,-100.0,-119.0],[1,1,254,182,247,-92.0,-134.5],[5,208,1,205,203,-104.0,-107.5],[5,208,1,205,203,-104.0,-107.5],[0,708,1,175,267,-92.0,-131.5],[2,457,241,201,230,-100.0,-122.0],[2,532,707,175,228,-92.0,-132.0],[3,226,680,191,217,-99.0,-110.0],[4,671,435,216,207,-109.5,-108.5],[3,1,456,193,222,-99.5,-114.0],[4,420,647,201,206,-102.0,-101.5],[2,1,241,218,233,-111.0,-128.5],[6,529,1,175,178,-92.5,-128.0],[3,578,1,175,226,-92.0,-124.0],[5,178,586,175,179,-96.5,-98.0],[1,416,1,175,251,-92.0,-119.0],[5,532,586,175,179,-94.0,-95.0],[3,224,1,175,226,-92.0,-114.5],[1,723,748,175,241,-92.0,-120.0],[1,1,503,182,243,-92.0,-123.5],[1,185,748,182,241,-92.0,-127.5],[2,1,476,175,229,-92.0,-115.0],[1,1,748,182,241,-92.0,-127.5],[3,840,680,182,197,-104.5,-123.0],[2,1,707,175,229,-92.0,-119.0],[6,706,1,175,178,-92.0,-61.5],[3,648,229,244,222,-123.5,-117.0],[3,225,229,196,225,-99.5,-110.0],[4,219,647,199,207,-101.0,-100.0],[5,1,1,205,203,-104.0,-104.5],[5,531,767,174,179,-91.0,-95.5],[5,355,586,175,179,-92.0,-92.5],[2,532,476,175,229,-92.0,-113.0],[2,709,476,175,229,-92.0,-116.5],[0,355,276,211,257,-104.5,-121.0],[1,369,748,175,241,-92.0,-127.0],[4,1,1,226,216,-114.5,-109.0],[5,1,402,174,182,-90.5,-102.0],[2,178,707,175,228,-92.0,-115.5],[0,355,545,174,255,-92.5,-135.5],[3,1,229,222,225,-109.5,-107.5],[2,538,1,175,235,-92.0,-128.0],[4,583,219,229,211,-116.5,-113.0],[1,362,254,175,246,-92.0,-127.0],[1,185,503,182,243,-92.0,-124.5],[2,538,1,175,235,-92.0,-128.0],[4,1,647,216,207,-109.5,-108.5],[2,184,1,175,237,-92.0,-120.0],[1,593,1,174,248,-91.0,-131.0],[0,531,545,175,253,-92.0,-119.0],[1,539,254,175,246,-92.0,-130.0],[5,709,586,175,179,-92.0,-90.0],[1,185,254,175,246,-92.5,-136.0],[3,1,680,223,217,-113.5,-111.0],[0,1,802,244,221,-123.5,-117.5],[1,1,1,206,251,-104.5,-129.0],[4,671,435,216,207,-109.5,-105.5],[0,708,545,180,252,-93.0,-127.5],[2,457,241,201,230,-100.0,-122.0],[1,209,1,205,251,-104.5,-129.0],[2,355,707,175,228,-92.0,-113.0],[3,401,1,175,226,-92.0,-120.0],[1,593,1,174,248,-91.0,-131.0],[3,783,456,195,219,-98.5,-115.0],[4,453,435,216,207,-109.5,-101.5],[6,353,182,174,178,-89.5,-78.0],[1,1,1,206,251,-104.5,-132.0],[2,178,476,175,229,-92.0,-122.0],[4,196,219,192,214,-97.0,-111.0]],"animations":{"UnownA":{"frames":[[97,1.0],[97,1.0],[97,1.0],[97,1.0],[97,1.0],[97,1.0],[97,1.0],[97,1.0],[97,1.0]],"fps":24.0,"loop":true},"UnownA Act":{"frames":[[18,1.0],[98,1.0],[98,1.0],[93,1.0],[93,1.0],[93,1.0],[141,1.0],[141,1.0]],"fps":24.0,"loop":false},"UnownB":{"frames":[[49,1.0],[49,1.0],[49,1.0],[84,1.0],[84,1.0],[84,1.0],[34,1.0],[34,1.0],[34,1.0]],"fps":24.0,"loop":true},"UnownB Act":{"frames":[[86,1.0],[72,1.0],[72,1.0],[51,1.0],[51,1.0],[51,1.0],[73,1.0],[73,1.0]],"fps":24.0,"loop":false},"UnownC":{"frames":[[47,1.0],[47,1.0],[47,1.0],[47,1.0],[47,1.0],[47,1.0],[47,1.0],[47,1.0],[47,1.0]],"fps":24.0,"loop":true},"UnownC Act":{"frames":[[117,1.0],[107,1.0],[107,1.0],[78,1.0],[78,1.0],[78,1.0],[89,1.0],[89,1.0]],"fps":24.0,"loop":false},"UnownD":{"frames":[[85,1.0],[85,1.0],[85,1.0],[85,1.0],[85,1.0],[85,1.0],[60,1.0],[60,1.0],[60,1.0]],"fps":24.0,"loop":true},"UnownD Act":{"frames":[[63,1.0],[32,1.0],[32,1.0],[138,1.0],[138,1.0],[138,1.0],[80,1.0],[80,1.0]],"fps":24.0,"loop":false},"UnownE":{"frames":[[5,1.0],[5,1.0],[5,1.0],[5,1.0],[5,1.0],[5,1.0],[5,1.0],[5,1.0],[5,1.0]],"fps":24.0,"loop":true},"UnownE Act":{"frames":[[58,1.0],[108,1.0],[108,1.0],[148,1.0],[148,1.0],[148,1.0],[75,1.0],[75,1.0]],"fps":24.0,"loop":false},"UnownF":{"frames":[[36,1.0],[36,1.0],[36,1.0],[36,1.0],[36,1.0],[36,1.0],[146,1.0],[146,1.0],[146,1.0]],"fps":24.0,"loop":true},"UnownF Act":{"frames":[[103,1.0],[114,1.0],[114,1.0],[139,1.0],[139,1.0],[139,1.0],[139,1.0],[135,1.0]],"fps":24.0,"loop":false},"UnownG":{"frames":[[104,1.0],[104,1.0],[104,1.0],[38,1.0],[38,1.0],[38,1.0],[113,1.0],[113,1.0],[113,1.0]],"fps":24.0,"loop":true},"UnownG Act":{"frames":[[1,1.0],[112,1.0],[112,1.0],[16,1.0],[16,1.0],[16,1.0],[101,1.0],[101,1.0]],"fps":24.0,"loop":false},"UnownH":{"frames":[[70,1.0],[70,1.0],[70,1.0],[44,1.0],[44,1.0],[44,1.0],[20,1.0],[20,1.0],[20,1.0]],"fps":24.0,"loop":true},"UnownH Act":{"frames":[[8,1.0],[10,1.0],[10,1.0],[133,1.0],[133,1.0],[133,1.0],[116,1.0],[116,1.0]],"fps":24.0,"loop":false},"UnownI":{"frames":[[118,1.0],[118,1.0],[118,1.0],[118,1.0],[118,1.0],[118,1.0],[118,1.0],[118,1.0],[118,1.0]],"fps":24.0,"loop":true},"UnownI Act":{"frames":[[131,1.0],[127,1.0],[127,1.0],[7,1.0],[7,1.0],[7,1.0],[140,1.0],[140,1.0]],"fps":24.0,"loop":false},"UnownJ":{"frames":[[142,1.0],[142,1.0],[142,1.0],[142,1.0],[142,1.0],[142,1.0],[23,1.0],[23,1.0],[23,1.0]],"fps":24.0,"loop":true},"UnownJ Act":{"frames":[[12,1.0],[4,1.0],[4,1.0],[128,1.0],[128,1.0],[128,1.0],[45,1.0],[45,1.0]],"fps":24.0,"loop":false},"UnownK":{"frames":[[65,1.0],[65,1.0],[65,1.0],[65,1.0],[65,1.0],[65,1.0],[65,1.0],[65,1.0],[65,1.0]],"fps":24.0,"loop":true},"UnownK Act":{"frames":[[94,1.0],[33,1.0],[33,1.0],[143,1.0],[143,1.0],[143,1.0],[79,1.0],[79,1.0]],"fps":24.0,"loop":false},"UnownL":{"frames":[[62,1.0],[62,1.0],[62,1.0],[62,1.0],[62,1.0],[62,1.0],[13,1.0],[13,1.0],[13,1.0]],"fps":24.0,"loop":true},"UnownL Act":{"frames":[[31,1.0],[95,1.0],[95,1.0],[115,1.0],[115,1.0],[115,1.0],[71,1.0],[71,1.0]],"fps":24.0,"loop":false},"UnownM":{"frames":[[134,1.0],[134,1.0],[134,1.0],[134,1.0],[134,1.0],[134,1.0],[134,1.0],[134,1.0],[134,1.0]],"fps":24.0,"loop":true},"UnownM Act":{"frames":[[145,1.0],[61,1.0],[61,1.0],[106,1.0],[106,1.0],[106,1.0],[106,1.0],[106,1.0]],"fps":24.0,"loop":false},"UnownN":{"frames":[[87,1.0],[87,1.0],[87,1.0],[87,1.0],[87,1.0],[87,1.0],[87,1.0],[87,1.0],[87,1.0]],"fps":24.0,"loop":true},"UnownN Act":{"frames":[[76,1.0],[137,1.0],[137,1.0],[21,1.0],[21,1.0],[21,1.0],[25,1.0],[25,1.0]],"fps":24.0,"loop":false},"UnownNone":{"frames":[[19,1.0],[19,1.0],[19,1.0],[67,1.0],[67,1.0],[67,1.0],[42,1.0],[42,1.0],[42,1.0]],"fps":24.0,"loop":true},"UnownO":{"frames":[[82,1.0],[82,1.0],[82,1.0],[82,1.0],[82,1.0],[82,1.0],[59,1.0],[59,1.0],[59,1.0]],"fps":24.0,"loop":true},"UnownO Act":{"frames":[[110,1.0],[90,1.0],[90,1.0],[83,1.0],[83,1.0],[83,1.0],[109,1.0],[109,1.0]],"fps":24.0,"loop":false},"UnownP":{"frames":[[43,1.0],[43,1.0],[43,1.0],[43,1.0],[43,1.0],[43,1.0],[41,1.0],[41,1.0],[41,1.0]],"fps":24.0,"loop":true},"UnownP Act":{"frames":[[92,1.0],[35,1.0],[35,1.0],[132,1.0],[132,1.0],[132,1.0],[15,1.0],[15,1.0]],"fps":24.0,"loop":false},"UnownQ":{"frames":[[52,1.0],[52,1.0],[52,1.0],[52,1.0],[52,1.0],[52,1.0],[52,1.0],[52,1.0],[52,1.0]],"fps":24.0,"loop":true},"UnownQ Act":{"frames":[[57,1.0],[30,1.0],[30,1.0],[120,1.0],[120,1.0],[120,1.0],[46,1.0],[46,1.0]],"fps":24.0,"loop":false},"UnownR":{"frames":[[11,1.0],[11,1.0],[11,1.0],[11,1.0],[11,1.0],[11,1.0],[11,1.0],[11,1.0],[11,1.0]],"fps":24.0,"loop":true},"UnownR Act":{"frames":[[14,1.0],[37,1.0],[37,1.0],[50,1.0],[50,1.0],[2,1.0],[119,1.0],[119,1.0]],"fps":24.0,"loop":false},"UnownS":{"frames":[[99,1.0],[99,1.0],[99,1.0],[99,1.0],[99,1.0],[99,1.0],[99,1.0],[99,1.0],[99,1.0]],"fps":24.0,"loop":true},"UnownS Act":{"frames":[[111,1.0],[64,1.0],[64,1.0],[124,1.0],[124,1.0],[124,1.0],[124,1.0],[124,1.0]],"fps":24.0,"loop":false},"UnownT":{"frames":[[121,1.0],[121,1.0],[121,1.0],[69,1.0],[69,1.0],[69,1.0],[125,1.0],[125,1.0],[125,1.0]],"fps":24.0,"loop":true},"UnownT Act":{"frames":[[77,1.0],[17,1.0],[17,1.0],[147,1.0],[147,1.0],[147,1.0],[48,1.0],[48,1.0]],"fps":24.0,"loop":false},"UnownU":{"frames":[[144,1.0],[144,1.0],[144,1.0],[126,1.0],[126,1.0],[126,1.0],[88,1.0],[88,1.0],[88,1.0]],"fps":24.0,"loop":true},"UnownU Act":{"frames":[[54,1.0],[55,1.0],[55,1.0],[28,1.0],[28,1.0],[28,1.0],[136,1.0],[136,1.0]],"fps":24.0,"loop":false},"UnownV":{"frames":[[100,1.0],[100,1.0],[100,1.0],[102,1.0],[102,1.0],[102,1.0],[0,1.0],[0,1.0],[0,1.0]],"fps":24.0,"loop":true},"UnownV Act":{"frames":[[105,1.0],[81,1.0],[81,1.0],[68,1.0],[68,1.0],[68,1.0],[68,1.0],[68,1.0]],"fps":24.0,"loop":false},"UnownW":{"frames":[[24,1.0],[24,1.0],[24,1.0],[24,1.0],[24,1.0],[24,1.0],[24,1.0],[24,1.0],[24,1.0]],"fps":24.0,"loop":true},"UnownW Act":{"frames":[[9,1.0],[91,1.0],[91,1.0],[29,1.0],[29,1.0],[29,1.0],[29,1.0],[29,1.0]],"fps":24.0,"loop":false},"UnownX":{"frames":[[26,1.0],[26,1.0],[26,1.0],[3,1.0],[3,1.0],[3,1.0],[3,1.0],[3,1.0],[3,1.0]],"fps":24.0,"loop":true},"UnownX Act":{"frames":[[74,1.0],[122,1.0],[122,1.0],[22,1.0],[22,1.0],[22,1.0],[22,1.0],[22,1.0]],"fps":24.0,"loop":false},"UnownY":{"frames":[[130,1.0],[130,1.0],[130,1.0],[130,1.0],[130,1.0],[130,1.0],[53,1.0],[53,1.0],[53,1.0]],"fps":24.0,"loop":true},"UnownY Act":{"frames":[[56,1.0],[129,1.0],[129,1.0],[39,1.0],[39,1.0],[39,1.0],[123,1.0],[123,1.0]],"fps":24.0,"loop":false},"UnownZ":{"frames":[[40,1.0],[40,1.0],[40,1.0],[40,1.0],[40,1.0],[40,1.0],[40,1.0],[40,1.0],[40,1.0]],"fps":24.0,"loop":true},"UnownZ Act":{"frames":[[96,1.0],[6,1.0],[6,1.0],[27,1.0],[27,1.0],[27,1.0],[66,1.0],[66,1.0]],"fps":24.0,"loop":false}}};
const MONO_UNOWN_PLAYBACK={"UnownA":[0.375,true,[[0.0,0]]],"UnownA Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownB":[0.375,true,[[0.0,0],[0.125,3],[0.25,6]]],"UnownB Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownC":[0.375,true,[[0.0,0]]],"UnownC Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownD":[0.375,true,[[0.0,0],[0.25,6]]],"UnownD Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownE":[0.375,true,[[0.0,0]]],"UnownE Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownF":[0.375,true,[[0.0,0],[0.25,6]]],"UnownF Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.2916667,7]]],"UnownG":[0.375,true,[[0.0,0],[0.125,3],[0.25,6]]],"UnownG Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownH":[0.375,true,[[0.0,0],[0.125,3],[0.25,6]]],"UnownH Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownI":[0.375,true,[[0.0,0]]],"UnownI Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownJ":[0.375,true,[[0.0,0],[0.25,6]]],"UnownJ Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownK":[0.375,true,[[0.0,0]]],"UnownK Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownL":[0.375,true,[[0.0,0],[0.25,6]]],"UnownL Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownM":[0.375,true,[[0.0,0]]],"UnownM Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3]]],"UnownN":[0.375,true,[[0.0,0]]],"UnownN Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownNone":[0.375,true,[[0.0,0],[0.125,3],[0.25,6]]],"UnownO":[0.375,true,[[0.0,0],[0.25,6]]],"UnownO Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownP":[0.375,true,[[0.0,0],[0.25,6]]],"UnownP Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownQ":[0.375,true,[[0.0,0]]],"UnownQ Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownR":[0.375,true,[[0.0,0]]],"UnownR Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.20833334,5],[0.25,6]]],"UnownS":[0.375,true,[[0.0,0]]],"UnownS Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3]]],"UnownT":[0.375,true,[[0.0,0],[0.125,3],[0.25,6]]],"UnownT Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownU":[0.375,true,[[0.0,0],[0.125,3],[0.25,6]]],"UnownU Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownV":[0.375,true,[[0.0,0],[0.125,3],[0.25,6]]],"UnownV Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3]]],"UnownW":[0.375,true,[[0.0,0]]],"UnownW Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3]]],"UnownX":[0.375,true,[[0.0,0],[0.125,3]]],"UnownX Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3]]],"UnownY":[0.375,true,[[0.0,0],[0.25,6]]],"UnownY Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]],"UnownZ":[0.375,true,[[0.0,0]]],"UnownZ Act":[0.33333334,false,[[0.0,0],[0.041666668,1],[0.125,3],[0.25,6]]]};
const MONO_SOUNDS={"tick":"mods/VsGabs/Images/monochrome/unown/sfx_celebi_pulse1.wav","danger":"mods/VsGabs/Images/monochrome/unown/sfx_celeby_pulse2.wav","fail":"mods/VsGabs/Images/monochrome/unown/sfx_celebi_kill.wav"};
const motionZero=[0,0],motionOne=[1,1],motionWhite=[1,1,1,1];
const sample=(track,t,def,out)=>{
   if(!track||t<track.times[0])return def;
   let i=track.times.length-1;while(i>0&&t<track.times[i])i--;
   const a=track.values[i];if(track.interp===0||track.update===1||i===track.times.length-1||typeof a==="boolean")return a;
   const b=track.values[i+1];let f=Math.max(0,Math.min(1,(t-track.times[i])/(track.times[i+1]-track.times[i]))),q=track.transitions[i]??1;
   if(q===0)f=0;else if(q>0&&q<1)f=1-Math.pow(1-f,1/q);else if(q>=1)f=Math.pow(f,q);else f=f<.5?.5*Math.pow(f*2,-q):.5+.5*(1-Math.pow(2*(1-f),-q));
   if(Array.isArray(a)){out.length=a.length;for(let k=0;k<a.length;k++)out[k]=a[k]+(b[k]-a[k])*f;return out;}return a+(b-a)*f;
  };
runtimeScene._monoTypingTickCached=function(){
/* Monochrome animated Unown challenge, with visible incremental Botplay typing. */
const scene=runtimeScene, game=scene.getGame(), gv=game.getVariables(), sv=scene.getVariables();
if(gv.get("SongName").getAsString().toLowerCase()!=="monochrome")return;
const t=gv.get("Timer1").getAsNumber()+1,paused=gv.get("Pause").getAsBoolean(),auto=gv.get("Modifiers").getChild(2).getAsString()==="Botplay";
let ui=scene._monoTyping;
if(!ui){
 const root=new PIXI.Container();root.visible=false;root.zIndex=1000000;
 const layer=scene.getLayer("ui").getRenderer().getRendererObject();layer.addChild(root);
 const row=new PIXI.Container();row.position.set(960,540);root.addChild(row);
 const glowCanvas=document.createElement("canvas");glowCanvas.width=glowCanvas.height=128;const gx=glowCanvas.getContext("2d"),grad=gx.createRadialGradient(64,64,0,64,64,64);
 grad.addColorStop(0,"rgba(255,0,0,.8)");grad.addColorStop(.2,"rgba(255,0,0,.55)");grad.addColorStop(.55,"rgba(200,0,0,.18)");grad.addColorStop(1,"rgba(120,0,0,0)");gx.fillStyle=grad;gx.fillRect(0,0,128,128);
 const glowTexture=PIXI.Texture.from(glowCanvas),glows=new PIXI.Container();row.addChild(glows);row._monoGlowTexture=glowTexture;row._monoGlows=glows;
 const state=new MonoTypingState(MONO_CONFIG,Math.random,w=>gdjs.evtTools.storage.elementExistsInJSONFile("VsGabs_Monochrome","Seen/"+w),w=>gdjs.evtTools.storage.writeNumberInJSONFile("VsGabs_Monochrome","Seen/"+w,1));
 const textures=[],regions=[],letters=[],pending=[],sounds={};
 const res=game.getGameData().resources.resources,find=n=>res.find(x=>String(x.name).replace(/\\/g,"/").toLowerCase()===n.toLowerCase());
 ui=scene._monoTyping={root,row,state,textures,regions,letters,pending,sounds,ready:false,dead:false,lastFailure:-1,revision:-1,lastSecond:null,lastWord:null};
 ui.destroy=()=>{if(ui.dead)return;ui.dead=true;root.destroy({children:true,texture:false,baseTexture:false});glowTexture.destroy(true);for(const tex of regions)if(tex)tex.destroy(false);for(const s of Object.values(sounds))s.unload();scene._monoTyping=null;scene._monoTypingTickCached=null;};
 const im=game.getImageManager();
 const glowResource=find("mods/VsGabs/Images/monochrome/cinematics/source_effects/eye_glow.png");
 if(glowResource)im.loadResource(glowResource.name).then(()=>{if(!ui.dead)row._monoGlowTexture=im.getPIXITexture(glowResource.name);}).catch(()=>{});

 Promise.all(MONO_UNOWN.textures.map(async n=>{const r=find(n);if(!r)throw Error("Missing Unown atlas "+n);await im.loadResource(r.name);return im.getPIXITexture(r.name);})).then(ts=>{
  if(ui.dead)return;textures.push(...ts);
  for(const r of MONO_UNOWN.regions)regions.push(new PIXI.Texture(textures[r[0]].baseTexture,new PIXI.Rectangle(r[1],r[2],r[3],r[4])));
  ui.ready=true;
 }).catch(e=>console.error("Unown bank",e));
 if(typeof Howl!=="undefined")for(const [k,n] of Object.entries(MONO_SOUNDS)){const r=find(n);if(r)sounds[k]=new Howl({src:[r.file||r.name],volume:.45,preload:true});}
 const touch=typeof navigator!=="undefined"&&(/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent||"")||navigator.maxTouchPoints>0);
 const input=touch?document.createElement("input"):null;
 ui.nativeInput=input;ui.imeActive=false;
 const androidIme=touch;
 ui.androidIme=androidIme;ui.imeBlockUntil=0;
 const acceptIme=()=>!ui.dead&&ui.imeActive&&state.status==="active"&&!gv.get("Pause").getAsBoolean()&&gv.get("Modifiers").getChild(2).getAsString()!=="Botplay";
 let imeSeen="",imeBase="",imeComposing=false;
 const resetIme=()=>{imeSeen="";imeBase="";imeComposing=false;if(input)input.value="";};
 const feedIme=val=>{
  val=String(val||"");
  if(!acceptIme()){imeSeen=val;return;}
  // IME composition is a cumulative preview. Consume only newly appended characters.
  let i=0;while(i<imeSeen.length&&i<val.length&&imeSeen[i]===val[i])i++;
  if(i===imeSeen.length||val.length>imeSeen.length){
   const added=val.slice(Math.max(i,imeSeen.length));
   for(const ch of added.toLowerCase())if(/[a-z]/.test(ch))pending.push(ch);
  }
  imeSeen=val;
 };
 ui.resetIme=resetIme;
 if(input){
  input.type="text";input.inputMode="text";input.autocomplete="off";input.autocapitalize="none";input.spellcheck=false;input.setAttribute("autocorrect","off");input.setAttribute("enterkeyhint","done");input.setAttribute("aria-label","Unown");
  Object.assign(input.style,{position:"fixed",left:"1px",top:"1px",width:"1px",height:"1px",opacity:"0",padding:"0",border:"0",fontSize:"16px",pointerEvents:"none",zIndex:"-1"});document.body.appendChild(input);
  const flush=()=>{const val=input.value;input.value="";if(ui.dead||!ui.imeActive||state.status!=="active"||gv.get("Pause").getAsBoolean())return;for(const ch of val.toLowerCase())if(/[a-z]/.test(ch))pending.push(ch);};
  if(androidIme){
   input.addEventListener("compositionstart",()=>{imeComposing=true;imeBase=input.value.slice(0,input.selectionStart??input.value.length);});
   input.addEventListener("compositionupdate",e=>{if(imeComposing&&typeof e.data==="string")feedIme(imeBase+e.data);});
   input.addEventListener("input",()=>feedIme(input.value));
   input.addEventListener("compositionend",e=>{if(imeComposing&&typeof e.data==="string")feedIme(imeBase+e.data);imeComposing=false;});
  }else{input.addEventListener("input",e=>{if(!e.isComposing)flush();});input.addEventListener("compositionend",flush);}
 }
 ui.nativeKeyboard=show=>{if(typeof window.cordova?.exec!=="function"||!/Android/i.test(navigator.userAgent||""))return;window.cordova.exec(()=>{},()=>{},"GabsUnownKeyboard",show?"show":"hide",[]);};
 ui.focusIme=gesture=>{if(!input)return;if(gesture&&!androidIme&&document.activeElement===input)input.blur();try{input.focus({preventScroll:true});}catch(_){input.focus();}ui.nativeKeyboard(true);};
 ui.setIme=active=>{if(!input||active===ui.imeActive)return;ui.imeActive=active;if(androidIme){resetIme();game.getInputManager().clearAllPressedKeys();if(active)ui.imeBlockUntil=Infinity;else ui.imeBlockUntil=performance.now()+900;}else input.value="";if(active)ui.focusIme(false);else{input.blur();ui.nativeKeyboard(false);}};
 ui.onPointer=e=>{if(!input||!ui.imeActive||ui.dead||state.status!=="active")return;if(!androidIme||document.activeElement!==input)ui.focusIme(true);};
 window.addEventListener("pointerdown",ui.onPointer,true);
 // Capture before document/game key handlers, but preserve the browser's default IME insertion.
 ui.androidKeyBlocked=()=>androidIme&&(ui.imeActive||performance.now()<ui.imeBlockUntil);
 ui.onKeyUp=e=>{if(ui.androidKeyBlocked())e.stopImmediatePropagation();};
 window.addEventListener("keyup",ui.onKeyUp,true);
 ui.onKeyDown=e=>{
  if(ui.androidKeyBlocked()){
   e.stopImmediatePropagation();
   if(!ui.imeActive||!acceptIme())return;
   // Physical keys directed at the DOM input are delivered by input/composition events.
   if(e.target!==input&&document.activeElement!==input&&!e.repeat&&!e.isComposing&&/^[a-z]$/i.test(e.key||""))pending.push(e.key.toLowerCase());
   return;
  }
  if(ui.dead||e.target===ui.nativeInput||e.repeat||state.status!=="active"||gv.get("Pause").getAsBoolean()||gv.get("Modifiers").getChild(2).getAsString()==="Botplay")return;
  const ch=String(e.key||"").toLowerCase();if(ch&&ch!=="escape")pending.push(ch);
 };
 window.addEventListener("keydown",ui.onKeyDown,true);

 const destroy=ui.destroy;ui.destroy=()=>{window.removeEventListener("pointerdown",ui.onPointer,true);window.removeEventListener("keydown",ui.onKeyDown,true);window.removeEventListener("keyup",ui.onKeyUp,true);ui.setIme(false);ui.nativeInput?.remove();destroy();};
}
if(scene._monoPrepareOnly)return;
 ui.root.position.x=gv.get("MobileLayout").getAsBoolean()?game.getGameResolutionWidth()/2-960:0; // Preserve centered design-space typing UI independently of native receptor camera.
const s=ui.state;
if(paused){ui.setIme(false);ui.root.visible=false;ui.pending.length=0;return;}
s.tick(t,auto);
if(s.status==="active"&&!auto){
 // Actual keydown events are buffered in their original order; never lose short key taps.
 for(const ch of ui.pending)s.input(ch,t);
}
ui.pending.length=0;
const c=s.current;ui.root.visible=!!c;
 const cam=scene.getLayer(""),fit=Math.min(game.getGameResolutionWidth()/1920,game.getGameResolutionHeight()/1080),z=cam.getCameraZoom()/fit;
 ui.row.position.set(960+(960-cam.getCameraX())*z,540+(540-cam.getCameraY())*z);ui.row.scale.set(z);
if(s.failures!==ui.lastFailure){ui.lastFailure=s.failures;sv.get("MonoTypingFailures").setNumber(s.failures);}
if(!c){ui.setIme(false);return;}
const touch=typeof navigator!=="undefined"&&(/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent||"")||navigator.maxTouchPoints>0);
ui.setIme(touch&&s.status==="active"&&!auto);
const preview=s.status==="preview",success=s.status==="success",fail=s.status==="fail";
if(ui.lastWord!==c){ui.lastWord=c;ui.lastSecond=null;ui.revision=-1;}
const remaining=Math.max(0,c.deadline-t),second=Math.floor(remaining-.5);
if(s.status==="active"&&ui.lastSecond!==second){
 if(ui.lastSecond!==null)ui.sounds[second<0?"fail":second<3?"danger":"tick"]?.play();
 ui.lastSecond=second;
}
if(fail&&ui.revision!==s.revision)ui.sounds.fail?.play();
if(ui.ready){
 while(ui.letters.length<c.word.length){const sp=new PIXI.Sprite(PIXI.Texture.EMPTY),g=new PIXI.Sprite(ui.row._monoGlowTexture);g.anchor.set(.5);g.blendMode=PIXI.BLEND_MODES.ADD;const letterRoot=new PIXI.Container();letterRoot.addChild(g,sp);sp._monoRoot=letterRoot;sp._monoGlow=g;ui.row.addChild(letterRoot);ui.letters.push(sp);}
 const scale=Math.min(1,10/Math.max(1,c.word.length-1)),spacing=160*scale;
  const scratch=ui.motionScratch??={xy:[],sc:[],col:[],gl:[]};
 for(let i=0;i<ui.letters.length;i++){
  const sp=ui.letters[i],ch=c.word[i];sp.visible=!!ch&&ch!==" ";sp._monoGlow.visible=sp.visible;if(!sp.visible)continue;
  const layout=c.letterLayout[i],initialAge=t-c.start-layout.enter,done=c.typedAt[i]!==undefined;
  const key=preview?"UnownNone":"Unown"+ch.toUpperCase();
  let name=preview?key:key+" Act";
  let age=Math.max(0,preview?initialAge:t-c.prompt);
  let track=MONO_UNOWN_PLAYBACK[name]||MONO_UNOWN_PLAYBACK.UnownNone;
  if(!preview&&age>=track[0]-1e-7){age=Math.max(0,age-track[0]);name=key;track=MONO_UNOWN_PLAYBACK[name]||track;}
  if(track[1])age=age%track[0];
  const seq=MONO_UNOWN.animations[name]||MONO_UNOWN.animations.UnownNone;
  let j=0;for(const [at,fr] of track[2]){if(at>age+1e-6)break;j=fr;}
  const ri=seq.frames[j][0],r=MONO_UNOWN.regions[ri];sp.texture=ui.regions[ri];
  const base=layout.scale*scale,highlight=i===c.index&&!preview&&!fail;
  if(highlight&&ui.row.children.at(-1)!==sp._monoRoot)ui.row.setChildIndex(sp._monoRoot,ui.row.children.length-1);
  const entered=t-c.start-layout.enter,finished=success||fail,exitAt=(c.completedAt??Infinity)+.5+layout.exit;
  let mode="idle",local=0;
  if(t>=exitAt){mode="exit";local=t-exitAt;}
  else if(finished||done){mode="success";local=t-(c.typedAt[i]??c.completedAt??t);}
  else if(highlight&&t-c.wrongAt<.26667){mode="failure";local=t-c.wrongAt;}
  else if(highlight){mode="active";let previous=i-1;while(previous>=0&&c.word[previous]===" ")previous--;local=Math.max(0,t-(c.typedAt[previous]??c.prompt));}
  else if(entered<.5){mode="enter";local=entered;}
  if(entered<0){sp.visible=sp._monoGlow.visible=false;continue;}
  const a=MONO_UNOWN_MOTION[mode],xy=sample(a["Sprite:position"],local,motionZero,scratch.xy),sc=sample(a["Sprite:scale"],local,motionOne,scratch.sc),col=sample(a["Sprite:modulate"],local,motionWhite,scratch.col),rot=sample(a["Sprite:rotation"],local,0),gl=sample(a["Glow:modulate"],local,motionWhite,scratch.gl);
  const bx=(i-(c.word.length-1)/2)*spacing+layout.x*scale,by=layout.y;
  const sx=base*sc[0],sy=base*sc[1],cs=Math.cos(rot),sn=Math.sin(rot);
  sp.scale.set(sx,sy);sp.rotation=rot;sp.position.set(bx+xy[0]*base+r[5]*sx*cs-r[6]*sy*sn,by+xy[1]*base+r[5]*sx*sn+r[6]*sy*cs);
  sp.visible=sample(a["Sprite:visible"],local,true)&&!(mode==="exit"&&local>=.66667);sp.alpha=col[3];sp.tint=(Math.round(col[0]*255)<<16)|(Math.round(col[1]*255)<<8)|Math.round(col[2]*255);
  const g=sp._monoGlow;g.texture=ui.row._monoGlowTexture;g.position.set(bx-1.5*base,by-25*base);g.scale.set(5.985*base,8.351*base);g.alpha=gl[3];g.visible=sp.visible&&gl[3]>.001;

 }
}
// Mobile IME: move the original animated letter row above the keyboard without changing its per-letter animation.
if(touch&&ui.ready){
 const vv=window.visualViewport,view=game.getRenderer().getPIXIRenderer().view,rect=view.getBoundingClientRect(),H=game.getGameResolutionHeight();
 let target=0,shrink=1;
 if(ui.imeActive&&rect.height>0){
  const top=vv?Math.max(0,(vv.offsetTop-rect.top)*H/rect.height):0;
  const measured=vv?Math.min(H,(vv.offsetTop+vv.height-rect.top)*H/rect.height):H;
  // Native keyboard can appear before visualViewport reports its new height.
  const bottom=measured<H-4?measured:H*.46;
  const b=ui.row.getLocalBounds(),z=ui.row.scale.y,available=Math.max(64,bottom-top-32);
  shrink=Math.min(1,available/Math.max(1,b.height*z));
  const desired=top+(bottom-top)*.50-(b.y+b.height/2)*z*shrink;
  target=Math.min(0,desired-ui.row.y);
 }
 const now=performance.now(),previous=ui.imeMoveTime??now,dt=Math.min(100,Math.max(0,now-previous));
 ui.imeMoveTime=now;
 const a=1-Math.exp(-dt/32);
 ui.imeShift=(ui.imeShift??0)+(target-(ui.imeShift??0))*a;
 ui.imeScale=(ui.imeScale??1)+(shrink-(ui.imeScale??1))*a;
 if(Math.abs(ui.imeShift-target)<.15)ui.imeShift=target;
 if(Math.abs(ui.imeScale-shrink)<.001)ui.imeScale=shrink;
 ui.row.y+=ui.imeShift;ui.row.scale.set(ui.row.scale.x*ui.imeScale,ui.row.scale.y*ui.imeScale);
}
ui.revision=s.revision;
};
return runtimeScene._monoTypingTickCached();
};
gdjs.evtsExt__FNF__MonochromeTypingTick.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__FNF__MonochromeTypingTick.userFunc0x5742750(runtimeScene, eventsFunctionContext);

}


};

gdjs.evtsExt__FNF__MonochromeTypingTick.func = function(runtimeScene, Scene, parentEventsFunctionContext) {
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
if (argName === "Scene") return Scene;
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};


gdjs.evtsExt__FNF__MonochromeTypingTick.eventsList0(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__FNF__MonochromeTypingTick.registeredGdjsCallbacks = [];