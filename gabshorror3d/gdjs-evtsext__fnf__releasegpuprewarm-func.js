
if (typeof gdjs.evtsExt__FNF__ReleaseGPUPrewarm !== "undefined") {
  gdjs.evtsExt__FNF__ReleaseGPUPrewarm.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__FNF__ReleaseGPUPrewarm = {};
gdjs.evtsExt__FNF__ReleaseGPUPrewarm.idToCallbackMap = new Map();


gdjs.evtsExt__FNF__ReleaseGPUPrewarm.userFunc0x49b1070 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
const game = runtimeScene.getGame();
if(runtimeScene.getName()==="Vs Gabs - Freeplay"){
 const free="Vs Gabs - Freeplay",play="Vs Gabs - Gameplay",loader=game.getResourceLoader?.();
 const audit=game._fnfTransitionAudit||(game._fnfTransitionAudit={menuRetained:0,menuReleased:0,menuRejected:0,timelineReleased:0,timelineBytes:0,timelineErrors:0});
 if(loader&&!loader._fnfMenuRetention&&loader.sceneResourceLoadingQueue&&loader.objectResourceLoadingQueues&&typeof loader.unloadSceneResources==="function"){
  const original=loader.unloadSceneResources;
  let held=false;
  loader.unloadSceneResources=function(request){
   const from=request?.unloadedSceneName,to=request?.newSceneName;
   const queue=this.sceneResourceLoadingQueue,entry=queue.loadingStates.get(free);

   if(from===free&&to===play){
    const oq=this.objectResourceLoadingQueues.get(free);
    const activeObjects=oq&&(oq.loadingTaskQueue.length||oq.currentLoadingTaskIdentifier||[...oq.loadingStates.values()].some(x=>x.status!=="not-loaded"));
    const smallStatic=entry?.resourceNames?.length>0&&entry.resourceNames.length<=16&&entry.resourceNames.every(n=>["image","audio","font","json"].includes(this.getResource(n)?.kind));
    if(entry?.status==="ready"&&!activeObjects&&smallStatic){held=true;audit.menuRetained++;return;}
    audit.menuRejected++;
   }
   const result=original.call(this,request);
   if(from===free||to===free){held=false;}
   else if(held&&from===play&&to!==play){
    held=false;original.call(this,{unloadedSceneName:free,newSceneName:to});audit.menuReleased++;
   }
   return result;
  };
  loader._fnfMenuRetention=true;
 }

}

const saved = game._fnfCompletedGPUPrewarm;
if (saved) {
    game._fnfCompletedGPUPrewarm = null;
    for (const entry of Object.values(saved.optimized)) {
        const texture = entry && entry.texture;
        if (texture && !texture.destroyed) texture.destroy(true);
    }
}
};
gdjs.evtsExt__FNF__ReleaseGPUPrewarm.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__FNF__ReleaseGPUPrewarm.userFunc0x49b1070(runtimeScene, eventsFunctionContext);

}


};

gdjs.evtsExt__FNF__ReleaseGPUPrewarm.func = function(runtimeScene, parentEventsFunctionContext) {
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


gdjs.evtsExt__FNF__ReleaseGPUPrewarm.eventsList0(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__FNF__ReleaseGPUPrewarm.registeredGdjsCallbacks = [];