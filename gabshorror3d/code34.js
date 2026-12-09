gdjs.iceage2Code = {};
gdjs.iceage2Code.localVariables = [];
gdjs.iceage2Code.idToCallbackMap = new Map();
gdjs.iceage2Code.forEachIndex2 = 0;

gdjs.iceage2Code.forEachObjects2 = [];

gdjs.iceage2Code.forEachTemporary2 = null;

gdjs.iceage2Code.forEachTotalCount2 = 0;

gdjs.iceage2Code.GDIceGlacierObjects1= [];
gdjs.iceage2Code.GDIceGlacierObjects2= [];
gdjs.iceage2Code.GDIceGlacierObjects3= [];
gdjs.iceage2Code.GDIceGlacierObjects4= [];
gdjs.iceage2Code.GDIceIISidObjects1= [];
gdjs.iceage2Code.GDIceIISidObjects2= [];
gdjs.iceage2Code.GDIceIISidObjects3= [];
gdjs.iceage2Code.GDIceIISidObjects4= [];
gdjs.iceage2Code.GDIceDiegoObjects1= [];
gdjs.iceage2Code.GDIceDiegoObjects2= [];
gdjs.iceage2Code.GDIceDiegoObjects3= [];
gdjs.iceage2Code.GDIceDiegoObjects4= [];
gdjs.iceage2Code.GDIceJumpObjects1= [];
gdjs.iceage2Code.GDIceJumpObjects2= [];
gdjs.iceage2Code.GDIceJumpObjects3= [];
gdjs.iceage2Code.GDIceJumpObjects4= [];
gdjs.iceage2Code.GDAbrirPausaObjects1= [];
gdjs.iceage2Code.GDAbrirPausaObjects2= [];
gdjs.iceage2Code.GDAbrirPausaObjects3= [];
gdjs.iceage2Code.GDAbrirPausaObjects4= [];
gdjs.iceage2Code.GDFPSCounterObjects1= [];
gdjs.iceage2Code.GDFPSCounterObjects2= [];
gdjs.iceage2Code.GDFPSCounterObjects3= [];
gdjs.iceage2Code.GDFPSCounterObjects4= [];
gdjs.iceage2Code.GDIceIIContactShadowObjects1= [];
gdjs.iceage2Code.GDIceIIContactShadowObjects2= [];
gdjs.iceage2Code.GDIceIIContactShadowObjects3= [];
gdjs.iceage2Code.GDIceIIContactShadowObjects4= [];
gdjs.iceage2Code.GDIceIIBloodMarkObjects1= [];
gdjs.iceage2Code.GDIceIIBloodMarkObjects2= [];
gdjs.iceage2Code.GDIceIIBloodMarkObjects3= [];
gdjs.iceage2Code.GDIceIIBloodMarkObjects4= [];
gdjs.iceage2Code.GDIceIIChaserObjects1= [];
gdjs.iceage2Code.GDIceIIChaserObjects2= [];
gdjs.iceage2Code.GDIceIIChaserObjects3= [];
gdjs.iceage2Code.GDIceIIChaserObjects4= [];
gdjs.iceage2Code.GDIceIIMannyObjects1= [];
gdjs.iceage2Code.GDIceIIMannyObjects2= [];
gdjs.iceage2Code.GDIceIIMannyObjects3= [];
gdjs.iceage2Code.GDIceIIMannyObjects4= [];
gdjs.iceage2Code.GDIceIICutsceneObjects1= [];
gdjs.iceage2Code.GDIceIICutsceneObjects2= [];
gdjs.iceage2Code.GDIceIICutsceneObjects3= [];
gdjs.iceage2Code.GDIceIICutsceneObjects4= [];
gdjs.iceage2Code.GDIceIINextObjects1= [];
gdjs.iceage2Code.GDIceIINextObjects2= [];
gdjs.iceage2Code.GDIceIINextObjects3= [];
gdjs.iceage2Code.GDIceIINextObjects4= [];
gdjs.iceage2Code.GDIceIIEmptyCaveObjects1= [];
gdjs.iceage2Code.GDIceIIEmptyCaveObjects2= [];
gdjs.iceage2Code.GDIceIIEmptyCaveObjects3= [];
gdjs.iceage2Code.GDIceIIEmptyCaveObjects4= [];
gdjs.iceage2Code.GDIceIILongGlacierObjects1= [];
gdjs.iceage2Code.GDIceIILongGlacierObjects2= [];
gdjs.iceage2Code.GDIceIILongGlacierObjects3= [];
gdjs.iceage2Code.GDIceIILongGlacierObjects4= [];
gdjs.iceage2Code.GDIceIIMidGlacierObjects1= [];
gdjs.iceage2Code.GDIceIIMidGlacierObjects2= [];
gdjs.iceage2Code.GDIceIIMidGlacierObjects3= [];
gdjs.iceage2Code.GDIceIIMidGlacierObjects4= [];
gdjs.iceage2Code.GDIceIILongMannyObjects1= [];
gdjs.iceage2Code.GDIceIILongMannyObjects2= [];
gdjs.iceage2Code.GDIceIILongMannyObjects3= [];
gdjs.iceage2Code.GDIceIILongMannyObjects4= [];
gdjs.iceage2Code.GDIceIILongDiegoObjects1= [];
gdjs.iceage2Code.GDIceIILongDiegoObjects2= [];
gdjs.iceage2Code.GDIceIILongDiegoObjects3= [];
gdjs.iceage2Code.GDIceIILongDiegoObjects4= [];
gdjs.iceage2Code.GDIceIIEvilMannyObjects1= [];
gdjs.iceage2Code.GDIceIIEvilMannyObjects2= [];
gdjs.iceage2Code.GDIceIIEvilMannyObjects3= [];
gdjs.iceage2Code.GDIceIIEvilMannyObjects4= [];
gdjs.iceage2Code.GDIceIILateDialogueObjects1= [];
gdjs.iceage2Code.GDIceIILateDialogueObjects2= [];
gdjs.iceage2Code.GDIceIILateDialogueObjects3= [];
gdjs.iceage2Code.GDIceIILateDialogueObjects4= [];
gdjs.iceage2Code.GDIceIIBossPlayerObjects1= [];
gdjs.iceage2Code.GDIceIIBossPlayerObjects2= [];
gdjs.iceage2Code.GDIceIIBossPlayerObjects3= [];
gdjs.iceage2Code.GDIceIIBossPlayerObjects4= [];
gdjs.iceage2Code.GDIceIIBossEnemyObjects1= [];
gdjs.iceage2Code.GDIceIIBossEnemyObjects2= [];
gdjs.iceage2Code.GDIceIIBossEnemyObjects3= [];
gdjs.iceage2Code.GDIceIIBossEnemyObjects4= [];
gdjs.iceage2Code.GDIceIIBulletObjects1= [];
gdjs.iceage2Code.GDIceIIBulletObjects2= [];
gdjs.iceage2Code.GDIceIIBulletObjects3= [];
gdjs.iceage2Code.GDIceIIBulletObjects4= [];
gdjs.iceage2Code.GDIceIIBossHeadObjects1= [];
gdjs.iceage2Code.GDIceIIBossHeadObjects2= [];
gdjs.iceage2Code.GDIceIIBossHeadObjects3= [];
gdjs.iceage2Code.GDIceIIBossHeadObjects4= [];
gdjs.iceage2Code.GDIceIIPlayerHeadObjects1= [];
gdjs.iceage2Code.GDIceIIPlayerHeadObjects2= [];
gdjs.iceage2Code.GDIceIIPlayerHeadObjects3= [];
gdjs.iceage2Code.GDIceIIPlayerHeadObjects4= [];
gdjs.iceage2Code.GDIceIIBossLifeObjects1= [];
gdjs.iceage2Code.GDIceIIBossLifeObjects2= [];
gdjs.iceage2Code.GDIceIIBossLifeObjects3= [];
gdjs.iceage2Code.GDIceIIBossLifeObjects4= [];
gdjs.iceage2Code.GDIceIIPlayerLifeObjects1= [];
gdjs.iceage2Code.GDIceIIPlayerLifeObjects2= [];
gdjs.iceage2Code.GDIceIIPlayerLifeObjects3= [];
gdjs.iceage2Code.GDIceIIPlayerLifeObjects4= [];
gdjs.iceage2Code.GDIceIICave17Objects1= [];
gdjs.iceage2Code.GDIceIICave17Objects2= [];
gdjs.iceage2Code.GDIceIICave17Objects3= [];
gdjs.iceage2Code.GDIceIICave17Objects4= [];
gdjs.iceage2Code.GDIceIICave23Objects1= [];
gdjs.iceage2Code.GDIceIICave23Objects2= [];
gdjs.iceage2Code.GDIceIICave23Objects3= [];
gdjs.iceage2Code.GDIceIICave23Objects4= [];
gdjs.iceage2Code.GDIceIIStorySidObjects1= [];
gdjs.iceage2Code.GDIceIIStorySidObjects2= [];
gdjs.iceage2Code.GDIceIIStorySidObjects3= [];
gdjs.iceage2Code.GDIceIIStorySidObjects4= [];
gdjs.iceage2Code.GDIceIIStoryMannyObjects1= [];
gdjs.iceage2Code.GDIceIIStoryMannyObjects2= [];
gdjs.iceage2Code.GDIceIIStoryMannyObjects3= [];
gdjs.iceage2Code.GDIceIIStoryMannyObjects4= [];
gdjs.iceage2Code.GDIceIIFinalSidObjects1= [];
gdjs.iceage2Code.GDIceIIFinalSidObjects2= [];
gdjs.iceage2Code.GDIceIIFinalSidObjects3= [];
gdjs.iceage2Code.GDIceIIFinalSidObjects4= [];
gdjs.iceage2Code.GDIceIIChaseSidObjects1= [];
gdjs.iceage2Code.GDIceIIChaseSidObjects2= [];
gdjs.iceage2Code.GDIceIIChaseSidObjects3= [];
gdjs.iceage2Code.GDIceIIChaseSidObjects4= [];
gdjs.iceage2Code.GDIceIIBloodTextObjects1= [];
gdjs.iceage2Code.GDIceIIBloodTextObjects2= [];
gdjs.iceage2Code.GDIceIIBloodTextObjects3= [];
gdjs.iceage2Code.GDIceIIBloodTextObjects4= [];
gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1= [];
gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects2= [];
gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects3= [];
gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects4= [];
gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1= [];
gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects2= [];
gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects3= [];
gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects4= [];
gdjs.iceage2Code.GDIceIIPlatformStickObjects1= [];
gdjs.iceage2Code.GDIceIIPlatformStickObjects2= [];
gdjs.iceage2Code.GDIceIIPlatformStickObjects3= [];
gdjs.iceage2Code.GDIceIIPlatformStickObjects4= [];
gdjs.iceage2Code.GDIceIIMoveStickObjects1= [];
gdjs.iceage2Code.GDIceIIMoveStickObjects2= [];
gdjs.iceage2Code.GDIceIIMoveStickObjects3= [];
gdjs.iceage2Code.GDIceIIMoveStickObjects4= [];
gdjs.iceage2Code.GDIceIIFireStickObjects1= [];
gdjs.iceage2Code.GDIceIIFireStickObjects2= [];
gdjs.iceage2Code.GDIceIIFireStickObjects3= [];
gdjs.iceage2Code.GDIceIIFireStickObjects4= [];
gdjs.iceage2Code.GDStatisticsObjects1= [];
gdjs.iceage2Code.GDStatisticsObjects2= [];
gdjs.iceage2Code.GDStatisticsObjects3= [];
gdjs.iceage2Code.GDStatisticsObjects4= [];
gdjs.iceage2Code.GDComboNumbersObjects1= [];
gdjs.iceage2Code.GDComboNumbersObjects2= [];
gdjs.iceage2Code.GDComboNumbersObjects3= [];
gdjs.iceage2Code.GDComboNumbersObjects4= [];
gdjs.iceage2Code.GDNotesSplashObjects1= [];
gdjs.iceage2Code.GDNotesSplashObjects2= [];
gdjs.iceage2Code.GDNotesSplashObjects3= [];
gdjs.iceage2Code.GDNotesSplashObjects4= [];
gdjs.iceage2Code.GDfpsObjects1= [];
gdjs.iceage2Code.GDfpsObjects2= [];
gdjs.iceage2Code.GDfpsObjects3= [];
gdjs.iceage2Code.GDfpsObjects4= [];
gdjs.iceage2Code.GDEngineTextObjects1= [];
gdjs.iceage2Code.GDEngineTextObjects2= [];
gdjs.iceage2Code.GDEngineTextObjects3= [];
gdjs.iceage2Code.GDEngineTextObjects4= [];
gdjs.iceage2Code.GDLongUpscrollBFObjects1= [];
gdjs.iceage2Code.GDLongUpscrollBFObjects2= [];
gdjs.iceage2Code.GDLongUpscrollBFObjects3= [];
gdjs.iceage2Code.GDLongUpscrollBFObjects4= [];
gdjs.iceage2Code.GDLongUpscrollOPPObjects1= [];
gdjs.iceage2Code.GDLongUpscrollOPPObjects2= [];
gdjs.iceage2Code.GDLongUpscrollOPPObjects3= [];
gdjs.iceage2Code.GDLongUpscrollOPPObjects4= [];
gdjs.iceage2Code.GDHitboxLeftObjects1= [];
gdjs.iceage2Code.GDHitboxLeftObjects2= [];
gdjs.iceage2Code.GDHitboxLeftObjects3= [];
gdjs.iceage2Code.GDHitboxLeftObjects4= [];
gdjs.iceage2Code.GDHitboxDownObjects1= [];
gdjs.iceage2Code.GDHitboxDownObjects2= [];
gdjs.iceage2Code.GDHitboxDownObjects3= [];
gdjs.iceage2Code.GDHitboxDownObjects4= [];
gdjs.iceage2Code.GDHitboxUpObjects1= [];
gdjs.iceage2Code.GDHitboxUpObjects2= [];
gdjs.iceage2Code.GDHitboxUpObjects3= [];
gdjs.iceage2Code.GDHitboxUpObjects4= [];
gdjs.iceage2Code.GDhitrightObjects1= [];
gdjs.iceage2Code.GDhitrightObjects2= [];
gdjs.iceage2Code.GDhitrightObjects3= [];
gdjs.iceage2Code.GDhitrightObjects4= [];
gdjs.iceage2Code.GDBFIconObjects1= [];
gdjs.iceage2Code.GDBFIconObjects2= [];
gdjs.iceage2Code.GDBFIconObjects3= [];
gdjs.iceage2Code.GDBFIconObjects4= [];
gdjs.iceage2Code.GDPauseButtonObjects1= [];
gdjs.iceage2Code.GDPauseButtonObjects2= [];
gdjs.iceage2Code.GDPauseButtonObjects3= [];
gdjs.iceage2Code.GDPauseButtonObjects4= [];
gdjs.iceage2Code.GDPauseButton2Objects1= [];
gdjs.iceage2Code.GDPauseButton2Objects2= [];
gdjs.iceage2Code.GDPauseButton2Objects3= [];
gdjs.iceage2Code.GDPauseButton2Objects4= [];
gdjs.iceage2Code.GDBlackScreenObjects1= [];
gdjs.iceage2Code.GDBlackScreenObjects2= [];
gdjs.iceage2Code.GDBlackScreenObjects3= [];
gdjs.iceage2Code.GDBlackScreenObjects4= [];
gdjs.iceage2Code.GDPauseTextObjects1= [];
gdjs.iceage2Code.GDPauseTextObjects2= [];
gdjs.iceage2Code.GDPauseTextObjects3= [];
gdjs.iceage2Code.GDPauseTextObjects4= [];
gdjs.iceage2Code.GDExitTextObjects1= [];
gdjs.iceage2Code.GDExitTextObjects2= [];
gdjs.iceage2Code.GDExitTextObjects3= [];
gdjs.iceage2Code.GDExitTextObjects4= [];
gdjs.iceage2Code.GDRestartTextObjects1= [];
gdjs.iceage2Code.GDRestartTextObjects2= [];
gdjs.iceage2Code.GDRestartTextObjects3= [];
gdjs.iceage2Code.GDRestartTextObjects4= [];
gdjs.iceage2Code.GDmisses_9595challenge_9595textObjects1= [];
gdjs.iceage2Code.GDmisses_9595challenge_9595textObjects2= [];
gdjs.iceage2Code.GDmisses_9595challenge_9595textObjects3= [];
gdjs.iceage2Code.GDmisses_9595challenge_9595textObjects4= [];
gdjs.iceage2Code.GDBfUpNoteObjects1= [];
gdjs.iceage2Code.GDBfUpNoteObjects2= [];
gdjs.iceage2Code.GDBfUpNoteObjects3= [];
gdjs.iceage2Code.GDBfUpNoteObjects4= [];
gdjs.iceage2Code.GDBfDownNoteObjects1= [];
gdjs.iceage2Code.GDBfDownNoteObjects2= [];
gdjs.iceage2Code.GDBfDownNoteObjects3= [];
gdjs.iceage2Code.GDBfDownNoteObjects4= [];
gdjs.iceage2Code.GDBfLeftNoteObjects1= [];
gdjs.iceage2Code.GDBfLeftNoteObjects2= [];
gdjs.iceage2Code.GDBfLeftNoteObjects3= [];
gdjs.iceage2Code.GDBfLeftNoteObjects4= [];
gdjs.iceage2Code.GDBfRightNoteObjects1= [];
gdjs.iceage2Code.GDBfRightNoteObjects2= [];
gdjs.iceage2Code.GDBfRightNoteObjects3= [];
gdjs.iceage2Code.GDBfRightNoteObjects4= [];
gdjs.iceage2Code.GDOppIconObjects1= [];
gdjs.iceage2Code.GDOppIconObjects2= [];
gdjs.iceage2Code.GDOppIconObjects3= [];
gdjs.iceage2Code.GDOppIconObjects4= [];
gdjs.iceage2Code.GDtimerBarObjects1= [];
gdjs.iceage2Code.GDtimerBarObjects2= [];
gdjs.iceage2Code.GDtimerBarObjects3= [];
gdjs.iceage2Code.GDtimerBarObjects4= [];
gdjs.iceage2Code.GDtimeObjects1= [];
gdjs.iceage2Code.GDtimeObjects2= [];
gdjs.iceage2Code.GDtimeObjects3= [];
gdjs.iceage2Code.GDtimeObjects4= [];
gdjs.iceage2Code.GDtimerBar2Objects1= [];
gdjs.iceage2Code.GDtimerBar2Objects2= [];
gdjs.iceage2Code.GDtimerBar2Objects3= [];
gdjs.iceage2Code.GDtimerBar2Objects4= [];
gdjs.iceage2Code.GDRatinsPopUpObjects1= [];
gdjs.iceage2Code.GDRatinsPopUpObjects2= [];
gdjs.iceage2Code.GDRatinsPopUpObjects3= [];
gdjs.iceage2Code.GDRatinsPopUpObjects4= [];
gdjs.iceage2Code.GDLongNoteObjects1= [];
gdjs.iceage2Code.GDLongNoteObjects2= [];
gdjs.iceage2Code.GDLongNoteObjects3= [];
gdjs.iceage2Code.GDLongNoteObjects4= [];
gdjs.iceage2Code.GDnotesObjects1= [];
gdjs.iceage2Code.GDnotesObjects2= [];
gdjs.iceage2Code.GDnotesObjects3= [];
gdjs.iceage2Code.GDnotesObjects4= [];
gdjs.iceage2Code.GDOppLeftNoteObjects1= [];
gdjs.iceage2Code.GDOppLeftNoteObjects2= [];
gdjs.iceage2Code.GDOppLeftNoteObjects3= [];
gdjs.iceage2Code.GDOppLeftNoteObjects4= [];
gdjs.iceage2Code.GDOppDownNoteObjects1= [];
gdjs.iceage2Code.GDOppDownNoteObjects2= [];
gdjs.iceage2Code.GDOppDownNoteObjects3= [];
gdjs.iceage2Code.GDOppDownNoteObjects4= [];
gdjs.iceage2Code.GDOppUpNoteObjects1= [];
gdjs.iceage2Code.GDOppUpNoteObjects2= [];
gdjs.iceage2Code.GDOppUpNoteObjects3= [];
gdjs.iceage2Code.GDOppUpNoteObjects4= [];
gdjs.iceage2Code.GDOppRightNoteObjects1= [];
gdjs.iceage2Code.GDOppRightNoteObjects2= [];
gdjs.iceage2Code.GDOppRightNoteObjects3= [];
gdjs.iceage2Code.GDOppRightNoteObjects4= [];
gdjs.iceage2Code.GDLongNoteOppObjects1= [];
gdjs.iceage2Code.GDLongNoteOppObjects2= [];
gdjs.iceage2Code.GDLongNoteOppObjects3= [];
gdjs.iceage2Code.GDLongNoteOppObjects4= [];
gdjs.iceage2Code.GDPsychLuaSpriteObjects1= [];
gdjs.iceage2Code.GDPsychLuaSpriteObjects2= [];
gdjs.iceage2Code.GDPsychLuaSpriteObjects3= [];
gdjs.iceage2Code.GDPsychLuaSpriteObjects4= [];
gdjs.iceage2Code.GDPsychLuaTextObjects1= [];
gdjs.iceage2Code.GDPsychLuaTextObjects2= [];
gdjs.iceage2Code.GDPsychLuaTextObjects3= [];
gdjs.iceage2Code.GDPsychLuaTextObjects4= [];
gdjs.iceage2Code.GDPauseDimOverlayObjects1= [];
gdjs.iceage2Code.GDPauseDimOverlayObjects2= [];
gdjs.iceage2Code.GDPauseDimOverlayObjects3= [];
gdjs.iceage2Code.GDPauseDimOverlayObjects4= [];
gdjs.iceage2Code.GDVsGabsVolumePanelObjects1= [];
gdjs.iceage2Code.GDVsGabsVolumePanelObjects2= [];
gdjs.iceage2Code.GDVsGabsVolumePanelObjects3= [];
gdjs.iceage2Code.GDVsGabsVolumePanelObjects4= [];
gdjs.iceage2Code.GDVsGabsVolumeBarObjects1= [];
gdjs.iceage2Code.GDVsGabsVolumeBarObjects2= [];
gdjs.iceage2Code.GDVsGabsVolumeBarObjects3= [];
gdjs.iceage2Code.GDVsGabsVolumeBarObjects4= [];
gdjs.iceage2Code.GDVsGabsVolumeLabelObjects1= [];
gdjs.iceage2Code.GDVsGabsVolumeLabelObjects2= [];
gdjs.iceage2Code.GDVsGabsVolumeLabelObjects3= [];
gdjs.iceage2Code.GDVsGabsVolumeLabelObjects4= [];


gdjs.iceage2Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("AbrirPausa"), gdjs.iceage2Code.GDAbrirPausaObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() >= (( gdjs.iceage2Code.GDAbrirPausaObjects2.length === 0 ) ? 0 :gdjs.iceage2Code.GDAbrirPausaObjects2[0].getCenterXInScene()) - (( gdjs.iceage2Code.GDAbrirPausaObjects2.length === 0 ) ? 0 :gdjs.iceage2Code.GDAbrirPausaObjects2[0].getWidth()) / 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(7).getAsNumber() <= (( gdjs.iceage2Code.GDAbrirPausaObjects2.length === 0 ) ? 0 :gdjs.iceage2Code.GDAbrirPausaObjects2[0].getCenterXInScene()) + (( gdjs.iceage2Code.GDAbrirPausaObjects2.length === 0 ) ? 0 :gdjs.iceage2Code.GDAbrirPausaObjects2[0].getWidth()) / 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() >= (( gdjs.iceage2Code.GDAbrirPausaObjects2.length === 0 ) ? 0 :gdjs.iceage2Code.GDAbrirPausaObjects2[0].getCenterYInScene()) - (( gdjs.iceage2Code.GDAbrirPausaObjects2.length === 0 ) ? 0 :gdjs.iceage2Code.GDAbrirPausaObjects2[0].getHeight()) / 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() <= (( gdjs.iceage2Code.GDAbrirPausaObjects2.length === 0 ) ? 0 :gdjs.iceage2Code.GDAbrirPausaObjects2[0].getCenterYInScene()) + (( gdjs.iceage2Code.GDAbrirPausaObjects2.length === 0 ) ? 0 :gdjs.iceage2Code.GDAbrirPausaObjects2[0].getHeight()) / 2);
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(11).setNumber(1);
}
}

}


};gdjs.iceage2Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("AbrirPausa"), gdjs.iceage2Code.GDAbrirPausaObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(11).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(10).setNumber(Math.min(gdjs.evtTools.camera.getCameraWidth(runtimeScene, "PausaUI", 0) / 1280, gdjs.evtTools.camera.getCameraHeight(runtimeScene, "PausaUI", 0) / 720));
}
{for(var i = 0, len = gdjs.iceage2Code.GDAbrirPausaObjects2.length ;i < len;++i) {
    gdjs.iceage2Code.GDAbrirPausaObjects2[i].getBehavior("Resizable").setWidth(70 * runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber());
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDAbrirPausaObjects2.length ;i < len;++i) {
    gdjs.iceage2Code.GDAbrirPausaObjects2[i].getBehavior("Resizable").setHeight(70 * runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber());
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDAbrirPausaObjects2.length ;i < len;++i) {
    gdjs.iceage2Code.GDAbrirPausaObjects2[i].setCenterPositionInScene(gdjs.evtTools.camera.getCameraX(runtimeScene, "PausaUI", 0) - gdjs.evtTools.camera.getCameraWidth(runtimeScene, "PausaUI", 0) / 2 + 55 * runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber(),gdjs.evtTools.camera.getCameraY(runtimeScene, "PausaUI", 0) - gdjs.evtTools.camera.getCameraHeight(runtimeScene, "PausaUI", 0) / 2 + 132 * runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber());
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("AbrirPausa"), gdjs.iceage2Code.GDAbrirPausaObjects2);
{for(var i = 0, len = gdjs.iceage2Code.GDAbrirPausaObjects2.length ;i < len;++i) {
    gdjs.iceage2Code.GDAbrirPausaObjects2[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("AbrirPausa"), gdjs.iceage2Code.GDAbrirPausaObjects2);
{for(var i = 0, len = gdjs.iceage2Code.GDAbrirPausaObjects2.length ;i < len;++i) {
    gdjs.iceage2Code.GDAbrirPausaObjects2[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "p");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{let isConditionTrue_2 = false;
isConditionTrue_1 = false;
{
isConditionTrue_2 = gdjs.evtsExt__Gamepads__IsButtonJustPressed.func(runtimeScene, 1, "START", null);
if(isConditionTrue_2) {
    isConditionTrue_1 = true;
}
}
{
isConditionTrue_2 = gdjs.evtsExt__Gamepads__IsButtonJustPressed.func(runtimeScene, 2, "START", null);
if(isConditionTrue_2) {
    isConditionTrue_1 = true;
}
}
{
isConditionTrue_2 = gdjs.evtsExt__Gamepads__IsButtonJustPressed.func(runtimeScene, 3, "START", null);
if(isConditionTrue_2) {
    isConditionTrue_1 = true;
}
}
{
isConditionTrue_2 = gdjs.evtsExt__Gamepads__IsButtonJustPressed.func(runtimeScene, 4, "START", null);
if(isConditionTrue_2) {
    isConditionTrue_1 = true;
}
}
{
}
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(11).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setNumber(gdjs.evtTools.input.getStartedTouchOrMouseIdentifier(runtimeScene, 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setNumber(gdjs.evtTools.input.getTouchX(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber(), "PausaUI", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(8).setNumber(gdjs.evtTools.input.getTouchY(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber(), "PausaUI", 0));
}

{ //Subevents
gdjs.iceage2Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(11).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
{gdjs.evtsExt__MousePointerLock__ExitPointerLock.func(runtimeScene, null);
}
{runtimeScene.getGame().getVariables().getFromIndex(171).setString("iceage2");
}
{gdjs.evtsExt__GabsPause__SuspenderMidia.func(runtimeScene, null);
}
{gdjs.evtsExt__MousePointerLock__ExitPointerLock.func(runtimeScene, null);
}
{runtimeScene.getGame().getVariables().getFromIndex(172).setString("Ice Age II.exe");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].ActivateControl(false, null);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].ActivateControl(false, null);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "Pausa");
}
}

}


};gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBloodTextObjects1Objects = Hashtable.newFrom({"IceIIBloodText": gdjs.iceage2Code.GDIceIIBloodTextObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects = Hashtable.newFrom({"IceIICutscene": gdjs.iceage2Code.GDIceIICutsceneObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects = Hashtable.newFrom({"IceIICutscene": gdjs.iceage2Code.GDIceIICutsceneObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects = Hashtable.newFrom({"IceIINext": gdjs.iceage2Code.GDIceIINextObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects = Hashtable.newFrom({"IceIICutscene": gdjs.iceage2Code.GDIceIICutsceneObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects = Hashtable.newFrom({"IceIINext": gdjs.iceage2Code.GDIceIINextObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIEmptyCaveObjects1Objects = Hashtable.newFrom({"IceIIEmptyCave": gdjs.iceage2Code.GDIceIIEmptyCaveObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects = Hashtable.newFrom({"IceIICutscene": gdjs.iceage2Code.GDIceIICutsceneObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects = Hashtable.newFrom({"IceIINext": gdjs.iceage2Code.GDIceIINextObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects = Hashtable.newFrom({"IceIICutscene": gdjs.iceage2Code.GDIceIICutsceneObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects = Hashtable.newFrom({"IceIICutscene": gdjs.iceage2Code.GDIceIICutsceneObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects = Hashtable.newFrom({"IceIINext": gdjs.iceage2Code.GDIceIINextObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects = Hashtable.newFrom({"IceIICutscene": gdjs.iceage2Code.GDIceIICutsceneObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects = Hashtable.newFrom({"IceIICutscene": gdjs.iceage2Code.GDIceIICutsceneObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects = Hashtable.newFrom({"IceIINext": gdjs.iceage2Code.GDIceIINextObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIILateDialogueObjects1Objects = Hashtable.newFrom({"IceIILateDialogue": gdjs.iceage2Code.GDIceIILateDialogueObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects = Hashtable.newFrom({"IceIINext": gdjs.iceage2Code.GDIceIINextObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects = Hashtable.newFrom({"IceIICutscene": gdjs.iceage2Code.GDIceIICutsceneObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects = Hashtable.newFrom({"IceIINext": gdjs.iceage2Code.GDIceIINextObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects = Hashtable.newFrom({"IceIICutscene": gdjs.iceage2Code.GDIceIICutsceneObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects = Hashtable.newFrom({"IceIINext": gdjs.iceage2Code.GDIceIINextObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects = Hashtable.newFrom({"IceIICutscene": gdjs.iceage2Code.GDIceIICutsceneObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects = Hashtable.newFrom({"IceIINext": gdjs.iceage2Code.GDIceIINextObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects = Hashtable.newFrom({"IceIICutscene": gdjs.iceage2Code.GDIceIICutsceneObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects = Hashtable.newFrom({"IceIICutscene": gdjs.iceage2Code.GDIceIICutsceneObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects = Hashtable.newFrom({"IceIINext": gdjs.iceage2Code.GDIceIINextObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBossPlayerObjects1Objects = Hashtable.newFrom({"IceIIBossPlayer": gdjs.iceage2Code.GDIceIIBossPlayerObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBossEnemyObjects1Objects = Hashtable.newFrom({"IceIIBossEnemy": gdjs.iceage2Code.GDIceIIBossEnemyObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBossHeadObjects1Objects = Hashtable.newFrom({"IceIIBossHead": gdjs.iceage2Code.GDIceIIBossHeadObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIPlayerHeadObjects1Objects = Hashtable.newFrom({"IceIIPlayerHead": gdjs.iceage2Code.GDIceIIPlayerHeadObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIPlayerLifeObjects1Objects = Hashtable.newFrom({"IceIIPlayerLife": gdjs.iceage2Code.GDIceIIPlayerLifeObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBossLifeObjects1Objects = Hashtable.newFrom({"IceIIBossLife": gdjs.iceage2Code.GDIceIIBossLifeObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBossPlayerShadowObjects1Objects = Hashtable.newFrom({"IceIIBossPlayerShadow": gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBossEnemyShadowObjects1Objects = Hashtable.newFrom({"IceIIBossEnemyShadow": gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIMoveStickObjects2Objects = Hashtable.newFrom({"IceIIMoveStick": gdjs.iceage2Code.GDIceIIMoveStickObjects2});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIFireStickObjects1Objects = Hashtable.newFrom({"IceIIFireStick": gdjs.iceage2Code.GDIceIIFireStickObjects1});
gdjs.iceage2Code.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.iceage2Code.GDIceIIMoveStickObjects1, gdjs.iceage2Code.GDIceIIMoveStickObjects2);

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIMoveStickObjects2Objects, 140, 595, "IceScreen");
}
{/* Mismatched object type - skipped. */}
{/* Mismatched object type - skipped. */}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects2.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects2[i].setZOrder(9);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIIFireStickObjects1 */
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIFireStickObjects1Objects, 1140, 595, "IceScreen");
}
{/* Mismatched object type - skipped. */}
{/* Mismatched object type - skipped. */}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].setZOrder(9);
}
}
}

}


};gdjs.iceage2Code.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(156).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(155).getAsNumber() < 560);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(155).setNumber(560);
}
{gdjs.evtTools.storage.writeNumberInJSONFile("GabsHorrorCampanha", "Registro", runtimeScene.getGame().getVariables().getFromIndex(155).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "barney1", false);
}
}

}


};gdjs.iceage2Code.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(156).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(155).getAsNumber() < 560);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(155).setNumber(560);
}
{gdjs.evtTools.storage.writeNumberInJSONFile("GabsHorrorCampanha", "Registro", runtimeScene.getGame().getVariables().getFromIndex(155).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "barney1", false);
}
}

}


};gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBulletObjects1Objects = Hashtable.newFrom({"IceIIBullet": gdjs.iceage2Code.GDIceIIBulletObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBulletObjects1Objects = Hashtable.newFrom({"IceIIBullet": gdjs.iceage2Code.GDIceIIBulletObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBulletObjects1Objects = Hashtable.newFrom({"IceIIBullet": gdjs.iceage2Code.GDIceIIBulletObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBulletObjects1Objects = Hashtable.newFrom({"IceIIBullet": gdjs.iceage2Code.GDIceIIBulletObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBulletObjects1Objects = Hashtable.newFrom({"IceIIBullet": gdjs.iceage2Code.GDIceIIBulletObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBulletObjects1Objects = Hashtable.newFrom({"IceIIBullet": gdjs.iceage2Code.GDIceIIBulletObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBulletObjects1Objects = Hashtable.newFrom({"IceIIBullet": gdjs.iceage2Code.GDIceIIBulletObjects1});
gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBulletObjects1Objects = Hashtable.newFrom({"IceIIBullet": gdjs.iceage2Code.GDIceIIBulletObjects1});
gdjs.iceage2Code.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects3);
gdjs.copyArray(gdjs.iceage2Code.GDIceIIBulletObjects2, gdjs.iceage2Code.GDIceIIBulletObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIBulletObjects3.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBulletObjects3[0].getPointX("")) < (( gdjs.iceage2Code.GDIceIIBossEnemyObjects3.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects3[0].getPointX("")) + (( gdjs.iceage2Code.GDIceIIBossEnemyObjects3.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects3[0].getWidth()));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIBulletObjects3.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBulletObjects3[0].getPointX("")) + (( gdjs.iceage2Code.GDIceIIBulletObjects3.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBulletObjects3[0].getWidth()) > (( gdjs.iceage2Code.GDIceIIBossEnemyObjects3.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects3[0].getPointX("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIBulletObjects3.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBulletObjects3[0].getPointY("")) < (( gdjs.iceage2Code.GDIceIIBossEnemyObjects3.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects3[0].getPointY("")) + (( gdjs.iceage2Code.GDIceIIBossEnemyObjects3.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects3[0].getHeight()));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIBulletObjects3.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBulletObjects3[0].getPointY("")) + (( gdjs.iceage2Code.GDIceIIBulletObjects3.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBulletObjects3[0].getHeight()) > (( gdjs.iceage2Code.GDIceIIBossEnemyObjects3.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects3[0].getPointY("")));
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIIBulletObjects3 */
{runtimeScene.getScene().getVariables().getFromIndex(20).sub(5);
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects3.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects3[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(gdjs.iceage2Code.GDIceIIBulletObjects2, gdjs.iceage2Code.GDIceIIBulletObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((gdjs.RuntimeObject.getVariableNumber(((gdjs.iceage2Code.GDIceIIBulletObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.iceage2Code.GDIceIIBulletObjects3[0].getVariables()).getFromIndex(2))) > 2);
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIIBulletObjects3 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects3.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects3[i].deleteFromScene(runtimeScene);
}
}
}

}


};gdjs.iceage2Code.userFunc0x5886fe8 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Gabs Horror 3D: graphics persistence and renderer-specific controls. Ultra is native.
(function(s){
"use strict";
const g=s.getGame(),keys=["RenderScale","Shadows","AO","Bloom","AA"],names=keys.map(k=>"GabsGraphics"+k),v=g.getVariables(),storage="GabsHorrorGraphicsV1";
function values(){return names.map((n,i)=>{const x=Math.max(0,Math.min(4,Math.round(v.get(n).getAsNumber())));return i===2?(x===0?0:4):x;});}
if(!g.__gabsGraphicsV1){
 let a=[4,4,4,4,4];try{const raw=gdjs.evtTools.storage.readStringFromJSONFile;
 // Use the same localStorage-backed GDevelop storage through public APIs, not a second browser key.
 const temp=new gdjs.Variable("");if(gdjs.evtTools.storage.elementExistsInJSONFile(storage,"Quality")){raw(storage,"Quality",s,temp);const x=JSON.parse(temp.getAsString());if(Array.isArray(x)&&x.length===5&&x.every(n=>Number.isInteger(n)&&n>=0&&n<=4))a=x;}
 }catch(e){console.warn("Graphics settings load",e);}
 const legacyAO=a[2];a[2]=legacyAO===0?0:4;names.forEach((n,i)=>v.get(n).setNumber(a[i]));g.__gabsGraphicsV1={last:legacyAO===a[2]?a.join(","):null,keys:names};
}
const state=g.__gabsGraphicsV1,a=values(),signature=a.join(",");if(v.get(names[2]).getAsNumber()!==a[2])v.get(names[2]).setNumber(a[2]);
if(s.getName()==="Pausa"){
 if(state.last!==signature){try{gdjs.evtTools.storage.writeStringInJSONFile(storage,"Quality",JSON.stringify(a));state.last=signature;}catch(e){console.warn("Graphics settings save",e);}}
 return;
}
if(s.__gabsGraphicsRenderV1)return;
const sr=s.getRenderer(),old=sr.render,unload=sr.onSceneUnloaded,renderer=g.getRenderer().getThreeRenderer();
if(!renderer||typeof THREE==="undefined")return;
// Integrated Remap 1.75: fuse into existing OutputPass; native Ultra remains unchanged.
const remapStates=new Map();
function remap(lr,c,enabled){
 const pass=lr._threeFinalPasses?.at(-1),mat=pass?.material;if(!mat?.uniforms?.tDiffuse||typeof mat.fragmentShader!=="string")return;
 let b=remapStates.get(pass);
 if(!b){const original=mat.fragmentShader,pattern=/\b(texture2D|texture)\s*\(\s*tDiffuse\s*,\s*vUv\s*\)/,m=original.match(pattern);if(!m||!original.includes("void main"))return;
 const src="uniform vec2 gabsUpTexel;\nvec4 gabsUp(vec2 uv){vec2 p=uv/gabsUpTexel-.5,f=fract(p);return "+m[1]+"(tDiffuse,uv+clamp((f-.5)*.75,-f,1.-f)*gabsUpTexel);}\n";
 let frag=original.replace(pattern,"gabsUp(vUv)"),i=frag.indexOf("void main");frag=frag.slice(0,i)+src+frag.slice(i);
 b={mat,original,frag,oldRender:pass.render,oldUniform:mat.uniforms.gabsUpTexel,enabled:false};remapStates.set(pass,b);}
 if(b.enabled===enabled)return;
 if(enabled){mat.uniforms.gabsUpTexel={value:new THREE.Vector2(1/c.renderTarget1.width,1/c.renderTarget1.height)};pass.render=function(renderer,write,read,...args){if(read)mat.uniforms.gabsUpTexel.value.set(1/read.width,1/read.height);return b.oldRender.call(this,renderer,write,read,...args)};mat.fragmentShader=b.frag;}
 else{pass.render=b.oldRender;mat.fragmentShader=b.original;if(b.oldUniform===undefined)delete mat.uniforms.gabsUpTexel;else mat.uniforms.gabsUpTexel=b.oldUniform;}
 mat.needsUpdate=true;b.enabled=enabled;
}
const lightStates=new Map(),passStates=new WeakMap(),composerStates=new WeakMap(),aoStates=new WeakMap(),aaStates=new WeakMap();
let last=null,frame=0;
const iceBakedAO=new Map();
function iceApplyAO(sc,level){
 if(level===0){const active=new Set();sc.traverse(o=>{if(!o.isMesh)return;for(const mat of Array.isArray(o.material)?o.material:[o.material]){if(mat?.aoMap){active.add(mat);if(!iceBakedAO.has(mat))iceBakedAO.set(mat,mat.aoMapIntensity);mat.aoMapIntensity=0;}}});for(const [mat,intensity] of iceBakedAO)if(!active.has(mat)){mat.aoMapIntensity=intensity;iceBakedAO.delete(mat);}}
 else if(iceBakedAO.size){for(const [mat,intensity] of iceBakedAO)mat.aoMapIntensity=intensity;iceBakedAO.clear();}
}
const metrics={frames:0,applied:0,lights:0,layers:0,last:null,errors:[]};
const sceneData=g.getGameData?.()?.layouts?.find(l=>l.name===s.getName());const layerNames=sceneData?.layers?.map(l=>l.name)||[""];
function rememberPass(p){let b=passStates.get(p);if(!b){b={enabled:p.enabled};passStates.set(p,b);}return b;}
function restoreLight(o,b){if(o.castShadow===b.appliedCast)o.castShadow=b.cast;const sh=o.shadow;if(sh&&b.appliedSize&&sh.mapSize.x===b.appliedSize[0]&&sh.mapSize.y===b.appliedSize[1]){if(sh.mapSize.x!==b.size[0]||sh.mapSize.y!==b.size[1]){sh.mapSize.set(...b.size);sh.map?.dispose();sh.map=null;sh.needsUpdate=true;}}}
function applyShadows(sc,level){
 sc.traverse(o=>{if(!o.isLight||!o.shadow)return;let b=lightStates.get(o),sh=o.shadow;
 if(!b){b={cast:o.castShadow,size:sh.mapSize.toArray(),appliedCast:o.castShadow,appliedSize:sh.mapSize.toArray()};lightStates.set(o,b);}
 // Observe gameplay-owned changes before applying the requested ceiling.
 if(o.castShadow!==b.appliedCast)b.cast=o.castShadow;
 if(sh.mapSize.x!==b.appliedSize[0]||sh.mapSize.y!==b.appliedSize[1])b.size=sh.mapSize.toArray();
 const cast=b.cast,cap=[Infinity,256,512,1024,Infinity][level];
 const size=b.size.map(n=>Math.min(n,cap||n));
 if(o.castShadow!==cast){o.castShadow=cast;sh.needsUpdate=true;renderer.shadowMap.needsUpdate=true;}
 if(sh.mapSize.x!==size[0]||sh.mapSize.y!==size[1]){sh.mapSize.set(...size);sh.map?.dispose();sh.map=null;sh.needsUpdate=true;renderer.shadowMap.needsUpdate=true;}
 b.appliedCast=cast;b.appliedSize=size;
 });}
function applyAO(lr,level){
 const ao=lr._customRenderPass;
 // Only the existing N8AO pass is handled. Do not enable absent effects.
 if(ao?.configuration&&typeof ao.setQualityMode==="function"){
 let b=aoStates.get(ao);if(!b){const c=ao.configuration;b={original:{aoSamples:c.aoSamples,denoiseSamples:c.denoiseSamples,denoiseRadius:c.denoiseRadius,halfRes:c.halfRes,neuralDenoise:c.neuralDenoise},mode:null};aoStates.set(ao,b);}
 if(b.mode!==level){if(level===4){for(const [k,x]of Object.entries(b.original))if(x!==undefined)ao.configuration[k]=x;}else if(level!==0){const originalSamples=b.original.aoSamples,originalDenoise=b.original.denoiseSamples;ao.setQualityMode(["Performance","Performance","Low","Medium"][level]);if(Number.isFinite(originalSamples)&&ao.configuration.aoSamples>originalSamples)ao.configuration.aoSamples=originalSamples;if(Number.isFinite(originalDenoise)&&ao.configuration.denoiseSamples>originalDenoise)ao.configuration.denoiseSamples=originalDenoise;}
 b.mode=level;}
 if(level===0&&lr._sceneDepthTextureUsersCount===0){b.detached=true;lr.setCustomRenderPass(null);lr.__gabsGraphicsDetachedAO=ao;}
 }else if(lr.__gabsGraphicsDetachedAO&&level>0){const old=lr.__gabsGraphicsDetachedAO;delete lr.__gabsGraphicsDetachedAO;lr.setCustomRenderPass(old);applyAO(lr,level);}
}
function update(){
 const q=values();if(globalThis.GabsEXEAO489?.prepare(s))q[2]=0;const sig=q.join(","),changed=sig!==last;
 if(!changed&&q.every(x=>x===4))return;
 if(!changed&&++frame%12!==0)return;
 last=sig;metrics.frames++;metrics.last=q;
 for(const n of layerNames){
  const l=s.getLayer(n),lr=l?.getRenderer(),sc=lr?.getThreeScene?.(),c=lr?.getThreeEffectComposer?.();if(!sc||!c)continue;
  // Restore/cap only 3D composer size. The game resolution, input, HUD and physics stay unchanged.
  const size=[g.getGameResolutionWidth(),g.getGameResolutionHeight()],scale=[.5,.65,.8,.9,1][q[0]],w=Math.max(2,Math.round(size[0]*scale)),h=Math.max(2,Math.round(size[1]*scale));
  if(q[0]!==4||composerStates.has(c)){if(c.renderTarget1.width!==w||c.renderTarget1.height!==h)c.setSize(w,h);composerStates.set(c,true);}
  remap(lr,c,q[0]!==4);
  if(q[1]!==4||lightStates.size)applyShadows(sc,q[1]);
  if(q[2]!==4||lr.__gabsGraphicsDetachedAO||aoStates.has(lr._customRenderPass))applyAO(lr,q[2]);
  if(n==="")iceApplyAO(sc,q[2]);
  if(q[4]!==4||aaStates.has(lr)){let b=aaStates.get(lr);if(!b){b={samples:lr._renderTargetSamples};aaStates.set(lr,b);}if(Number.isInteger(b.samples)&&b.samples>0&&typeof lr._updateSceneRenderPass==='function'){const cap=[0,0,2,4,Infinity][q[4]],samples=Math.min(b.samples,cap);if(lr._renderTargetSamples!==samples){lr._renderTargetSamples=samples;lr._updateSceneRenderPass();}}}
  for(const p of c.passes){
   if(Array.isArray(p.renderTargetsHorizontal)&&Array.isArray(p.renderTargetsVertical)){
    if(q[3]!==4||passStates.has(p)){const b=rememberPass(p);p.enabled=b.enabled&&q[3]>0;
     // Lower bloom-only render resolution, not the strength or threshold.
     if(b.bloomLevel!==q[3]||b.w!==w||b.h!==h){const f=[.25,.25,.5,.75,1][q[3]];p.setSize(Math.max(2,Math.round(w*f)),Math.max(2,Math.round(h*f)));b.bloomLevel=q[3];b.w=w;b.h=h;}
    }
   }
   if(typeof THREE_ADDONS.SMAAPass==="function"&&p instanceof THREE_ADDONS.SMAAPass){if(q[4]!==4||passStates.has(p)){const b=rememberPass(p);p.enabled=b.enabled&&q[4]>0;const mat=p._materialEdges;if(mat?.defines?.SMAA_THRESHOLD!==undefined){if(b.threshold===undefined)b.threshold=mat.defines.SMAA_THRESHOLD;const t=q[4]===4?b.threshold:String(Math.max(Number(b.threshold),[1,.3,.2,.15,.1][q[4]]));if(mat.defines.SMAA_THRESHOLD!==t){mat.defines.SMAA_THRESHOLD=t;mat.needsUpdate=true;}}}}
  }
  metrics.layers++;
 }
 // Remove references to destroyed light instances; do not retain old dynamic objects.
 for(const [o,b] of lightStates)if(!o.parent){lightStates.delete(o);}
 metrics.lights=lightStates.size;metrics.applied++;
}
const wrapped=function(...args){try{update();}catch(e){if(metrics.errors.length<8)metrics.errors.push(String(e));}const sm=renderer.shadowMap,enabled=sm.enabled,disabled=v.get(names[1]).getAsNumber()===0,changed=[];
try{
 if(disabled){sm.enabled=false;for(const name of layerNames){const sc=s.getLayer(name)?.getRenderer()?.getThreeScene?.();sc?.traverse(o=>{if(o.isLight&&o.castShadow){changed.push(o);o.castShadow=false;}});}}
 return old.apply(this,args);
}finally{for(const o of changed){o.castShadow=true;if(o.shadow)o.shadow.needsUpdate=true;}sm.enabled=enabled;}};
sr.render=wrapped;
sr.onSceneUnloaded=function(...args){if(sr.render===wrapped)sr.render=old;sr.onSceneUnloaded=unload;for(const [p,b] of remapStates){if(b.enabled){p.render=b.oldRender;b.mat.fragmentShader=b.original;b.mat.needsUpdate=true;if(b.oldUniform===undefined)delete b.mat.uniforms.gabsUpTexel;else b.mat.uniforms.gabsUpTexel=b.oldUniform;}}remapStates.clear();lightStates.clear();for(const [mat,intensity] of iceBakedAO)mat.aoMapIntensity=intensity;iceBakedAO.clear();return unload.apply(this,args);};
s.__gabsGraphicsRenderV1={metrics};
})(runtimeScene);

// ICE101: opt in Ice Age's native Sprite3D instances to Lambert lighting.
(function(s){
 for(const name of ["IceIISid","IceIIManny","IceIIChaser","IceIIChaseSid","IceIIFinalSid","IceIIStorySid","IceIIStoryManny","IceIILongManny","IceIILongDiego","IceIIEvilManny","IceIIPanicSid", "IceDiego", "IceCrystal", "IceScrat", "IceDiego5", "IceSid", "IceChaser"])for(const o of s.getObjects(name)){
  const r=o.__sprite3DExtension?.sprite3DRenderer,m=r?.mesh;
  if(!m||!r.shadowMaterial||r.shadowMaterial.__iceLit)continue;
  const src=r.shadowMaterial;
  const lit=new THREE.MeshLambertMaterial({map:src.map,color:src.color||0xffffff,side:src.side,alphaTest:src.alphaTest,transparent:src.transparent,opacity:src.opacity,depthTest:src.depthTest,depthWrite:src.depthWrite,vertexColors:src.vertexColors,fog:src.fog,toneMapped:src.toneMapped});
  lit.__iceLit=true;r.shadowMaterial=lit;m.material=lit;m.castShadow=true;m.receiveShadow=true;
  src.dispose();
 }
})(runtimeScene);

// Automatic SMAA Fusion Exact (compatible composers only).
if(!globalThis.GabsSMAA398){
// SMAA398 isolated scene-level installer candidate (QA only)
(function(global){
const install=(function installGabsSMAA(s,lr){
const c=lr.getThreeEffectComposer(),r=s.getGame().getRenderer().getThreeRenderer(),p=c.passes.find(x=>x._materialEdges),o=c.passes.find(x=>x.isOutputPass);
if(!p||!o||THREE.REVISION!=='185')throw Error('unsupported pipeline');
const e=p._edgesRT,w=p._weightsRT,em=p._materialEdges,bm=p._materialBlend,om=o.material,old={ef:em.fragmentShader,fmt:e.texture.format,type:e.texture.type,int:e.texture.internalFormat,of:om.fragmentShader,ov:om.vertexShader,og:om.glslVersion,ou:om.uniforms,swap:p.needsSwap};
if(old.fmt!==THREE.RGBAFormat||old.type!==THREE.HalfFloatType||e.depthBuffer||w.depthBuffer||e.samples||w.samples)throw Error('unexpected buffers');
function rep(s,a,b){if(!s.includes(a)||s.indexOf(a)!==s.lastIndexOf(a))throw Error('anchor '+a);return s.replace(a,b)}
const zero=rep(old.ef,'\n\t\t\t\tdiscard;','\n\t\t\t\treturn vec4(0.0);');
const lib=bm.fragmentShader.slice(0,bm.fragmentShader.lastIndexOf('void main()')).replace('uniform sampler2D tDiffuse;','uniform sampler2D retroWeights;').replace('uniform sampler2D tColor;','').replace('varying vec2 vUv;','');
const sample='gl_FragColor = SMAANeighborhoodBlendingPS(vUv,vOffset,tDiffuse,retroWeights);\ngl_FragColor=vec4(unpackHalf2x16(packHalf2x16(gl_FragColor.xy)),unpackHalf2x16(packHalf2x16(gl_FragColor.zw)));';
const fused=rep(old.of,'gl_FragColor = texture2D( tDiffuse, vUv );',sample).replace('void main() {',lib+'\nvoid main() {').replace(/\bvarying\b/g,'in').replace(/\btexture2D\b/g,'texture').replace(/\bgl_FragColor\b/g,'retroOutput').replace('precision highp float;','precision highp float;\nout vec4 retroOutput;');
const fv='precision highp float;\nin vec3 position; in vec2 uv; uniform mat4 projectionMatrix; uniform mat4 modelViewMatrix;\n'+bm.vertexShader.replace(/\bvarying\b/g,'out');
const fu={...old.ou,retroWeights:{value:w.texture},resolution:bm.uniforms.resolution};
const fm=om.clone();fm.vertexShader=fv;fm.fragmentShader=fused;fm.glslVersion=THREE.GLSL3;fm.uniforms=fu;fm.needsUpdate=true;let fColor=null,fTone=null;const native=c.render,pr=p.render,qr=p._fsQuad.render,sr=s.getRenderer(),unload=sr.onSceneUnloaded;let mode='fused',active='native',ix=0,closed=false;const stats={fused:0,compact:0,clean:0,native:0,guardFallback:0,skipped:0,formatSwitch:0};
function format(compact){const f=compact?THREE.RGFormat:old.fmt,t=compact?THREE.UnsignedByteType:old.type;if(e.texture.format!==f||e.texture.type!==t){e.dispose();e.texture.format=f;e.texture.type=t;e.texture.internalFormat=compact?null:old.int;e.texture.needsUpdate=true;stats.formatSwitch++;}}
function apply(m){if(active===m)return;const isF=m==='fused',isC=isF||m==='compact';format(isC);const f=isC?zero:old.ef;if(em.fragmentShader!==f){em.fragmentShader=f;em.needsUpdate=true}active=m;}
function guard(){const enabled=c.passes.filter(x=>x.enabled);return s.getGame().getVariables().get('GabsGraphicsRenderScale').getAsNumber()===4&&o.material===om&&om.fragmentShader===old.of&&enabled.includes(p)&&enabled.at(-1)===o&&enabled.at(-2)===p&&!enabled.some(x=>x.isMaskPass||x.isClearMaskPass)&&c.renderTarget1.texture.type===THREE.HalfFloatType&&c.renderTarget2.texture.type===THREE.HalfFloatType&&c.renderTarget1.samples===0&&c.renderTarget2.samples===0&&c.renderTarget1.width===e.width&&c.renderTarget1.height===e.height&&e.width===w.width&&e.height===w.height;}
p.render=function(...a){ix=0;return pr.apply(this,a)};
p._fsQuad.render=function(...a){const i=ix++;if(active==='fused'&&i===2){stats.skipped++;return}if(active==='clean'&&i<2){const cc=r.getClearColor(new THREE.Color()),ca=r.getClearAlpha();r.setClearColor(0,0);r.clear(true,false,false);r.setClearColor(cc,ca)}return qr.apply(this,a)};
const wrapped=function(...a){let next=mode;if(mode==='fused'&&!guard()){next=p.enabled?'compact':'native';stats.guardFallback++}if(!c.passes.includes(p)||!c.passes.includes(o))next='native';if(!p.enabled)next='native';apply(next);stats[active]++;if(active!=='fused')return native.apply(this,a);const mat=o.material,uniforms=o.uniforms,qmat=o._fsQuad.material,color=o._outputColorSpace,tone=o._toneMapping,swap=p.needsSwap;o.material=fm;o.uniforms=fu;o._fsQuad.material=fm;o._outputColorSpace=fColor;o._toneMapping=fTone;p.needsSwap=false;try{return native.apply(this,a)}finally{fColor=o._outputColorSpace;fTone=o._toneMapping;o.material=mat;o.uniforms=uniforms;o._fsQuad.material=qmat;o._outputColorSpace=color;o._toneMapping=tone;p.needsSwap=swap}};
c.render=wrapped;
const api={select(m){if(closed||!['native','clean','compact','fused'].includes(m))throw Error(m);mode=m;},info(){return {mode,active,guard:guard(),enabled:p.enabled,threshold:em.defines.SMAA_THRESHOLD,size:[e.width,e.height],format:e.texture.format,type:e.texture.type,edgeBytes:e.width*e.height*(e.texture.format===THREE.RGFormat?2:8),weightBytes:w.width*w.height*8,stats:{...stats},passes:c.passes.filter(x=>x.enabled).map(x=>x.isOutputPass?'output':x===p?'smaa':x.constructor.name)}},close(){if(closed)return;apply('native');if(c.render===wrapped)c.render=native;p.render=pr;p._fsQuad.render=qr;fm.dispose();closed=true}};
return api;
});
const installed=new WeakMap();
function tick(s){
 if(!s.__gabsGraphicsRenderV1)return;
 let map=installed.get(s);if(!map){map=new Map();installed.set(s,map);}
 const ls=s.getGame().getGameData()?.layouts?.find(l=>l.name===s.getName())?.layers||[];
 for(const l of ls){const lr=s.getLayer(l.name)?.getRenderer(),c=lr?.getThreeEffectComposer?.();if(!c)continue;
 const p=c.passes.find(x=>x._materialEdges);if(!p)continue;
 const old=map.get(lr);if(old?.c===c&&old?.p===p)continue;
 if(old){old.api?.close();map.delete(lr);}
 try{map.set(lr,{c,p,api:install(s,lr)})}catch(e){map.set(lr,{c,p,error:String(e)})}
 }
}
gdjs.registerRuntimeScenePostEventsCallback(tick);
gdjs.registerRuntimeSceneUnloadingCallback(s=>{const m=installed.get(s);if(m){for(const x of m.values())x.api?.close();installed.delete(s)}});
global.GabsSMAA398={status(s){return [...(installed.get(s)?.values()||[])].map(x=>x.api?.info()||{error:x.error})}};
})(globalThis);
}

(function(s){
"use strict";
if(THREE.REVISION!=="185")return;
const names=["IceGlacier","IceIILongGlacier","IceIIMidGlacier"],C=THREE.ShaderChunk;
if(!s.__iceStaticMaterial){
 const condition="NUM_DIR_LIGHTS == 1 && NUM_POINT_LIGHTS == 0 && NUM_SPOT_LIGHTS == 0 && NUM_RECT_AREA_LIGHTS == 0 && NUM_HEMI_LIGHTS == 1 && !defined(FLAT_SHADED)";
 const decl="flat varying float vIceNL;\nflat varying float vIceHemi;\n";
 const macro="#if "+condition+"\n"+decl+"#define ICE_NL(x) (gl_FrontFacing ? clamp(vIceNL,0.0,1.0) : clamp(-vIceNL,0.0,1.0))\n#define ICE_HEMI(x) (gl_FrontFacing ? vIceHemi : -vIceHemi)\n#else\n#define ICE_NL(x) (x)\n#define ICE_HEMI(x) (x)\n#endif\n";
 const vp="#if "+condition+"\nstruct DirectionalLight { vec3 direction; vec3 color; };\nuniform DirectionalLight directionalLights[NUM_DIR_LIGHTS];\nstruct HemisphereLight { vec3 direction; vec3 skyColor; vec3 groundColor; };\nuniform HemisphereLight hemisphereLights[NUM_HEMI_LIGHTS];\n"+decl+"#endif\n";
 const vb="#if "+condition+"\nvIceNL=dot(normalize(vNormal),directionalLights[0].direction);\nvIceHemi=dot(normalize(vNormal),hemisphereLights[0].direction);\n#endif\n";
 const ph=C.lights_physical_pars_fragment.replaceAll("float dotNL = saturate( dot( normal, lightDir ) );","float dotNL = ICE_NL(saturate( dot( normal, lightDir ) ));").replaceAll("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );","float dotNL = ICE_NL(saturate( dot( geometryNormal, directLight.direction ) ));");
 const lp=C.lights_pars_begin.replace("float dotNL = dot( normal, hemiLight.direction );","float dotNL = ICE_HEMI(dot( normal, hemiLight.direction ));");
 const vertexOK=ph!==C.lights_physical_pars_fragment&&lp!==C.lights_pars_begin;
 let pcf=C.shadowmap_pars_fragment;
 if(pcf.includes("float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;")&&[0,1,2,3,4].every(i=>pcf.includes("vogelDiskSample( "+i+", 5, phi ) * radius"))){
  pcf=pcf.replace("float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;","float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;\nvec2 iceRot=vec2(cos(phi),sin(phi));");
  for(let i=0;i<5;i++){const rr=Math.sqrt((i+.5)/5),x=rr*Math.cos(i*2.399963229728653),y=rr*Math.sin(i*2.399963229728653);pcf=pcf.replace("vogelDiskSample( "+i+", 5, phi ) * radius","vec2("+x.toFixed(17)+"*iceRot.x - ("+y.toFixed(17)+")*iceRot.y, "+x.toFixed(17)+"*iceRot.y + ("+y.toFixed(17)+")*iceRot.x) * radius");}
 }
 const pcfOK=pcf!==C.shadowmap_pars_fragment;
 function planar(g){const a=g.attributes.normal,idx=g.index;if(!a||a.itemSize!==3||g.morphAttributes?.normal?.length)return false;const n=idx?.count??g.attributes.position.count;if(n%3)return false;for(let i=0;i<n;i+=3){const u=idx?idx.getX(i):i,v=idx?idx.getX(i+1):i+1,w=idx?idx.getX(i+2):i+2;for(const f of ["getX","getY","getZ"])if(a[f](u)!==a[f](v)||a[f](u)!==a[f](w))return false;}return true}
 function literal(v){return Number(v).toFixed(9)}
 const st={root:null,records:[],mode:"native",override:null,errors:[],stats:{eligible:0,planar:0,compiled:0}};
const cube=C.cube_uv_reflection_fragment;
const shared=cube.replace(/vec4 textureCubeUV\([\s\S]*?(?=\n#endif)/,"vec3 iceSample(sampler2D tex,vec2 uv,float face,float mipInt){\n float filterInt=max(4.0-mipInt,0.0);\n float faceSize=exp2(max(mipInt,4.0));\n highp vec2 u=uv*(faceSize-2.0)+1.0;\n if(face>2.0){u.y+=faceSize;face-=3.0;}\n u.x+=face*faceSize+filterInt*48.0;\n u.y+=4.0*(exp2(CUBEUV_MAX_MIP)-faceSize);\n u*=vec2(CUBEUV_TEXEL_WIDTH,CUBEUV_TEXEL_HEIGHT);\n #ifdef texture2DGradEXT\n return texture2DGradEXT(tex,u,vec2(0.0),vec2(0.0)).rgb;\n #else\n return texture2D(tex,u).rgb;\n #endif\n}\nvec4 textureCubeUV(sampler2D envMap,vec3 sampleDir,float roughness){\n float mip=clamp(roughnessToMip(roughness),cubeUV_m0,CUBEUV_MAX_MIP);\n float mipF=fract(mip),mipInt=floor(mip);\n float face=getFace(sampleDir);vec2 uv=getUV(sampleDir,face);\n vec3 a=iceSample(envMap,uv,face,mipInt);\n if(mipF==0.0)return vec4(a,1.0);\n return vec4(mix(a,iceSample(envMap,uv,face,mipInt+1.0),mipF),1.0);\n}\n");
const vertexLib="uniform sampler2D envMap;\nuniform mat3 envMapRotation;\nuniform float envMapIntensity;\nflat varying vec3 iceIrrFront;\nflat varying vec3 iceIrrBack;\n"+cube.slice(cube.indexOf("float getFace"),cube.indexOf("vec3 bilinearCubeUV"))+"vec3 iceIrradiance(vec3 n){\n vec3 d=envMapRotation*transformNormalByInverseViewMatrix(n,viewMatrix);\n float face=getFace(d);highp vec2 uv=getUV(d,face)*14.0+1.0;\n if(face>2.0){uv.y+=16.0;face-=3.0;}\n uv.x+=face*16.0+288.0;\n vec2 sz=vec2(textureSize(envMap,0));\n uv.y+=sz.y-64.0;\n return PI*textureLod(envMap,uv/sz,0.0).rgb*envMapIntensity;\n}\n";

function iceApplyIBL(sh,rough){const vertex=true,radiance=true;
     if(shared===cube||!sh.fragmentShader.includes("#include <cube_uv_reflection_fragment>"))throw Error("cube anchor");
     sh.fragmentShader=sh.fragmentShader.replace("#include <cube_uv_reflection_fragment>",shared);
     if(vertex){
      const chunk=C.lights_fragment_maps,from="iblIrradiance += getIBLIrradiance( geometryNormal );";
      if(!chunk.includes(from)||!sh.fragmentShader.includes("#include <lights_fragment_maps>"))throw Error("irr anchor");
      sh.vertexShader=sh.vertexShader.replace("void main() {",vertexLib+"\nvoid main() {").replace("#include <normal_vertex>","#include <normal_vertex>\niceIrrFront=iceIrradiance(normalize(vNormal));\niceIrrBack=iceIrradiance(-normalize(vNormal));");
      sh.fragmentShader=sh.fragmentShader.replace("void main() {","flat varying vec3 iceIrrFront;\nflat varying vec3 iceIrrBack;\nvoid main() {").replace("#include <lights_fragment_maps>",chunk.replace(from,"iblIrradiance += gl_FrontFacing ? iceIrrFront : iceIrrBack;"));
      if(radiance){
       const orig=sh.vertexShader,rad="radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );";
       const radlib=cube.replace("#ifdef ENVMAP_TYPE_CUBE_UV","").replace(/\n#endif\s*$/,"").replaceAll("texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) )","textureLod(envMap,uv,0.0)").replaceAll("texture2D( envMap, uv )","textureLod(envMap,uv,0.0)").replaceAll("CUBEUV_TEXEL_WIDTH","(1.0/float(textureSize(envMap,0).x))").replaceAll("CUBEUV_TEXEL_HEIGHT","(1.0/float(textureSize(envMap,0).y))").replaceAll("CUBEUV_MAX_MIP","log2(float(textureSize(envMap,0).y)/4.0)");
       const fun="\nvarying vec3 iceRadFront;\nvarying vec3 iceRadBack;\nvec3 iceRadiance(vec3 v,vec3 n){float rr="+rough+";vec3 d=normalize(mix(reflect(-v,n),n,pow4(rr)));d=envMapRotation*transformDirectionByInverseViewMatrix(d,viewMatrix);return textureCubeUV(envMap,d,rr).rgb*envMapIntensity;}\n";
       const lib=vertexLib.replace(cube.slice(cube.indexOf("float getFace"),cube.indexOf("vec3 bilinearCubeUV")),radlib);
       sh.vertexShader=orig.replace(vertexLib,lib+fun).replace("vViewPosition = - mvPosition.xyz;","vViewPosition = - mvPosition.xyz;\nvec3 iceV=normalize(vViewPosition);iceRadFront=iceRadiance(iceV,normalize(vNormal));iceRadBack=iceRadiance(iceV,-normalize(vNormal));");
       if(!sh.fragmentShader.includes(rad))throw Error("radiance anchor");
       sh.fragmentShader=sh.fragmentShader.replace("void main() {","varying vec3 iceRadFront;\nvarying vec3 iceRadBack;\nvoid main() {").replace(rad,"radiance += gl_FrontFacing ? iceRadFront : iceRadBack;");
      }

     }

}
 function make(orig,flat,mode){const m=orig.clone(),old=orig.onBeforeCompile,key=orig.customProgramCacheKey(),rv=literal(orig.roughness),mv=literal(orig.metalness);
 const iceIBL=flat&&mode==="earlypcf"&&[3,6,8,12,15,17,20].includes(s.getVariables().get("IceStage").getAsNumber())&&!!s.getLayer("").getRenderer().getThreeScene().environment;
 m.onBeforeCompile=function(shader,r){old.call(this,shader,r);let f=shader.fragmentShader,v=shader.vertexShader;
 try{
  const rf=C.roughnessmap_fragment.replace("float roughnessFactor = roughness;","float roughnessFactor = "+rv+";");
  const mf=C.metalnessmap_fragment.replace("float metalnessFactor = metalness;","float metalnessFactor = "+mv+";");
  if(!f.includes("#include <roughnessmap_fragment>")||!f.includes("#include <metalnessmap_fragment>"))throw Error("PBR anchors");
  f=f.replace("#include <roughnessmap_fragment>",rf).replace("#include <metalnessmap_fragment>",mf);
  if(flat&&vertexOK&&mode!=="constant"){
   if(!f.includes("#include <lights_pars_begin>")||!f.includes("#include <lights_physical_pars_fragment>")||!v.includes("#include <normal_vertex>"))throw Error("vertex anchors");
   f=f.replace("#include <lights_pars_begin>",macro+lp).replace("#include <lights_physical_pars_fragment>",ph);
   v=v.replace("void main() {",vp+"void main() {").replace("#include <normal_vertex>","#include <normal_vertex>\n"+vb);
  }
  
  if((mode==="pcf"||mode==="earlypcf")&&pcfOK)f=f.replace("#include <shadowmap_pars_fragment>",pcf);
  if(mode==="early"||mode==="earlypcf"){
   const c=C.lights_fragment_begin,i=c.indexOf("#if ( NUM_DIR_LIGHTS > 0 )"),j=c.indexOf("#if ( NUM_RECT_AREA_LIGHTS > 0 )",i);
   if(i<0||j<0)throw Error("dir chunk");
   let part=c.slice(i,j),a="getDirectionalLightInfo( directionalLight, directLight );",b="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";
   if(!part.includes(a)||!part.includes(b))throw Error("dir anchors");
   part=part.replace(a,a+"\nif(dot(geometryNormal,directLight.direction)>0.0){").replace(b,b+"\n}");
   f=f.replace("#include <lights_fragment_begin>",c.slice(0,i)+part+c.slice(j));
  }

  shader.fragmentShader=f;shader.vertexShader=v;
  if(iceIBL){const sh={fragmentShader:f,vertexShader:v};iceApplyIBL(sh,rv);shader.fragmentShader=sh.fragmentShader;shader.vertexShader=sh.vertexShader;st.stats.iblCompiled=(st.stats.iblCompiled||0)+1;}
  st.stats.compiled++;
 }catch(e){if(st.errors.length<8)st.errors.push(String(e));}
 };m.customProgramCacheKey=()=>key+"|ice136|"+rv+"|"+mv+"|"+flat+"|"+mode+"|ice203:"+iceIBL;return m}
 function release(){for(const a of st.records){if(a.mesh.material!==a.orig)a.mesh.material=a.orig;for(const m of a.variants.values())m.dispose();}st.records=[];st.root=null}
 function apply(){for(const a of st.records){const old=a.mesh.material;if(st.mode==="native"){a.orig.aoMapIntensity=old.aoMapIntensity;a.mesh.material=a.orig;continue}let m=a.variants.get(st.mode);if(!m){m=make(a.orig,a.flat,st.mode);a.variants.set(st.mode,m)}m.aoMapIntensity=old.aoMapIntensity;a.mesh.material=m}}
 st.select=function(mode){if(!["native","constant","vertex","pcf","early","earlypcf"].includes(mode))throw Error(mode);st.override=mode;if(st.mode!==mode){st.mode=mode;apply()}};
 st.tick=function(){const obj=names.flatMap(n=>s.getObjects(n))[0],root=obj?.get3DRendererObject();if(root===st.root)return;release();if(!root)return;
 let meshes=[];root.traverse(o=>{if(o.isMesh&&o.material?.isMeshStandardMaterial&&!o.material.isMeshPhysicalMaterial&&!o.material.normalMap&&!o.material.bumpMap&&!o.material.roughnessMap&&!o.material.metalnessMap&&Number.isFinite(o.material.roughness)&&Number.isFinite(o.material.metalness)&&!o.isSkinnedMesh&&!o.isInstancedMesh)meshes.push(o)});
 if(!meshes.length)return;st.root=root;st.mode=st.override||({3:"earlypcf",6:"earlypcf",8:"earlypcf",12:"earlypcf",15:"earlypcf",17:"earlypcf",20:"earlypcf"}[s.getVariables().get("IceStage").getAsNumber()]||"native");st.stats.eligible=meshes.length;st.stats.planar=0;
 for(const mesh of meshes){const orig=mesh.material,flat=orig.side===THREE.DoubleSide&&!orig.flatShading&&planar(mesh.geometry);if(flat)st.stats.planar++;st.records.push({mesh,orig,flat,variants:new Map()})}apply()};
 st.info=()=>({mode:st.mode,stats:{...st.stats},errors:st.errors.slice(),pcfOK,vertexOK});
 s.__iceStaticMaterial=st;const sr=s.getRenderer(),prev=sr.onSceneUnloaded;sr.onSceneUnloaded=function(...a){release();return prev.apply(this,a)};
}
s.__iceStaticMaterial.tick();
})(runtimeScene);
(function(s){
if(s.__iceEnvZero)return;
const sr=s.getRenderer(),old=sr.render,unload=sr.onSceneUnloaded,stats={skipped:0,native:0};
let qaDisabled=false;
const wrapped=function(...args){
 const n=s.getVariables().get("IceStage").getAsNumber(),sc=s.getLayer("").getRenderer()?.getThreeScene?.();
 if(!qaDisabled&&false&&sc?.environment&&sc.environmentIntensity===0){
  const env=sc.environment;sc.environment=null;stats.skipped++;
  try{return old.apply(this,args)}finally{sc.environment=env;}
 }
 stats.native++;return old.apply(this,args);
};
sr.render=wrapped;sr.onSceneUnloaded=function(...args){if(sr.render===wrapped)sr.render=old;sr.onSceneUnloaded=unload;return unload.apply(this,args);};
s.__iceEnvZero={stats,select(enabled){qaDisabled=!enabled}};
})(runtimeScene);

// Ice Age: stage-owned GPU residency, adapted from Barney MERGE319 / BARNEY238.
// Keep shared skyboxes, HUD, live textures and CPU resource caches intact.
(function(s){
 const sc=s.getLayer("")?.getRenderer()?.getThreeScene?.();if(!sc)return;
 let st=s.__icePhaseGpu;
 if(!st){
  st=s.__icePhaseGpu={root:null,stage:-1,geometries:new Set(),textures:new Set(),stats:{transitions:0,geometries:0,textures:0,shadowTargets:0,errors:[]}};
  const sr=s.getRenderer(),unload=sr.onSceneUnloaded;
  sr.onSceneUnloaded=function(...a){
   try{sc.traverse(o=>{if(!o.isLight||!o.shadow)return;const sh=o.shadow;if(sh.map){sh.map.dispose();sh.map=null;st.stats.shadowTargets++}if(sh.mapPass){sh.mapPass.dispose();sh.mapPass=null}sh.needsUpdate=true})}
   finally{st.geometries.clear();st.textures.clear();return unload.apply(this,a)}
  };
 }
 const n=s.getVariables().get("IceStage").getAsNumber(),name={3:"IceGlacier",6:"IceGlacier",8:"IceGlacier",12:"IceIILongGlacier",15:"IceIIMidGlacier",17:"IceIIMidGlacier",20:"IceGlacier"}[n],root=name?s.getObjects(name)[0]?.get3DRendererObject():null;
 if(st.stage===n&&st.root===root)return;
 const gs=new Set(),ts=new Set(),liveG=new Set(),liveT=new Set();
 function collect(o,g,t){if(!o.isMesh)return;if(o.geometry)g.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])if(m)for(const x of Object.values(m))if(x?.isTexture&&!x.isRenderTargetTexture)t.add(x)}
 sc.traverse(o=>collect(o,liveG,liveT));if(sc.background?.isTexture)liveT.add(sc.background);if(sc.environment?.isTexture)liveT.add(sc.environment);
 root?.traverse(o=>collect(o,gs,ts));
 try{
  for(const g of st.geometries)if(!liveG.has(g)){g.dispose();st.stats.geometries++}
  for(const t of st.textures)if(!liveT.has(t)){t.dispose();st.stats.textures++}
  if(st.stage>=0)st.stats.transitions++;
 }catch(e){if(st.stats.errors.length<8)st.stats.errors.push(String(e))}
 st.stage=n;st.root=root;st.geometries=gs;st.textures=ts;
})(runtimeScene);
// ICE203: retain original SMAA weights and threshold; optimize only search coordinate arithmetic.
(function(s){
 const lr=s.getLayer("")?.getRenderer(),c=lr?.getThreeEffectComposer?.(),p=c?.passes.find(x=>x._materialWeights);
 let st=s.__iceSMAASearch;
 if(!st){
  st=s.__iceSMAASearch={pass:null,material:null,original:null,optimized:null,active:false,applied:0,errors:[]};
  st.restore=()=>{if(st.active&&st.material?.fragmentShader===st.optimized){st.material.fragmentShader=st.original;st.material.needsUpdate=true}st.active=false};
  const sr=s.getRenderer(),unload=sr.onSceneUnloaded;
  sr.onSceneUnloaded=function(...a){st.restore();return unload.apply(this,a)};
 }
 if(st.pass!==p||st.material!==p?._materialWeights){
  st.restore();st.pass=p;st.material=p?._materialWeights;st.original=st.material?.fragmentShader;st.optimized=null;
  const src=st.original,a="d = d / resolution.x - pixcoord.x;",b="d = d / resolution.y - pixcoord.y;";
  if(typeof src==="string"&&src.includes(a)&&src.includes(b))st.optimized=src.replace(a,"d = d * (1.0 / resolution.x) - pixcoord.x;").replace(b,"d = d * (1.0 / resolution.y) - pixcoord.y;");
 }
 const v=s.getGame().getVariables(),enable=THREE.REVISION==="185"&&!!st.optimized&&v.get("GabsGraphicsRenderScale").getAsNumber()===4&&v.get("GabsGraphicsAA").getAsNumber()===4&&[3,6,8,12,15,17,20].includes(s.getVariables().get("IceStage").getAsNumber());
 if(enable&&!st.active&&st.material.fragmentShader===st.original){st.material.fragmentShader=st.optimized;st.material.needsUpdate=true;st.active=true;st.applied++}
 else if(!enable)st.restore();
})(runtimeScene);
};
gdjs.iceage2Code.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustResumed(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(170).getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(170).setNumber(0);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Seletor de fases", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(169).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.storage.readNumberFromJSONFile("GabsHorrorInterface", "LimiteFPS", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(168));
}
{runtimeScene.getGame().getVariables().getFromIndex(168).setNumber(Math.max(0, Math.round(runtimeScene.getGame().getVariables().getFromIndex(168).getAsNumber())));
}
{gdjs.evtsExt__GabsPause__AplicarFPS.func(runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(168).getAsNumber(), null);
}
{runtimeScene.getGame().getVariables().getFromIndex(169).setNumber(1);
}
}

}


{


gdjs.iceage2Code.eventsList1(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustResumed(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].ActivateControl(true, null);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].ActivateControl(true, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(3);
}
{gdjs.evtsExt__MousePointerLock__ExitPointerLock.func(runtimeScene, null);
}
{gdjs.evtTools.input.showCursor(runtimeScene);
}
{gdjs.evtTools.input.touchSimulateMouse(runtimeScene, true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustResumed(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(runtimeScene.getScene().getVariables().getFromIndex(12).getAsNumber() + 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(14).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(14).getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(13).getAsNumber() + 250);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FPSCounter"), gdjs.iceage2Code.GDFPSCounterObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(15).setNumber(Math.round(runtimeScene.getScene().getVariables().getFromIndex(12).getAsNumber() * 1000 / Math.max(1, runtimeScene.getScene().getVariables().getFromIndex(14).getAsNumber() - runtimeScene.getScene().getVariables().getFromIndex(13).getAsNumber())));
}
{for(var i = 0, len = gdjs.iceage2Code.GDFPSCounterObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDFPSCounterObjects1[i].setString(gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber()) + " FPS");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(runtimeScene.getScene().getVariables().getFromIndex(14).getAsNumber());
}
{for(var i = 0, len = gdjs.iceage2Code.GDFPSCounterObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDFPSCounterObjects1[i].setX(gdjs.evtTools.window.getGameResolutionWidth(runtimeScene) - (gdjs.iceage2Code.GDFPSCounterObjects1[i].getWidth()) - 16);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 3);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.runtimeScene.createObjectsFromExternalLayout(runtimeScene, "Mapa iceage2_02", 0, 0, 0);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", true);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBloodTextObjects1Objects, 430, 90, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].setZOrder(11);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 4);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects, 160, 0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setAnimationName("Source3");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setWidth(960);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setHeight(720);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setZOrder(0);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(4);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/iceage2-port/ICEII_sound_01.mp3", false, 65, 1);
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 5);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects, 160, 0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setAnimationName("Source4");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setWidth(960);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setHeight(720);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setZOrder(0);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects, 857.5, 595.5, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setAnimationName("Frame15");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setWidth(229.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setHeight(103.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setZOrder(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(5);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 6);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.runtimeScene.createObjectsFromExternalLayout(runtimeScene, "Mapa iceage2_05", 0, 0, 0);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(6);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", true);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 7);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects, 160, 0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setAnimationName("Source6");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setWidth(960);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setHeight(720);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setZOrder(0);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(7);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 8);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.runtimeScene.createObjectsFromExternalLayout(runtimeScene, "Mapa iceage2_07", 0, 0, 0);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(8);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", true);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects, 522, 590, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setAnimationName("Frame29");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setWidth(236);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setHeight(62);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setZOrder(10);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].hide();
}
}
{runtimeScene.getScene().getVariables().getFromIndex(18).setNumber(0);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIEmptyCaveObjects1Objects, 490, 180, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].setZOrder(11);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceIIEmptyTimer");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].getBehavior("Object3D").setRotationX(0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].getBehavior("Object3D").setRotationX(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 9);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects, 160, 0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setAnimationName("Secret0");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setWidth(960);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setHeight(720);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setZOrder(0);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects, 926.5, 646.5, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setAnimationName("Frame26");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setWidth(112.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setHeight(48.0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setZOrder(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(9);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{runtimeScene.getScene().getVariables().getFromIndex(17).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(19).setNumber(0);
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 10);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects, 160, 0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setAnimationName("Source9");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setWidth(960);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setHeight(720);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setZOrder(0);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(10);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/iceage2-port/ICEII_sound_01.mp3", false, 65, 1);
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 11);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects, 160, 0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setAnimationName("Source10");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setWidth(960);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setHeight(720);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setZOrder(0);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects, 871.0, 598.5, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setAnimationName("Frame15");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setWidth(229.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setHeight(103.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setZOrder(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(11);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 12);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.runtimeScene.createObjectsFromExternalLayout(runtimeScene, "Mapa iceage2_11", 0, 0, 0);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(12);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", true);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 13);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects, 160, 0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setAnimationName("Source12");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setWidth(960);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setHeight(720);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setZOrder(0);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(13);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/iceage2-port/ICEII_sound_01.mp3", false, 65, 1);
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 14);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects, 160, 0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setAnimationName("Source13");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setWidth(960);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setHeight(720);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setZOrder(0);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects, 940.0, 67.5, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setAnimationName("Frame72");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setWidth(147.0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setHeight(48.0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setZOrder(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(14);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "assets/iceage2-port/ICEII_sound_06.mp3", 140, true, 65, 1);
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 15);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.runtimeScene.createObjectsFromExternalLayout(runtimeScene, "Mapa iceage2_14", 0, 0, 0);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(15);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", true);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{runtimeScene.getScene().getVariables().getFromIndex(17).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(19).setNumber(0);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIILateDialogueObjects1Objects, 220, 96, "IceScreen");
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects, 1000, 620, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setAnimationName("Frame26");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setWidth(112.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setHeight(48);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].setString("Сид: Я фЛыФАл КОкоЙ крИк! Но... ХдЕ фСе?");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 16);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects, 160, 0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setAnimationName("Source15");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setWidth(960);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setHeight(720);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setZOrder(0);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects, 871.0, 598.5, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setAnimationName("Frame15");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setWidth(229.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setHeight(103.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setZOrder(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(16);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 17);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.runtimeScene.createObjectsFromExternalLayout(runtimeScene, "Mapa iceage2_16", 0, 0, 0);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(17);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", true);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 18);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects, 160, 0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setAnimationName("Source17");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setWidth(960);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setHeight(720);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setZOrder(0);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects, 863.5, 595.5, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setAnimationName("Frame15");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setWidth(229.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setHeight(103.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setZOrder(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(18);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 19);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects, 160, 0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setAnimationName("Source18");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setWidth(960);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setHeight(720);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setZOrder(0);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects, 877.0, 588.0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setAnimationName("Frame71");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setWidth(202.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setHeight(84.0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setZOrder(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(19);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 21);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects, 160, 0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setAnimationName("Source20");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setWidth(960);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setHeight(720);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setZOrder(0);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(21);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 22);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIICutsceneObjects1Objects, 160, 0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setAnimationName("Source21");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setWidth(960);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setHeight(720);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setZOrder(0);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIINextObjects1Objects, 935.5, 69.0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setAnimationName("Frame72");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setWidth(147.0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setHeight(48.0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].setZOrder(1);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(22);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "assets/iceage2-port/ICEII_sound_05.mp3", 140, true, 65, 1);
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 20);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceDiego"), gdjs.iceage2Code.GDIceDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceGlacier"), gdjs.iceage2Code.GDIceGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodMark"), gdjs.iceage2Code.GDIceIIBloodMarkObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossHead"), gdjs.iceage2Code.GDIceIIBossHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFireStick"), gdjs.iceage2Code.GDIceIIFireStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongGlacier"), gdjs.iceage2Code.GDIceIILongGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMidGlacier"), gdjs.iceage2Code.GDIceIIMidGlacierObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIMoveStick"), gdjs.iceage2Code.GDIceIIMoveStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerHead"), gdjs.iceage2Code.GDIceIIPlayerHeadObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStorySid"), gdjs.iceage2Code.GDIceIIStorySidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodMarkObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMidGlacierObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStorySidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStorySidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIMoveStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMoveStickObjects1[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.iceage2Code.GDIceIIFireStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFireStickObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 140);
}
{gdjs.evtTools.runtimeScene.createObjectsFromExternalLayout(runtimeScene, "Mapa iceage2_19", 0, 0, 0);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(20);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceStageTimer");
}
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / AmbientLight", "color", "209;231;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / AmbientLight", "intensity", 0.28);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "skyColor", "203;230;255");
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / HemisphereLight", "groundColor", "165;210;225");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / HemisphereLight", "intensity", 0.8);
}
{gdjs.evtTools.camera.setLayerEffectStringParameter(runtimeScene, "", "Ice / DirectionalLight", "color", "241;248;255");
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / DirectionalLight", "intensity", 1.6);
}
{gdjs.evtTools.camera.setLayerEffectDoubleParameter(runtimeScene, "", "Ice / ToneMapping", "exposure", 1.1);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / SidSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / RedSkybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", false);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Ice / Skybox", true);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "timestamp"));
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBossPlayerObjects1Objects, 427.0, 325.5, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].setAnimationName("Frame70");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].setWidth(154.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].setHeight(175.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].setZOrder(2);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBossEnemyObjects1Objects, 589.0, 397.5, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].setAnimationName("Frame73");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].setWidth(165.0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].setHeight(214.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].setZOrder(2);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBossHeadObjects1Objects, 964.0, 498.0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].setAnimationName("Frame78");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].setWidth(136.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].setHeight(145.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].setZOrder(3);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIPlayerHeadObjects1Objects, 191.5, 510.0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].setAnimationName("Frame81");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].setWidth(144.0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].setHeight(117.0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].setZOrder(3);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].setX(265);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerHeadObjects1[i].setY(525);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].setX(870);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossHeadObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossHeadObjects1[i].setY(525);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIPlayerLifeObjects1Objects, 300, 657, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].setZOrder(5);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBossLifeObjects1Objects, 905, 657, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].setZOrder(5);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(20).setNumber(100);
}
{runtimeScene.getScene().getVariables().getFromIndex(21).setNumber(100);
}
{runtimeScene.getScene().getVariables().getFromIndex(22).setNumber(252);
}
{runtimeScene.getScene().getVariables().getFromIndex(23).setNumber(151);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceIIShot");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceIIHit");
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "assets/iceage2-port/ICEII_sound_04.mp3", 140, true, 65, 1);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBossPlayerShadowObjects1Objects, 0, 0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].setAnimationName("Shadow");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].setWidth(90);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].setHeight(30);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].setZOrder(1);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBossEnemyShadowObjects1Objects, 0, 0, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].setAnimationName("Shadow");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].setWidth(90);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].setHeight(30);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].setZOrder(1);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}

{ //Subevents
gdjs.iceage2Code.eventsList2(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].setX(gdjs.iceage2Code.GDIceIISidObjects1[i].getX() + (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].getBehavior("Animation").setAnimationName("Frame4");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 1, "Primary", "Right", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].setX(gdjs.iceage2Code.GDIceIISidObjects1[i].getX() + (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].getBehavior("Animation").setAnimationName("Frame4");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].setX(gdjs.iceage2Code.GDIceIISidObjects1[i].getX() - (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].getBehavior("Animation").setAnimationName("Frame12");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 1, "Primary", "Left", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].setX(gdjs.iceage2Code.GDIceIISidObjects1[i].getX() - (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].getBehavior("Animation").setAnimationName("Frame12");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIISidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIISidObjects1[0].getX()) < 332);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIISidObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].setX(332);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIISidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIISidObjects1[0].getX()) > 3819);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIISidObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].setX(3819);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIISidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIISidObjects1[0].getBehavior("Object3D").getZ()) <= 148.1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(390);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsButtonPressed.func(runtimeScene, 1, "A", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIISidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIISidObjects1[0].getBehavior("Object3D").getZ()) <= 148.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(390);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(2).sub(920 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].getBehavior("Object3D").setZ(gdjs.iceage2Code.GDIceIISidObjects1[i].getBehavior("Object3D").getZ() + (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIISidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIISidObjects1[0].getBehavior("Object3D").getZ()) < 148.0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIISidObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].getBehavior("Object3D").setZ(148.0);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, gdjs.evtTools.common.clamp((( gdjs.iceage2Code.GDIceIISidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIISidObjects1[0].getX()), 380, 3620), "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, 640, "", 0);
}
{gdjs.scene3d.camera.setCameraZ(runtimeScene, 205, "", 0);
}
{gdjs.evtTools.camera.setCameraRotation(runtimeScene, 0, "", 0);
}
{gdjs.scene3d.camera.setCameraRotationX(runtimeScene, 90, "", 0);
}
{gdjs.scene3d.camera.setFov(runtimeScene, 50, "", 0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].setX((( gdjs.iceage2Code.GDIceIISidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIISidObjects1[0].getX()));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].setY((( gdjs.iceage2Code.GDIceIISidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIISidObjects1[0].getY()));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].getBehavior("Animation").setAnimationName((( gdjs.iceage2Code.GDIceIISidObjects1.length === 0 ) ? "" :gdjs.iceage2Code.GDIceIISidObjects1[0].getBehavior("Animation").getAnimationName()));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].setX(gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].getX() + (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].getBehavior("Animation").setAnimationName("Frame16");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 1, "Primary", "Right", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].setX(gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].getX() + (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].getBehavior("Animation").setAnimationName("Frame16");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].setX(gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].getX() - (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].getBehavior("Animation").setAnimationName("Frame16");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 1, "Primary", "Left", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].setX(gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].getX() - (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].getBehavior("Animation").setAnimationName("Frame16");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIChaseSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIChaseSidObjects1[0].getX()) < 477);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIIChaseSidObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].setX(477);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIChaseSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIChaseSidObjects1[0].getX()) > 3950);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIIChaseSidObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].setX(3950);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIChaseSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIChaseSidObjects1[0].getBehavior("Object3D").getZ()) <= 148.1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(364);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsButtonPressed.func(runtimeScene, 1, "A", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIChaseSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIChaseSidObjects1[0].getBehavior("Object3D").getZ()) <= 148.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(364);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(2).sub(920 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].getBehavior("Object3D").setZ(gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].getBehavior("Object3D").getZ() + (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIChaseSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIChaseSidObjects1[0].getBehavior("Object3D").getZ()) < 148.0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIIChaseSidObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].getBehavior("Object3D").setZ(148.0);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, gdjs.evtTools.common.clamp((( gdjs.iceage2Code.GDIceIIChaseSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIChaseSidObjects1[0].getX()), 380, 3620), "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, 640, "", 0);
}
{gdjs.scene3d.camera.setCameraZ(runtimeScene, 205, "", 0);
}
{gdjs.evtTools.camera.setCameraRotation(runtimeScene, 0, "", 0);
}
{gdjs.scene3d.camera.setCameraRotationX(runtimeScene, 90, "", 0);
}
{gdjs.scene3d.camera.setFov(runtimeScene, 50, "", 0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].setX((( gdjs.iceage2Code.GDIceIIChaseSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIChaseSidObjects1[0].getX()));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].setY((( gdjs.iceage2Code.GDIceIIChaseSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIChaseSidObjects1[0].getY()));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].getBehavior("Animation").setAnimationName((( gdjs.iceage2Code.GDIceIIChaseSidObjects1.length === 0 ) ? "" :gdjs.iceage2Code.GDIceIIChaseSidObjects1[0].getBehavior("Animation").getAnimationName()));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].setX(gdjs.iceage2Code.GDIceIIMannyObjects1[i].getX() + (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].getBehavior("Animation").setAnimationName("Frame10");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 1, "Primary", "Right", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].setX(gdjs.iceage2Code.GDIceIIMannyObjects1[i].getX() + (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].getBehavior("Animation").setAnimationName("Frame10");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].setX(gdjs.iceage2Code.GDIceIIMannyObjects1[i].getX() - (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].getBehavior("Animation").setAnimationName("Frame2");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 1, "Primary", "Left", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].setX(gdjs.iceage2Code.GDIceIIMannyObjects1[i].getX() - (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].getBehavior("Animation").setAnimationName("Frame2");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getX()) < 309);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIIMannyObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].setX(309);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getX()) > 3950);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIIMannyObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].setX(3950);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getBehavior("Object3D").getZ()) <= 127.6);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(52);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsButtonPressed.func(runtimeScene, 1, "A", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getBehavior("Object3D").getZ()) <= 127.6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(52);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(2).sub(920 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].getBehavior("Object3D").setZ(gdjs.iceage2Code.GDIceIIMannyObjects1[i].getBehavior("Object3D").getZ() + (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getBehavior("Object3D").getZ()) < 127.5);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIIMannyObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].getBehavior("Object3D").setZ(127.5);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, gdjs.evtTools.common.clamp((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getX()), 380, 3620), "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, 640, "", 0);
}
{gdjs.scene3d.camera.setCameraZ(runtimeScene, 205, "", 0);
}
{gdjs.evtTools.camera.setCameraRotation(runtimeScene, 0, "", 0);
}
{gdjs.scene3d.camera.setCameraRotationX(runtimeScene, 90, "", 0);
}
{gdjs.scene3d.camera.setFov(runtimeScene, 50, "", 0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].setX((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getX()));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].setY((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getY()));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].getBehavior("Animation").setAnimationName((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? "" :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getBehavior("Animation").getAnimationName()));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].setX(gdjs.iceage2Code.GDIceIISidObjects1[i].getX() + (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].getBehavior("Animation").setAnimationName("Frame4");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].setX(gdjs.iceage2Code.GDIceIISidObjects1[i].getX() - (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIISidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIISidObjects1[i].getBehavior("Animation").setAnimationName("Frame12");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIISidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIISidObjects1[0].getBehavior("Object3D").getZ()) <= 148.1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(390);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].setX(gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].getX() + (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].getBehavior("Animation").setAnimationName("Frame16");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].setX(gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].getX() - (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaseSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaseSidObjects1[i].getBehavior("Animation").setAnimationName("Frame16");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIChaseSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIChaseSidObjects1[0].getBehavior("Object3D").getZ()) <= 148.1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(364);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].setX(gdjs.iceage2Code.GDIceIIMannyObjects1[i].getX() + (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].getBehavior("Animation").setAnimationName("Frame10");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].setX(gdjs.iceage2Code.GDIceIIMannyObjects1[i].getX() - (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIMannyObjects1[i].getBehavior("Animation").setAnimationName("Frame2");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getBehavior("Object3D").getZ()) <= 127.6);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(52);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIISidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIISidObjects1[0].getX()) >= 3660);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(4);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "IceStageTimer") >= 3;
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(5);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIChaserObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIChaserObjects1[i].setX(gdjs.iceage2Code.GDIceIIChaserObjects1[i].getX() + (252 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIChaser"), gdjs.iceage2Code.GDIceIIChaserObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.abs((( gdjs.iceage2Code.GDIceIIChaseSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIChaseSidObjects1[0].getX()) - (( gdjs.iceage2Code.GDIceIIChaserObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIChaserObjects1[0].getX())) < 160);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(16).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(7);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIChaseSid"), gdjs.iceage2Code.GDIceIIChaseSidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIChaseSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIChaseSidObjects1[0].getX()) >= 3900);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(7);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 7);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "IceStageTimer") >= 5;
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(8);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.min(Math.abs((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getX()) - 880), Math.abs((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getX()) - 1997)) < 120);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(174409340);
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceIIEmptyTimer");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.abs((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getX()) - 3036) < 120);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(174411412);
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(9);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getX()) >= 3900);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(10);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 10);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "IceStageTimer") >= 3;
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(11);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getWidth()));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getHeight()));
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(6);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return"));
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(19).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getWidth()));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getHeight()));
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(17).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 11);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getWidth()));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getHeight()));
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(12);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(174421604);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(6);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(174422676);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(19).getAsNumber() == 1);
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(17).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(19).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 11);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(174424172);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(12);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(17).getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setAnimationName("Secret1");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setWidth(960);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setHeight(720);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(17).getAsNumber() == 2);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setAnimationName("Secret2");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setWidth(960);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setHeight(720);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(17).getAsNumber() == 3);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setAnimationName("Secret3");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setWidth(960);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setHeight(720);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(17).getAsNumber() == 4);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIICutscene"), gdjs.iceage2Code.GDIceIICutsceneObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setAnimationName("Secret4");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setWidth(960);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICutsceneObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICutsceneObjects1[i].setHeight(720);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(17).getAsNumber() >= 5);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(8);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.min(Math.min(Math.abs((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getX()) - 880), Math.abs((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getX()) - 1997)), Math.abs((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getX()) - 3036)) < 120);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.min(Math.min(Math.abs((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getX()) - 880), Math.abs((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getX()) - 1997)), Math.abs((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getX()) - 3036)) >= 120);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIINextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIINextObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.min(Math.abs((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getX()) - 880), Math.abs((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getX()) - 1997)) < 120);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getWidth()));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getHeight()));
}
}
}
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceIIEmptyTimer");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIManny"), gdjs.iceage2Code.GDIceIIMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.abs((( gdjs.iceage2Code.GDIceIIMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIMannyObjects1[0].getX()) - 3036) < 120);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getWidth()));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getHeight()));
}
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(9);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "IceIIEmptyTimer") >= 2;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIEmptyCave"), gdjs.iceage2Code.GDIceIIEmptyCaveObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEmptyCaveObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].setX(gdjs.iceage2Code.GDIceIILongMannyObjects1[i].getX() + (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].getBehavior("Animation").setAnimationName("Frame57");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].setX(gdjs.iceage2Code.GDIceIILongMannyObjects1[i].getX() + (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].getBehavior("Animation").setAnimationName("Frame57");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 1, "Primary", "Right", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].setX(gdjs.iceage2Code.GDIceIILongMannyObjects1[i].getX() + (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].getBehavior("Animation").setAnimationName("Frame57");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].setX(gdjs.iceage2Code.GDIceIILongMannyObjects1[i].getX() - (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].getBehavior("Animation").setAnimationName("Frame57");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].setX(gdjs.iceage2Code.GDIceIILongMannyObjects1[i].getX() - (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].getBehavior("Animation").setAnimationName("Frame57");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 1, "Primary", "Left", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].setX(gdjs.iceage2Code.GDIceIILongMannyObjects1[i].getX() - (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].getBehavior("Animation").setAnimationName("Frame57");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIILongMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIILongMannyObjects1[0].getX()) < 684);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIILongMannyObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].setX(684);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIILongMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIILongMannyObjects1[0].getX()) > 13880);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIILongMannyObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].setX(13880);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIILongMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIILongMannyObjects1[0].getBehavior("Object3D").getZ()) <= 166.6);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(130);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIILongMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIILongMannyObjects1[0].getBehavior("Object3D").getZ()) <= 166.6);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(130);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsButtonPressed.func(runtimeScene, 1, "A", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIILongMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIILongMannyObjects1[0].getBehavior("Object3D").getZ()) <= 166.6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(130);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(2).sub(920 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].getBehavior("Object3D").setZ(gdjs.iceage2Code.GDIceIILongMannyObjects1[i].getBehavior("Object3D").getZ() + (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIILongMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIILongMannyObjects1[0].getBehavior("Object3D").getZ()) < 166.5);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIILongMannyObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILongMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongMannyObjects1[i].getBehavior("Object3D").setZ(166.5);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, gdjs.evtTools.common.clamp((( gdjs.iceage2Code.GDIceIILongMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIILongMannyObjects1[0].getX()), 380, 13680), "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, 640, "", 0);
}
{gdjs.scene3d.camera.setCameraZ(runtimeScene, 205, "", 0);
}
{gdjs.evtTools.camera.setCameraRotation(runtimeScene, 0, "", 0);
}
{gdjs.scene3d.camera.setCameraRotationX(runtimeScene, 90, "", 0);
}
{gdjs.scene3d.camera.setFov(runtimeScene, 50, "", 0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].setX((( gdjs.iceage2Code.GDIceIILongMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIILongMannyObjects1[0].getX()));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].setY((( gdjs.iceage2Code.GDIceIILongMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIILongMannyObjects1[0].getY()));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].getBehavior("Animation").setAnimationName((( gdjs.iceage2Code.GDIceIILongMannyObjects1.length === 0 ) ? "" :gdjs.iceage2Code.GDIceIILongMannyObjects1[0].getBehavior("Animation").getAnimationName()));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].setX(gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].getX() + (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].getBehavior("Animation").setAnimationName("Frame62");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].setX(gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].getX() + (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].getBehavior("Animation").setAnimationName("Frame62");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 1, "Primary", "Right", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].setX(gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].getX() + (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].getBehavior("Animation").setAnimationName("Frame62");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].setX(gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].getX() - (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].getBehavior("Animation").setAnimationName("Frame62");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].setX(gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].getX() - (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].getBehavior("Animation").setAnimationName("Frame62");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 1, "Primary", "Left", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].setX(gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].getX() - (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].getBehavior("Animation").setAnimationName("Frame62");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIFinalSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIFinalSidObjects1[0].getX()) < 543);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIIFinalSidObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].setX(543);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIFinalSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIFinalSidObjects1[0].getX()) > 9050);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIIFinalSidObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].setX(9050);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIFinalSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIFinalSidObjects1[0].getBehavior("Object3D").getZ()) <= 148.1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(130);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIFinalSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIFinalSidObjects1[0].getBehavior("Object3D").getZ()) <= 148.1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(130);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsButtonPressed.func(runtimeScene, 1, "A", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIFinalSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIFinalSidObjects1[0].getBehavior("Object3D").getZ()) <= 148.1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(130);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(2).sub(920 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].getBehavior("Object3D").setZ(gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].getBehavior("Object3D").getZ() + (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIFinalSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIFinalSidObjects1[0].getBehavior("Object3D").getZ()) < 148.0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIIFinalSidObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIFinalSidObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIFinalSidObjects1[i].getBehavior("Object3D").setZ(148.0);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, gdjs.evtTools.common.clamp((( gdjs.iceage2Code.GDIceIIFinalSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIFinalSidObjects1[0].getX()), 380, 8850), "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, 640, "", 0);
}
{gdjs.scene3d.camera.setCameraZ(runtimeScene, 205, "", 0);
}
{gdjs.evtTools.camera.setCameraRotation(runtimeScene, 0, "", 0);
}
{gdjs.scene3d.camera.setCameraRotationX(runtimeScene, 90, "", 0);
}
{gdjs.scene3d.camera.setFov(runtimeScene, 50, "", 0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIContactShadow"), gdjs.iceage2Code.GDIceIIContactShadowObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].setX((( gdjs.iceage2Code.GDIceIIFinalSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIFinalSidObjects1[0].getX()));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].setY((( gdjs.iceage2Code.GDIceIIFinalSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIFinalSidObjects1[0].getY()));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIContactShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIContactShadowObjects1[i].getBehavior("Animation").setAnimationName((( gdjs.iceage2Code.GDIceIIFinalSidObjects1.length === 0 ) ? "" :gdjs.iceage2Code.GDIceIIFinalSidObjects1[0].getBehavior("Animation").getAnimationName()));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILongDiegoObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].setX(gdjs.iceage2Code.GDIceIILongDiegoObjects1[i].getX() + (312 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIILongDiego"), gdjs.iceage2Code.GDIceIILongDiegoObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIILongManny"), gdjs.iceage2Code.GDIceIILongMannyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.abs((( gdjs.iceage2Code.GDIceIILongMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIILongMannyObjects1[0].getX()) - (( gdjs.iceage2Code.GDIceIILongDiegoObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIILongDiegoObjects1[0].getX())) < 160);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(13);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 13);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "IceStageTimer") >= 5;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber() == 1);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(14);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 13);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "IceStageTimer") >= 5;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(15);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 15);
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.setCameraX(runtimeScene, 380, "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, 640, "", 0);
}
{gdjs.scene3d.camera.setCameraZ(runtimeScene, 205, "", 0);
}
{gdjs.scene3d.camera.setCameraRotationX(runtimeScene, 90, "", 0);
}
{gdjs.scene3d.camera.setFov(runtimeScene, 50, "", 0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].setX(gdjs.iceage2Code.GDIceIIEvilMannyObjects1[i].getX() + (300 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIEvilManny"), gdjs.iceage2Code.GDIceIIEvilMannyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.abs((( gdjs.iceage2Code.GDIceIIFinalSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIFinalSidObjects1[0].getX()) - (( gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIEvilMannyObjects1[0].getX())) < 200);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(14);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIFinalSid"), gdjs.iceage2Code.GDIceIIFinalSidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIFinalSidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIFinalSidObjects1[0].getX()) >= 9000);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(18);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 21);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "IceStageTimer") >= 3;
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(22);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 15);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return"));
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(19).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 15);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getWidth()));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getHeight()));
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(17).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(19).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 15);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(174491260);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(19).getAsNumber() == 1);
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(17).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(19).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 15);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(17).getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].setString("Мэнни.ехе: Попался!");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 15);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(17).getAsNumber() == 2);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIILateDialogue"), gdjs.iceage2Code.GDIceIILateDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIStoryManny"), gdjs.iceage2Code.GDIceIIStoryMannyObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIILateDialogueObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIILateDialogueObjects1[i].setString("Сид: АаАаааААааАаААаААа!!!");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIStoryMannyObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 15);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(17).getAsNumber() >= 3);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(16);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 16);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getWidth()));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getHeight()));
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(17);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 16);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(174498396);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(17);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 18);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getWidth()));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getHeight()));
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(19);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 18);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(174501540);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(19);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 19);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getWidth()));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getHeight()));
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(20);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 19);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(174504676);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(20);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 14);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getWidth()));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getHeight()));
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(16).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(3);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 14);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(174508020);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(16).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(3);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIINext"), gdjs.iceage2Code.GDIceIINextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 22);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorX(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointX("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getWidth()));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) >= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.input.getCursorY(runtimeScene, "IceScreen", 0) <= (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getPointY("")) + (( gdjs.iceage2Code.GDIceIINextObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIINextObjects1[0].getHeight()));
}
}
}
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.iceage2Code.eventsList3(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 22);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(174513180);
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.iceage2Code.eventsList4(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.setCameraX(runtimeScene, 380, "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, 640, "", 0);
}
{gdjs.scene3d.camera.setCameraZ(runtimeScene, 470, "", 0);
}
{gdjs.scene3d.camera.setCameraRotationX(runtimeScene, 68, "", 0);
}
{gdjs.scene3d.camera.setFov(runtimeScene, 50, "", 0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].setX(gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].getX() - (245 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].setX(gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].getX() + (245 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].setY(gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].getY() - (245 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].setY(gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].getY() + (245 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 2, "Primary", "Left", null);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].setX(gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].getX() - (245 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 2, "Primary", "Right", null);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].setX(gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].getX() + (245 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 2, "Primary", "Up", null);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].setY(gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].getY() - (245 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 2, "Primary", "Down", null);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].setY(gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].getY() + (245 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].setX(gdjs.evtTools.common.clamp((gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].getPointX("")), 160, 1120 - (gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].getWidth())));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].setY(gdjs.evtTools.common.clamp((gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].getPointY("")), 0, 495 - (gdjs.iceage2Code.GDIceIIBossPlayerObjects1[i].getHeight())));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].setX(gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].getX() + (runtimeScene.getScene().getVariables().getFromIndex(22).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].setY(gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].getY() + (runtimeScene.getScene().getVariables().getFromIndex(23).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects1[0].getPointX("")) < 160);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIIBossEnemyObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].setX(160);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(22).setNumber(Math.abs(runtimeScene.getScene().getVariables().getFromIndex(22).getAsNumber()));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects1[0].getPointX("")) > 1120 - (( gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects1[0].getWidth()));
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIIBossEnemyObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].setX(1120 - (gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].getWidth()));
}
}
{runtimeScene.getScene().getVariables().getFromIndex(22).setNumber(-(Math.abs(runtimeScene.getScene().getVariables().getFromIndex(22).getAsNumber())));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects1[0].getPointY("")) < 0);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIIBossEnemyObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].setY(0);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(23).setNumber(Math.abs(runtimeScene.getScene().getVariables().getFromIndex(23).getAsNumber()));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects1[0].getPointY("")) > 495 - (( gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects1[0].getHeight()));
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.iceage2Code.GDIceIIBossEnemyObjects1 */
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].setY(495 - (gdjs.iceage2Code.GDIceIIBossEnemyObjects1[i].getHeight()));
}
}
{runtimeScene.getScene().getVariables().getFromIndex(23).setNumber(-(Math.abs(runtimeScene.getScene().getVariables().getFromIndex(23).getAsNumber())));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "IceIIShot") >= 0.22;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.iceage2Code.GDIceIIBulletObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBulletObjects1Objects, (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getCenterXInScene()) - 8.25, (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getCenterYInScene()) - 30.75, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setAnimationName("Frame74");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setWidth(16.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setHeight(61.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setZOrder(4);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(0)).setNumber(0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(1)).setNumber(-620);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(2)).setNumber(0);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceIIShot");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "IceIIShot") >= 0.22;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.iceage2Code.GDIceIIBulletObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBulletObjects1Objects, (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getCenterXInScene()) - 8.25, (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getCenterYInScene()) - 30.75, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setAnimationName("Frame75");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setWidth(16.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setHeight(61.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setZOrder(4);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(0)).setNumber(0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(1)).setNumber(620);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(2)).setNumber(0);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceIIShot");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "IceIIShot") >= 0.22;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.iceage2Code.GDIceIIBulletObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBulletObjects1Objects, (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getCenterXInScene()) - 30.75, (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getCenterYInScene()) - 8.25, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setAnimationName("Frame67");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setWidth(61.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setHeight(16.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setZOrder(4);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(0)).setNumber(-620);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(1)).setNumber(0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(2)).setNumber(0);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceIIShot");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "IceIIShot") >= 0.22;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.iceage2Code.GDIceIIBulletObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBulletObjects1Objects, (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getCenterXInScene()) - 30.75, (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getCenterYInScene()) - 8.25, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setAnimationName("Frame76");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setWidth(61.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setHeight(16.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setZOrder(4);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(0)).setNumber(620);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(1)).setNumber(0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(2)).setNumber(0);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceIIShot");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 2, "Secondary", "Left", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "IceIIShot") >= 0.22;
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.iceage2Code.GDIceIIBulletObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBulletObjects1Objects, (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getCenterXInScene()) - 30.75, (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getCenterYInScene()) - 8.25, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setAnimationName("Frame67");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setWidth(61.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setHeight(16.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setZOrder(4);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(0)).setNumber(-620);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(1)).setNumber(0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(2)).setNumber(0);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceIIShot");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 2, "Secondary", "Right", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "IceIIShot") >= 0.22;
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.iceage2Code.GDIceIIBulletObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBulletObjects1Objects, (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getCenterXInScene()) - 30.75, (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getCenterYInScene()) - 8.25, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setAnimationName("Frame76");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setWidth(61.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setHeight(16.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setZOrder(4);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(0)).setNumber(620);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(1)).setNumber(0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(2)).setNumber(0);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceIIShot");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 2, "Secondary", "Up", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "IceIIShot") >= 0.22;
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.iceage2Code.GDIceIIBulletObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBulletObjects1Objects, (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getCenterXInScene()) - 8.25, (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getCenterYInScene()) - 30.75, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setAnimationName("Frame74");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setWidth(16.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setHeight(61.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setZOrder(4);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(0)).setNumber(0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(1)).setNumber(-620);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(2)).setNumber(0);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceIIShot");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__IsDirectionPushed4Way.func(runtimeScene, 2, "Secondary", "Down", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "IceIIShot") >= 0.22;
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.iceage2Code.GDIceIIBulletObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.iceage2Code.mapOfGDgdjs_9546iceage2Code_9546GDIceIIBulletObjects1Objects, (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getCenterXInScene()) - 8.25, (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getCenterYInScene()) - 30.75, "IceScreen");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setAnimationName("Frame75");
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setWidth(16.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setHeight(61.5);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].setZOrder(4);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(0)).setNumber(0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(1)).setNumber(620);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects1[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects1[i].getVariables().getFromIndex(2)).setNumber(0);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceIIShot");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIBullet"), gdjs.iceage2Code.GDIceIIBulletObjects1);

for (gdjs.iceage2Code.forEachIndex2 = 0;gdjs.iceage2Code.forEachIndex2 < gdjs.iceage2Code.GDIceIIBulletObjects1.length;++gdjs.iceage2Code.forEachIndex2) {
gdjs.iceage2Code.GDIceIIBulletObjects2.length = 0;


gdjs.iceage2Code.forEachTemporary2 = gdjs.iceage2Code.GDIceIIBulletObjects1[gdjs.iceage2Code.forEachIndex2];
gdjs.iceage2Code.GDIceIIBulletObjects2.push(gdjs.iceage2Code.forEachTemporary2);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects2.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects2[i].setX(gdjs.iceage2Code.GDIceIIBulletObjects2[i].getX() + ((gdjs.RuntimeObject.getVariableNumber(gdjs.iceage2Code.GDIceIIBulletObjects2[i].getVariables().getFromIndex(0))) * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects2.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects2[i].setY(gdjs.iceage2Code.GDIceIIBulletObjects2[i].getY() + ((gdjs.RuntimeObject.getVariableNumber(gdjs.iceage2Code.GDIceIIBulletObjects2[i].getVariables().getFromIndex(1))) * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBulletObjects2.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBulletObjects2[i].returnVariable(gdjs.iceage2Code.GDIceIIBulletObjects2[i].getVariables().getFromIndex(2)).add(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

{ //Subevents: 
gdjs.iceage2Code.eventsList5(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "IceIIHit") >= 0.25;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getPointX("")) < (( gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects1[0].getPointX("")) + (( gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects1[0].getWidth()));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getPointX("")) + (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getWidth()) > (( gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects1[0].getPointX("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getPointY("")) < (( gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects1[0].getPointY("")) + (( gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects1[0].getHeight()));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getPointY("")) + (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getHeight()) > (( gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects1[0].getPointY("")));
}
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(21).sub(5);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "IceIIHit");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossLife"), gdjs.iceage2Code.GDIceIIBossLifeObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIPlayerLife"), gdjs.iceage2Code.GDIceIIPlayerLifeObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlayerLifeObjects1[i].setString(gdjs.evtTools.common.toString(Math.max(0, runtimeScene.getScene().getVariables().getFromIndex(21).getAsNumber())));
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossLifeObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossLifeObjects1[i].setString(gdjs.evtTools.common.toString(Math.max(0, runtimeScene.getScene().getVariables().getFromIndex(20).getAsNumber())));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(21).getAsNumber() <= 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(16).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(3);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(20).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(21).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(21);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("IceIISid"), gdjs.iceage2Code.GDIceIISidObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.iceage2Code.GDIceIISidObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIISidObjects1[0].getX()) >= 1590);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBloodText"), gdjs.iceage2Code.GDIceIIBloodTextObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBloodTextObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBloodTextObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayer"), gdjs.iceage2Code.GDIceIIBossPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossPlayerShadow"), gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].setX((( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getCenterXInScene()) - 45);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1[i].setY((( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getPointY("")) + (( gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossPlayerObjects1[0].getHeight()) - 20);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 20);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemy"), gdjs.iceage2Code.GDIceIIBossEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("IceIIBossEnemyShadow"), gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].setX((( gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects1[0].getCenterXInScene()) - 45);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1[i].setY((( gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects1[0].getPointY("")) + (( gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length === 0 ) ? 0 :gdjs.iceage2Code.GDIceIIBossEnemyObjects1[0].getHeight()) - 20);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIICave17"), gdjs.iceage2Code.GDIceIICave17Objects1);
gdjs.copyArray(runtimeScene.getObjects("IceIICave23"), gdjs.iceage2Code.GDIceIICave23Objects1);
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICave17Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave17Objects1[i].getBehavior("Object3D").setRotationX(0);
}
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIICave23Objects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIICave23Objects1[i].getBehavior("Object3D").setRotationX(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "MobileControls");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(true, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 17);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "MobileControls");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(true, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 12);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "MobileControls");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(true, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 8);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "MobileControls");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(true, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
{gdjs.evtTools.camera.showLayer(runtimeScene, "MobileControls");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(true, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !(runtimeScene.getGame().getVariables().getFromIndex(13).getAsString() == "Touch");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IceIIPlatformStick"), gdjs.iceage2Code.GDIceIIPlatformStickObjects1);
{gdjs.evtTools.camera.hideLayer(runtimeScene, "MobileControls");
}
{for(var i = 0, len = gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length ;i < len;++i) {
    gdjs.iceage2Code.GDIceIIPlatformStickObjects1[i].ActivateControl(false, null);
}
}
}

}


{


gdjs.iceage2Code.userFunc0x5886fe8(runtimeScene);

}


};

gdjs.iceage2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.iceage2Code.GDIceGlacierObjects1.length = 0;
gdjs.iceage2Code.GDIceGlacierObjects2.length = 0;
gdjs.iceage2Code.GDIceGlacierObjects3.length = 0;
gdjs.iceage2Code.GDIceGlacierObjects4.length = 0;
gdjs.iceage2Code.GDIceIISidObjects1.length = 0;
gdjs.iceage2Code.GDIceIISidObjects2.length = 0;
gdjs.iceage2Code.GDIceIISidObjects3.length = 0;
gdjs.iceage2Code.GDIceIISidObjects4.length = 0;
gdjs.iceage2Code.GDIceDiegoObjects1.length = 0;
gdjs.iceage2Code.GDIceDiegoObjects2.length = 0;
gdjs.iceage2Code.GDIceDiegoObjects3.length = 0;
gdjs.iceage2Code.GDIceDiegoObjects4.length = 0;
gdjs.iceage2Code.GDIceJumpObjects1.length = 0;
gdjs.iceage2Code.GDIceJumpObjects2.length = 0;
gdjs.iceage2Code.GDIceJumpObjects3.length = 0;
gdjs.iceage2Code.GDIceJumpObjects4.length = 0;
gdjs.iceage2Code.GDAbrirPausaObjects1.length = 0;
gdjs.iceage2Code.GDAbrirPausaObjects2.length = 0;
gdjs.iceage2Code.GDAbrirPausaObjects3.length = 0;
gdjs.iceage2Code.GDAbrirPausaObjects4.length = 0;
gdjs.iceage2Code.GDFPSCounterObjects1.length = 0;
gdjs.iceage2Code.GDFPSCounterObjects2.length = 0;
gdjs.iceage2Code.GDFPSCounterObjects3.length = 0;
gdjs.iceage2Code.GDFPSCounterObjects4.length = 0;
gdjs.iceage2Code.GDIceIIContactShadowObjects1.length = 0;
gdjs.iceage2Code.GDIceIIContactShadowObjects2.length = 0;
gdjs.iceage2Code.GDIceIIContactShadowObjects3.length = 0;
gdjs.iceage2Code.GDIceIIContactShadowObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBloodMarkObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBloodMarkObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBloodMarkObjects4.length = 0;
gdjs.iceage2Code.GDIceIIChaserObjects1.length = 0;
gdjs.iceage2Code.GDIceIIChaserObjects2.length = 0;
gdjs.iceage2Code.GDIceIIChaserObjects3.length = 0;
gdjs.iceage2Code.GDIceIIChaserObjects4.length = 0;
gdjs.iceage2Code.GDIceIIMannyObjects1.length = 0;
gdjs.iceage2Code.GDIceIIMannyObjects2.length = 0;
gdjs.iceage2Code.GDIceIIMannyObjects3.length = 0;
gdjs.iceage2Code.GDIceIIMannyObjects4.length = 0;
gdjs.iceage2Code.GDIceIICutsceneObjects1.length = 0;
gdjs.iceage2Code.GDIceIICutsceneObjects2.length = 0;
gdjs.iceage2Code.GDIceIICutsceneObjects3.length = 0;
gdjs.iceage2Code.GDIceIICutsceneObjects4.length = 0;
gdjs.iceage2Code.GDIceIINextObjects1.length = 0;
gdjs.iceage2Code.GDIceIINextObjects2.length = 0;
gdjs.iceage2Code.GDIceIINextObjects3.length = 0;
gdjs.iceage2Code.GDIceIINextObjects4.length = 0;
gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length = 0;
gdjs.iceage2Code.GDIceIIEmptyCaveObjects2.length = 0;
gdjs.iceage2Code.GDIceIIEmptyCaveObjects3.length = 0;
gdjs.iceage2Code.GDIceIIEmptyCaveObjects4.length = 0;
gdjs.iceage2Code.GDIceIILongGlacierObjects1.length = 0;
gdjs.iceage2Code.GDIceIILongGlacierObjects2.length = 0;
gdjs.iceage2Code.GDIceIILongGlacierObjects3.length = 0;
gdjs.iceage2Code.GDIceIILongGlacierObjects4.length = 0;
gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length = 0;
gdjs.iceage2Code.GDIceIIMidGlacierObjects2.length = 0;
gdjs.iceage2Code.GDIceIIMidGlacierObjects3.length = 0;
gdjs.iceage2Code.GDIceIIMidGlacierObjects4.length = 0;
gdjs.iceage2Code.GDIceIILongMannyObjects1.length = 0;
gdjs.iceage2Code.GDIceIILongMannyObjects2.length = 0;
gdjs.iceage2Code.GDIceIILongMannyObjects3.length = 0;
gdjs.iceage2Code.GDIceIILongMannyObjects4.length = 0;
gdjs.iceage2Code.GDIceIILongDiegoObjects1.length = 0;
gdjs.iceage2Code.GDIceIILongDiegoObjects2.length = 0;
gdjs.iceage2Code.GDIceIILongDiegoObjects3.length = 0;
gdjs.iceage2Code.GDIceIILongDiegoObjects4.length = 0;
gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length = 0;
gdjs.iceage2Code.GDIceIIEvilMannyObjects2.length = 0;
gdjs.iceage2Code.GDIceIIEvilMannyObjects3.length = 0;
gdjs.iceage2Code.GDIceIIEvilMannyObjects4.length = 0;
gdjs.iceage2Code.GDIceIILateDialogueObjects1.length = 0;
gdjs.iceage2Code.GDIceIILateDialogueObjects2.length = 0;
gdjs.iceage2Code.GDIceIILateDialogueObjects3.length = 0;
gdjs.iceage2Code.GDIceIILateDialogueObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBossPlayerObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBossPlayerObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBossPlayerObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBossEnemyObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBossEnemyObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBossEnemyObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBulletObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBulletObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBulletObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBulletObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBossHeadObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBossHeadObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBossHeadObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBossHeadObjects4.length = 0;
gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length = 0;
gdjs.iceage2Code.GDIceIIPlayerHeadObjects2.length = 0;
gdjs.iceage2Code.GDIceIIPlayerHeadObjects3.length = 0;
gdjs.iceage2Code.GDIceIIPlayerHeadObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBossLifeObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBossLifeObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBossLifeObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBossLifeObjects4.length = 0;
gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length = 0;
gdjs.iceage2Code.GDIceIIPlayerLifeObjects2.length = 0;
gdjs.iceage2Code.GDIceIIPlayerLifeObjects3.length = 0;
gdjs.iceage2Code.GDIceIIPlayerLifeObjects4.length = 0;
gdjs.iceage2Code.GDIceIICave17Objects1.length = 0;
gdjs.iceage2Code.GDIceIICave17Objects2.length = 0;
gdjs.iceage2Code.GDIceIICave17Objects3.length = 0;
gdjs.iceage2Code.GDIceIICave17Objects4.length = 0;
gdjs.iceage2Code.GDIceIICave23Objects1.length = 0;
gdjs.iceage2Code.GDIceIICave23Objects2.length = 0;
gdjs.iceage2Code.GDIceIICave23Objects3.length = 0;
gdjs.iceage2Code.GDIceIICave23Objects4.length = 0;
gdjs.iceage2Code.GDIceIIStorySidObjects1.length = 0;
gdjs.iceage2Code.GDIceIIStorySidObjects2.length = 0;
gdjs.iceage2Code.GDIceIIStorySidObjects3.length = 0;
gdjs.iceage2Code.GDIceIIStorySidObjects4.length = 0;
gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length = 0;
gdjs.iceage2Code.GDIceIIStoryMannyObjects2.length = 0;
gdjs.iceage2Code.GDIceIIStoryMannyObjects3.length = 0;
gdjs.iceage2Code.GDIceIIStoryMannyObjects4.length = 0;
gdjs.iceage2Code.GDIceIIFinalSidObjects1.length = 0;
gdjs.iceage2Code.GDIceIIFinalSidObjects2.length = 0;
gdjs.iceage2Code.GDIceIIFinalSidObjects3.length = 0;
gdjs.iceage2Code.GDIceIIFinalSidObjects4.length = 0;
gdjs.iceage2Code.GDIceIIChaseSidObjects1.length = 0;
gdjs.iceage2Code.GDIceIIChaseSidObjects2.length = 0;
gdjs.iceage2Code.GDIceIIChaseSidObjects3.length = 0;
gdjs.iceage2Code.GDIceIIChaseSidObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBloodTextObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBloodTextObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBloodTextObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBloodTextObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects4.length = 0;
gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length = 0;
gdjs.iceage2Code.GDIceIIPlatformStickObjects2.length = 0;
gdjs.iceage2Code.GDIceIIPlatformStickObjects3.length = 0;
gdjs.iceage2Code.GDIceIIPlatformStickObjects4.length = 0;
gdjs.iceage2Code.GDIceIIMoveStickObjects1.length = 0;
gdjs.iceage2Code.GDIceIIMoveStickObjects2.length = 0;
gdjs.iceage2Code.GDIceIIMoveStickObjects3.length = 0;
gdjs.iceage2Code.GDIceIIMoveStickObjects4.length = 0;
gdjs.iceage2Code.GDIceIIFireStickObjects1.length = 0;
gdjs.iceage2Code.GDIceIIFireStickObjects2.length = 0;
gdjs.iceage2Code.GDIceIIFireStickObjects3.length = 0;
gdjs.iceage2Code.GDIceIIFireStickObjects4.length = 0;
gdjs.iceage2Code.GDStatisticsObjects1.length = 0;
gdjs.iceage2Code.GDStatisticsObjects2.length = 0;
gdjs.iceage2Code.GDStatisticsObjects3.length = 0;
gdjs.iceage2Code.GDStatisticsObjects4.length = 0;
gdjs.iceage2Code.GDComboNumbersObjects1.length = 0;
gdjs.iceage2Code.GDComboNumbersObjects2.length = 0;
gdjs.iceage2Code.GDComboNumbersObjects3.length = 0;
gdjs.iceage2Code.GDComboNumbersObjects4.length = 0;
gdjs.iceage2Code.GDNotesSplashObjects1.length = 0;
gdjs.iceage2Code.GDNotesSplashObjects2.length = 0;
gdjs.iceage2Code.GDNotesSplashObjects3.length = 0;
gdjs.iceage2Code.GDNotesSplashObjects4.length = 0;
gdjs.iceage2Code.GDfpsObjects1.length = 0;
gdjs.iceage2Code.GDfpsObjects2.length = 0;
gdjs.iceage2Code.GDfpsObjects3.length = 0;
gdjs.iceage2Code.GDfpsObjects4.length = 0;
gdjs.iceage2Code.GDEngineTextObjects1.length = 0;
gdjs.iceage2Code.GDEngineTextObjects2.length = 0;
gdjs.iceage2Code.GDEngineTextObjects3.length = 0;
gdjs.iceage2Code.GDEngineTextObjects4.length = 0;
gdjs.iceage2Code.GDLongUpscrollBFObjects1.length = 0;
gdjs.iceage2Code.GDLongUpscrollBFObjects2.length = 0;
gdjs.iceage2Code.GDLongUpscrollBFObjects3.length = 0;
gdjs.iceage2Code.GDLongUpscrollBFObjects4.length = 0;
gdjs.iceage2Code.GDLongUpscrollOPPObjects1.length = 0;
gdjs.iceage2Code.GDLongUpscrollOPPObjects2.length = 0;
gdjs.iceage2Code.GDLongUpscrollOPPObjects3.length = 0;
gdjs.iceage2Code.GDLongUpscrollOPPObjects4.length = 0;
gdjs.iceage2Code.GDHitboxLeftObjects1.length = 0;
gdjs.iceage2Code.GDHitboxLeftObjects2.length = 0;
gdjs.iceage2Code.GDHitboxLeftObjects3.length = 0;
gdjs.iceage2Code.GDHitboxLeftObjects4.length = 0;
gdjs.iceage2Code.GDHitboxDownObjects1.length = 0;
gdjs.iceage2Code.GDHitboxDownObjects2.length = 0;
gdjs.iceage2Code.GDHitboxDownObjects3.length = 0;
gdjs.iceage2Code.GDHitboxDownObjects4.length = 0;
gdjs.iceage2Code.GDHitboxUpObjects1.length = 0;
gdjs.iceage2Code.GDHitboxUpObjects2.length = 0;
gdjs.iceage2Code.GDHitboxUpObjects3.length = 0;
gdjs.iceage2Code.GDHitboxUpObjects4.length = 0;
gdjs.iceage2Code.GDhitrightObjects1.length = 0;
gdjs.iceage2Code.GDhitrightObjects2.length = 0;
gdjs.iceage2Code.GDhitrightObjects3.length = 0;
gdjs.iceage2Code.GDhitrightObjects4.length = 0;
gdjs.iceage2Code.GDBFIconObjects1.length = 0;
gdjs.iceage2Code.GDBFIconObjects2.length = 0;
gdjs.iceage2Code.GDBFIconObjects3.length = 0;
gdjs.iceage2Code.GDBFIconObjects4.length = 0;
gdjs.iceage2Code.GDPauseButtonObjects1.length = 0;
gdjs.iceage2Code.GDPauseButtonObjects2.length = 0;
gdjs.iceage2Code.GDPauseButtonObjects3.length = 0;
gdjs.iceage2Code.GDPauseButtonObjects4.length = 0;
gdjs.iceage2Code.GDPauseButton2Objects1.length = 0;
gdjs.iceage2Code.GDPauseButton2Objects2.length = 0;
gdjs.iceage2Code.GDPauseButton2Objects3.length = 0;
gdjs.iceage2Code.GDPauseButton2Objects4.length = 0;
gdjs.iceage2Code.GDBlackScreenObjects1.length = 0;
gdjs.iceage2Code.GDBlackScreenObjects2.length = 0;
gdjs.iceage2Code.GDBlackScreenObjects3.length = 0;
gdjs.iceage2Code.GDBlackScreenObjects4.length = 0;
gdjs.iceage2Code.GDPauseTextObjects1.length = 0;
gdjs.iceage2Code.GDPauseTextObjects2.length = 0;
gdjs.iceage2Code.GDPauseTextObjects3.length = 0;
gdjs.iceage2Code.GDPauseTextObjects4.length = 0;
gdjs.iceage2Code.GDExitTextObjects1.length = 0;
gdjs.iceage2Code.GDExitTextObjects2.length = 0;
gdjs.iceage2Code.GDExitTextObjects3.length = 0;
gdjs.iceage2Code.GDExitTextObjects4.length = 0;
gdjs.iceage2Code.GDRestartTextObjects1.length = 0;
gdjs.iceage2Code.GDRestartTextObjects2.length = 0;
gdjs.iceage2Code.GDRestartTextObjects3.length = 0;
gdjs.iceage2Code.GDRestartTextObjects4.length = 0;
gdjs.iceage2Code.GDmisses_9595challenge_9595textObjects1.length = 0;
gdjs.iceage2Code.GDmisses_9595challenge_9595textObjects2.length = 0;
gdjs.iceage2Code.GDmisses_9595challenge_9595textObjects3.length = 0;
gdjs.iceage2Code.GDmisses_9595challenge_9595textObjects4.length = 0;
gdjs.iceage2Code.GDBfUpNoteObjects1.length = 0;
gdjs.iceage2Code.GDBfUpNoteObjects2.length = 0;
gdjs.iceage2Code.GDBfUpNoteObjects3.length = 0;
gdjs.iceage2Code.GDBfUpNoteObjects4.length = 0;
gdjs.iceage2Code.GDBfDownNoteObjects1.length = 0;
gdjs.iceage2Code.GDBfDownNoteObjects2.length = 0;
gdjs.iceage2Code.GDBfDownNoteObjects3.length = 0;
gdjs.iceage2Code.GDBfDownNoteObjects4.length = 0;
gdjs.iceage2Code.GDBfLeftNoteObjects1.length = 0;
gdjs.iceage2Code.GDBfLeftNoteObjects2.length = 0;
gdjs.iceage2Code.GDBfLeftNoteObjects3.length = 0;
gdjs.iceage2Code.GDBfLeftNoteObjects4.length = 0;
gdjs.iceage2Code.GDBfRightNoteObjects1.length = 0;
gdjs.iceage2Code.GDBfRightNoteObjects2.length = 0;
gdjs.iceage2Code.GDBfRightNoteObjects3.length = 0;
gdjs.iceage2Code.GDBfRightNoteObjects4.length = 0;
gdjs.iceage2Code.GDOppIconObjects1.length = 0;
gdjs.iceage2Code.GDOppIconObjects2.length = 0;
gdjs.iceage2Code.GDOppIconObjects3.length = 0;
gdjs.iceage2Code.GDOppIconObjects4.length = 0;
gdjs.iceage2Code.GDtimerBarObjects1.length = 0;
gdjs.iceage2Code.GDtimerBarObjects2.length = 0;
gdjs.iceage2Code.GDtimerBarObjects3.length = 0;
gdjs.iceage2Code.GDtimerBarObjects4.length = 0;
gdjs.iceage2Code.GDtimeObjects1.length = 0;
gdjs.iceage2Code.GDtimeObjects2.length = 0;
gdjs.iceage2Code.GDtimeObjects3.length = 0;
gdjs.iceage2Code.GDtimeObjects4.length = 0;
gdjs.iceage2Code.GDtimerBar2Objects1.length = 0;
gdjs.iceage2Code.GDtimerBar2Objects2.length = 0;
gdjs.iceage2Code.GDtimerBar2Objects3.length = 0;
gdjs.iceage2Code.GDtimerBar2Objects4.length = 0;
gdjs.iceage2Code.GDRatinsPopUpObjects1.length = 0;
gdjs.iceage2Code.GDRatinsPopUpObjects2.length = 0;
gdjs.iceage2Code.GDRatinsPopUpObjects3.length = 0;
gdjs.iceage2Code.GDRatinsPopUpObjects4.length = 0;
gdjs.iceage2Code.GDLongNoteObjects1.length = 0;
gdjs.iceage2Code.GDLongNoteObjects2.length = 0;
gdjs.iceage2Code.GDLongNoteObjects3.length = 0;
gdjs.iceage2Code.GDLongNoteObjects4.length = 0;
gdjs.iceage2Code.GDnotesObjects1.length = 0;
gdjs.iceage2Code.GDnotesObjects2.length = 0;
gdjs.iceage2Code.GDnotesObjects3.length = 0;
gdjs.iceage2Code.GDnotesObjects4.length = 0;
gdjs.iceage2Code.GDOppLeftNoteObjects1.length = 0;
gdjs.iceage2Code.GDOppLeftNoteObjects2.length = 0;
gdjs.iceage2Code.GDOppLeftNoteObjects3.length = 0;
gdjs.iceage2Code.GDOppLeftNoteObjects4.length = 0;
gdjs.iceage2Code.GDOppDownNoteObjects1.length = 0;
gdjs.iceage2Code.GDOppDownNoteObjects2.length = 0;
gdjs.iceage2Code.GDOppDownNoteObjects3.length = 0;
gdjs.iceage2Code.GDOppDownNoteObjects4.length = 0;
gdjs.iceage2Code.GDOppUpNoteObjects1.length = 0;
gdjs.iceage2Code.GDOppUpNoteObjects2.length = 0;
gdjs.iceage2Code.GDOppUpNoteObjects3.length = 0;
gdjs.iceage2Code.GDOppUpNoteObjects4.length = 0;
gdjs.iceage2Code.GDOppRightNoteObjects1.length = 0;
gdjs.iceage2Code.GDOppRightNoteObjects2.length = 0;
gdjs.iceage2Code.GDOppRightNoteObjects3.length = 0;
gdjs.iceage2Code.GDOppRightNoteObjects4.length = 0;
gdjs.iceage2Code.GDLongNoteOppObjects1.length = 0;
gdjs.iceage2Code.GDLongNoteOppObjects2.length = 0;
gdjs.iceage2Code.GDLongNoteOppObjects3.length = 0;
gdjs.iceage2Code.GDLongNoteOppObjects4.length = 0;
gdjs.iceage2Code.GDPsychLuaSpriteObjects1.length = 0;
gdjs.iceage2Code.GDPsychLuaSpriteObjects2.length = 0;
gdjs.iceage2Code.GDPsychLuaSpriteObjects3.length = 0;
gdjs.iceage2Code.GDPsychLuaSpriteObjects4.length = 0;
gdjs.iceage2Code.GDPsychLuaTextObjects1.length = 0;
gdjs.iceage2Code.GDPsychLuaTextObjects2.length = 0;
gdjs.iceage2Code.GDPsychLuaTextObjects3.length = 0;
gdjs.iceage2Code.GDPsychLuaTextObjects4.length = 0;
gdjs.iceage2Code.GDPauseDimOverlayObjects1.length = 0;
gdjs.iceage2Code.GDPauseDimOverlayObjects2.length = 0;
gdjs.iceage2Code.GDPauseDimOverlayObjects3.length = 0;
gdjs.iceage2Code.GDPauseDimOverlayObjects4.length = 0;
gdjs.iceage2Code.GDVsGabsVolumePanelObjects1.length = 0;
gdjs.iceage2Code.GDVsGabsVolumePanelObjects2.length = 0;
gdjs.iceage2Code.GDVsGabsVolumePanelObjects3.length = 0;
gdjs.iceage2Code.GDVsGabsVolumePanelObjects4.length = 0;
gdjs.iceage2Code.GDVsGabsVolumeBarObjects1.length = 0;
gdjs.iceage2Code.GDVsGabsVolumeBarObjects2.length = 0;
gdjs.iceage2Code.GDVsGabsVolumeBarObjects3.length = 0;
gdjs.iceage2Code.GDVsGabsVolumeBarObjects4.length = 0;
gdjs.iceage2Code.GDVsGabsVolumeLabelObjects1.length = 0;
gdjs.iceage2Code.GDVsGabsVolumeLabelObjects2.length = 0;
gdjs.iceage2Code.GDVsGabsVolumeLabelObjects3.length = 0;
gdjs.iceage2Code.GDVsGabsVolumeLabelObjects4.length = 0;

gdjs.iceage2Code.eventsList6(runtimeScene);
gdjs.iceage2Code.GDIceGlacierObjects1.length = 0;
gdjs.iceage2Code.GDIceGlacierObjects2.length = 0;
gdjs.iceage2Code.GDIceGlacierObjects3.length = 0;
gdjs.iceage2Code.GDIceGlacierObjects4.length = 0;
gdjs.iceage2Code.GDIceIISidObjects1.length = 0;
gdjs.iceage2Code.GDIceIISidObjects2.length = 0;
gdjs.iceage2Code.GDIceIISidObjects3.length = 0;
gdjs.iceage2Code.GDIceIISidObjects4.length = 0;
gdjs.iceage2Code.GDIceDiegoObjects1.length = 0;
gdjs.iceage2Code.GDIceDiegoObjects2.length = 0;
gdjs.iceage2Code.GDIceDiegoObjects3.length = 0;
gdjs.iceage2Code.GDIceDiegoObjects4.length = 0;
gdjs.iceage2Code.GDIceJumpObjects1.length = 0;
gdjs.iceage2Code.GDIceJumpObjects2.length = 0;
gdjs.iceage2Code.GDIceJumpObjects3.length = 0;
gdjs.iceage2Code.GDIceJumpObjects4.length = 0;
gdjs.iceage2Code.GDAbrirPausaObjects1.length = 0;
gdjs.iceage2Code.GDAbrirPausaObjects2.length = 0;
gdjs.iceage2Code.GDAbrirPausaObjects3.length = 0;
gdjs.iceage2Code.GDAbrirPausaObjects4.length = 0;
gdjs.iceage2Code.GDFPSCounterObjects1.length = 0;
gdjs.iceage2Code.GDFPSCounterObjects2.length = 0;
gdjs.iceage2Code.GDFPSCounterObjects3.length = 0;
gdjs.iceage2Code.GDFPSCounterObjects4.length = 0;
gdjs.iceage2Code.GDIceIIContactShadowObjects1.length = 0;
gdjs.iceage2Code.GDIceIIContactShadowObjects2.length = 0;
gdjs.iceage2Code.GDIceIIContactShadowObjects3.length = 0;
gdjs.iceage2Code.GDIceIIContactShadowObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBloodMarkObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBloodMarkObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBloodMarkObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBloodMarkObjects4.length = 0;
gdjs.iceage2Code.GDIceIIChaserObjects1.length = 0;
gdjs.iceage2Code.GDIceIIChaserObjects2.length = 0;
gdjs.iceage2Code.GDIceIIChaserObjects3.length = 0;
gdjs.iceage2Code.GDIceIIChaserObjects4.length = 0;
gdjs.iceage2Code.GDIceIIMannyObjects1.length = 0;
gdjs.iceage2Code.GDIceIIMannyObjects2.length = 0;
gdjs.iceage2Code.GDIceIIMannyObjects3.length = 0;
gdjs.iceage2Code.GDIceIIMannyObjects4.length = 0;
gdjs.iceage2Code.GDIceIICutsceneObjects1.length = 0;
gdjs.iceage2Code.GDIceIICutsceneObjects2.length = 0;
gdjs.iceage2Code.GDIceIICutsceneObjects3.length = 0;
gdjs.iceage2Code.GDIceIICutsceneObjects4.length = 0;
gdjs.iceage2Code.GDIceIINextObjects1.length = 0;
gdjs.iceage2Code.GDIceIINextObjects2.length = 0;
gdjs.iceage2Code.GDIceIINextObjects3.length = 0;
gdjs.iceage2Code.GDIceIINextObjects4.length = 0;
gdjs.iceage2Code.GDIceIIEmptyCaveObjects1.length = 0;
gdjs.iceage2Code.GDIceIIEmptyCaveObjects2.length = 0;
gdjs.iceage2Code.GDIceIIEmptyCaveObjects3.length = 0;
gdjs.iceage2Code.GDIceIIEmptyCaveObjects4.length = 0;
gdjs.iceage2Code.GDIceIILongGlacierObjects1.length = 0;
gdjs.iceage2Code.GDIceIILongGlacierObjects2.length = 0;
gdjs.iceage2Code.GDIceIILongGlacierObjects3.length = 0;
gdjs.iceage2Code.GDIceIILongGlacierObjects4.length = 0;
gdjs.iceage2Code.GDIceIIMidGlacierObjects1.length = 0;
gdjs.iceage2Code.GDIceIIMidGlacierObjects2.length = 0;
gdjs.iceage2Code.GDIceIIMidGlacierObjects3.length = 0;
gdjs.iceage2Code.GDIceIIMidGlacierObjects4.length = 0;
gdjs.iceage2Code.GDIceIILongMannyObjects1.length = 0;
gdjs.iceage2Code.GDIceIILongMannyObjects2.length = 0;
gdjs.iceage2Code.GDIceIILongMannyObjects3.length = 0;
gdjs.iceage2Code.GDIceIILongMannyObjects4.length = 0;
gdjs.iceage2Code.GDIceIILongDiegoObjects1.length = 0;
gdjs.iceage2Code.GDIceIILongDiegoObjects2.length = 0;
gdjs.iceage2Code.GDIceIILongDiegoObjects3.length = 0;
gdjs.iceage2Code.GDIceIILongDiegoObjects4.length = 0;
gdjs.iceage2Code.GDIceIIEvilMannyObjects1.length = 0;
gdjs.iceage2Code.GDIceIIEvilMannyObjects2.length = 0;
gdjs.iceage2Code.GDIceIIEvilMannyObjects3.length = 0;
gdjs.iceage2Code.GDIceIIEvilMannyObjects4.length = 0;
gdjs.iceage2Code.GDIceIILateDialogueObjects1.length = 0;
gdjs.iceage2Code.GDIceIILateDialogueObjects2.length = 0;
gdjs.iceage2Code.GDIceIILateDialogueObjects3.length = 0;
gdjs.iceage2Code.GDIceIILateDialogueObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBossPlayerObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBossPlayerObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBossPlayerObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBossPlayerObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBossEnemyObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBossEnemyObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBossEnemyObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBossEnemyObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBulletObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBulletObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBulletObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBulletObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBossHeadObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBossHeadObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBossHeadObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBossHeadObjects4.length = 0;
gdjs.iceage2Code.GDIceIIPlayerHeadObjects1.length = 0;
gdjs.iceage2Code.GDIceIIPlayerHeadObjects2.length = 0;
gdjs.iceage2Code.GDIceIIPlayerHeadObjects3.length = 0;
gdjs.iceage2Code.GDIceIIPlayerHeadObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBossLifeObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBossLifeObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBossLifeObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBossLifeObjects4.length = 0;
gdjs.iceage2Code.GDIceIIPlayerLifeObjects1.length = 0;
gdjs.iceage2Code.GDIceIIPlayerLifeObjects2.length = 0;
gdjs.iceage2Code.GDIceIIPlayerLifeObjects3.length = 0;
gdjs.iceage2Code.GDIceIIPlayerLifeObjects4.length = 0;
gdjs.iceage2Code.GDIceIICave17Objects1.length = 0;
gdjs.iceage2Code.GDIceIICave17Objects2.length = 0;
gdjs.iceage2Code.GDIceIICave17Objects3.length = 0;
gdjs.iceage2Code.GDIceIICave17Objects4.length = 0;
gdjs.iceage2Code.GDIceIICave23Objects1.length = 0;
gdjs.iceage2Code.GDIceIICave23Objects2.length = 0;
gdjs.iceage2Code.GDIceIICave23Objects3.length = 0;
gdjs.iceage2Code.GDIceIICave23Objects4.length = 0;
gdjs.iceage2Code.GDIceIIStorySidObjects1.length = 0;
gdjs.iceage2Code.GDIceIIStorySidObjects2.length = 0;
gdjs.iceage2Code.GDIceIIStorySidObjects3.length = 0;
gdjs.iceage2Code.GDIceIIStorySidObjects4.length = 0;
gdjs.iceage2Code.GDIceIIStoryMannyObjects1.length = 0;
gdjs.iceage2Code.GDIceIIStoryMannyObjects2.length = 0;
gdjs.iceage2Code.GDIceIIStoryMannyObjects3.length = 0;
gdjs.iceage2Code.GDIceIIStoryMannyObjects4.length = 0;
gdjs.iceage2Code.GDIceIIFinalSidObjects1.length = 0;
gdjs.iceage2Code.GDIceIIFinalSidObjects2.length = 0;
gdjs.iceage2Code.GDIceIIFinalSidObjects3.length = 0;
gdjs.iceage2Code.GDIceIIFinalSidObjects4.length = 0;
gdjs.iceage2Code.GDIceIIChaseSidObjects1.length = 0;
gdjs.iceage2Code.GDIceIIChaseSidObjects2.length = 0;
gdjs.iceage2Code.GDIceIIChaseSidObjects3.length = 0;
gdjs.iceage2Code.GDIceIIChaseSidObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBloodTextObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBloodTextObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBloodTextObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBloodTextObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBossPlayerShadowObjects4.length = 0;
gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects1.length = 0;
gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects2.length = 0;
gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects3.length = 0;
gdjs.iceage2Code.GDIceIIBossEnemyShadowObjects4.length = 0;
gdjs.iceage2Code.GDIceIIPlatformStickObjects1.length = 0;
gdjs.iceage2Code.GDIceIIPlatformStickObjects2.length = 0;
gdjs.iceage2Code.GDIceIIPlatformStickObjects3.length = 0;
gdjs.iceage2Code.GDIceIIPlatformStickObjects4.length = 0;
gdjs.iceage2Code.GDIceIIMoveStickObjects1.length = 0;
gdjs.iceage2Code.GDIceIIMoveStickObjects2.length = 0;
gdjs.iceage2Code.GDIceIIMoveStickObjects3.length = 0;
gdjs.iceage2Code.GDIceIIMoveStickObjects4.length = 0;
gdjs.iceage2Code.GDIceIIFireStickObjects1.length = 0;
gdjs.iceage2Code.GDIceIIFireStickObjects2.length = 0;
gdjs.iceage2Code.GDIceIIFireStickObjects3.length = 0;
gdjs.iceage2Code.GDIceIIFireStickObjects4.length = 0;
gdjs.iceage2Code.GDStatisticsObjects1.length = 0;
gdjs.iceage2Code.GDStatisticsObjects2.length = 0;
gdjs.iceage2Code.GDStatisticsObjects3.length = 0;
gdjs.iceage2Code.GDStatisticsObjects4.length = 0;
gdjs.iceage2Code.GDComboNumbersObjects1.length = 0;
gdjs.iceage2Code.GDComboNumbersObjects2.length = 0;
gdjs.iceage2Code.GDComboNumbersObjects3.length = 0;
gdjs.iceage2Code.GDComboNumbersObjects4.length = 0;
gdjs.iceage2Code.GDNotesSplashObjects1.length = 0;
gdjs.iceage2Code.GDNotesSplashObjects2.length = 0;
gdjs.iceage2Code.GDNotesSplashObjects3.length = 0;
gdjs.iceage2Code.GDNotesSplashObjects4.length = 0;
gdjs.iceage2Code.GDfpsObjects1.length = 0;
gdjs.iceage2Code.GDfpsObjects2.length = 0;
gdjs.iceage2Code.GDfpsObjects3.length = 0;
gdjs.iceage2Code.GDfpsObjects4.length = 0;
gdjs.iceage2Code.GDEngineTextObjects1.length = 0;
gdjs.iceage2Code.GDEngineTextObjects2.length = 0;
gdjs.iceage2Code.GDEngineTextObjects3.length = 0;
gdjs.iceage2Code.GDEngineTextObjects4.length = 0;
gdjs.iceage2Code.GDLongUpscrollBFObjects1.length = 0;
gdjs.iceage2Code.GDLongUpscrollBFObjects2.length = 0;
gdjs.iceage2Code.GDLongUpscrollBFObjects3.length = 0;
gdjs.iceage2Code.GDLongUpscrollBFObjects4.length = 0;
gdjs.iceage2Code.GDLongUpscrollOPPObjects1.length = 0;
gdjs.iceage2Code.GDLongUpscrollOPPObjects2.length = 0;
gdjs.iceage2Code.GDLongUpscrollOPPObjects3.length = 0;
gdjs.iceage2Code.GDLongUpscrollOPPObjects4.length = 0;
gdjs.iceage2Code.GDHitboxLeftObjects1.length = 0;
gdjs.iceage2Code.GDHitboxLeftObjects2.length = 0;
gdjs.iceage2Code.GDHitboxLeftObjects3.length = 0;
gdjs.iceage2Code.GDHitboxLeftObjects4.length = 0;
gdjs.iceage2Code.GDHitboxDownObjects1.length = 0;
gdjs.iceage2Code.GDHitboxDownObjects2.length = 0;
gdjs.iceage2Code.GDHitboxDownObjects3.length = 0;
gdjs.iceage2Code.GDHitboxDownObjects4.length = 0;
gdjs.iceage2Code.GDHitboxUpObjects1.length = 0;
gdjs.iceage2Code.GDHitboxUpObjects2.length = 0;
gdjs.iceage2Code.GDHitboxUpObjects3.length = 0;
gdjs.iceage2Code.GDHitboxUpObjects4.length = 0;
gdjs.iceage2Code.GDhitrightObjects1.length = 0;
gdjs.iceage2Code.GDhitrightObjects2.length = 0;
gdjs.iceage2Code.GDhitrightObjects3.length = 0;
gdjs.iceage2Code.GDhitrightObjects4.length = 0;
gdjs.iceage2Code.GDBFIconObjects1.length = 0;
gdjs.iceage2Code.GDBFIconObjects2.length = 0;
gdjs.iceage2Code.GDBFIconObjects3.length = 0;
gdjs.iceage2Code.GDBFIconObjects4.length = 0;
gdjs.iceage2Code.GDPauseButtonObjects1.length = 0;
gdjs.iceage2Code.GDPauseButtonObjects2.length = 0;
gdjs.iceage2Code.GDPauseButtonObjects3.length = 0;
gdjs.iceage2Code.GDPauseButtonObjects4.length = 0;
gdjs.iceage2Code.GDPauseButton2Objects1.length = 0;
gdjs.iceage2Code.GDPauseButton2Objects2.length = 0;
gdjs.iceage2Code.GDPauseButton2Objects3.length = 0;
gdjs.iceage2Code.GDPauseButton2Objects4.length = 0;
gdjs.iceage2Code.GDBlackScreenObjects1.length = 0;
gdjs.iceage2Code.GDBlackScreenObjects2.length = 0;
gdjs.iceage2Code.GDBlackScreenObjects3.length = 0;
gdjs.iceage2Code.GDBlackScreenObjects4.length = 0;
gdjs.iceage2Code.GDPauseTextObjects1.length = 0;
gdjs.iceage2Code.GDPauseTextObjects2.length = 0;
gdjs.iceage2Code.GDPauseTextObjects3.length = 0;
gdjs.iceage2Code.GDPauseTextObjects4.length = 0;
gdjs.iceage2Code.GDExitTextObjects1.length = 0;
gdjs.iceage2Code.GDExitTextObjects2.length = 0;
gdjs.iceage2Code.GDExitTextObjects3.length = 0;
gdjs.iceage2Code.GDExitTextObjects4.length = 0;
gdjs.iceage2Code.GDRestartTextObjects1.length = 0;
gdjs.iceage2Code.GDRestartTextObjects2.length = 0;
gdjs.iceage2Code.GDRestartTextObjects3.length = 0;
gdjs.iceage2Code.GDRestartTextObjects4.length = 0;
gdjs.iceage2Code.GDmisses_9595challenge_9595textObjects1.length = 0;
gdjs.iceage2Code.GDmisses_9595challenge_9595textObjects2.length = 0;
gdjs.iceage2Code.GDmisses_9595challenge_9595textObjects3.length = 0;
gdjs.iceage2Code.GDmisses_9595challenge_9595textObjects4.length = 0;
gdjs.iceage2Code.GDBfUpNoteObjects1.length = 0;
gdjs.iceage2Code.GDBfUpNoteObjects2.length = 0;
gdjs.iceage2Code.GDBfUpNoteObjects3.length = 0;
gdjs.iceage2Code.GDBfUpNoteObjects4.length = 0;
gdjs.iceage2Code.GDBfDownNoteObjects1.length = 0;
gdjs.iceage2Code.GDBfDownNoteObjects2.length = 0;
gdjs.iceage2Code.GDBfDownNoteObjects3.length = 0;
gdjs.iceage2Code.GDBfDownNoteObjects4.length = 0;
gdjs.iceage2Code.GDBfLeftNoteObjects1.length = 0;
gdjs.iceage2Code.GDBfLeftNoteObjects2.length = 0;
gdjs.iceage2Code.GDBfLeftNoteObjects3.length = 0;
gdjs.iceage2Code.GDBfLeftNoteObjects4.length = 0;
gdjs.iceage2Code.GDBfRightNoteObjects1.length = 0;
gdjs.iceage2Code.GDBfRightNoteObjects2.length = 0;
gdjs.iceage2Code.GDBfRightNoteObjects3.length = 0;
gdjs.iceage2Code.GDBfRightNoteObjects4.length = 0;
gdjs.iceage2Code.GDOppIconObjects1.length = 0;
gdjs.iceage2Code.GDOppIconObjects2.length = 0;
gdjs.iceage2Code.GDOppIconObjects3.length = 0;
gdjs.iceage2Code.GDOppIconObjects4.length = 0;
gdjs.iceage2Code.GDtimerBarObjects1.length = 0;
gdjs.iceage2Code.GDtimerBarObjects2.length = 0;
gdjs.iceage2Code.GDtimerBarObjects3.length = 0;
gdjs.iceage2Code.GDtimerBarObjects4.length = 0;
gdjs.iceage2Code.GDtimeObjects1.length = 0;
gdjs.iceage2Code.GDtimeObjects2.length = 0;
gdjs.iceage2Code.GDtimeObjects3.length = 0;
gdjs.iceage2Code.GDtimeObjects4.length = 0;
gdjs.iceage2Code.GDtimerBar2Objects1.length = 0;
gdjs.iceage2Code.GDtimerBar2Objects2.length = 0;
gdjs.iceage2Code.GDtimerBar2Objects3.length = 0;
gdjs.iceage2Code.GDtimerBar2Objects4.length = 0;
gdjs.iceage2Code.GDRatinsPopUpObjects1.length = 0;
gdjs.iceage2Code.GDRatinsPopUpObjects2.length = 0;
gdjs.iceage2Code.GDRatinsPopUpObjects3.length = 0;
gdjs.iceage2Code.GDRatinsPopUpObjects4.length = 0;
gdjs.iceage2Code.GDLongNoteObjects1.length = 0;
gdjs.iceage2Code.GDLongNoteObjects2.length = 0;
gdjs.iceage2Code.GDLongNoteObjects3.length = 0;
gdjs.iceage2Code.GDLongNoteObjects4.length = 0;
gdjs.iceage2Code.GDnotesObjects1.length = 0;
gdjs.iceage2Code.GDnotesObjects2.length = 0;
gdjs.iceage2Code.GDnotesObjects3.length = 0;
gdjs.iceage2Code.GDnotesObjects4.length = 0;
gdjs.iceage2Code.GDOppLeftNoteObjects1.length = 0;
gdjs.iceage2Code.GDOppLeftNoteObjects2.length = 0;
gdjs.iceage2Code.GDOppLeftNoteObjects3.length = 0;
gdjs.iceage2Code.GDOppLeftNoteObjects4.length = 0;
gdjs.iceage2Code.GDOppDownNoteObjects1.length = 0;
gdjs.iceage2Code.GDOppDownNoteObjects2.length = 0;
gdjs.iceage2Code.GDOppDownNoteObjects3.length = 0;
gdjs.iceage2Code.GDOppDownNoteObjects4.length = 0;
gdjs.iceage2Code.GDOppUpNoteObjects1.length = 0;
gdjs.iceage2Code.GDOppUpNoteObjects2.length = 0;
gdjs.iceage2Code.GDOppUpNoteObjects3.length = 0;
gdjs.iceage2Code.GDOppUpNoteObjects4.length = 0;
gdjs.iceage2Code.GDOppRightNoteObjects1.length = 0;
gdjs.iceage2Code.GDOppRightNoteObjects2.length = 0;
gdjs.iceage2Code.GDOppRightNoteObjects3.length = 0;
gdjs.iceage2Code.GDOppRightNoteObjects4.length = 0;
gdjs.iceage2Code.GDLongNoteOppObjects1.length = 0;
gdjs.iceage2Code.GDLongNoteOppObjects2.length = 0;
gdjs.iceage2Code.GDLongNoteOppObjects3.length = 0;
gdjs.iceage2Code.GDLongNoteOppObjects4.length = 0;
gdjs.iceage2Code.GDPsychLuaSpriteObjects1.length = 0;
gdjs.iceage2Code.GDPsychLuaSpriteObjects2.length = 0;
gdjs.iceage2Code.GDPsychLuaSpriteObjects3.length = 0;
gdjs.iceage2Code.GDPsychLuaSpriteObjects4.length = 0;
gdjs.iceage2Code.GDPsychLuaTextObjects1.length = 0;
gdjs.iceage2Code.GDPsychLuaTextObjects2.length = 0;
gdjs.iceage2Code.GDPsychLuaTextObjects3.length = 0;
gdjs.iceage2Code.GDPsychLuaTextObjects4.length = 0;
gdjs.iceage2Code.GDPauseDimOverlayObjects1.length = 0;
gdjs.iceage2Code.GDPauseDimOverlayObjects2.length = 0;
gdjs.iceage2Code.GDPauseDimOverlayObjects3.length = 0;
gdjs.iceage2Code.GDPauseDimOverlayObjects4.length = 0;
gdjs.iceage2Code.GDVsGabsVolumePanelObjects1.length = 0;
gdjs.iceage2Code.GDVsGabsVolumePanelObjects2.length = 0;
gdjs.iceage2Code.GDVsGabsVolumePanelObjects3.length = 0;
gdjs.iceage2Code.GDVsGabsVolumePanelObjects4.length = 0;
gdjs.iceage2Code.GDVsGabsVolumeBarObjects1.length = 0;
gdjs.iceage2Code.GDVsGabsVolumeBarObjects2.length = 0;
gdjs.iceage2Code.GDVsGabsVolumeBarObjects3.length = 0;
gdjs.iceage2Code.GDVsGabsVolumeBarObjects4.length = 0;
gdjs.iceage2Code.GDVsGabsVolumeLabelObjects1.length = 0;
gdjs.iceage2Code.GDVsGabsVolumeLabelObjects2.length = 0;
gdjs.iceage2Code.GDVsGabsVolumeLabelObjects3.length = 0;
gdjs.iceage2Code.GDVsGabsVolumeLabelObjects4.length = 0;


return;

}

gdjs['iceage2Code'] = gdjs.iceage2Code;
