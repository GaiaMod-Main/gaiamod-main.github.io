/* eslint-disable max-len */
/* Just a bunch of those lol */
import React from 'react';
import {FormattedMessage} from 'react-intl';
import {APP_NAME} from '../../brand';
///////////////
import musicIconURL from './music/music.png';
import musicInsetIconURL from './music/music-small.svg';

import penIconURL from './pen/pen.png';
import penInsetIconURL from './pen/pen-small.svg';

import videoSensingIconURL from './videoSensing/video-sensing.png';
import videoSensingInsetIconURL from './videoSensing/video-sensing-small.svg';

import text2speechIconURL from './text2speech/text2speech.png';
import text2speechInsetIconURL from './text2speech/text2speech-small.svg';

import translateIconURL from './translate/translate.png';
import translateInsetIconURL from './translate/translate-small.png';

import makeymakeyIconURL from './makeymakey/makeymakey.png';
import makeymakeyInsetIconURL from './makeymakey/makeymakey-small.svg';

import animatedTextIconURL from './penguinmod/extensions/text extension.png';
import animatedTextInsetIconURL from './penguinmod/extensions/text extension small.svg';

import microbitIconURL from './microbit/microbit.png';
import microbitInsetIconURL from './microbit/microbit-small.svg';
import microbitConnectionIconURL from './microbit/microbit-illustration.svg';
import microbitConnectionSmallIconURL from './microbit/microbit-small.svg';

import ev3IconURL from './ev3/ev3.png';
import ev3InsetIconURL from './ev3/ev3-small.svg';
import ev3ConnectionIconURL from './ev3/ev3-hub-illustration.svg';
import ev3ConnectionSmallIconURL from './ev3/ev3-small.svg';

import faceSensingIconURL from './faceSensing/thumbnail.png';

import wedo2IconURL from './wedo2/wedo.png'; // TODO: Rename file names to match variable/prop names?
import wedo2InsetIconURL from './wedo2/wedo-small.svg';
import wedo2ConnectionIconURL from './wedo2/wedo-illustration.svg';
import wedo2ConnectionSmallIconURL from './wedo2/wedo-small.svg';
import wedo2ConnectionTipIconURL from './wedo2/wedo-button-illustration.svg';

import boostIconURL from './boost/boost.png';
import boostInsetIconURL from './boost/boost-small.svg';
import boostConnectionIconURL from './boost/boost-illustration.svg';
import boostConnectionSmallIconURL from './boost/boost-small.svg';
import boostConnectionTipIconURL from './boost/boost-button-illustration.svg';

import gdxforIconURL from './gdxfor/gdxfor.png';
import gdxforInsetIconURL from './gdxfor/gdxfor-small.svg';
import gdxforConnectionIconURL from './gdxfor/gdxfor-illustration.svg';
import gdxforConnectionSmallIconURL from './gdxfor/gdxfor-small.svg';

// turbowarp, penguinmod & gallery icons
import twIcon from './tw/tw.svg';
import rubyIcon from './snail-ide/ruby.png';
import galleryIcon from './gallery/gallery.svg';
import turbowarpIcon from './penguinmod/extensions/turbowarp_icon.svg';
import gaiamodIcon from './gaiamod/gaiamod_icon.png';
import magicmodIcon from './gaiamod/magicmod_icon.png';
import nitroboltIcon from './gaiamod/nitrobolt_icon.svg';
import acidmodIcon from './gaiamod/acidmod_icon.svg';
import bilupIcon from './gaiamod/bilup_icon.svg';
import penguinmodIcon from './gaiamod/penguinmod_icon.png';
import arkideIcon from './arkide/arkide_icon.png';
import dinosaurmodIcon from './dinosaurmod/dinosaurmod_icon.png';
import snailideIcon from './snail-ide/snailide_icon.png';
import electramodIcon from './electramod/electramod_icon.png';
import astraeditorIcon from './gaiamod/astraeditor_icon.svg';
import zeroTwoEngineIcon from './gaiamod/zerotwoengine_icon.png';
import mistwarpIcon from './mistium/mistwarp_icon.svg';
import dashblocksIcon from './dashblocks/dashblocks_icon.png';
import ccwIcon from './gandi-ide/gandiidelogo.png';
import penguinmodLibraryExtensionIcon from './penguinmod/library.svg';
import sharkpoolGalleryIcon from './penguinmod/sharkpool-library.svg';
import tutelmodLibraryExtensionIcon from './tutelmod/library.png';
import callumLibraryExtensionIcon from './callumjt/library.svg';

import ExtForgeIcon from './penguinmod/extforge.svg';

import DiscordIcon from './discord/icon.svg';
import DiscordRPCIcon from './discord/rpc.png';

import filesExtensionIcon from './penguinmod/extensions/files.svg';
import jgTailgatingExtensionIcon from './penguinmod/extensions/tailgating.png';
import jgRuntimeExtensionIcon from './penguinmod/extensions/runtime.svg';
import jgPrismExtensionIcon from './penguinmod/extensions/prism.png';
import jgDebuggingIcon from './penguinmod/extensions/debugging.svg';

import jwProtoExtensionIcon from './penguinmod/extensions/proto.svg';
import jwUniteExtensionIcon from './penguinmod/extensions/Unite.png';

import jwStructsExtensionIcon from './penguinmod/extensions/ooplogo.png';

import jwArrayExtensionThumb from './penguinmod/extensions/jwArray.svg';
import jwTargetsExtensionThumb from './penguinmod/extensions/jwTargets.svg';
import jwNumExtensionThumb from './penguinmod/extensions/jwNum.svg';
import jwColorExtensionThumb from './penguinmod/extensions/jwColor.svg';
import jwVectorExtensionThumb from './penguinmod/extensions/jwVector.svg';
import jwLambdaExtensionThumb from './penguinmod/extensions/jwLambda.svg';
import jwScopeExtensionThumb from './penguinmod/extensions/jwScope.svg';
import jwXMLExtensionIcon from './penguinmod/extensions/jwXML.svg';
import jwPointerExtensionThumb from './penguinmod/extensions/jwPointer.svg';
import jwIntExtensionThumb from './penguinmod/extensions/jwInt.svg';

import iygPerlinNoiseExtensionIcon from './penguinmod/extensions/perlinnoisebanner.png';

// thank yo godslayerakp for makin pmCamera :good:
import pmCameraExtensionIcon from './penguinmod/extensions/pmcamera_thumbnail.png';

// cl waw
// import cloudlinkThumb from './penguinmod/extensions/cloudlinkThumb.png';
import cloudlinkIcon from './penguinmod/extensions/cloudlinkIcon.svg';
import clfiveIcon from './cloudlink/cl5.svg';
import clomegaIcon from './cloudlink/clomega.svg';

// thx jeremey
import canvasExtensionBanner from './penguinmod/extensions/CanvasExtensionMenu.png';
import canvasExtensionIcon from './penguinmod/extensions/CanvasSmall.png';

// griffpatch stuff that hopefully we can keep pls plsplspl !!S!
import griffpatchPhysicsThumb from './penguinmod/extensions/griffpatch_physics.png';
import griffpatchPhysicsIcon from './penguinmod/extensions/griffpatch_physicsIcon.svg';

import gp from './penguinmod/extensions/gamepad.svg';
import clippingblending from './penguinmod/extensions/clippingblending.svg';

import pointerlockThumb from './penguinmod/extensions/pointerlock.png';
import cursorThumb from './penguinmod/extensions/cursor.svg';

// LilyMakesThings 
import lilyTempVariablesExtensionIcon from './penguinmod/orgtw/TempVariables2.svg';

// more icons so they arent just red when the extension color is not red
import gsaTempVariablesExtensionIcon from './penguinmod/extensions/tempvariables.svg';
import jgIframeExtensionIcon from './penguinmod/extensions/iframe.png';
import jgExtendedAudioExtensionIcon from './penguinmod/extensions/extendedaudio.png';
import jgScratchAuthExtensionIcon from './penguinmod/extensions/scratchauth2.svg';
import jgPermissionExtensionIcon from './penguinmod/extensions/permissions.png';
import jgCloneManagerExtensionIcon from './penguinmod/extensions/clonemanager.png';
import pmInlineBlocksExtensionIcon from './penguinmod/extensions/inlineblocks.png';
import jgPackagerApplicationsExtensionIcon from './penguinmod/extensions/packagedApplications.png';
import jgPackagerApplicationsInsetExtensionIcon from './penguinmod/extensions/packagedApplications_inset.png';
import spJSONExtensionIcon from './penguinmod/extensions/sp_json.svg';

// import jgTweeningExtensionIcon from './penguinmod/extensions/tween.png';
import jgsilvxrcatInterfacesExtensionIcon from './penguinmod/extensions/interfaces2.png';

// 3D MAN WTF
import jg3dExtensionIcon from './penguinmod/extensions/3d.png';
import jg3dInsetExtensionIcon from './penguinmod/extensions/3dicon.png';
import jg3dVrExtensionIcon from './penguinmod/extensions/3dVr.png';
import jg3dVrInsetExtensionIcon from './penguinmod/extensions/3dVr_Inset.png';
import fr3dPhysicsExtensionIcon from './penguinmod/extensions/3d_physics.png';
import fr3dPhysicsInsetExtensionIcon from './penguinmod/extensions/3d_physics_icon_sized.png';

// virtal realty
import jgVrExtensionIcon from './penguinmod/extensions/vr_extension.png';

import theshovelCustomStylesIcon from './penguinmod/orgtw/CustomStyles.svg';
import theshovelCanvasEffectsIcon from './penguinmod/extensions/canvas_effects.svg';
import theshovelLzCompressIcon from './penguinmod/orgtw/lz-compress2.svg';
import theshovelColorPickerIcon from './penguinmod/orgtw/ColorPicker.svg';

// sharkpool
import sharkpoolPrintingIcon from './penguinmod/extensions/printing.svg';
import sharkpoolTuneIcon from './penguinmod/extensions/tuneShark.svg';
import sharkpoolMBPIcon from './penguinmod/extensions/myBlocksPlus.svg';
import sharkpoolBCIcon from './penguinmod/extensions/BetterComments.svg';
import sharkpoolPEIcon from './penguinmod/extensions/particleEngine.svg';
import jgScriptsExtensionIcon from './penguinmod/extensions/scripts.svg';
import sharkpoolLooksExpandedIcon from './penguinmod/extensions/looksExpanded.svg';
import spTurboSkinsIcon from './penguinmod/extensions/turboSkins.svg';
import spFontManagerIcon from './penguinmod/extensions/fontManager.svg';
import spSoundWaveIcon from './penguinmod/extensions/soundWaves.svg';
import spTempVarsIcon from './penguinmod/extensions/sp_tempVars.svg';

// events
import jgStorageExtensionIcon from './penguinmod/extensions/storage.png';
import jgTimersExtensionIcon from './penguinmod/extensions/multipletimers.png';
import jgAdvancedTextExtensionIcon from './penguinmod/extensions/advancedtext.png';

import jgJavascriptExtensionIcon from './penguinmod/extensions/javascript.png';
import jgPathfindingExtensionIcon from './penguinmod/extensions/pathfinding.png';
import jgAnimationExtensionIcon from './penguinmod/extensions/animation.png';

// category expansions
import pmMotionExpansionExtensionIcon from './penguinmod/extensions/motion_expanded.png';
import pmEventsExpansionExtensionIcon from './penguinmod/extensions/events_expanded.png';
import pmControlsExpansionExtensionIcon from './penguinmod/extensions/controls_expanded.png';
import pmSensingExpansionExtensionIcon from './penguinmod/extensions/sensing_expanded.png';
import pmOperatorsExpansionExtensionIcon from './penguinmod/extensions/operators_expanded.png';

// Deprecated Thumbnails
import turboBuilderIcon from './gaiamod/turbobuilder.png';
import turboBuilderDevIcon from './gaiamod/turbobuilder-dev.png';
import silvxrcatOddMessagesExtensionIcon from './penguinmod/extensions/oddmessages.svg';
import jgJSONExtensionIcon from './penguinmod/extensions/json.png';
import gsaColorUtilExtensionIcon from './penguinmod/extensions/colorutil.png';

// default icon if one is not made yet...
import defaultExtensionIcon from './penguinmod/extensions/placeholder.png';


// dinosaurmod
import luaIcon from './dinosaurmod/lua.png';
import pythonIcon from './dinosaurmod/python.png';


//snail-ide
import randomlyBlocksIcon from './randomly/randomlyBlocks.svg';
import typescriptIcon from './snail-ide/typescript.svg';
import VideoSharing from './VidShare/VideoSharing.svg';
import SuperStorage from './SuperStorage/SuperStorage.svg';
import NoahgptThumb from './noahgpt/costume1.svg';
import pythonsnailIcon from './python/py.svg';
import mapIconURL from './maps/openstreetmap.jpg';
import blocklyIconURL from './blockly/blockly.png';

//ziplox
import ziploxIcon from './Extensionsandthumbnails/dog.png';
import ziploxextgalleryicon from './Extensionsandthumbnails/Ziploxextgallery.png';

//cattymod
import cattymodInsetIcon from './Cattymod/cattymod.svg';
import modalsIcon from './Cattymod/modals.svg';
import pythoncattymodIcon from './Cattymod/python.svg';
import javascriptcattymodIcon from './Cattymod/javascript.svg';
import dangoaiIcon from './Cattymod/dangoai.svg';
import sttIcon from './Cattymod/stt.png';
import dangoaudioIcon from './Cattymod/none.svg';
import captchacattymodIcon from './Cattymod/captcha.svg';
import cattymodextgalleryIcon from './Cattymod/CattyModExtGallery.svg';

// Gandi ide
import ScratchHubIcon from './Extensionsandthumbnails/Scratchhub.png';
import ThreeIcon from './gandi-ide/Three.png';

//champierre
import chatgpt2scratchIconURL from './chatgpt2scratch/chatgpt2scratch.png';
import chatgpt2scratchInsetIconURL from './chatgpt2scratch/chatgpt2scratch-small.png';
import facemesh2scratchIconURL from './facemesh2scratch/facemesh2scratch.png';
import facemesh2scratchInsetIconURL from './facemesh2scratch/facemesh2scratch-small.png';
import scratch2webserialapiIconURL from './scratch2webserialapi/scratch2webserialapi.png';
import scratch2webserialapiInsetIconURL from './scratch2webserialapi/scratch2webserialapi-small.png';
import handpose2scratchIconURL from './handpose2scratch/handpose2scratch.png';
import handpose2scratchInsetIconURL from './handpose2scratch/handpose2scratch-small.png';
import ic2scratchIconURL from './ic2scratch/ic2scratch.png';
import ic2scratchInsetIconURL from './ic2scratch/ic2scratch-small.png';
import posenet2scratchIconURL from './posenet2scratch/posenet2scratch.png';
import posenet2scratchInsetIconURL from './posenet2scratch/posenet2scratch-small.png';
import ml2scratchIconURL from './ml2scratch/ml2scratch.png';
import ml2scratchInsetIconURL from './ml2scratch/ml2scratch-small.png';
import tm2scratchIconURL from './tm2scratch/tm2scratch.png';
import tm2scratchInsetIconURL from './tm2scratch/tm2scratch-small.png';
import tmpose2scratchIconURL from './tmpose2scratch/tmpose2scratch.png';
import tmpose2scratchInsetIconURL from './tmpose2scratch/tmpose2scratch-small.png';

//um
import ohbotIconURL from './ohbot/ohbot.png';
import ohbotInsetIconURL from './ohbot/ohbot-small.svg';
import webmidiIconURL from './webmidi/webmidi.png';
import webmidiInsetIconURL from './webmidi/webmidi-small.png';
import newBlockImage from './newblocks/newblocks.png';
import newBlockButtonImage from './newblocks/newblocks-small.png';
import newMicrobitImage from './newmicrobit/newmicrobit.png';
import newMicrobitButtonImage from './newmicrobit/newmicrobit-small.png';
import ExtensionInsetIconURL from './ellabsextension/extension-icon.png';
import ExtensionIconURL from './ellabsextension/extension-background.png';
import maikaIconURL from './olliMaika/maika.png';
import maikaforInsetIconURL from './olliMaika/maika-small.png';

import playgoIconURL from './playgo/playgo.png';
import playgoInsetIconURL from './playgo/playgo-small.svg';
import playgoConnectionIconURL from './wedo2/wedo-illustration.svg';
import playgoConnectionSmallIconURL from './wedo2/wedo-small.svg';
import playgoConnectionTipIconURL from './wedo2/wedo-button-illustration.svg';

import playIoTIconURL from './playiot/playiot.png';
import playIoTInsetIconURL from './playiot/playiot-small.svg';
import playIoTConnectionIconURL from './wedo2/wedo-illustration.svg';
import playIoTConnectionSmallIconURL from './wedo2/wedo-small.svg';
import playIoTConnectionTipIconURL from './wedo2/wedo-button-illustration.svg';

import playMeIconURL from './playme/playme.png';
import playMeInsetIconURL from './playme/playme-small.svg';
import playMeConnectionIconURL from './wedo2/wedo-illustration.svg';
import playMeConnectionSmallIconURL from './wedo2/wedo-small.svg';
import playMeConnectionTipIconURL from './wedo2/wedo-button-illustration.svg';

//junilab
import jdcodeIconURL from './jdcode/jdcode.png';
import jdcodeInsetIconURL from './jdcode/jdcode-small.png';
import jdcodeConnectionIconURL from './jdcode/jdcode-illustration.png';
import jdcodeConnectionSmallIconURL from './jdcode/jdcode-small.png';
import robodogIconURL from './robodog/robodog.png';
import robodogInsetIconURL from './robodog/robodog-small.png';
import robodogConnectionIconURL from './robodog/robodog-illustration.png';
import robodogConnectionSmallIconURL from './robodog/robodog-small.png';
import jcboardIconURL from './jcboard/jcboard.png';
import jcboardInsetIconURL from './jcboard/jcboard-small.png';
import jcboardConnectionIconURL from './jcboard/jcboard-illustration.png';
import jcboardConnectionSmallIconURL from './jcboard/jcboard-small.png';
import uglybotIconURL from './uglybot/uglybot.png';
import uglybotInsetIconURL from './uglybot/uglybot-small.png';
import uglybotConnectionIconURL from './uglybot/uglybot-illustration.png';
import uglybotConnectionSmallIconURL from './uglybot/uglybot-small.png';
import firmtechIconURL from './firmtech/firmtech.png';
import firmtechInsetIconURL from './firmtech/firmtech-small.png';
import firmtechConnectionIconURL from './firmtech/firmtech-illustration.png';
import firmtechConnectionSmallIconURL from './firmtech/firmtech-small.png';
import aidroneIconURL from './aidrone/aidrone.png';
import aidroneInsetIconURL from './aidrone/aidrone-small.png';
import aidroneConnectionIconURL from './aidrone/aidrone-illustration.png';
import aidroneConnectionSmallIconURL from './aidrone/aidrone-small.png';
import aicobotIconURL from './aicobot/aicobot.png';
import aicobotInsetIconURL from './aicobot/aicobot-small.png';
import aicobotConnectionIconURL from './aicobot/aicobot-illustration.png';
import aicobotConnectionSmallIconURL from './aicobot/aicobot-small.png';

//AkariGroup
import akariBlocksImage from './akariBlocks/logo320.jpg';
import akariBlocksButtonImage from './akariBlocks/logo320_ex.jpg';
import akariCameraImage from './akariCamera/logo320.jpg';
import akariCameraButtonImage from './akariCamera/logo320_ex.jpg';
import akariBlocksSimpleImage from './akariBlocksSimple/logo320.jpg';
import akariBlocksSimpleButtonImage from './akariBlocksSimple/logo320_ex.jpg';
import akariCameraSimpleImage from './akariCameraSimple/logo320.jpg';
import akariCameraSimpleButtonImage from './akariCameraSimple/logo320_ex.jpg';

//other
import appMakerIconURL from './librekitten/appmaker/appmaker.svg';
import appMakerInsetIconURL from './librekitten/appmaker/software-small.svg';
import mbotIconURL from './mbot/mbot-header.png';
import mbotInsetIconURL from './mbot/mbot.svg';
import roku from './roku/big.jpg';
import rokuSmall from './roku/small.png';
import axerAIIconURL from './other/AxerAI.svg';
import axerAIInsetIconURL from './other/InsetAxerAI.png';
import nftIconURL from './nft/nft.png';
import nftInsetIconURL from './nft/nft-small.svg';
import toonco1ImageURL from './webKit/webKit.png';
import toonco1ImageSmallURL from './webKit/webKit-small.png';
import bodyblocksIconURL from './bodyblocks/background.png';
import bodyblocksInsetIconURL from './bodyblocks/inset-small.svg';
import PictoBloxMathIconURL from './PictoBloxMath/PictoBloxMath.png';
import PictoBloxMathInsetIconURL from './PictoBloxMath/PictoBloxMath-small.svg';
import PictoBloxStringIconURL from './PictoBloxString/PictoBloxString.png';
import PictoBloxStringInsetIconURL from './PictoBloxString/PictoBloxString-small.svg';
import LppExtensionIcon from './lpp/banner.svg';
import ukmapIcon from './Othermods/unitedkingdommap.jpg';

//GvbvdxxMod2
import NESEmuThumb from './nes_emulator/nes.svg';
import NESInsetIcon from './nes_emulator/nes-small.svg';
import gm2HTML5Small from './html5/small.svg';
import gm2HTML5Large from './html5/large.svg';
import sndanalyserBig from './sound_analyser/big.svg';
import jsDialogsBigIcon from './dialog/dialogs.png';
import jsDialogsSmallIcon from './dialog/small.png';
import speech4pcDialogsBigIcon from './speech4pc/speech.png';
import speech4pcDialogsSmallIcon from './speech4pc/small.png';
import websitesBigIcon from './websites/websites.png';
import websitesSmallIcon from './websites/small.png';
import scratchBigIcon from './control/scratch.png';
import scratchSmallIcon from './control/small.png';
import wssmall from './websockets/small.png';
import wsbig from './websockets/big.png';
import audioctxsmall from './audio_context/small.png';
import audioctxbig from './audio_context/big.png';
import userdatasmall from './userdata/small.png';
import userdatabig from './userdata/big.png';
import beepboxsmall from './beepbox_synth/small.png';
import beepboxbig from './beepbox_synth/big.png';
import betteraudioBigIcon from './better_audio/big.png';
import betteraudioSmallIcon from './better_audio/small.png';


//by yj
import battleImage from './gitblock/battle.png';
import battleInsetImage from './gitblock/battle-small.svg';
import puzzleImage from './gitblock/puzzle.png';
import puzzleInsetImage from './gitblock/puzzle-small.svg';
import communityImage from './gitblock/community.png';
import communityInsetImage from './gitblock/community-small.svg';
import kinectImage from './gitblock/kinect.png';
import kinectInsetImage from './gitblock/kinect-small.svg';
import canvasIconURL from './gitblock/canvas.png';
import canvasInsetIconURL from './gitblock/canvas-small.svg';
import lazyAudioIconURL from './gitblock/lazy-audio.png';
import lazyAudioInsetIconURL from './gitblock/lazy-audio-small.svg';
import jsInsetIconURL from './gitblock/js-small.svg';

// ESP32
import esp32SerialIconURL from './zumiAI/zumiAI.png';
import esp32SerialInsetIconURL from './zumiAI/zumiAI-small.svg';
import esp32SerialConnectionIconURL from './gdxfor/gdxfor-illustration.svg';
import esp32SerialConnectionSmallIconURL from './zumiAI/zumiAI-small.svg';

// ESP32
import esp32BluetoothIconURL from './zumiAI/zumiAI.png';
import esp32BluetoothInsetIconURL from './zumiAI/zumiAI_bluetooth-small.svg';
import esp32BluetoothConnectionIconURL from './gdxfor/gdxfor-illustration.svg';
import esp32BluetoothConnectionSmallIconURL from './zumiAI/zumiAI_bluetooth-small.svg'; //

//166iwase-lgtm/taichan0123
import meshImage from './mesh/mesh.png';
import ledButtonImage from './led/led-small.png';
import brightnessButtonImage from './brightness/brightness-small.png';
import motionButtonImage from './motion/motion-small.png';
import gpioButtonImage from './gpio/gpio-small.png';

//garragames
import koriIconURL from './kori/kori.png';
import koriInsetIconURL from './kori/kori-small.svg';
import koriConnectionIconURL from './kori/kori-illustration.svg';
import koriConnectionSmallIconURL from './kori/kori-small.svg';

// onegpio
import onegpioArduinoImage from './onegpioArduino/onegpioArduino.png';
import onegpioArduinoInsetIconURL from './onegpioArduino/onegpioArduino-small.png';
import onegpioRpiImage from './onegpioRpi/onegpioRpi.png';
import onegpioRpiInsetIconURL from './onegpioRpi/onegpioRpi-small.png';
import onegpioEspImage from './onegpioEsp/onegpioEsp.png';
import onegpioEspInsetIconURL from './onegpioEsp/onegpioEsp-small.png';
import onegpioPicoboardImage from './onegpioPicoboard/onegpioPicoboard.jpg';
import onegpioPicoboardInsetIconURL from './onegpioPicoboard/onegpioPicoboard-small.png';
import onegpioCpxImage from './onegpioCpx/onegpioCpx.jpg';
import onegpioCpxInsetIconURL from './onegpioCpx/onegpioCpx-small.png';
import onegpioRoboHATImage from './onegpioRoboHAT/onegpioRoboHAT.png';
import onegpioRoboHATInsetIconURL from './onegpioRoboHAT/onegpioRoboHAT-small.png';
import onegpioRpiPicoImage from './onegpioRpiPico/onegpioRpiPico.png';
import onegpioRpiPicoInsetIconURL from './onegpioRpiPico/onegpioRpiPico-small.png';

//neublamod
import unknownsmallicon from './Neublamod/Placeholder-small.svg';
import unknownthumbnail from './Neublamod/placeholderpm.svg';
import AlmejaExtensionGalleryicon from './Extensionsandthumbnails/alejo14ext.svg';
import Andreitom1ExtensionCollectionicon from './Extensionsandthumbnails/Andreitom1sExtensionCollection.png';
import Pooiod7extgalleryicon from './Extensionsandthumbnails/P7ExtGalleryCover.png';
import Unknownextgalleryicon from './Neublamod/Unknownextgallery.svg';
import neublamodicon from './Neublamod/Nbmodsmall.svg';
import vercelapiicon from './Extension images/Vercelapi.png';

//gaiamod
import gaiaGPTThumb from './gaiamod/GaiaGPT.png';
import gaiaBlocksThumb from './gaiamod/GaiaUtilities.png';
import gaiaExGalleryThumb from './gaiamod/gallery.png';
import sailormoonThumb from './gaiamod/lolsailormoon.png';
import kittenbotThumb from './gaiamod/KittenBot.png';
import cocreaFetchThumb from './gaiamod/cocreaFetch.png';
import promptsThumb from './gaiamod/prompts.png';
import spinachThumb from './gaiamod/spinach.png';
import catsThumb from './gaiamod/CatFacts.png';
import AlexaThumb from './gaiamod/Alexa.png';
import penguinThumb from './gaiamod/PenguinAttack.png';
import scratchmegarepoThumb from './gaiamod/ScratchMegaRepo.png';
import snailIDEGalleryThumb from './gaiamod/snailIDEEXGallery.png';
import loremIpsumThumb from './gaiamod/LoremIpsumThumb.png';
import webcamThumb from './gaiamod/WebCamThumb.png';
import chatNioThumb from './gaiamod/ChatNio.png';
import scratchUtilitiesIcon from './gaiamod/ScratchUtilities.png';
import turboWeatherIcon from './gaiamod/TurboWeather.png';
import wonderBlocksIcon from './gaiamod/WonderBlocks.png';
import catWithDonut from './gaiamod/DingDongDitch.svg';

//potentiamod
import potentiamodextgallery from './potentiamod/potentiamod.svg';
import potentiamodplaceholder from './potentiamod/placeholder.png';
import potentiamodinsetIcon from './potentiamod/potentiamod.svg';

import ampmodgalleryThumb from './gaiamod/AmpMod.svg';
import obgalleryIcon from './gaiamod/OmniBlocks.svg';

import capivaragalleryIcon from './CapivaraModExtGallery/capivaramodgallery.png';
import capivaramodinsetIcon from './CapivaraModExtGallery/CapivaraModinseticon.png';


import shareImage from "./share/share.svg";

//turbo-ide
import turboshareCloudDBIcon from './TurboWS/Extensions/Banner/CloudDB.png';
import turboshareWOWEconomyIcon from './TurboWS/Extensions/Banner/WOWEconomy.png';
import turboshareEmbedWindowsIcon from './TurboWS/Extensions/Banner/EmbedWindows.png';
import turboforgeBannerIcon from './TurboWS/Extensions/Banner/TurboForge.png';
import beabeaBannerIcon from './Extensions/Banner/BeaBeaCodingAgent.png';

import lassImage from "./lass/lass.png";
import iftttImage from "./ifttt/ifttt.png";
import thingspeakImage from "./thingspeak/thingspeak.png";

import smartLumiesIconURL from './smart-lumies/smart-lumies.png';
import smartLumiesInsetIconURL from './smart-lumies/smart-lumies-small.svg';
import smartLumiesConnectionIconURL from './smart-lumies/smart-lumies-illustration.svg';
import smartLumiesConnectionSmallIconURL from './smart-lumies/smart-lumies-small.svg';
import smartLumiesConnectionTipIconURL from './smart-lumies/smart-lumies-button-illustration.svg';
import matatabotIconURL from './matatabot/matatabot.png';
import matatabotInsetIconURL from './matatabot/matatabot-small.svg';
import matatabotConnectionIconURL from './matatabot/matatabot-illustration.svg';
import matatabotConnectionSmallIconURL from './matatabot/matatabot-small.svg';
import midiIconURL from './midi/midi.png';
import midiInsetIconURL from './midi/midi-small.svg';
import spikePrimeIconURL from './spikePrime/spikePrime.png';
import spikePrimeInsetIconURL from './spikePrime/spikePrime-small.svg';
import spikePrimeConnectionIconURL from './spikePrime/spikePrime-illustration.svg';
import spikePrimeConnectionSmallIconURL from './spikePrime/spikePrime-small.svg';
import futureBoardIconURL from './futureBoard/futureBoard.png';
import futureBoardInsetIconURL from './futureBoard/futureBoard-small.svg';
import minecraftIconURL from './minecraft/minecraft.png';
import minecraftInsetIconURL from './minecraft/minecraft-small.svg';
import toolboxIconURL from './toolbox/toolbox.png';
import toolboxInsetIconURL from './toolbox/toolbox-small.svg';
import iCarProIconURL from './iCarPro/iCarPro.png';
import iCarProInsetIconURL from './iCarPro/iCarPro-small.svg';
import snapCircuitsU33IconURL from './snapCircuitsU33/snapCircuitsU33.png';
import snapCircuitsU33InsetIconURL from './snapCircuitsU33/snapCircuitsU33-small.svg';
import magicBlueUUIconURL from './magicBlueUU/magicBlueUU.png';
import magicBlueUUInsetIconURL from './magicBlueUU/magicBlueUU-small.svg';
import emoBlockImage from './emo/Scratch_emo.png';
import emoBlockInsertIconImage from './emo/bocco-emo_body.png';
import missmixalotIconURL from "./missmixalot/missmixalot.png";
import missmixalotInsetIconURL from "./missmixalot/missmixalot-small.svg";

import libraImage from './libra/Libra.png';
import libraInsetImage from './libra/Libra-small.svg';

//gallery inset icons
import remixwarpinsetIcon from './Neublamod/favicon (2).ico';
import Aftercodeicon from './Extensionsandthumbnails/319112398.png';

import learningmlIconURL from './learningml-texts/learningml.png';
import learningmlTextInsetIconURL from './learningml-texts/learningml-text-small.svg';
import learningmlImageInsetIconURL from './learningml-images/learningml-image-small.svg';
import learningmlNumericalInsetIconURL from './learningml-numerical/learningml-numerical-small.svg';

import echidnaIconURL from './echidna/echidna.png';
import echidnaInsetIconURL from './echidna/erizo.png';
import echidnaConnectionIconURL from './echidna/echidna-illustration.svg';
import echidnaConnectionSmallIconURL from './echidna/echidna-small.svg';

import shredsdkIcon from './shredsdk/shredsdk.svg'
import utilsIcon from './utils/utilites.svg';
import gameutilsIcon from './gameutils/gameutils.svg'

import edubotIconURL from "./edubot/edubot.png";
import edubotInsetIconURL from "./edubot/edubot-small.svg";
import edubotConnectionIconURL from "./edubot/edubot-illustration.svg";
import edubotConnectionSmallIconURL from "./edubot/edubot-small.svg";

import jikkoIconURL from "./jikko/jikko.png";
import jikkoInsetIconURL from "./jikko/jikko-small.svg";
import jikkoConnectionIconURL from "./jikko/jikko-illustration.svg";
import jikkoConnectionSmallIconURL from "./jikko/jikko-small.svg";

import lineBlockImage from './line/line.png';
import lineBlockButtonImage from './line/line-small.png';

import customExtensionIcon from './custom/custom.svg';
import customExtIcon from './custom/CustomEx.svg';
import customExtInsetIcon from './custom/CustomSmall.svg';

import VMicon from './gaiamod/vm_library.svg';

import mysteryThumb from './gaiamod/unknown.png';
import mysteryInsetIcon from './gaiamod/unknown-small.png';
///////////////

const urlParams = new URLSearchParams(location.search);
const IsLocal = String(window.location.href).startsWith(`http://localhost:`);
const IsLiveTests = urlParams.has('livetests');
const IsSecretExt = urlParams.has('newchallengersapporaching');
const IsMysteriousExt = urlParams.has('666');

const menuItems = [
     {
        // not really an extension, but it's easiest to present it as one
        name: (
            <FormattedMessage
                defaultMessage="Custom Extension"
                description="Name of library item to load a custom extension from a remote source"
                id="tw.customExtension.name"
            />
        ),
        extensionId: '',
        iconURL: customExtIcon, //customExtensionIcon
		insetIconURL: customExtInsetIcon,
        description: (
            <FormattedMessage
                defaultMessage="Load custom extensions from URLs, files, or JavaScript source code."
                description="Description of library item to load a custom extension from a custom source"
                id="tw.customExtension.description"
            />
        ),
        featured: true
    },
	{   // scratch
      extensionId: 'https://extensions.turbowarp.org/lab/video-sprites.js',
      name: 'Video Sprites',
      description: 'Replace sprites with a live video feed.',
	  iconURL: 'https://lab.scratch.mit.edu/static/assets/8bcbd3665e71d3c863c666b1b7ecad96.png',
	  tags: ['scratch'],
	  featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Music"
                description="Name for the 'Music' extension"
                id="gui.extension.music.name"
            />
        ),
        extensionId: 'music',
        iconURL: musicIconURL,
        insetIconURL: musicInsetIconURL,
        customInsetColor: '#CF63CF',
        tags: ['scratch', 'noisemaker'],
        description: (
            <FormattedMessage
                defaultMessage="Play instruments and drums."
                description="Description for the 'Music' extension"
                id="gui.extension.music.description"
            />
        ),
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Pen"
                description="Name for the 'Pen' extension"
                id="gui.extension.pen.name"
            />
        ),
        extensionId: 'pen',
        iconURL: penIconURL,
        insetIconURL: penInsetIconURL,
        tags: ['scratch', 'graphics'],
        description: (
            <FormattedMessage
                defaultMessage="Draw with your sprites."
                description="Description for the 'Pen' extension"
                id="gui.extension.pen.description"
            />
        ),
        featured: true
    },
    {
        name: 'Animated Text',
        extensionId: 'text',
        iconURL: animatedTextIconURL,
        insetIconURL: animatedTextInsetIconURL,
        customInsetColor: '#9A66FF',
        tags: ['scratch'],
        description: 'Bring words to life.',
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Video Sensing"
                description="Name for the 'Video Sensing' extension"
                id="gui.extension.videosensing.name"
            />
        ),
        extensionId: 'videoSensing',
        iconURL: videoSensingIconURL,
        insetIconURL: videoSensingInsetIconURL,
        customInsetColor: '#74BDDC',
        tags: ['scratch', 'hardware'],
        description: (
            <FormattedMessage
                defaultMessage="Sense motion with the camera."
                description="Description for the 'Video Sensing' extension"
                id="gui.extension.videosensing.description"
            />
        ),
        featured: true
    },
    {
        name: 'Face Sensing',
        extensionId: 'https://extensions.turbowarp.org/lab/face-sensing.js',
        iconURL: faceSensingIconURL,
        tags: ['scratch'],
        description: 'Sense faces with the camera.',
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Text to Speech"
                description="Name for the Text to Speech extension"
                id="gui.extension.text2speech.name"
            />
        ),
        extensionId: 'text2speech',
        collaborator: 'Amazon Web Services',
        credits: 'Google TTS',
        iconURL: text2speechIconURL,
        insetIconURL: text2speechInsetIconURL,
        customInsetColor: '#9966FF',
        tags: ['scratch', 'noisemaker'],
        description: (
            <FormattedMessage
                defaultMessage="Make your projects talk."
                description="Description for the Text to speech extension"
                id="gui.extension.text2speech.description"
            />
        ),
        featured: true,
        internetConnectionRequired: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Translate"
                description="Name for the Translate extension"
                id="gui.extension.translate.name"
            />
        ),
        extensionId: 'translate',
        collaborator: 'Google',
        iconURL: translateIconURL,
        insetIconURL: translateInsetIconURL,
        customInsetColor: '#5CB1D6',
        tags: ['scratch'],
        description: (
            <FormattedMessage
                defaultMessage="Translate text into many languages."
                description="Description for the Translate extension"
                id="gui.extension.translate.description"
            />
        ),
        featured: true,
        internetConnectionRequired: true
    },
    {
        name: 'Makey Makey',
        extensionId: 'makeymakey',
        collaborator: 'JoyLabz',
        iconURL: makeymakeyIconURL,
        insetIconURL: makeymakeyInsetIconURL,
        customInsetColor: '#E64D00',
        tags: ['scratch', 'hardware'],
        description: (
            <FormattedMessage
                defaultMessage="Make anything into a key."
                description="Description for the 'Makey Makey' extension"
                id="gui.extension.makeymakey.description"
            />
        ),
        featured: true
	},
    {    // Neublamod
        name: 'Vercel Api',
        extensionId: 'nb-vercelapi',
        iconURL: 'vercelapiicon',
        description: 'Vercel api extension.',
        customInsetColor: '#330044',
        insetIconURL: neublamodicon,
        featured: true,
        tags: ['neublamod'],
        extDeveloper: 'Neublamod'
	},
	{   
		name: 'NeublaMod Additions',
	    extensionId: 'https://raw.githubusercontent.com/kylekidscode/Nb-mod-ExtensionsGallery/refs/heads/main/static/Extensions/Nbmod/NeublaModAdditions/neublamod-additons.js',
	    iconURL: require('../Extension images/1000026693.png'),
		description: 'A simple extension that adds some cool new blocks for NeublaMod (Original from ArkIDE).',
	    customInsetColor: '#330044',
        insetIconURL: neublamodicon,
	    featured: true,
	    tags: ['neublamod'],
        extDeveloper: 'Kyle'
	},
	{   
		name: 'Color Plus',
	    extensionId: 'https://raw.githubusercontent.com/kylekidscode/Nb-mod-ExtensionsGallery/refs/heads/main/static/Extensions/Nbmod/Colorplus/colorplus.js',
	    iconURL: require('../Extension images/Colorplus.svg'),
		description: 'Expansion to the Colors extension by jwklong from PenguinMod.',
	    customInsetColor: '#330044',
        insetIconURL: neublamodicon,
	    featured: true,
	    tags: ['neublamod'],
        extDeveloper: 'Kyle'
	},
	{   
		name: 'Block Shapes',
	    extensionId: 'https://raw.githubusercontent.com/kylekidscode/Nb-mod-ExtensionsGallery/refs/heads/main/static/Extensions/Nbmod/Blocksandshapes/Blockshapes.js',
	    iconURL: require('../Extension images/Blockshapes.png'),
		description: "just shaped blocks",
	    customInsetColor: '#330044',
        insetIconURL: neublamodicon,
	    featured: true,
	    tags: ['neublamod', 'joke'],
        extDeveloper: 'Kyle'
	},  
    {
        name: 'Neubla Utilities',
		extensionId: 'https://raw.githubusercontent.com/kylekidscode/Nb-mod-ExtensionsGallery/refs/heads/main/static/Extensions/Nbmod/Utilities/Neublautilities.js',
        description: "Wonderful utility blocks! Created by Blocks from others users.",
        iconURL: defaultExtensionIcon,
		customInsetColor: '#330044',
        insetIconURL: neublamodicon,
		featured: true,
        tags: ['neublamod'],
		extDeveloper: 'Kyle'
	},
	{   
		name: 'NeublaGpt',
	    extensionId: 'https://raw.githubusercontent.com/kylekidscode/Nb-mod-ExtensionsGallery/refs/heads/main/static/Extensions/Nbmod/NeublaGpt/neublagpt.js',
	    iconURL: require('../Extension images/NbGpt.png'),
		description: "A NebulaMod modification of GaiaGPT / logise1123's Pang AI with more prompts.",
	    customInsetColor: '#330044',
        insetIconURL: neublamodicon,
	    featured: true,
	    tags: ['neublamod', 'ai'],
        extDeveloper: 'Kyle'
	},
	{   
		name: 'Timers Expanded',
	    extensionId: 'https://raw.githubusercontent.com/kylekidscode/Nb-mod-ExtensionsGallery/refs/heads/main/static/Extensions/Nbmod/Timersexpanded/timers.js',
	    iconURL: require('../Extension images/Timersexpanded.jpg'),
		description: 'More Timers!',
	    customInsetColor: '#330044',
        insetIconURL: neublamodicon,
	    featured: true,
	    tags: ['neublamod'],
        extDeveloper: 'Kyle'
    },
    {    //potentiamod 
        name: 'PotentiaMod Stuff',
        extensionId: 'https://potentiamod.github.io/pot-extensions/GaiaWindWave90/POTStuff.js',
        iconURL: 'https://potentiamod.github.io/pot-extensions/images/GaiaWindWave90/POTStuff.svg',
        description: 'Something that I will try to test on. Inspired by the AcidMod Test extension.',
        customInsetColor: '#4800CC',
        insetIconURL: potentiamodinsetIcon,
        featured: true,
        tags: ['potentia'],
        extDeveloper: 'GaiaWindWave90'
    },
    {
        name: 'Potentia Consoles',
        extensionId: 'https://potentiamod.github.io/pot-extensions/GaiaWindWave90/POTConsoles.js',
        iconURL: 'https://potentiamod.github.io/pot-extensions/images/GaiaWindWave90/POTConsoles.svg',
        description: 'Apparently the first-ever original PotentiaMod extension that logs things on consoles.',
        customInsetColor: '#4800CC',
        insetIconURL: potentiamodinsetIcon,
        featured: true,
        tags: ['potentia'],
        extDeveloper: 'GaiaWindWave90'
    },
    {
        name: 'Browser Stuff',
        extensionId: 'https://potentiamod.github.io/pot-extensions/GaiaWindWave90/POTBrowserStuff.js',
        iconURL: 'https://potentiamod.github.io/pot-extensions/images/GaiaWindWave90/POTBrowserStuff.svg',
        description: 'Some stuff for the web browser.',
        customInsetColor: '#4800CC',
        insetIconURL: potentiamodinsetIcon,
        featured: true,
        tags: ['potentia'],
        extDeveloper: 'GaiaWindWave90'
    },
    {
        name: 'AdBlock Detection',
        extensionId: 'https://potentiamod.github.io/pot-extensions/GaiaWindWave90/POTAdBlockDetect.js',
        iconURL: 'https://potentiamod.github.io/pot-extensions/images/GaiaWindWave90/POTAdBlockDetect.svg',
        description: 'A block that detects ad-blocking browser extensions.',
        customInsetColor: '#4800CC',
        insetIconURL: potentiamodinsetIcon,
        featured: true,
        tags: ['potentia'],
        extDeveloper: 'GaiaWindWave90'
    },
    {
        name: 'PotentiaMod Blocks',
        extensionId: 'https://potentiamod.github.io/pot-extensions/GaiaWindWave90/POTPotentiaModBlocks.js',
        iconURL: 'https://potentiamod.github.io/pot-extensions/images/GaiaWindWave90/POTPotentiaModBlocks.svg',
        description: "Weird new blocks, but it's a Javascript modified port of TurboWarp Blocks.",
        customInsetColor: '#4800CC',
        insetIconURL: potentiamodinsetIcon,
        featured: true,
        tags: ['potentia'],
        extDeveloper: 'GaiaWindWave90'
    },
    {
        name: 'Platform Detector',
        extensionId: 'https://potentiamod.github.io/pot-extensions/GaiaWindWave90/POTPlatformDetector.js',
        iconURL: 'https://potentiamod.github.io/pot-extensions/images/GaiaWindWave90/POTPlatformDetector.svg',
        description: 'Detects whenever the platform was a Scratch mod or not.',
        customInsetColor: '#4800CC',
        insetIconURL: potentiamodinsetIcon,
        featured: true,
        tags: ['potentia'],
        extDeveloper: 'GaiaWindWave90 (Editor)'
    },
    {
        name: 'Image Blocks: Potentia Edition',
        extensionId: 'https://potentiamod.github.io/pot-extensions/GaiaWindWave90/POTImageBlocks.js',
        iconURL: 'https://potentiamod.github.io/pot-extensions/images/GaiaWindWave90/POTImageBlocks.png',
        description: "PotentiaMod's modification of the Image Blocks extension. Only works best in PenguinMod.",
        customInsetColor: '#4800CC',
        insetIconURL: potentiamodinsetIcon,
        featured: true,
        tags: ['potentia', 'jokes'],
        extDeveloper: 'GaiaWindWave90 (Editor)'
    },
    {
        name: 'Project Page Edit',
        extensionId: 'https://potentiamod.github.io/pot-extensions/GaiaWindWave90/POTProjectPageTW.js',
        description: "Project Page, but modified to fit with TurboWarp's UI rather than PenguinMod.",
        customInsetColor: '#4800CC',
        insetIconURL: potentiamodinsetIcon,
        featured: true,
        tags: ['potentia'],
        extDeveloper: 'GaiaWindWave90'
    },
    {
        name: 'Block Theme Changer',
        extensionId: 'https://potentiamod.github.io/pot-extensions/GaiaWindWave90/POTBlockThemeChanger.js',
        iconURL: 'https://potentiamod.github.io/pot-extensions/images/GaiaWindWave90/POTBlockThemeChanger.svg',
        description: 'Allow you to change block themes!',
        customInsetColor: '#4800CC',
        insetIconURL: potentiamodinsetIcon,
        featured: true,
        tags: ['potentia'],
        extDeveloper: 'GaiaWindWave90'
    },
    {
        name: 'GUI Theme Changer',
        extensionId: 'https://potentiamod.github.io/pot-extensions/GaiaWindWave90/POTGUIThemeChanger.js',
        iconURL: 'https://potentiamod.github.io/pot-extensions/GaiaWindWave90/POTGUIThemeChanger.svg',
        description: 'Allow you to change colo themes of the GUI.',
        customInsetColor: '#4800CC',
        insetIconURL: potentiamodinsetIcon,
        featured: true,
        tags: ['potentia'],
        extDeveloper: 'GaiaWindWave90'
	},
	{    // gaiamod
        name: 'Gaia Utilities',
        extensionId: 'https://gaiamod-main.github.io/extensions/GaiaWindWave90/GaiaBlocks.js',
        credits: 'GaiaWindWave90 with some blocks from other users.',
        iconURL: gaiaBlocksThumb,
		insetIconURL: gaiamodIcon,
		customInsetColor: '#2D2DD2',
        tags: ['gaiamod', 'ai'],
		gaiaModRequired: true,
        description: 'Wonderful utility blocks!',
        featured: true
    },
	{
        name: 'GaiaGPT',
        extensionId: 'https://gaiamod-main.github.io/extensions/GaiaWindWave90/GaiaGPT.js',
        iconURL: gaiaGPTThumb,
		insetIconURL: gaiamodIcon,
		customInsetColor: '#2D2DD2',
        tags: ['gaiamod', 'ai'],
		gaiaModRequired: true,
        description: 'A GaiaMod modification of Pang AI with more prompts.',
        extDeveloper: 'logise1123 and GaiaWindWave90',
        internetConnectionRequired: true,
        featured: true
    },
	{
        name: 'Webcam Recorder',
        extensionId: 'https://gaiamod-main.github.io/extensions/GaiaWindWave90/Webcamrecorder.js',
        iconURL: webcamThumb,
		insetIconURL: gaiamodIcon,
		customInsetColor: '#2D2DD2',
        credits: '-SIPC-, with modifications by GaiaWindWave90',
        tags: ['gaiamod'],
		gaiaModRequired: true,
        description: 'Records videos straight out of webcam.',
        internetConnectionRequired: false,
        featured: true
    },
	{
        name: 'Prompts',
        extensionId: 'https://gaiamod-main.github.io/extensions/GaiaWindWave90/GTPPrompts.js',
        iconURL: promptsThumb,
		insetIconURL: gaiamodIcon,
		customInsetColor: '#2D2DD2',
        extDeveloper: 'GaiaWindWave90',
        tags: ['gaiamod', 'ai'],
		gaiaModRequired: true,
        description: 'Prompts made for Gaia AI. Inspired by the prompts extension found in Snail-IDE.',
        featured: true
    },
	{
        name: 'Wonder Blocks',
        extensionId: 'wonderblocks',
        iconURL: wonderBlocksIcon,
		insetIconURL: gaiamodIcon,
		customInsetColor: '#2D2DD2',
        tags: ['gaiamod'],
        description: 'Some mysterious blocks.',
        credits: 'GaiaWindWave90 with some blocks from other users.',
        gaiaModRequired: true,
        featured: true
    },
	{
        name: 'Spinach Facts',
        extensionId: 'https://gaiamod-main.github.io/extensions/GaiaWindWave90/SpinachFacts.js',
        iconURL: spinachThumb,
		insetIconURL: gaiamodIcon,
		customInsetColor: '#2D2DD2',
        credits: 'GaiaWindWave90 with some blocks from other users.',
        tags: ['gaiamod', 'potentia', 'jokes'],
		gaiaModRequired: true,
        description: 'An extension about spinach! Based on Gen1x\'s CATS, MrIncredibleMaker\'s DOGS and pooiod7\'s Raccoon Facts extensions.',
        internetConnectionRequired: true,
        featured: true
    },
	{
            name: 'Penguin Attack!',
            extensionId: 'https://gaiamod-main.github.io/extensions/GaiaWindWave90/PenguinAttack.js',
            iconURL: penguinThumb,
    		insetIconURL: gaiamodIcon,
	    	customInsetColor: '#2D2DD2',
            tags: ['gaiamod', 'jokes'],
			gaiaModRequired: true,
            internetConnectionRequired: true,
            credits: 'JeremyGamer13, with modifications by GaiaWindWave90',
            description: 'Edited version of the Fire in the Hole extension.',
            featured: true
	},
	{   // turbowarp
	   extensionId: 'https://extensions.turbowarp.org/stretch.js',
       name: 'Stretch',
       description: 'Stretch sprites horizontally or vertically.',
       iconURL: 'https://extensions.turbowarp.org/images/stretch.svg',
       credits: 'GarboMuffin and TheStarWorld',
	   tags: ['turbowarp'],
       insetIconURL: turbowarpIcon,
       customInsetColor: '#ff4d4d',
	   featured: true
    },
    {
        name: 'GamePad',
        extensionId: 'Gamepad',
        tags: ['turbowarp', 'hardware'],
        insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        twDeveloper: 'GarboMuffin',
        iconURL: gp,
        description: 'Directly access gamepads instead of just mapping buttons to keys.',
        featured: true
    },
    {
        name: 'Physics',
        extensionId: 'https://extensions.turbowarp.org/box2d.js',
        tags: ['turbowarp'],
        extDeveloper: 'griffpatch',
        iconURL: griffpatchPhysicsThumb,
        insetIconURL: griffpatchPhysicsIcon,
        description: 'Box2D Physics extension created by Griffpatch.',
        customInsetColor: '#D9F0FF',
        featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/files.js',
      name: 'Files',
      description: 'Read and download files.',
      iconURL: 'https://extensions.turbowarp.org/images/files.svg',
      credits: 'GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'Pointer Lock',
        extensionId: 'https://extensions.turbowarp.org/pointerlock.js',
        tags: ['turbowarp'],
        insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        iconURL: pointerlockThumb,
        description: (
            <FormattedMessage
                defaultMessage='A extension to lock the mouse cursor in the stage.'
                description='Scratch utilities'
                id='gui.extension.pointerlock.description'
            />
        ),
        featured: true,
        internetConnectionRequired: false,
        twDeveloper: 'GarboMuffin'
    },
    {
        name: 'Mouse Cursor',
        extensionId: 'https://extensions.turbowarp.org/cursor.js',
        tags: ['turbowarp'],
        insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        iconURL: 'https://extensions.turbowarp.org/images/cursor.png',
        description: (
            <FormattedMessage
                defaultMessage='A extension to change what the mouse cursor looks like on the stage.'
                description='Scratch utilities'
                id='gui.extension.MouseCursor.description'
            />
        ),
        featured: true,
        internetConnectionRequired: false,
        twDeveloper: 'GarboMuffin'
    },
    {
      extensionId: 'https://extensions.turbowarp.org/runtime-options.js',
      name: 'Runtime Options',
      description: 'Get and modify turbo mode, framerate, interpolation, clone limit, stage size, and more.',
      iconURL: 'https://extensions.turbowarp.org/images/runtime-options.svg',
      credits: 'GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/fetch.js',
      name: 'Fetch',
      description: 'Make requests to the broader internet.',
      iconURL: 'https://extensions.turbowarp.org/images/fetch.svg',
      credits: 'GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/text.js',
      name: 'Text',
      description: 'Manipulate characters and text.',
      iconURL: 'https://extensions.turbowarp.org/images/text.svg',
      credits: 'CST1229, BludIsAnLemon and Man-o-Valor',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/local-storage.js',
      name: 'Local Storage',
      description: 'Store data persistently. Like cookies, but better.',
      iconURL: 'https://extensions.turbowarp.org/images/local-storage.svg',
      credits: 'infernostars and GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/true-fantom/base.js',
      name: 'Base',
      description: 'Convert numbers between bases.',
      iconURL: 'https://extensions.turbowarp.org/images/true-fantom/base.svg',
      credits: 'TrueFantom',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/bitwise.js',
      name: 'Bitwise',
      description: 'Blocks that operate on the binary representation of numbers in computers.',
      iconURL: 'https://extensions.turbowarp.org/images/bitwise.svg',
      credits: 'TrueFantom',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Skyhigh173/bigint.js',
      name: 'BigInt',
      description: 'Math blocks that work on infinitely large integers (no decimals).',
      iconURL: 'https://extensions.turbowarp.org/images/Skyhigh173/bigint.svg',
      credits: 'Skyhigh173',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/utilities.js',
      name: 'Utilities',
      description: 'A bunch of interesting blocks.',
      iconURL: 'https://extensions.turbowarp.org/images/utilities.svg',
      'original': 'Sheep_maker',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/sound.js',
      name: 'URL Playback',
      description: 'Play sounds from URLs. Previously called \'Sound\'.',
      iconURL: 'https://extensions.turbowarp.org/images/sound.svg',
      credits: 'softed and GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'Video',
        extensionId: 'https://extensions.turbowarp.org/Lily/Video.js',
        extDeveloper: 'LilyMakesThings, SharkPool, and Fath11',
        iconURL: 'https://extensions.turbowarp.org/images/Lily/Video.svg',
		insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        tags: ['turbowarp'],
        description: 'Play videos from URLs.',
        featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/iframe.js',
      name: 'Iframe',
      description: 'Display webpages or HTML over the stage.',
      iconURL: 'https://extensions.turbowarp.org/images/iframe.svg',
      credits: 'GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Clay/htmlEncode.js',
      name: 'HTML Encode',
      description: 'Escape untrusted text to safely include in HTML.',
      iconURL: 'https://extensions.turbowarp.org/images/Clay/htmlEncode.svg',
      credits: 'clay-rip',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'Clipping and Blending',
        extensionId: 'https://extensions.turbowarp.org/Xeltalliv/clippingblending.js',
        iconURL: clippingblending,
        tags: ['turbowarp', 'graphics'],
        insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        description: 'Clipping outside of a specified rectangular area and additive color blending.',
        featured: true,
        twDeveloper: 'Vadik1'
    },
    {
      extensionId: 'https://extensions.turbowarp.org/clipboard.js',
      name: 'Clipboard',
      description: 'Read and write from the system clipboard.',
      iconURL: 'https://extensions.turbowarp.org/images/clipboard.svg',
      credits: 'tomyo-code, AdamMady and NamelessCat',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/obviousAlexC/penPlus.js',
      name: 'Pen Plus V7',
      description: 'Advanced rendering capabilities.',
      iconURL: 'https://extensions.turbowarp.org/images/obviousAlexC/penPlus.svg',
      credits: 'ObviousAlexC and Pen-Group',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/penplus.js',
      name: 'Pen Plus V5 (Old)',
      description: 'Replaced by Pen Plus V7.',
      iconURL: 'https://extensions.turbowarp.org/images/penplus.svg',
      credits: 'ObviousAlexC',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Xeltalliv/simple3D.js',
      name: 'Simple 3D',
      description: 'Make GPU accelerated 3D projects easily.',
      iconURL: 'https://extensions.turbowarp.org/images/Xeltalliv/simple3D.png',
      credits: 'Vadik1',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/Skins.js',
      name: 'Skins',
      description: 'Have your sprites render as other images or costumes.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/Skins.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/obviousAlexC/SensingPlus.js',
      name: 'Sensing Plus',
      description: 'An extension to the sensing category.',
      iconURL: 'https://extensions.turbowarp.org/images/obviousAlexC/SensingPlus.svg',
      credits: 'ObviousAlexC',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/CubesterYT/KeySimulation.js',
      name: 'Key Simulation',
      description: 'Simulate key presses and mouse clicks.',
      iconURL: 'https://extensions.turbowarp.org/images/CubesterYT/KeySimulation.svg',
      credits: 'CubesterYT',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'Clones+',
        extensionId: 'https://extensions.turbowarp.org/Lily/ClonesPlus.js',
        tags: ['turbowarp', 'categoryexpansion'],
        iconURL: 'https://extensions.turbowarp.org/images/Lily/ClonesPlus.svg',
        insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        description: 'Expansion of Scratch\'s clone features.',
        featured: true,
        twDeveloper: 'LilyMakesThings'
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/LooksPlus.js',
      name: 'Looks Plus',
      description: 'Expands upon the looks category, allowing you to show/hide, get costume data and edit SVG skins on sprites.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/LooksPlus.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/MoreEvents.js',
      name: 'More Events',
      description: 'Start your scripts in new ways.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/MoreEvents.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/ListTools.js',
      name: 'List Tools',
      description: 'An assortment of new ways to interact with lists.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/ListTools.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/veggiecan/mobilekeyboard.js',
      name: 'Mobile Keyboard',
      description: 'Show the keyboard on mobile devices and get the users input without showing any input modal.',
      iconURL: 'https://extensions.turbowarp.org/images/veggiecan/mobilekeyboard.svg',
      credits: 'veggiecan0419',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/NexusKitten/moremotion.js',
      name: 'More Motion',
      description: 'More motion-related blocks.',
      iconURL: 'https://extensions.turbowarp.org/images/NexusKitten/moremotion.svg',
      credits: 'NamelessCat',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/CubesterYT/WindowControls.js',
      name: 'Window Controls',
      description: 'Move, resize, rename the window, enter fullscreen, get screen size, and more.',
      iconURL: 'https://extensions.turbowarp.org/images/CubesterYT/WindowControls.svg',
      credits: 'CubesterYT',
      'original': 'BlueDome77',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/veggiecan/browserfullscreen.js',
      name: 'Browser Fullscreen',
      description: 'Enter and exit fullscreen mode.',
      iconURL: 'https://extensions.turbowarp.org/images/veggiecan/browserfullscreen.svg',
      credits: 'Veggiecan0419',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/shreder95ua/resolution.js',
      name: 'Screen Resolution',
      description: 'Get the resolution of the primary screen.',
      iconURL: 'https://extensions.turbowarp.org/images/shreder95ua/resolution.svg',
      credits: 'shreder95ua',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/XmerOriginals/closecontrol.js',
      name: 'Ask Before Closing Tab',
      description: 'Show a prompt when someone tries to close the tab.',
      iconURL: 'https://extensions.turbowarp.org/images/XmerOriginals/closecontrol.svg',
      credits: 'XmerOriginals',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/navigator.js',
      name: 'Navigator',
      description: 'Details about the user\'s browser and operating system.',
      iconURL: 'https://extensions.turbowarp.org/images/navigator.svg',
      credits: 'GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/battery.js',
      name: 'Battery',
      description: 'Access information about the battery of phones or laptops. May not work on all devices and browsers.',
      iconURL: 'https://extensions.turbowarp.org/images/battery.svg',
      credits: 'GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/PwLDev/vibration.js',
      name: 'Vibration',
      description: 'Control the device\'s vibration. Only works on Chrome for Android.',
      iconURL: 'https://extensions.turbowarp.org/images/PwLDev/vibration.svg',
      credits: 'PwLDev',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/TheShovel/CustomStyles.js',
      name: 'Custom Styles',
      description: 'Customize the appearance of variable monitors and prompts in your project.',
      iconURL: 'https://extensions.turbowarp.org/images/TheShovel/CustomStyles.svg',
      credits: 'TheShovel',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/NexusKitten/controlcontrols.js',
      name: 'Control Controls',
      description: 'Show and hide the project\'s controls.',
      iconURL: 'https://extensions.turbowarp.org/images/NexusKitten/controlcontrols.svg',
      credits: 'NamelessCat',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/mdwalters/notifications.js',
      name: 'Notifications',
      description: 'Display notifications.',
      iconURL: 'https://extensions.turbowarp.org/images/mdwalters/notifications.svg',
      credits: 'mdwalters',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/XeroName/Deltatime.js',
      name: 'Delta Time',
      description: 'Precise delta timing blocks.',
      iconURL: 'https://extensions.turbowarp.org/images/XeroName/Deltatime.svg',
      credits: 'XeroName',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/ar.js',
      name: 'Augmented Reality',
      description: 'Shows image from camera and performs motion tracking, allowing 3D projects to correctly overlay virtual objects on real world.',
      iconURL: 'https://extensions.turbowarp.org/images/ar.svg',
      credits: 'Vadik1',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true,
    },
    {
      extensionId: 'https://extensions.turbowarp.org/encoding.js',
      name: 'Encoding',
      description: 'Encode and decode strings into their unicode numbers, base 64, or URLs.',
      iconURL: 'https://extensions.turbowarp.org/images/encoding.svg',
      credits: '-SIPC-',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/SoundExpanded.js',
      name: 'Sound Expanded',
      description: 'Adds more sound-related blocks.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/SoundExpanded.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'TurboWarp Temporary Variables',
        extensionId: 'lmsTempVars2',
        iconURL: lilyTempVariablesExtensionIcon,
        tags: ['turbowarp'],
        description: 'Create disposable runtime or thread variables.',
        insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        credits: 'LilyMakesThings',
        featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/MoreTimers.js',
      name: 'More Timers',
      description: 'Control several timers at once.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/MoreTimers.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/clouddata-ping.js',
      name: 'Ping Cloud Data',
      description: 'Determine whether a cloud variable server is probably up.',
      iconURL: 'https://extensions.turbowarp.org/images/clouddata-ping.svg',
      credits: 'GarboMuffin',
      'original': 'TheShovel',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'CloudLink',
        extensionId: 'https://extensions.penguinmod.com/extensions/MikeDev101/cloudlink.js',
        tags: ['turbowarp'],
        insetIconURL: cloudlinkIcon,
        iconURL: 'https://extensions.penguinmod.com/images/MikeDev101/cloudlink.svg',
        description: 'A powerful WebSocket extension for Scratch.',
        featured: true,
        extDeveloper: 'MikeDev',
        internetConnectionRequired: true
    },
    {
        name: 'Network',
        extensionId: 'https://extensions.turbowarp.org/true-fantom/network.js',
        extDeveloper: 'TrueFantom',
        iconURL: 'https://extensions.turbowarp.org/images/true-fantom/network.svg',
		insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        tags: ['turbowarp', 'datamgmt'],
        description: 'Various blocks for interacting with the network.',
        featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/true-fantom/math.js',
      name: 'Math',
      description: 'A lot of operators blocks, from exponentiation to trigonometric functions.',
      iconURL: 'https://extensions.turbowarp.org/images/true-fantom/math.svg',
      credits: 'TrueFantom',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/true-fantom/regexp.js',
      name: 'RegExp',
      description: 'Full interface for working with Regular Expressions.',
      iconURL: 'https://extensions.turbowarp.org/images/true-fantom/regexp.svg',
      credits: 'TrueFantom',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/true-fantom/couplers.js',
      name: 'Couplers',
      description: 'A few adapter blocks.',
      iconURL: 'https://extensions.turbowarp.org/images/true-fantom/couplers.svg',
      credits: 'TrueFantom',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/DogeisCut/FormatNumbers.js',
      name: 'Format Numbers',
      description: 'Format large numbers into AD standard, fixed decimal, comma separated, or scientific notation.',
      iconURL: 'https://extensions.turbowarp.org/images/DogeisCut/FormatNumbers.png',
      credits: 'DogeisCut',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'All Menus',
        extensionId: 'https://extensions.penguinmod.com/extensions/Lily/AllMenus.js',
        iconURL: 'https://extensions.turbowarp.org/images/Lily/AllMenus.svg',
        insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        tags: ['turbowarp'],
        description: 'Every dropdown menu for each block, in one extension.',
        extDeveloper: 'LilyMakesThings',
        featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/HackedBlocks.js',
      name: 'Hidden Block Collection',
      description: 'Various \'hacked blocks\' that work in Scratch but are not visible in the palette.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/HackedBlocks.svg',
      credits: 'LilyMakesThings and pumpkinhasapatch',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/Cast.js',
      name: 'Cast',
      description: 'Convert values between types.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/Cast.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/-SIPC-/time.js',
      name: 'Time',
      description: 'Blocks for times, dates, and time zones.',
      iconURL: 'https://extensions.turbowarp.org/images/-SIPC-/time.svg',
      credits: '-SIPC- and SharkPool',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/-SIPC-/consoles.js',
      name: 'Consoles (TW)',
      description: 'Blocks that interact with the JavaScript console built in to your browser\'s developer tools.',
      iconURL: 'https://extensions.turbowarp.org/images/-SIPC-/consoles.svg',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
      credits: '-SIPC-',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/ZXMushroom63/searchApi.js',
      name: 'Search Params',
      description: 'Interact with URL search parameters: the part of the URL after a question mark.',
      iconURL: 'https://extensions.turbowarp.org/images/ZXMushroom63/searchApi.svg',
      credits: 'ZXMushroom63',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
   {
            name: 'ShovelUtils',
            extensionId: 'https://extensions.turbowarp.org/TheShovel/ShovelUtils.js',
            tags: ['turbowarp'],
            iconURL: 'https://extensions.turbowarp.org/images/TheShovel/ShovelUtils.png',
            insetIconURL: turbowarpIcon,
			customInsetColor: '#ff4d4d',
            description: 'A bunch of miscellaneous blocks.',
            featured: true,
            twDeveloper: 'TheShovel and Mio'
        },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/Assets.js',
      name: 'Asset Manager',
      description: 'Add, remove, and get data from various types of assets.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/Assets.svg',
      credits: 'LilyMakesThings and Mio',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/DNin/wake-lock.js',
      name: 'Wake Lock',
      description: 'Prevent the computer from falling asleep.',
      iconURL: 'https://extensions.turbowarp.org/images/DNin/wake-lock.svg',
      credits: 'D-ScratchNinja',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Skyhigh173/json.js',
      name: 'JSON (TW)',
      description: 'Handle JSON strings and arrays.',
      iconURL: 'https://extensions.turbowarp.org/images/Skyhigh173/json.svg',
      credits: 'Skyhigh173 and Mio',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/mbw/xml.js',
      name: 'XML (TW)',
      description: 'Create and extract values from XML.',
      iconURL: 'https://extensions.turbowarp.org/images/mbw/xml.svg',
      credits: 'mybearworld',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/numerical-encoding-2.js',
      name: 'Numerical Encoding V2',
      description: 'Encode strings as numbers for cloud variables. Not compatible with V1 due to using much more efficient format.',
      iconURL: 'https://extensions.turbowarp.org/images/numerical-encoding-2.svg',
      credits: 'GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/cs2627883/numericalencoding.js',
      name: 'Numerical Encoding V1',
      description: 'Use V2 instead as it is more efficient. V1 only exists for compatibility reasons.',
      credits: 'cs2627883',
	  iconURL: 'https://extensions.turbowarp.org/images/unknown.svg',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/DT/cameracontrols.js',
      name: 'Camera V1',
      description: 'Move the visible part of the stage.',
      iconURL: 'https://extensions.turbowarp.org/images/DT/cameracontrols.svg',
      credits: 'DT',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/TheShovel/CanvasEffects.js',
      name: 'Canvas Effects (TW)',
      description: 'Apply visual effects to the entire stage.',
      iconURL: 'https://extensions.turbowarp.org/images/TheShovel/CanvasEffects.svg',
      credits: 'TheShovel and SharkPool',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Longboost/color_channels.js',
      name: 'RGB Channels',
      description: 'Only render or stamp certain RGB channels.',
      iconURL: 'https://extensions.turbowarp.org/images/Longboost/color_channels.svg',
      credits: 'Longboost',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'Zip',
        extensionId: 'https://extensions.turbowarp.org/CST1229/zip.js',
        iconURL: 'https://extensions.turbowarp.org/images/CST1229/zip.svg',
        insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        tags: ['turbowarp', 'datamgmt'],
        description: 'Create and edit .zip format files, including .sb3 files.',
        twDeveloper: 'CST1229',
        featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/CST1229/images.js',
      name: 'Images (TW)',
      description: 'Some blocks for working with images.',
      iconURL: 'https://extensions.turbowarp.org/images/CST1229/images.svg',
      'original': 'CST1229',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/0832/rxFS2.js',
      name: 'rxFS',
      description: 'Blocks for interacting with a virtual in-memory filesystem.',
      iconURL: 'https://extensions.turbowarp.org/images/0832/rxFS2.svg',
      credits: '0832',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/NexusKitten/sgrab.js',
      name: 'S-Grab',
      description: 'Get information about Scratch projects and Scratch users.',
      iconURL: 'https://extensions.turbowarp.org/images/NexusKitten/sgrab.svg',
      credits: 'NamelessCat',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/NOname-awa/graphics2d.js',
      name: 'Graphics 2D',
      description: 'Blocks to compute lengths, angles, and areas in two dimensions.',
      iconURL: 'https://extensions.turbowarp.org/images/NOname-awa/graphics2d.svg',
      credits: 'NOname-awa',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/NOname-awa/more-comparisons.js',
      name: 'More Comparisons',
      description: 'More comparison blocks.',
      iconURL: 'https://extensions.turbowarp.org/images/NOname-awa/more-comparisons.svg',
      credits: 'NOname-awa',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'Tweening',
        extensionId: 'jgTween',
        credits: 'easings.net, Arrow & GarboMuffin',
        description: 'Smoothly animating values using different easing functions and directions.',
        iconURL: 'https://extensions.turbowarp.org/images/JeremyGamer13/tween.svg',
		insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        tags: ['turbowarp'],
        featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/rixxyx.js',
      name: 'RixxyX',
      description: 'Various utility blocks.',
      iconURL: 'https://extensions.turbowarp.org/images/rixxyx.svg',
      credits: 'RixTheTyrunt',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/lmsutils.js',
      name: 'Lily\'s Toolbox',
      description: 'Previously called LMS Utilities.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/lmsutils.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/qxsck/data-analysis.js',
      name: 'Data Analysis',
      description: 'Blocks to compute means, medians, maximums, minimums, variances, and modes.',
      iconURL: 'https://extensions.turbowarp.org/images/qxsck/data-analysis.svg',
      credits: 'qxsck',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/qxsck/var-and-list.js',
      name: 'Variable and list',
      description: 'More blocks related to variables and lists.',
      iconURL: 'https://extensions.turbowarp.org/images/qxsck/var-and-list.svg',
      credits: 'qxsck',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/vercte/dictionaries.js',
      name: 'Dictionaries',
      description: 'Use the power of dictionaries in your project.',
      iconURL: 'https://extensions.turbowarp.org/images/vercte/dictionaries.svg',
      credits: 'Vercte',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'HTTP',
        extensionId: 'https://extensions.turbowarp.org/godslayerakp/http.js',
        iconURL: 'https://extensions.turbowarp.org/images/godslayerakp/http.svg',
        insetIconURL: turbowarpIcon,
        tags: ['turbowarp'],
        description: 'Comprehensive extension for interacting with external websites.',
        featured: true,
        internetConnectionRequired: true,
        customInsetColor: '#ff4d4d'
    },
    {
      extensionId: 'https://extensions.turbowarp.org/godslayerakp/ws.js',
      name: 'WebSocket',
      description: 'Manually connect to WebSocket servers.',
      iconURL: 'https://extensions.turbowarp.org/images/godslayerakp/ws.png',
      credits: 'RedMan13',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/CubesterYT/Webhooks.js',
      name: 'Webhooks',
      description: 'A modern, very capable Webhook extension.',
      iconURL: 'https://extensions.turbowarp.org/images/CubesterYT/Webhooks.svg',
      credits: 'CubesterYT',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/CommentBlocks.js',
      name: 'Comment Blocks',
      description: 'Annotate your scripts.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/CommentBlocks.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/veggiecan/LongmanDictionary.js',
      name: 'Longman Dictionary',
      description: 'Get the definitions of words from the Longman Dictionary in your projects.',
      iconURL: 'https://extensions.turbowarp.org/images/veggiecan/LongmanDictionary.svg',
      credits: 'veggiecan0419',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Alestore/nfcwarp.js',
      name: 'NFCWarp',
      description: 'Allows reading data from NFC (NDEF) devices. Only works in Chrome on Android.',
      iconURL: 'https://extensions.turbowarp.org/images/Alestore/nfcwarp.svg',
      credits: 'Alestore Games',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/NishiOwO/dectalk.js',
      name: 'DECtalk Text to Speech',
      description: 'Text to speech powered by DECtalk. Does not use an internet connection, so it works offline. English only.',
      iconURL: 'https://extensions.turbowarp.org/images/NishiOwO/dectalk.png',
      credits: 'NishiOwO',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/steamworks.js',
      name: 'Steamworks',
      description: 'Connect your project to Steamworks APIs.',
      iconURL: 'https://extensions.turbowarp.org/images/unknown.svg',
      credits: 'GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/itchio.js',
      name: 'itch.io',
      description: 'Blocks that interact with the itch.io website. Unofficial.',
      iconURL: 'https://extensions.turbowarp.org/images/itchio.svg',
      credits: 'softed',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/gamejolt.js',
      name: 'Game Jolt',
      description: 'Blocks that allow games to interact with the GameJolt API. Unofficial.',
      iconURL: 'https://extensions.turbowarp.org/images/gamejolt.png',
      credits: 'softed',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
   {
        name: 'Newgrounds',
        extensionId: 'https://extensions.turbowarp.org/obviousAlexC/newgroundsIO.js',
        extDeveloper: 'ObviousAlexC',
        iconURL: 'https://extensions.turbowarp.org/images/obviousAlexC/newgroundsIO.svg',
		insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        tags: ['turbowarp', 'datamgmt'],
        description: 'Blocks that allow games to interact with the Newgrounds API.',
        featured: true
    },
	 {
        name: 'Dangerous, But Useful',
        extensionId: 'https://raw.githubusercontent.com/David-Orangemoon/Modified-Extension-Loader-Turbowarp/main/custom%20extensions/UpgradedDangerousBusUseful.js',
        iconURL: 'https://raw.githubusercontent.com/David-Orangemoon/Modified-Extension-Loader-Turbowarp/main/extendedGallery/Icons/DBU.svg',
		insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        tags: ['turbowarp'],
        description: 'Dangerous Utility Blocks!',
		extDeveloper: 'ObviousAlexC',
        featured: true
	},
	{
        name: 'Wikipedia',
        extensionId: 'https://extensions.turbowarp.org/SamuelLouf/Wikipedia.js',
        iconURL: 'https://extensions.turbowarp.org/images/SamuelLouf/Wikipedia.svg',
        insetIconURL: turbowarpIcon,
        customInsetColor: '#ff4d4d',
        description: 'Fetch the content of Wikipedia pages.',
        credits: 'SamuelLouf.',
        tags: ['turbowarp', 'new'],
		isNew: true,
        featured: true,
	},
	{
		
        name: 'More Randomness',
        extensionId: 'https://extensions.turbowarp.org/LukeAnimationss/MoreRandomness.js',
        iconURL: 'https://extensions.turbowarp.org/images/LukeAnimationss/MoreRandomness.png',
        insetIconURL: turbowarpIcon,
        customInsetColor: '#ff4d4d',
        description: 'Adds blocks related to randomness, driven by an editable seed.',
        credits: 'LukeAnimationss.',
        tags: ['turbowarp', 'new'],
		isNew: true,
        featured: true,
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/McUtils.js',
      name: 'McUtils',
      description: 'Helpful utilities for any fast food employee.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/McUtils.png',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp', 'jokes'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
	{
            name: (
                <FormattedMessage
                    defaultMessage='TurboWarp Blocks'
                    description='Name of TW extension'
                    id='tw.twExtension.name'
                    values={{
                        APP_NAME: 'TurboWarp'
                    }}
                />
            ),
            extensionId: 'tw',
            twDeveloper: 'GarboMuffin',
            tags: ['turbowarp'],
            insetIconURL: turbowarpIcon,
			customInsetColor: '#ff4d4d',
            iconURL: twIcon,
            description: 'Weird new blocks. Replaced by Sensing Expansion.',
            featured: true
	},
	{    // penguinmod
		name: 'Shovel Debugger',
        description: 'Shovel\'s improved and feature rich debugger!',
        extensionId: 'https://extensions.penguinmod.com/extensions/TheShovel/shoveldebugger.js',
        iconURL: 'https://extensions.penguinmod.com/images/TheShovel/thumbnail-shoveldebugger.avif',
        credits: 'TheShovel',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
    {
        name: 'Server Storage',
        description: 'Similar to the server storage blocks in the \'storage\' extension, but with a better server uptime and non-global keys.\nDid you know the server is open source?',
        extensionId: 'https://extensions.penguinmod.com/extensions/Ikelene/serverStorageExtension.js',
        iconURL: 'https://extensions.penguinmod.com/images/Ikelene/serverStorageIMG.avif',
        credits: 'Ikelene',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        featured: true
    },
    {
        name: 'Storage Plus',
        description: 'A storage extension with many more features. Featuring server storage (with a fast server), local storage and more!',
        extensionId: 'https://extensions.penguinmod.com/extensions/Gen1x/storage_plus.js',
        iconURL: 'https://extensions.penguinmod.com/images/Gen1x/storage_plus.avif',
        credits: 'G1nX',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
    {
        name: 'MotionSprite',
        description: 'An advanced math-based animation system',
        extensionId: 'https://extensions.penguinmod.com/extensions/TheShovel/qoan-renderer.js',
        iconURL: 'https://extensions.penguinmod.com/images/TheShovel/thumbnail-motionsprite.avif',
        isGitHub: true,
        credits: 'TheShovel',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
    {
        name: 'Boxed Physics',
        description: 'Implements the Box2D physics engine into PenguinMod, adding joints, springs, etc. This is different from TurboWarp\'s implementation.',
        extensionId: 'https://extensions.penguinmod.com/extensions/pooiod/Box2D.js',
        iconURL: 'https://extensions.penguinmod.com/images/pooiod/B2Dimg.svg',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        credits: 'pooiod7',
		featured: true
    },
    {
        name: 'Lighting',
        description: 'A fast, powerful and easy-to-use lighting engine powered by WebGL!',
        extensionId: 'https://extensions.penguinmod.com/extensions/Gen1x/lighting.js',
        iconURL: 'https://extensions.penguinmod.com/images/Gen1x/lighting.avif',
        credits: 'G1nX',
        tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
	{
        name: 'Video Sharing',
        extensionId: 'https://extensions.penguinmod.com/extensions/pooiod/VideoSharing.js',
        iconURL: 'https://extensions.penguinmod.com/images/pooiod/VideoSharing.svg',
        tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        description: 'Share your screen or camera to your projects!',
        extDeveloper: 'Pooiod7',
        featured: true
    },
	{
        name: 'Cockatiel Location',
        description: 'Fetch Users\' IP Addresses and Location.',
        extensionId: 'https://extensions.penguinmod.com/extensions/bruhbeast-pixel/CockatielLocation.js',
        iconURL: 'https://extensions.penguinmod.com/images/bruhbeast-pixel/CockatielLocation.svg',
        credits: 'bruhbeast-pixel',
        tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
		{
        name: 'Blobs',
        description: 'An extension made for handling blobs which can be used to store files. Allows to easily make blobs for the Js extension.',
        extensionId: 'https://extensions.penguinmod.com/extensions/Faunks/Blobs.js',
        iconURL: 'https://extensions.penguinmod.com/images/Faunks/Blobs.avif',
        credits: 'Faunks',
        tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
    {
        name: 'GPU.sb3',
        description: 'Use WebGPU compute shaders to accelerate your projects. Use Pen+ for rendering, not this.',
        extensionId: 'https://extensions.penguinmod.com/extensions/derpygamer2142/gpusb3.js',
        iconURL: 'https://extensions.penguinmod.com/images/derpygamer2142/gpusb3.png',
        credits: 'derpygamer2142',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
    {
        name: 'Beat Sync',
        description: 'An extension designed to let you sync anything in your project to a musical beat, with incredible precision.',
        extensionId: 'https://extensions.penguinmod.com/extensions/Gen1x/beat_sync.js',
        iconURL: 'https://extensions.penguinmod.com/images/Gen1x/beat_sync.avif',
        credits: 'G1nX',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
	{
        name: 'Discord Auth',
        description: 'Login with discord to your projects. Identify users by ID and username in a secure and easy way!',
        extensionId: 'https://extensions.penguinmod.com/extensions/NotHouse/DiscordAuth.js',
        iconURL: 'https://extensions.penguinmod.com/images/NotHouse/DiscordAuth-banner.avif',
        credits: 'enderhacker',
        tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
	{
        name: 'Google Auth',
        description: 'Login with Google to your projects. Allows getting a name, profile picture and email from the google account.',
        extensionId: 'https://extensions.penguinmod.com/extensions/Ikelene/googleAuthExtension.js',
        iconURL: 'https://extensions.penguinmod.com/images/Ikelene/ExtensionBanner.avif',
        credits: 'Ikelene',
        tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
	{
        name: 'Twitch',
        description: 'Communicate with your Twitch Chat on GaiaMod!',
        extensionId: 'https://extensions.penguinmod.com/extensions/bop_tw/Twitch.js',
        iconURL: 'https://extensions.penguinmod.com/images/bop_tw/Twitch.avif',
        credits: 'bop_tw',
        tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
	{
        name: 'Chess',
        description: 'A powerful extension that lets you manage a chessboard, customize it, use Stockfish 17 (via API), a local chess engine (Lozza) and much, MUCH more!',
        extensionId: 'https://extensions.penguinmod.com/extensions/Gen1x/chess-ext.js',
        iconURL: 'https://extensions.penguinmod.com/images/Gen1x/chess-ext.avif',
        credits: 'G1nX',
        tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
	{
        name: 'Free Servers',
        description: 'Here you can find a free server for your projects. And also check whether it is working now or not.',
        extensionId: 'https://extensions.penguinmod.com/extensions/WAYLIVES/FreeServers.js',
        iconURL: 'https://extensions.penguinmod.com/images/WAYLIVES/FreeServersIMG.svg',
        credits: 'WAYLIVES',
        tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
	 {
        name: 'More Types',
        description: 'Adds more value types to PenguinMod, implementing Functions, Objects, Arrays, Sets, Maps, Symbols and Nothing.',
        extensionId: 'https://extensions.penguinmod.com/extensions/VeryGoodScratcher42/More-Types.js',
        iconURL: 'https://extensions.penguinmod.com/images/VeryGoodScratcher42/More-Types.avif',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        credits: 'VeryGoodScratcher42',
        featured: true
    },
	{
        name: 'Counter++',
        description: 'Count anything, at any time, in PenguinMod!',
        extensionId: 'https://extensions.penguinmod.com/extensions/MrRedstonia/counterplusplus.js',
        iconURL: 'https://extensions.penguinmod.com/images/MrRedstonia/counterplusplus.avif',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        credits: 'MrRedstonia',
        featured: true
    },
    {
        name: 'How many lines?',
        description: 'Blocks to determine the amount of new lines in a piece of text.',
        extensionId: 'https://extensions.penguinmod.com/extensions/Monochromasity/howmanylines.js',
        iconURL: 'https://extensions.penguinmod.com/images/Monochromasity/placeholder-howmanylines.avif',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        credits: 'Monochromasity',
        featured: true
    },
    {
        name: 'Paint Utils',
        description: 'A colour extension that lets you mix colours.',
        extensionId: 'https://extensions.penguinmod.com/extensions/Fruits555000/PaintUtils.js',
        iconURL: 'https://extensions.penguinmod.com/images/Fruits555000/PaintUtils.svg',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        credits: 'Fruits555000',
        featured: true
    },
    {
        name: 'Resolution',
        description: 'Provides utility blocks that simplify the creation of projects with dynamic resolution support.',
        extensionId: 'https://extensions.penguinmod.com/extensions/DogeisCut/Resolution.js',
        iconURL: 'https://extensions.penguinmod.com/images/DogeisCut/Resolution.svg',
        credits: 'DogeisCut',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        featured: true 
    },
    {
        name: 'Device Motion',
        description: 'Use Device Motion API to get rotation or movement of the device. Works best on mobile devices. \n Thumbnail by Dillon. ',
        extensionId: 'https://extensions.penguinmod.com/extensions/gaimerI17/DeviceMotion.js',
        iconURL: 'https://extensions.penguinmod.com/images/gaimerI17/DeviceMotion.avif',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        credits: 'gaimerI',
        featured: true
    },
	 {
        name: 'WindowHasher',
        description: 'Interact with URL hash: the part of the URL after a hashtag',
        extensionId: 'https://extensions.penguinmod.com/extensions/pooiod/WindowHasher.js',
        iconURL: 'https://extensions.penguinmod.com/images/pooiod/WindowHasher.avif',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        credits: 'pooiod7',
		featured: true
    },
	{
        name: 'File Upload',
        description: 'Upload files to the Network, can also used with Files extension.',
        extensionId: 'https://extensions.penguinmod.com/extensions/Codefoxy/cfupload.js',
        iconURL: 'https://extensions.penguinmod.com/images/Codefoxy/cfupload.svg',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        credits: 'Codefoxy',
		featured: true
    },
    {
        name: 'Scratchblocks',
        description: 'Generate blocks in the Scratch3, or Scratch2 format.',
        extensionId: 'https://extensions.penguinmod.com/extensions/pooiod/Scratchblocks.js',
        iconURL: 'https://extensions.penguinmod.com/images/pooiod/Scratchblocks.svg',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        credits: 'pooiod7',
		featured: true
    },
    {
        name: 'Object',
        description: 'Handle large JSON files at an extreme speed.',
        extensionId: 'https://extensions.penguinmod.com/extensions/skyhigh173/object.js',
        iconURL: 'https://extensions.penguinmod.com/images/skyhigh173/object.svg',
        credits: 'skyhigh173',
        tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
    {
        name: 'Extra Timers',
        description: 'Allows for the creation and management of additional timer blocks.',
        notes: 'thumbnail by Dillon',
        extensionId: 'https://extensions.penguinmod.com/extensions/steve0greatness/timers.js',
        iconURL: 'https://extensions.penguinmod.com/images/steve0greatness/timers.svg',
        credits: 'Steve0Greatness',
        tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
    
    {
        name: 'Dictation',
        description: 'Convert your voice into text. (not supported in all browsers)',
        extensionId: 'https://extensions.penguinmod.com/extensions/pooiod/Dictation.js',
        iconURL: 'https://extensions.penguinmod.com/images/pooiod/Dictation.svg',
        credits: 'pooiod7',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
        {
        name: 'Doodle Recognition',
        description: 'A implementation of Google\'s Quick Draw image vision model',
        extensionId: 'https://extensions.penguinmod.com/extensions/TheShovel/doodlerec.js',
        iconURL: 'https://extensions.penguinmod.com/images/TheShovel/thumbnail-doodlerec.avif',
        credits: 'TheShovel',
        tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    }, 
	{
        name: 'Stylus',
        description: 'Get the pressure and tilt of a stylus or graphic tablet',
        extensionId: 'https://extensions.penguinmod.com/extensions/sourdoggy/stylus extension.js',
        iconURL: 'https://extensions.penguinmod.com/images/sourdoggy/stylus_ext.avif',
        credits: 'sourdoggy',
        tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
    {
        name: 'Cryptography',
        description: 'Hash, encrypt and verify values using various algorithms. Actual security not guaranteed',
        extensionId: 'https://extensions.penguinmod.com/extensions/gaimerI17/crypto.js',
        iconURL: 'https://extensions.penguinmod.com/images/gaimerI17/crypto.avif',
        credits: 'gaimerI17',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
    {
        name: 'Online Captcha',
        description: 'Protect your project with simple, easy to use captcha implementation. Fully client-side, bypass-proof captcha solution!',
        extensionId: 'https://extensions.penguinmod.com/extensions/NotHouse/OnlineCaptcha.js',
        iconURL: 'https://extensions.penguinmod.com/images/NotHouse/OnlineCaptcha-banner.avif',
        credits: 'enderhacker',
        tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
    {
        name: 'Better Storage',
        description: 'Like PenguinMod\'s Storage Extension, but with a couple more features, and faster servers.',
        extensionId: 'https://extensions.penguinmod.com/extensions/Gen1x/better_storage.js',
        iconURL: 'https://extensions.penguinmod.com/images/Gen1x/betterstorage.avif',
        credits: 'G1nX',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
    {
        name: 'Mouth Washer',
        description: 'Includes many utilities related to cleaning bad words, swearing and profanity. Thought of as an extra layer of security for filtering messages.\n\n(ft. violet and jwklong)',
        extensionId: 'https://extensions.penguinmod.com/extensions/Gen1x/mouth_washer.js',
        iconURL: 'https://extensions.penguinmod.com/images/Gen1x/mw-placeholder.avif',
        credits: 'G1nX',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },

        {
        name: 'Smoke Detector',
        description: 'Plays a beep every 30 seconds.',
        extensionId: 'https://extensions.penguinmod.com/extensions/electricfuzzball_pm/firealarm.js',
        iconURL: 'https://extensions.penguinmod.com/images/electricfuzzball_pm/firealarm.svg',
        credits: 'ElectricFuzzball_PM',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
    {
        name: 'E2EE',
        description: 'A general-purpose E2EE (End-to-End Encryption) extension for Scratch.',
        extensionId: 'https://extensions.penguinmod.com/extensions/MikeDev101/e2ee.js',
        iconURL: 'https://extensions.penguinmod.com/images/MikeDev101/e2ee.svg',
        credits: 'MikeDev101',
		tags: ['penguinmod', 'electramod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        featured: true
    },
	    {
        name: 'Extension Exposer',
        description: 'Access the raw functions from other extensions.',
        extensionId: 'https://extensions.penguinmod.com/extensions/TheShovel/extexp.js',
        iconURL: 'https://extensions.penguinmod.com/images/TheShovel/placeholder-extexp.avif',
        credits: 'TheShovel',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        featured: true
    },
	 {
        name: 'CORS Proxy',
        description: 'Accessible CORS Proxies for fetching information with PenguinMod.',
        extensionId: 'https://extensions.penguinmod.com/extensions/NamelessCat/corsproxy.js',
        iconURL: 'https://extensions.penguinmod.com/images/NamelessCat/corsproxy.avif',
        credits: 'NamelessCat',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        featured: true
    },
	 {
        name: 'YeetYourFiles',
        description: 'Upload files to the cloud by throwing it to outer space!',
        extensionId: 'https://extensions.penguinmod.com/extensions/MubiLop/yeetyourfiles.js',
        iconURL: 'https://extensions.penguinmod.com/images/MubiLop/yeetyourfiles.png',
        credits: 'MubiLop',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        featured: true
    },
        {
        name: 'Stage Brah',
        description: 'Spawn Brah cats in your codespace!',
        extensionId: 'https://extensions.penguinmod.com/extensions/electricfuzzball_pm/StageBrah.js',
        iconURL: 'https://extensions.penguinmod.com/images/electricfuzzball_pm/StageBrah.svg',
        credits: 'ElectricFuzzball_PM',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
	{
        name: 'Update File (Direct Access)',
        description: 'A simple extension that uses the File System Access API to update files dynamically.',
        extensionId: 'https://extensions.penguinmod.com/extensions/Anonymous_cat1/updateFile.js',
        iconURL: 'https://extensions.penguinmod.com/images/Anonymous_cat1/updateFile.svg',
        credits: 'Anonymous-cat1',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        featured: true
    },
        {
        name: 'MIDI Controller',
        description: 'Use a MIDI keyboard to interact with projects!',
        extensionId: 'https://extensions.penguinmod.com/extensions/electricfuzzball_pm/MIDI.js',
        iconURL: 'https://extensions.penguinmod.com/images/electricfuzzball_pm/MIDI.svg',
        credits: 'ElectricFuzzball_PM',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
	{
        name: 'oneko',
        description: 'Cute cat that follows you on the block area.',
        extensionId: 'https://extensions.penguinmod.com/extensions/TheShovel/oneko.js',
        iconURL: 'https://extensions.penguinmod.com/images/TheShovel/thumbnail-oneko.avif',
        credits: 'TheShovel',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        featured: true
    },
        {
        name: 'Array Buffers',
        description: 'Read, parse, and write raw data efficiently using Array Buffers',
        extensionId: 'https://extensions.penguinmod.com/extensions/AndrewGaming587/agBuffer.js',
        iconURL: 'https://extensions.penguinmod.com/images/AndrewGaming587/agBuffer.svg',
        credits: 'AndrewGaming587',
		tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
		featured: true
    },
	{
	 name: 'Black Mold',
      description: 'mmmmm black mold',
      extensionId: 'https://extensions.penguinmod.com/extensions/electricfuzzball_pm/blackMold.js',
      iconURL: 'https://extensions.penguinmod.com/images/electricfuzzball_pm/blackMold.svg',
      insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
	  featured: true,
	  credits: 'ElectricFuzzball_PM'
    },
{
        name: 'WebRTC',
        extensionId: 'https://extensions.penguinmod.com/extensions/MikeDev101/webrtc.js',
        tags: ['penguinmod'],
        iconURL: 'https://extensions.penguinmod.com/images/MikeDev101/webrtc.svg',
        insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        description: 'A barebones WebRTC implementation.',
        credits: 'MikeDev101',
        featured: true
    },
{
        name: '3D VR',
        extensionId: 'jg3dVr',
        iconURL: jg3dVrExtensionIcon,
		insetIconURL: jg3dVrInsetExtensionIcon,
        tags: ['penguinmod'],
        description: "Unfinished PenguinMod Extension.",
        extDeveloper: "JeremyGamer13",
        featured: true,
		isBuggy: true
    },
    {
        name: 'PangAI',
        extensionId: 'https://raw.githubusercontent.com/Logise1123/myextensions/refs/heads/main/pangai.js',
        iconURL: 'https://raw.githubusercontent.com/Logise1123/myextensions/refs/heads/main/pangai.png',
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'ai'],
        description: 'Extension for AI usage.',
        credits: 'logise1123',
        internetConnectionRequired: true,
        featured: true
    },
    {
        name: 'Beepbox Player',
        extensionId: 'https://extensions.penguinmod.com/extensions/DogeisCut/BeepBoxPlayer.js',
        iconURL: 'https://extensions.penguinmod.com/images/DogeisCut/BeepBoxPlayer.svg',
        tags: ['penguinmod', 'noisemaker'],
        description: 'Play, edit, and read songs from any BeepBox mod directly from the URL or JSON!',
        extDeveloper: 'DogeisCut',
        featured: true
    },
    {
        name: 'Stage Camera',
        extensionId: 'pmCamera',
        iconURL: pmCameraExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        description: (
            <FormattedMessage
                defaultMessage="Allows the camera to move around anywhere on the stage."
                description="The description for the PenguinMod Camera extension."
                id="pm.extension.camera.description"
            />
        ),
        credits: 'Inspired by⠀⠀⠀⠀⠀⠀ DT-is-not-available',
        featured: true
    },
	    {
        name: 'Sound Systems',
        extensionId: 'jgExtendedAudio',
        iconURL: jgExtendedAudioExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'categoryexpansion', 'noisemaker'],
        description: 'An audio grouping system for more intensive audio work.',
        featured: true
    },
    {
        name: 'Pang API',
        extensionId: 'https://extensions.penguinmod.com/extensions/SammerLOL/pangapi.js',
        iconURL: 'https://extensions.penguinmod.com/images/SammerLOL/pangapi.avif',
        credits: 'oc9x97',
        tags: ['penguinmod'],
        description: 'Fetch details of projects and users from PenguinMod.',
        featured: true
    },
    {
        name: 'Motion Expansion',
        extensionId: 'pmMotionExpansion',
        iconURL: pmMotionExpansionExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'categoryexpansion'],
        description: 'More small motion blocks for movement or collision.',
        featured: true,
        credits: 'Some blocks from NexusKitten'
    },
    {
        name: 'Events Expansion',
        extensionId: 'pmEventsExpansion',
        iconURL: pmEventsExpansionExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'categoryexpansion'],
        description: 'More events for sending & receiving information, notifing specific sprites or better control when things should happen.',
        featured: true,
        credits: 'Some blocks from LilyMakesThings'
    },
    {
        name: 'Controls Expansion',
        extensionId: 'pmControlsExpansion',
        iconURL: pmControlsExpansionExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'categoryexpansion'],
        description: 'More control blocks for animations, complex systems or cleaner one-time use blocks.',
        featured: true,
        credits: '"new thread" by CubesterYT, CST1229, SharkPool'
    },
    {
        name: 'Sensing Expansion',
        extensionId: 'pmSensingExpansion',
        iconURL: pmSensingExpansionExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'categoryexpansion'],
        description: "More sensing blocks for specific use cases or interacting with the user's device.",
        credits: 'Some blocks from SharkPool-SP',
        featured: true
    },
    {
        name: 'Operators Expansion',
        extensionId: 'pmOperatorsExpansion',
        iconURL: pmOperatorsExpansionExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'categoryexpansion', 'math'],
        description: 'More operators like nand, nor, character code to character, reading multiple lined text line by line, etc.',
        featured: true
    },
    {
        name: 'More Fields',
        extensionId: 'https://extensions.penguinmod.com/extensions/Ashime/MoreFields.js',
        iconURL: 'https://extensions.penguinmod.com/images/0znzw/MoreFields.avif',
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        description: 'Custom Field Types',
        extDeveloper: 'yuri-kiss',
        featured: true
    },
    {
        name: 'Tailgating',
        extensionId: 'jgTailgating',
        description: 'Have sprites & clones follow behind other sprites & clones by an offset, like RPG party members.',
        iconURL: jgTailgatingExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        featured: true
    },
    {
        name: 'Canvas Effects',
        extensionId: 'theshovelcanvaseffects',
        iconURL: theshovelCanvasEffectsIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'graphics'],
        description: 'Apply visual effects to the entire stage.',
        extDeveloper: 'TheShovel',
        credits: 'SharkPool',
        featured: true
    },
    {
        name: 'Text to Speech Redone',
        extensionId: 'https://extensions.penguinmod.com/extensions/PuzzlingGGG/ttsr.js',
        twDeveloper: 'PuzzlingGGG',
        iconURL: 'https://extensions.penguinmod.com/images/PuzzlingGGG/TTSR.avif',
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        description: 'A better alternitive to the base text to speech extension. Powered by the TTStool API.',
        internetConnectionRequired: true,
        featured: true
    },
    {
        name: 'Multiple Timers',
        extensionId: 'jgTimers',
        iconURL: jgTimersExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        description: 'Create different timers you can control seperately.',
        eventSubmittor: 'Arrow',
        featured: true
    },
    {
        name: 'Temporary Variables',
        extensionId: 'tempVars',
        iconURL: gsaTempVariablesExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        description: 'Create temporary variables for use in one block stack.',
        featured: true
    },
		{
        name: 'Toast Notifications',
        extensionId: 'https://extensions.penguinmod.com/extensions/MubiLop/toastnotifs.js',
        tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        iconURL: 'https://extensions.penguinmod.com/images/MubiLop/toastnotifs.avif',
        description: 'Did you want alerts? Notifications that are easily customizable? This is the only and best notification extension!',
        credits: 'MubiLop, with additional code by themeatly2 and ddededodediamante',
        featured: true
    },
	{
        name: 'Project Interfaces',
        extensionId: 'https://extensions.penguinmod.com/extensions/LordCat0/ProjectInterfaces.js',
        iconURL: 'https://extensions.penguinmod.com/images/LordCat0/ProjectInterfaces.avif',
		credits: 'Lord cat',
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        description: 'Effortlessly create intuitive graphical user interfaces in your projects.',
        featured: true
    },
	{
        name: 'Git Penguin',
        extensionId: 'https://extensions.penguinmod.com/extensions/justablock/gitpenguin.js',
        iconURL: 'https://extensions.penguinmod.com/images/justablock/gitpenguin.avif',
		credits: ' justablock',
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        description: 'Make requests and control the files for your GitHub repository.',
        featured: true
    },
    {
        name: 'AuthPenguin',
        extensionId: 'https://extensions.penguinmod.com/extensions/MubiLop/authpenguin.js',
        tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        iconURL: 'https://extensions.penguinmod.com/images/MubiLop/authpenguin.avif',
        description: 'Authenticate with anything and everything!',
        credits: 'MubiLop',
        featured: true
    },
	{
        name: 'Date Format',
        description: 'Manage, format and compare dates.',
        extensionId: 'https://extensions.penguinmod.com/extensions/ddededodediamante/dateFormatV2.js',
        iconURL: 'https://extensions.penguinmod.com/images/ddededodediamante/dateFormat.svg',
        credits: 'ddededodediamante',
        insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        featured: true
    },
    {
        name: 'Translation Keys',
        description: 'Use translation keys in your projects for multi-language support',
        extensionId: 'https://extensions.penguinmod.com/extensions/Embin/embintranslation.js',
        iconURL: 'https://extensions.penguinmod.com/images/Embin/embintranslation.avif',
        credits: 'embinmc',
        insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
		featured: true
    },
    {
        name: 'Yet Another String Extension',
        description: 'A small collection of utilty blocks intended to make managing strings much, much easier.',
        extensionId: 'https://extensions.penguinmod.com/extensions/DogeisCut/YetAnotherStringExtension.js',
        iconURL: 'https://extensions.penguinmod.com/images/DogeisCut/YetAnotherStringExtension.svg',
        credits: 'DogeisCut',
        insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
		featured: true
    },
    {
        name: 'Regular Expressions',
        description: 'Create, modify, filter, and more with the new regular expression type.',
        extensionId: 'https://extensions.penguinmod.com/extensions/DogeisCut/dogeiscutRegularExpressions.js',
        iconURL: 'https://extensions.penguinmod.com/images/DogeisCut/dogeiscutRegularExpressions.svg',
        credits: 'DogeisCut',
        insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
		featured: true
    },
    {
        name: 'Sets',
        description: 'Store non-repeating, unordered data super efficiently in sets.',
        extensionId: 'https://extensions.penguinmod.com/extensions/DogeisCut/dogeiscutSet.js',
        iconURL: 'https://extensions.penguinmod.com/images/DogeisCut/dogeiscutSet.svg',
        credits: 'DogeisCut',
        insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
		featured: true
    },
	    {
        name: 'PenguinHook',
        description: 'Send Webhook requests, that can be Discord or any type of webhook.',
        extensionId: 'https://extensions.penguinmod.com/extensions/MubiLop/penguinhook.js',
        iconURL: 'https://extensions.penguinmod.com/images/MubiLop/penguinhook.avif',
        credits: 'MubiLop',
        insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
		featured: true
    },
    {
        name: 'Number Utilities',
        description: 'Adds blocks for number formatting and manipulation.',
        extensionId: 'https://extensions.penguinmod.com/extensions/MubiLop/numutils.js',
        iconURL: 'https://extensions.penguinmod.com/images/MubiLop/numutils.avif',
        credits: 'MubiLop',
        insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
		featured: true
    },
    {
        name: 'Mathematics',
        description: 'Complicated maths extension for nerds.',
        extensionId: 'https://extensions.penguinmod.com/extensions/jwklong/mathematics.js',
        iconURL: 'https://extensions.penguinmod.com/images/jwklong/mathematics.avif',
        credits: 'jwklong',
        insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
		featured: true
    },
    {
        name: 'Big Decimal',
        description: 'High precision operations. (Support decimals)',
        extensionId: 'https://extensions.penguinmod.com/extensions/qxsck/big-decimal.js',
        iconURL: 'https://extensions.penguinmod.com/images/qxsck/big-decimal.svg',
        credits: 'qxsck',
        insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
		featured: true
    },
    {
        name: 'Iterators',
        description: 'Transform and iterate over different types of collections and more.',
        extensionId: 'https://extensions.penguinmod.com/extensions/Div/divIterators.js',
        iconURL: 'https://extensions.penguinmod.com/images/Div/divIterators.svg',
        credits: 'Dicuo',
        insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
		featured: true
    },
    {
        name: 'Algebraic Effects',
        description: 'Intercept custom actions in your scripts to pause, resume, or redirect their flow using modular handlers.',
        extensionId: 'https://extensions.penguinmod.com/extensions/Div/divAlgEffects.js',
        iconURL: 'https://extensions.penguinmod.com/images/Div/divAlgEffects.svg',
        credits: 'Dicuo',
        insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
		featured: true
    },
    {
        name: 'Runtime Modifications',
        extensionId: 'jgRuntime',
        tags: ['penguinmod'],
        iconURL: jgRuntimeExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        description: 'Blocks for updating Scratch objects like the stage and sprites.',
        credits: 'TheShovel, showierdata9978, SharkPool',
        featured: true
    },
    {
        name: 'Storage',
        extensionId: 'jgStorage',
        iconURL: jgStorageExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'datamgmt'],
        description: 'Store data after PenguinMod has already been closed out. Basic Server Storage is also included.',
        eventSubmittor: 'Fir & silvxrcat',
        featured: true
    },
    {
        name: 'Scripts',
        extensionId: 'jgScripts',
        iconURL: jgScriptsExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'datamgmt'],
        description: 'Create compiled scripts with blocks while the project is running.',
        featured: true
    },
    {
        name: '3D Math',
        extensionId: 'https://extensions.penguinmod.com/extensions/ObviousAlexC/3DMath.js',
        iconURL: 'https://extensions.penguinmod.com/images/ObviousAlexC/3DMath.svg',
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', '3d', 'graphics', 'math'],
        description: 'A handful of utilities for making your own sprite-based 3D engine.',
        extDeveloper: 'pinksheep2917',
        featured: true
    },
        {
        name: 'TurboWeather',
        extensionId: 'https://extensions.penguinmod.com/extensions/RubyDevs/turboweather.js',
        extDeveloper: 'RubyDevs',
        description: 'Show weather and location data for any place in our world. Data that could be used for doxxing is deleted from results.',
        iconURL: turboWeatherIcon,
        tags: ['penguinmod'],
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        featured: true
    },
    {
        name: 'Random Utilities',
        extensionId: 'https://extensions.penguinmod.com/extensions/Gen1x/random_utils.js',
        iconURL: 'https://extensions.penguinmod.com/images/Gen1x/randomutils.avif',
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        description: 'Many blocks related to generating random values, including seed-based number generation, true number generation, UUID\'s, random strings, etc.',
        extDeveloper: 'G1nX',
        featured: true
    },
    {
        name: 'LZ Compress',
        extensionId: 'shovellzcompresss',
        iconURL: theshovelLzCompressIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'datamgmt'],
        description: 'Compress and decompress text using lz-string.',
        extDeveloper: 'TheShovel',
        featured: true
    },
    {
        name: 'Odd Messages',
        extensionId: 'oddMessage',
        tags: ['penguinmod'],
        iconURL: silvxrcatOddMessagesExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        description: 'For logging and variable utilization.',
        featured: true,
        extDeveloper: 'silvxrcat'
    },
    {
        name: 'Prism',
        extensionId: 'jgPrism',
        tags: ['penguinmod', 'datamgmt'],
        iconURL: jgPrismExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        description: 'Blocks for specific use-cases or major convenience.',
        featured: true
    },
    {
        name: 'HTML iframe Elements',
        extensionId: 'jgIframe',
        iconURL: jgIframeExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        description: 'Blocks to place and move around frames that contain HTML content or websites.',
        featured: true,
        internetConnectionRequired: true
    },
    {
        name: 'Color Picker',
        extensionId: 'shovelColorPicker',
        iconURL: theshovelColorPickerIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        description: 'Allow the user to choose a color using the built-in color picker, so you don\'t need to make your own.',
        extDeveloper: 'TheShovel',
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Labels"
                description="Name of Proto extension"
                id="jwProto.jwProtoExtension.name"
            />
        ),
        extensionId: 'jwProto',
        iconURL: jwProtoExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        description: (
            <FormattedMessage
                // change this back if you update the extension to have more things
                defaultMessage="Labelling and Placeholders."
                description="Description of Proto extension"
                id="jwProto.jwProtoExtension.description"
            />
        ),
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Perlin Noise"
                description="Name of perlin noise extension"
                id="iygPerlin.iygPerlinExtension.name"
            />
        ),
        extensionId: 'iygPerlin',
        tags: ['penguinmod'],
        iconURL: iygPerlinNoiseExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        description: (
            <FormattedMessage
                defaultMessage="Blocks for generating and using Perlin noise. Good for generating terrain, clouds, and other things."
                description="Description of perlin noise extension"
                id="iygPerlin.iygPerlinExtension.description"
            />
        ),
        featured: true
    },
    {
        name: 'Printing',
        tags: ['penguinmod', 'hardware'],
        extensionId: 'sharkpoolPrinting',
        iconURL: sharkpoolPrintingIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        description: 'Allows you to show a dialog for printing text, images, and custom HTML to a printer.',
        featured: true
    },
    {
        name: 'Scratch Authentication',
        extensionId: 'jgScratchAuthenticate',
        iconURL: jgScratchAuthExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        description: "Interact with Scratch Authentication to prove the player is a real scratch user.",
        featured: true
    },
   {
        name: 'JavaScript',
        extensionId: 'SPjavascriptV2',
        iconURL: jgJavascriptExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'programminglanguage'],
        description: 'Run your own custom code written in JavaScript!',
        featured: true
    },
{
        name: 'Arrays',
        extensionId: 'jwArray',
        iconURL: jwArrayExtensionThumb,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'datamgmt'],
        description: 'Store data efficiently in multi-purpose arrays.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Objects',
        extensionId: 'https://extensions.penguinmod.com/extensions/DogeisCut/dogeiscutObject.js',
        iconURL: 'https://extensions.penguinmod.com/images/DogeisCut/dogeiscutObject.svg',
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'datamgmt'],
        description: 'Store data efficiently in multi-purpose objects.',
        extDeveloper: 'DogeisCut',
        featured: true
    },
    {
        name: 'XML',
        extensionId: 'jwXML',
        iconURL: jwXMLExtensionIcon,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'datamgmt'],
        description: 'Creating, parsing and modifying XML data.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Targets',
        extensionId: 'jwTargets',
        iconURL: jwTargetsExtensionThumb,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        description: 'Direct access to sprites and their clones.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Infinity',
        extensionId: 'jwNum',
        iconURL: jwNumExtensionThumb,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'math'],
        description: 'Advanced number type capable of really big numbers.',
        extDeveloper: 'jwklong',
        credits: 'Naruyoko for ExpantaNum.js',
        featured: true
    },
    {
        name: 'Color',
        extensionId: 'jwColor',
        iconURL: jwColorExtensionThumb,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'graphics'],
        description: 'Utilities for anything involving colors.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Vector',
        extensionId: 'jwVector',
        iconURL: jwVectorExtensionThumb,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'math'],
        description: 'Vector type for calculating with X and Y coordinates.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Lambda',
        extensionId: 'jwLambda',
        iconURL: jwLambdaExtensionThumb,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        description: 'Create anonymous functions with arguments and execute them.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Scope',
        extensionId: 'jwScope',
        iconURL: jwScopeExtensionThumb,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        description: 'Temporary variables based on block stack. (extra blocks if used with Array extension)',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Pointers',
        extensionId: 'jwPointer',
        iconURL: jwPointerExtensionThumb,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'datamgmt'],
        description: 'Define references to values. (extra blocks if used with Array extension)',
        extDeveloper: 'jwklong',
        featured: true
	},
    {
        name: 'Project Page',
        extensionId: 'https://extensions.penguinmod.com/extensions/jwklong/projectpage.js',
        iconURL: 'https://extensions.penguinmod.com/images/jwklong/projectpage.avif',
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod'],
        description: 'Modify and affect the studio project page from the code. How annoying can an extension possibly be?',
        featured: true,
        extDeveloper: 'jwklong'
    },
    {
        name: 'Integers',
        extensionId: 'jwInt',
        iconURL: jwIntExtensionThumb,
		insetIconURL: penguinmodIcon,
		customInsetColor: '#00c3ff',
        tags: ['penguinmod', 'math'],
        description: 'Large integers with zero precision loss.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
		name: 'iCastRays',
        extensionId: 'https://extensions.penguinmod.com/extensions/MubiLop/icastrays.js',
        iconURL: 'https://extensions.penguinmod.com/images/MubiLop/iCastRays.avif',
        insetIconURL: penguinmodIcon,
        customInsetColor: '#00c3ff',
        description: 'Cast rays into other sprites in your project.',
        credits: 'MubiLop.',
        tags: ['penguinmod', 'new'],
        isNew: false,
        featured: true,
	},
	{
        name: 'WebAssembly',
        extensionId: 'https://extensions.penguinmod.com/extensions/AndrewGaming587/agWASM.js',
        iconURL: 'https://extensions.penguinmod.com/images/AndrewGaming587/agWASM.svg',
        insetIconURL: penguinmodIcon,
        customInsetColor: '#00c3ff',
        description: 'A way to interface with JavaScript WebAssembly API from PenguinMod. Allows projects to create and interact with WebAssembly modules, memories, tables, and globals.',
        credits: 'MrRedstonia',
        tags: ['penguinmod'],
        featured: true,
        isNew: true,
	},
	{
            name: 'Unsandboxed Detector',
            extensionId: 'https://ldsjvg.webwave.dev/lib/ldsjvg/jmunsandboxdetect-lwcbhcjw.js',
            iconURL: 'https://ldsjvg.webwave.dev/files/dynamicContent/sites/ldsjvg/images/pl/webpage_20/lwcfkkaq/element_437/rwdMode_1/574x139/block_18052024-18_19_55.webp',
            extDeveloper: 'julmik6478',
            insetIconURL: penguinmodIcon,
            tags: ['penguinmod'],
			customInsetColor: '#00c3ff',
            description: 'Detect that extension is run in sandbox or without sandbox',
            featured: true
        },
        {
            name: 'Easy Save',
            extensionId: 'jgEasySave',
            iconURL: defaultExtensionIcon,
			insetIconURL: penguinmodIcon,
			customInsetColor: '#00c3ff',
            tags: ['penguinmod', 'datamgmt'],
            description: 'Save variables, lists and extra info to a file, then load those things back in.',
            featured: true
        },
 {
            name: 'Christmas',
            extensionId: 'jgChristmas',
            iconURL: 'https://extensions.penguinmod.com/images/JeremyGamer13/christmas.avif',
			insetIconURL: penguinmodIcon,
			customInsetColor: '#00c3ff',
            tags: ['penguinmod', 'jokes'],
            description: 'It\'s not Christmas just yet!',
            featured: true
        },
        {
            name: 'CATS',
            extensionId: 'https://extensions.penguinmod.com/extensions/Gen1x/CATS.js',
            iconURL: catsThumb,
			insetIconURL: penguinmodIcon,
			customInsetColor: '#00c3ff',
            tags: ['penguinmod', 'jokes'],
            description: 'Blocks related to cats.',
            extDeveloper: 'G1nX',
            featured: true
        },
	    {
        name: 'CCW Extension Loader',
        extensionId: 'ccw_extension_loader',
        iconURL: 'https://extensions.02engine.02studio.xyz/image/ccw.svg',
        description: 'Load extensions from Cocrea World.',
        featured: true
    },
    {
        name: 'JSON',
        extensionId: 'jgJSON',
        iconURL: jgJSONExtensionIcon,
        tags: ['penguinmod', 'datamgmt'],
        description: 'Blocks for handling JSON objects and Arrays.',
        featured: true
    },
    {
        name: 'Color Utility Blocks',
        extensionId: 'colors',
        iconURL: gsaColorUtilExtensionIcon,
        tags: ['penguinmod'],
        description: 'Converters for Hex, RGB, HSV and Decimal colors and other color related things.',
        featured: true
    },
    {
        name: 'Extra Mathematics',
        extensionId: 'https://extensions.penguinmod.com/extensions/jwklong/mathematics.js',
        iconURL: 'https://extensions.penguinmod.com/images/jwklong/mathematics.avif',
        tags: ['penguinmod', 'categoryexpansion', 'math'],
        description: 'Complicated maths extension for nerds.',
        extDeveloper: 'jwklong',
        featured: true
    },
	{   // sharkpool
	  name: 'Sharktilities',
      description: 'Various utility blocks for various operations',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Sharktilities.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Sharktilities.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
      name: 'YouTube-Operations',
      description: 'Fetch and play Youtube videos and statistics in your Project',
      credits: 'SharkPool, Nekl300 (contributor)',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/YouTube-Operations.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/YouTube-Operations.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Scratch-Utilities',
      description: 'Blocks for fetching Scratch statistics and assets, inspired by NexusKitten\'s S-Grab. Can even fetch cloud data from projects!',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Scratch-Utilities.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Scratch-Utilities.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Tune-Shark-V3',
      description: 'Advanced Audio Engine with complex Sound Control, Audio Effects and more',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Tune-Shark-V3.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Tune-Shark-V3.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Tune-Shark',
      description: 'Outdated Sound Engine for playing sounds. Please use Tune Shark V3',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Tune-Shark.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Tune-Shark.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Camera',
      description: 'Use Cameras to move the visible part of the Stage',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Camera.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Camera.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Added-Motion',
      description: 'New Motion Blocks',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Added-Motion.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Added-Motion.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Geometry-Dash-API',
      description: 'Fetch statistics and information from Geometry Dash. Deprecated, expect incorrect values.',
      credits: 'SharkPool, thank you RobTopGames and GD Colon',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Geometry-Dash-API.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Geometry-Dash-API.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Sound-Waves',
      description: 'Play various Oscillators in your Project',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Sound-Waves.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Sound-Waves.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Hyper-Sense',
      description: 'New Sensing Blocks',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Hyper-Sense-V2.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Hyper-Sense.svg',
      tags: ['sharkpool'],
	  featured: true
    },
    {
	  name: 'Keys-Plus-V2',
      description: 'Powerful and flexible Key detection Blocks with some additional features (No longer maintained)',
      credits: 'StackOverflow',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/KeysPlusV2.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Keys-Plus-V2.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Popup-Phoenix',
      description: 'Create and design custom Popups! A remaster of \'Better Input\'',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Better-Input.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Popup-Phoenix.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Better-Input',
      description: 'Expansion of the \'Ask and Wait\' Block. Deprecated, please use Popup-Phoenix',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Camera-Sensing-Plus.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Better-Input.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Camera-Sensing-Plus',
      description: 'Expansion of the \'Video Sensing\' extension. Display the Camera on Sprites and take Photos',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Camera-Sensing-Plus.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Camera-Sensing-Plus.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Particle-Engine',
      description: 'Create customizable and powerful Particle Engines with NO Clones',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Particle-Engine.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Particle-Engine.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Particle-Tools',
      description: 'Tools that make creating Particle Systems easy',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Particle-Tools.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Particle-Tools.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
   {
	  name: 'Looks-Expanded',
      description: 'Expansion of the Looks Category',
      credits: 'SharkPool, CST1229',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Looks-Expanded.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Looks-Expanded.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Sprite-Effects',
      description: 'Apply SVG Filters to Images, Sprites, and the Canvas! Faster than Image Effects',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Sprite-Effects-V2.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Sprite-Effects.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Image-Effects',
      description: 'Apply Effects and Filters to Images',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Image-Effects.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Image-Effects.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Image-Editor',
      description: 'Create and modify images and their pixel data',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Image-Editor.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Image-Editor.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Pixel-Utilities',
      description: 'Some Utility Blocks that Roltycore 2\'s Developer made for some reason',
      credits: 'LittleBlueGamer',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Pixel-Utilities.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Pixel-Utilities.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Recording',
      description: 'Blocks for Recording your Microphone while your Project runs',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Recording-V2.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Recording.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Newgrounds-Audio',
      description: 'Fetch Audio and Audio Information from Newgrounds. Works best with Tune Shark V3',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Newgrounds-Audio.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Newgrounds-Audio.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Sprite-Parenting',
      description: 'Link Sprites together and make them follow their parent\'s movement',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Sprite-Parenting.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Sprite-Parenting.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Rigidbodies',
      description: 'Fast, math-based Collision detections using Rigidbodies',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Rigidbodies.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Rigidbodies.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Lazy-Collisions',
      description: 'Utility Blocks that make detecting box Collisions easy and fast',
      credits: 'SharkPool, Food (contributor)',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Lazy-Collisions.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Lazy-Collisions.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Files-Expanded',
      description: 'Expansion of GarboMuffin\'s File Extension',
      credits: 'SharkPool, Drago Cuven, 0znzw',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Files-Expanded.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Files-Expanded.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Temporary-Variables',
      description: 'Create Temporary Variables for Sprites, Threads, and the Project',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Temporary-Variables.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Temporary-Variables.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Variables-Expanded',
      description: 'New Variable Blocks and New Variable Monitors',
      credits: 'SharkPool, DogeIsCut',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Variables-Expanded.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Variables-Expanded.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Sty-Lists',
      description: 'Customize and Organize List Monitors',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Sty-Lists.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Sty-Lists.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Gamepad-Expanded',
      description: 'Expansion of Garbomuffin\'s Gamepad Extension',
      credits: 'DNin01, Meehdrescher',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Gamepad-Expanded.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Gamepad-Expanded.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Tile-Grids',
      description: 'Position Sprites on Tile Grids',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Tile-Grids.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Tile-Grids.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Animations',
      description: 'Create Animations and Keyframes in your Project',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Animations.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Animations.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Text-to-Speech',
      description: 'Better Text to Speech using the TikTok API',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Text-to-Speech.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Text-to-Speech.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Font-Manager',
      description: 'Manage, Create, and Delete Fonts from your Project',
      credits: 'SharkPool, 0znzw',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Font-Manager.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Font-Manager.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Pause-Utilities',
      description: 'Pause your Project, Scripts, and Sprites',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Pause-Utilities.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Pause-Utilities.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Script-Control',
      description: 'Monitor and Control specific Scripts in your Project, inspired by 0znzw',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Script-Control.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Script-Control.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Messages-Plus',
      description: 'Powerful New Message Blocks that work with Vanilla Messages',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Messages-Plus.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Messages-Plus.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Advanced-Messages',
      description: 'New Message Blocks for Advanced, Non-Vanilla Purposes',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Advanced-Messages.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Advanced-Messages.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Events-Plus',
      description: 'New Event Blocks',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Events-Plus.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Events-Plus.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Runtime-Events',
      description: 'Detect Events from Runtime',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Runtime-Events.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Runtime-Events.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Fetch-Plus',
      description: 'Fetch and Encode Content from URLs while viewing the Progress and Status of the Fetch',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Fetch-Progress.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Fetch-Plus.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Geolocation (sharkpool)',
      description: 'Get users\' Location and calculate Real-World Distances',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Geolocation.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Geolocation.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Spotify',
      description: 'Fetch Statistics, Information, and Play Songs from Spotify',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Spotify.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Spotify.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'SoundCloud-API',
      description: 'Fetch Tracks, Artists, and Statistics from Soundcloud',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/SoundCloud-API.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/SoundCloud-API.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Google-Spreadsheets',
      description: 'Read and Write Google Spreadsheets',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Google-Spreadsheets.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Google-Spreadsheets.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Money-Utilities',
      description: 'Convert Currencies and get Currency Information',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Money-Utilities.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Money-Utilities.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Display-Text',
      description: 'Display Text in your Projects, with Markdown Support',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Display-Text-V2.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Display-Text.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Color-Master',
      description: 'Color Utility and Conversion Blocks',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Color-Master.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Color-Master.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'QR-Codes',
      description: 'Create and Read QR Codes on the Client',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/QR-Codes.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/QR-Codes.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Speech-Bubbles',
      description: 'Customizable Speech Bubbles',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Speech-Bubbles.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Speech-Bubbles.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Layer-Control',
      description: 'Relayer Pen, Video Camera, Backdrops, Sprites and more',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Layer-Control.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Layer-Control.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Renderer-Control',
      description: 'Control the visuals of Pen, Video Camera, Backdrops, Sprites and more',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Renderer-Control.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Renderer-Control.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Time-Calculation',
      description: 'Blocks for calculating Time differences',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Time-Calculation.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Time-Calculation.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Timezones',
      description: 'Convert and get the Time in different Timezones',
      credits: 'Ammunimium',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Timezones.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Timezones.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Since-2000',
      description: 'Expansion of the \'since 2000\' Blocks',
      credits: 'Ammunimium, 0znzw',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Since-2000.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Since-2000.svg',
      'status': '',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Seeds',
      description: 'Generate random seeded numbers, generated terrain, and more',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Seeds.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Seeds.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Perlin-Noise',
      description: 'Generate randomized Perlin Noise',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Perlin-Noise.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Perlin-Noise.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Extra-Controls',
      description: 'New Advanced Control Blocks',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Extra-Controls.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Extra-Controls.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'More-Operators',
      description: 'New Powerful Operator Blocks',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/More-Operators.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/More-Operators.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Captchas',
      description: 'Simple Client-Based Captchas, this does not promise 100% security',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Captchas.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Captchas.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Better-Comments',
      description: 'Better Comments with Color and Text Customization',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Better-Comments.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Better-Comments.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Sprite-Panel',
      description: 'Addon for viewing and managing Sprites and Clones',
      credits: 'SharkPool, FurryR',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Sprite-Panel.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Sprite-Panel.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'DOM-Selector',
      description: 'Read Elements and Create Events from the website HTML',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/DOM-Selector.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/DOM-Selector.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'SVG-Spritesheets',
      description: 'Create and Export SVG Spritesheets',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/SVG-Spritesheets.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/SVG-Spritesheets.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Community-Spotlight',
      description: 'Display and Promote Projects for free',
      credits: 'SharkPool, Community Spotlight Team',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Community-Spotlight.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Community-Spotlight.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'GIF-Manager',
      description: 'Create and Split GIF Frames',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/GIF-Manager.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/GIF-Manager.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Swift-JSON',
      description: 'Super Fast JSON and Array extension',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/JSON-Array.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/JSON-Array.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'My-Blocks-Plus',
      description: 'Better Custom Blocks',
      credits: 'SharkPool, CST1229, 0znzw',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/My-Blocks-Plus.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/My-Blocks-Plus.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Dropdown-Maker',
      description: 'Create Custom Dropdowns! Best paired with My Blocks+',
      credits: 'SharkPool, CST1229, 0znzw',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Dropdown-Maker.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Dropdown-Maker.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Turbo-Skins',
      description: 'Improved Skins extension, inspired by LilyMakesThings',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Turbo-Skins.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Turbo-Skins.svg',
      tags: ['sharkpool'],
	  extraLabels: [
            {
                name: "Inspired by",
                value: "\"Skins\" by LilyMakesThings"
            }
        ],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Scenes',
      description: 'Create Scenes (savestates), like Unity, in your Project',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Scenes.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Scenes.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'Pen-Papers',
      description: 'Create Multiple Pen Layers! Inspired by ObviousAlex',
      credits: 'SharkPool',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/Pen-Papers.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/Pen-Papers.svg',
      tags: ['sharkpool'],
	  featured: true,
	  credits: 'SharkPool'
    },
    {
	  name: 'MIDI-Tools',
      description: 'Utilities For Making Midi Notes Into Functions',
      credits: 'ObscuraPH',
      extensionId: 'https://sharkpools-extensions.vercel.app/extension-code/MIDI-Tools.js',
      iconURL: 'https://sharkpools-extensions.vercel.app/extension-thumbs/MIDI-Tools.svg',
      tags: ['sharkpool'],
	  featured: true
	},
	{    // arkide
		name: 'ArkIDE additions',
        extensionId: 'https://extensions.arkide.site/extensions/Ark/arkide-additons.js',
        credits: 'Ark',
        iconURL: 'https://extensions.arkide.site/images/Ark/banner.png',
		insetIconURL: arkideIcon,
		customInsetColor: '#5900FF',
        tags: ['arkide', 'ai'],
        description: 'A simple extension that adds some cool new blocks from ArkIDE. Google Gemini included.',
        featured: true
    },
	    {
        name: 'Json Number Array Operations',
        extensionId: 'https://extensions.arkide.site/extensions/Ark/jsonnumberarray.js',
        credits: 'Ark',
        iconURL: 'https://extensions.arkide.site/images/Ark/jsonant.png',
		insetIconURL: arkideIcon,
		customInsetColor: '#5900FF',
        tags: ['arkide'],
        description: 'A nice extension that adds useful operation blocks for Json Number Arrays.',
        featured: true
    },
{
        name: 'Console',
        extensionId: 'https://extensions.arkide.site/extensions/Ark/arkide-console.js',
        credits: 'Ark',
        iconURL: 'https://extensions.arkide.site/images/Ark/console.png',
		insetIconURL: arkideIcon,
		customInsetColor: '#5900FF',
        tags: ['arkide'],
        description: 'Add a console to your project to log messages, errors, and warnings.',
        featured: true
    },
	    {
        name: 'Timer Utils',
        extensionId: 'https://extensions.arkide.site/extensions/Ark/timerutils.js',
        credits: 'Ark',
        iconURL: 'https://extensions.arkide.site/images/Ark/timerutils.svg',
		insetIconURL: arkideIcon,
		customInsetColor: '#5900FF',
        tags: ['arkide'],
        description: 'An extension that helps you count down to certain dates without having to do a bunch of math and coding.',
        featured: true
    },
	    {
        name: 'Store My Stuff',
        extensionId: 'https://extensions.arkide.site/extensions/Ark/store-my-stuff.js',
        credits: 'Ark',
        iconURL: 'https://extensions.arkide.site/images/Ark/storemystuff.png',
		insetIconURL: arkideIcon,
		customInsetColor: '#5900FF',
        tags: ['arkide'],
        description: 'Another varible storage extension but the server is running on the centeral ArkIDE server instead.',
        featured: true
    },
	    {
        name: 'Comments',
        extensionId: 'https://extensions.arkide.site/extensions/Ark/comments.js',
        credits: 'Ark',
        iconURL: 'https://extensions.arkide.site/images/Ark/comments.png',
		insetIconURL: arkideIcon,
		customInsetColor: '#5900FF',
        tags: ['arkide'],
        description: 'Adds comment blocks to your project.',
        featured: true
    },
    {
        name: "Advanced Keyboard",
        description: "Upgraded keyboard input: key combos (2–5 keys), long press detection, WASD direction, key counters, HAT events with edge trigger, and last key tracking..",
        extensionId:"https://extensions.arkide.site/extensions/Askyy/Advanced_keyboard.js",
        iconURL: "https://extensions.arkide.site/images/Askyy/keyboard.jpg",
		insetIconURL: arkideIcon,
		customInsetColor: '#5900FF',
        tags: ['arkide'],
        credits: "Askyy",
		featured: true
    },
    {
        name: "Game Dev Utils",
        description: "Essential game dev blocks: FPS counter, delta time, frame count, rectangle collision, LERP, distance & angle calculations, camera follow, snap-to-grid, named timers, and screen wrap.",
        extensionId:"https://extensions.arkide.site/extensions/Askyy/Devs_utilities_ex.js",
        iconURL: "https://extensions.arkide.site/images/Askyy/game_dev_utils.jpg",
		insetIconURL: arkideIcon,
		customInsetColor: '#5900FF',
        tags: ['arkide'],
        credits: "Askyy",
		featured: true
    },
    {
        name: "Geography (Ark)",
        description: "Country data for 195+ nations: capital, population, region, subregion, currency, timezone, flag URL, languages. Plus live geolocation and IP address lookup.",
        extensionId:"https://extensions.arkide.site/extensions/Askyy/Geography_ex.js",
        iconURL: "https://extensions.arkide.site/images/Askyy/geography.jpg",
		insetIconURL: arkideIcon,
		customInsetColor: '#5900FF',
        tags: ['arkide'],
        credits: "Askyy",
		featured: true
    },
    {
        name: "Internet & Device",
        description: "Read device info directly from the browser: connection status, browser name/version, screen size, CPU cores, memory, orientation, language, battery level and charging state.",
        extensionId:"https://extensions.arkide.site/extensions/Askyy/Internet_Device_ex.js",
        iconURL: "https://extensions.arkide.site/images/Askyy/internet_and_device.jpg",
		insetIconURL: arkideIcon,
		customInsetColor: '#5900FF',
        tags: ['arkide'],
        credits: "Askyy",
		featured: true
    },
    {
        name: "Weather",
        description: "Real-time weather for 300+ world cities via Open-Meteo: temperature, feels like, humidity, wind speed & direction, weather description, rain/snow detection, and tomorrow's forecast.",
        extensionId:"https://extensions.arkide.site/extensions/Askyy/Weather_ex.js",
        iconURL: "https://extensions.arkide.site/images/Askyy/weather.png",
		insetIconURL: arkideIcon,
		customInsetColor: '#5900FF',
        tags: ['arkide'],
        credits: "Askyy",
		featured: true
	},
	{    // electramod
		name: 'Debugger Console',
        description: 'Based on Turbowarp CN\'s Debugger by NOname',
        extensionId: 'https://electramod-extensions-gallery.vercel.app/extensions/Aness6040/debuggerconsole.js',
        iconURL: 'https://electramod-extensions-gallery.vercel.app/images/Aness6040/debuggerconsole.svg',
        credits: 'Aness6040',
		insetIconURL: electramodIcon,
		customInsetColor: '#625e97',
        tags: ['electramod'],
        featured: true
    },
    {
        name: 'Lazy Multi-lines',
        extensionId: 'https://electramod-extensions-gallery.vercel.app/extensions/Aness6040/lazymultilines.js',
        extDeveloper: 'Aness6040',
        description: 'A handy extension for JavaScript Extension or to create your own text file!',
        iconURL: 'https://electramod-extensions-gallery.vercel.app/images/Aness6040/lazymultilines.svg',
		insetIconURL: electramodIcon,
		customInsetColor: '#625e97',
        tags: ['electramod'],
        featured: true
    },
    {
        name: 'Jul Mik Utilities',
        extensionId: 'https://electramod-extensions-gallery.vercel.app/extensions/julmik6478/julmik_utilities.js',
        credits: 'V1 & V2 by julmik6478, V3 by Aness6040',
        description: 'An Extension of Blocks Utilities by Jul Mik (V1 and V2 when named Jul Mik Blocks with Turbobuilder) and helped by Aness6040 (Actual v3)',
        iconURL: 'https://electramod-extensions-gallery.vercel.app/images/julmik6478/julmik_utilities.svg',
		insetIconURL: electramodIcon,
		customInsetColor: '#625e97',
        tags: ['electramod'],
        featured: true
    },
     {
        name: 'ElectraAPI',
        extensionId: 'https://electramod-extensions-gallery.vercel.app/extensions/Aness6040/electraapi.js',
        extDeveloper: 'Aness6040',
        description: 'Based on Pang API for ElectraMod.',
        iconURL: 'https://electramod-extensions-gallery.vercel.app/images/Aness6040/electraapi.svg',
		insetIconURL: electramodIcon,
		customInsetColor: '#625e97',
        tags: ['electramod'],
        featured: true
    },
    {
        name: 'ElectraGPT',
        description: 'ElectraMod modification of PenguinGPT! Adds more prompts like Mishael or Slixbot!\nElectraGPT banner by Aness6040',
        extensionId: 'https://electramod-extensions-gallery.vercel.app/extensions/MubiLop/electragpt.js',
        iconURL: 'https://electramod-extensions-gallery.vercel.app/images/MubiLop/electragpt.png',
        credits: 'MubiLop',
		insetIconURL: electramodIcon,
		customInsetColor: '#625e97',
        tags: ['electramod', 'ai'],
        featured: true
    },
    {
        name: 'Markdown to HTML',
        description: 'Converts Markdown to HTML code.',
        extensionId: 'https://electramod-extensions-gallery.vercel.app/extensions/Aness6040/md2html.js',
        iconURL: 'https://electramod-extensions-gallery.vercel.app/images/Aness6040/md2html.png',
        credits: 'Aness6040',
		insetIconURL: electramodIcon,
		customInsetColor: '#625e97',
        tags: ['electramod'],
        featured: true
	},
	{         // dinosaurmod
		    name: 'Extra Inputs',
            extensionId: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/extensions/extrainputs.js',
            tags: ['dinosaurmod'],
			insetIconURL: dinosaurmodIcon,
		    customInsetColor: '#80f41a',
            iconURL: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/images/ExtraInputsThumbnail.png',
            description: 'This Extension has been merged into the main toolbox. Extra Inputs that you can use.',
            featured: true,
            extDeveloper: 'MrIncredibleMakerZe'
        },
        {
            name: 'Timers Plus',
            extensionId: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/legacy-extensions/timers-plus.js',
            tags: ['dinosaurmod'],
			insetIconURL: dinosaurmodIcon,
		    customInsetColor: '#80f41a',
            iconURL: defaultExtensionIcon,
            description: '(This Extension won\'t be worked on because during the creation of this extension i forgot about the Multiple Timers Extension) (Timers don\'t save!) Create your own timers! There\'s also pause and resume options.',
            featured: true,
            extDeveloper: 'MrIncredibleMakerZe'
        },
{
            name: 'Typable Tab Key',
            extensionId: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/extensions/typable-tab-character.js',
            iconURL: defaultExtensionIcon,
            tags: ['dinosaurmod'],
			insetIconURL: dinosaurmodIcon,
		    customInsetColor: '#80f41a',
            description: 'Replaced by the Keys+ Extension. Gives the ability of typing the tab character.',
            featured: true
        },
{
        name: 'DinosaurMod Blocks',
        extensionId: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/extensions/dinosaurmodextras.js',
        iconURL: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/images/dinosaurmodextras.png',
        tags: ['dinosaurmod'],
		insetIconURL: dinosaurmodIcon,
		customInsetColor: '#80f41a',
        description: 'Extra Blocks',
        inspiredExt: 'TurboWarp Blocks',
        featured: true
    },
 {
        name: 'Python (DinosaurMod)',
        extensionId: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/extensions/python.js',
        iconURL: 'https://dinosaurmod.github.io/extensions/e6fa369466ec201961c4.png',
        tags: ['dinosaurmod', 'programminglanguage'],
		insetIconURL: dinosaurmodIcon,
		customInsetColor: '#80f41a',
        description: 'Run your own custom code written in Python using Pyodide!',
        credits: 'Pyodide',
        internetConnectionRequired: true,
        featured: true
    },
    {
        name: 'Lua',
        extensionId: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/extensions/lua.js',
        iconURL: 'https://dinosaurmod.github.io/extensions/f9ffd88d8aba0d58b284.png',
        tags: ['dinosaurmod', 'programminglanguage'],
		insetIconURL: dinosaurmodIcon,
		customInsetColor: '#80f41a',
        description: 'Run your own custom code written in Lua using Fengari!',
        credits: 'Fengari',
        internetConnectionRequired: true,
        featured: true
    },
{
        name: 'GitHub API',
        extensionId: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/extensions/github-api.js',
        iconURL: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/images/githubapi.png',
        tags: ['dinosaurmod'],
		insetIconURL: dinosaurmodIcon,
		customInsetColor: '#80f41a',
        description: 'Fetch IDs, Description, etc. from Repositories, Users and Organizations.',
        internetConnectionRequired: true,
        featured: true
    },
{
        name: 'Site Runtime',
        extensionId: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/extensions/webextension.js',
        tags: ['dinosaurmod'],
		insetIconURL: dinosaurmodIcon,
		customInsetColor: '#80f41a',
        iconURL: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/images/site-runtime.png',
        description: 'A Combined version of 2 Extensions: Packager Applications & AdaBrowser',
        featured: true,
        extDeveloper: 'MrIncredibleMaker',
        internetConnectionRequired: true,
        disabled: false
    },
{
        name: 'Keys Plus (DinosaurMod)',
        extensionId: 'https://raw.githubusercontent.com/Dinosaurmod/extensions/refs/heads/main/src/extensions/keys-plus-extension.js',
        iconURL: 'https://raw.githubusercontent.com/Dinosaurmod/extensions/refs/heads/main/src/icons/keysPlus.png',
        tags: ['categoryexpansion', 'dinosaurmod'],
		insetIconURL: dinosaurmodIcon,
		customInsetColor: '#80f41a',
        description: 'Detect more keys when they are pressed or hit and make certain keys typable.',
        extDeveloper: 'MrIncredibleMaker',
        inspiredExt: 'Typable Tab Key Extension and More Keys Events (by julmik6478) Extension',
        featured: true
    },
{
        name: 'Hacked Blocks',
        extensionId: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/penguinmod-version/hackedblocks.js',
        iconURL: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/images/hackedblocks.png',
        tags: ['dinosaurmod'],
		insetIconURL: dinosaurmodIcon,
		customInsetColor: '#80f41a',
        description: 'Hacked Blocks that exist in Penguinmod but are not shown on the main toolbox.',
        credits: 'Some blocks from pumpkinhasapatch, LilyMakesThings, MrIncredibleMakerZE',
        featured: true
    },
{
        name: 'Wait block Expansion',
        extensionId: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/extensions/waitblockexpansion.js',
        iconURL: pmControlsExpansionExtensionIcon,
        tags: ['dinosaurmod', 'categoryexpansion'],
		insetIconURL: dinosaurmodIcon,
		customInsetColor: '#80f41a',
        description: 'More wait blocks, i guess..',
        featured: true,
    },
	{
        name: 'Useless blocks',
        extensionId: 'https://raw.githubusercontent.com/Dinosaurmod/extensions/refs/heads/main/src/extensions/Useless_Blocks.js',
		iconURL: defaultExtensionIcon,
		tags: ['dinosaurmod', 'jokes'],
		insetIconURL: dinosaurmodIcon,
		customInsetColor: '#80f41a',
        iconURL: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/images/Useless_Blocks.png',
        description: 'Stupid blocks.',
		credits: 'Jambs / jlgri',
        featured: true
    },
    {
        name: 'Dogs',
        extensionId: 'https://raw.githubusercontent.com/Dinosaurmod/extensions/refs/heads/main/src/extensions/dogs.js',
        iconURL: defaultExtensionIcon,
		tags: ['dinosaurmod', 'jokes'],
		insetIconURL: dinosaurmodIcon,
		customInsetColor: '#80f41a',
        description: 'Blocks related to dogs.',
        featured: true,
        inspiredExt: 'G1nX\'s Cats Extension',
        extDeveloper: 'MrIncredibleMaker'
	},
    {
        name: 'Looks Expansion',
        extensionId: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/penguinmod-version/looks-expansion.js',
        iconURL: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/images/looks-expansion.png',
		insetIconURL: dinosaurmodIcon,
		customInsetColor: '#80f41a',
        tags: ['dinosaurmod', 'categoryexpansion'],
        description: "More blocks for changing layers, get size, # of costumes in different sprites, snapshotting the stage.",
        featured: true,
        credits: 'Some blocks from LilyMakesThings, MrIncredibleMaker'
	},
    {
        name: 'Numberblocks Extension',
        extensionId: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/extensions/numberblocks.js',
        iconURL: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/images/numberblocks.png',
		insetIconURL: dinosaurmodIcon,
		customInsetColor: '#80f41a',
        tags: ['dinosaurmod', 'joke'],
        description: 'a numberblocks extension.',
        credits: 'Numberblocks',
        featured: true
	},
    {
        name: 'Fetch+',
        extensionId: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/extensions/fetchplus.js',
        tags: ['dinosaurmod'],
        iconURL: 'https://extensions.turbowarp.org/images/fetch.svg',
		insetIconURL: dinosaurmodIcon,
		customInsetColor: '#80f41a',
        description: "get and post stuff, i guess.",
        featured: true,
	},
    {
        name: 'Fleef',
        extensionId: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/legacy-extensions/fleef.js',
		tags: ['uncategorized', 'dinosaurmod'],
        iconURL: defaultExtensionIcon,
		insetIconURL: dinosaurmodIcon,
		customInsetColor: '#80f41a',
        description: 'this extension refuses to be committed.',
        extDeveloper: 'MrIncredibleMaker',
        featured: true
	},
	{    // snail ide
		name: 'Rounding+',
        description: 'Expansion to the rounding blocks',
        extensionId: 'https://snail-ide-extensions-gallery.vercel.app/extensions/CharCoalAfterLife/rounding.js',
        iconURL: 'https://snail-ide-extensions-gallery.vercel.app/images/CharCoalAfterLife/rounding.png',
        credits: 'CharCoalAfterLife',
		insetIconURL: snailideIcon,
		customInsetColor: '#cc00ff',
		tags: ['snailide'],
		featured: true
    },
      {
        name: 'SnailShare API',
        extensionId: 'https://snail-ide.js.org/api.js',
        iconURL: 'https://snail-ide.js.org/snailideapiext.png',
        collaborator: 'BA4X',
		insetIconURL: snailideIcon,
		customInsetColor: '#cc00ff',
        tags: ['snailide'],
        description: 'Fetch details of projects and users from Snailshare.',
        featured: true
    },
     {
        name: 'Prompts (Snail)',
        extensionId: 'https://snail-ide.js.org/Prompts.js',
        iconURL: 'https://snail-ide.js.org/Prompts.png',
        collaborator: 'LoganCreatez',
		insetIconURL: snailideIcon,
		customInsetColor: '#cc00ff',
        tags: ['snailide', 'ai'],
        description: 'Good prompts for PenguinGPT',
        featured: true
    },
	{
        name: 'ISS',
        extensionId: 'https://snail-ide.js.org/iss.js',
        iconURL: 'https://github.com/Snail-IDE/snail-ide.github.io/blob/develop/src/lib/libraries/extensions/snail-ide/iss.jpg?raw=true',
        insetIconURL: snailideIcon,
		customInsetColor: '#cc00ff',
        tags: ['snailide'],
        description: 'Get the latitude and longitude of the International Space Station',
        featured: true
    },
     {
        name: 'URL Information',
        extensionId: 'https://snail-ide.js.org/urlinfo.js',
        iconURL: 'https://github.com/Snail-IDE/snail-ide.github.io/blob/develop/src/lib/libraries/extensions/urlinfo/urlinfo.png?raw=true',
		insetIconURL: snailideIcon,
		customInsetColor: '#cc00ff',
        tags: ['snailide'],
        credits: 'redspacecat',
        description: 'Get information about the URL',
        featured: true
    },
    {
        name: 'Browser & OS Information',
        extensionId: 'https://snail-ide.js.org/browserandosinfo.js',
        iconURL: 'https://github.com/Snail-IDE/snail-ide.github.io/blob/develop/src/lib/libraries/extensions/browserandosinfo/browserandosinfo.png?raw=true',
	    insetIconURL: snailideIcon,
		customInsetColor: '#cc00ff',
        tags: ['snailide'],
        credits: 'redspacecat',
        description: 'Get information about the user\'s browser and operating system',
        featured: true
    },
      {
        name: 'Random Utils (Snail)',
        extensionId: 'https://snail-ide.js.org/random_utils.js',
        iconURL: 'https://snail-ide.js.org/random.png',
		insetIconURL: snailideIcon,
		customInsetColor: '#cc00ff',
        tags: ['snailide'],
        description: 'Random utilites that you may or may not use.',
        featured: true
    },
	{
        name: 'Time Utils',
        extensionId: 'https://snail-ide.js.org/Time_Utilities.js',
        iconURL: 'https://snail-ide.js.org/time.svg',
        collaborator: 'GingerNinjaStickdudeWorld',
        insetIconURL: snailideIcon,
		customInsetColor: '#cc00ff',
        tags: ['snailide'],
        description: 'Simple blocks to handle time.',
        featured: true
    },
	{
            name: 'Share',
            extensionId: 'shareExt',
            iconURL: shareImage,
            insetIconURL: snailideIcon,
		    customInsetColor: '#cc00ff',
            tags: ['snailide'],
            description: 'Share your projects with friends!',
            featured: true
        },
      {
        name: 'Save Data',
        extensionId: 'https://snail-ide.js.org/save.js',
        credits: 'Mr_rudy',
        iconURL: 'https://raw.githubusercontent.com/Snail-IDE/snail-ide.github.io/2d2190779715b9d4d14e6c62dbd487f0563dbba0/src/lib/libraries/extensions/snailsavedata/cool.svg',
		insetIconURL: snailideIcon,
		customInsetColor: '#cc00ff',
        tags: ['snailide'],
        description: 'Extremely easy way to save data.',
        featured: true
    },
    {
        name: 'Grayscale',
        extensionId: 'https://snail-ide.js.org/grayscale.js',
        credits: 'Mr_rudy',
        iconURL: 'https://snail-ide.js.org/grayscale.svg',
		insetIconURL: snailideIcon,
		customInsetColor: '#cc00ff',
        tags: ['penguinmod', 'snailide'],
        description: 'Toggle a dramatic grayscale effect on your project. ',
        featured: true
	},
    {
        name: 'Randomly Blocks',
        extensionId: 'https://snail-ide.js.org/randomlyBlocks.js',
        collaborator: 'mariocraft987',
        iconURL: randomlyBlocksIcon,
		customInsetColor: '#cc00ff',
        tags: ['othermods', 'snailide'],
		insetIconURL: snailideIcon,
        description: 'Utilitys to have your project feel like a website',
        featured: true
	},
    {
        name: 'Blockly2Math',
        extensionId: 'blockly2math',
        iconURL: blocklyIconURL,
		customInsetColor: '#cc00ff',
        collaborator: 'Google',
        tags: ['snailide'],
		insetIconURL: snailideIcon,
        description: "Blockly math blocks.",
        featured: true
	},
    {
        name: 'TypeScript',
        extensionId: 'typescratch',
        iconURL: typescriptIcon,
        tags: ['snailide', 'programminglanguage', 'othermods'],
		insetIconURL: snailideIcon,
		customInsetColor: '#cc00ff',
        description: "Similar to the JavaScript extension but for TypeScript",
        featured: true
	},
	{    // Acidmod
		name: 'AcidMod Test',
        extensionId: 'https://acidmod.js.org/extensions/AcidMod/test.js',
        credits: 'AcidMod',
        iconURL: 'https://acidmod.js.org/extensions/images/AcidMod/test.svg',
        tags: ['acidmod'],
		insetIconURL: acidmodIcon,
	    customInsetColor: '#42C769',
        description: 'Blocks used for testing stuff in AcidMod.',
        featured: true
    },
	    {
        name: 'Cooleans',
        extensionId: 'https://acidmod.js.org/extensions/AcidMod/cooleans.js',
        credits: 'AcidMod',
        iconURL: 'https://acidmod.js.org/extensions/images/AcidMod/cooleans.svg',
        tags: ['acidmod'],
		insetIconURL: acidmodIcon,
	    customInsetColor: '#42C769',
        description: 'Cooleans, the definitive way of if condition reporters.',
        featured: true
    },
	    {
        name: 'Super Variables',
        extensionId: 'https://acidmod.js.org/extensions/AcidMod/superVars.js',
        credits: 'AcidMod',
        iconURL: 'https://acidmod.js.org/extensions/images/AcidMod/superVars.svg',
        tags: ['acidmod'],
		insetIconURL: acidmodIcon,
	    customInsetColor: '#42C769',
        description: 'Super Variables, advanced variable creation and clearing on a separate temporary spectrum.',
        featured: true
    },
	{
        name: 'AcidMod Console',
        extensionId: 'https://acidmod.js.org/extensions/AcidMod/acidConsole.js',
        credits: 'AcidMod',
        iconURL: 'https://acidmod.js.org/extensions/images/AcidMod/acidConsole.svg',
        tags: ['acidmod'],
		insetIconURL: acidmodIcon,
	    customInsetColor: '#42C769',
        description: 'Interact with your developer console.',
        featured: true
	},		
	{    // ConiBlocks
        name: 'Cryptography',
        extensionId: 'https://extensions.turbowarp.org/cryptography.js',
        iconURL: require('../Extensionsandthumbnails/cryptography.png'),
        insetIconURL: unknownsmallicon,
        tags: ['cb'],
        description: "UUID's and encryption.",
        collaborator: 'ConiBlocks',
        featured: true
    },
    {
        name: 'Mathematics',
        extensionId: 'https://extensions.turbowarp.org/mathematics.js',
        iconURL: require('../Extensionsandthumbnails/mathematics.png'),
        insetIconURL: unknownsmallicon,
        tags: ['cb'],
        description: 'More advanced math.',
        collaborator: 'ConiBlocks',
        featured: true
    },
    {
        name: 'Randomizers',
        extensionId: 'https://extensions.turbowarp.org/randomizers.js',
        iconURL: require('../Extensionsandthumbnails/randomizers.png'),
        insetIconURL: unknownsmallicon,
        tags: ['cb'],
        description: 'Use seeds and weights.',
        collaborator: 'ConiBlocks',
        featured: true
	},
	{    // ziplox
        name: 'Music Plus',
        extensionId: 'https://ziplox.neocities.org/extensions/scripts/musicplus.js',
        iconURL: require('../Extensionsandthumbnails/musicplus.svg'),
        insetIconURL: ziploxIcon,
		customInsetColor: '#C9A78C',
        tags: ['ziplox'],
        description: 'Utilizes the Oscillator extension from SharkPool and the default Scratch 3 extension to create an expansion for the Music category.',
        collaborator: 'Ziplox',
        featured: true
    },
    {
        name: 'Block Dates',
        extensionId: 'https://ziplox.neocities.org/extensions/scripts/blockdates.js',
        iconURL: require('../Extensionsandthumbnails/blockdates.svg'),
        insetIconURL: ziploxIcon,
		customInsetColor: '#C9A78C',
        tags: ['ziplox'],
        description: "Welp, blocks have feelings now. Let's see if this becomes a disaster or not.",
        collaborator: 'Ziplox',
        featured: true
    },
    {
        name: 'Temporary Variables',
        extensionId: 'https://ziplox.neocities.org/extensions/scripts/tempvar.js',
        iconURL: require('../Extensionsandthumbnails/tempvar.svg'),
        insetIconURL: ziploxIcon,
		customInsetColor: '#C9A78C',
        tags: ['ziplox'],
        description: "Ziplox's take of temporary variables, forked from Turbowarp's edition.",
        collaborator: 'Ziplox',
        featured: true
    },
    {
        name: 'Nodes and Links',
        extensionId: 'https://ziplox.neocities.org/extensions/scripts/nodes.js',
        iconURL: require('../Extensionsandthumbnails/nodes.svg'),
        insetIconURL: ziploxIcon,
		customInsetColor: '#C9A78C',
        tags: ['ziplox'],
        description: 'A new Nodes extension that allows you to create road maps and grids!',
        collaborator: 'Ziplox',
        featured: true
    },
    {
        name: 'Ciphers',
        extensionId: 'https://ziplox.neocities.org/extensions/scripts/ciphers.js',
        iconURL: require('../Extensionsandthumbnails/ciphers.svg'),
        insetIconURL: ziploxIcon,
		customInsetColor: '#C9A78C',
        tags: ['ziplox'],
        description: 'Hide your text in the sneakiest ways directly within the Penguinmod editor!',
        collaborator: 'Ziplox',
        featured: true
},
{    // Cattymod
    name: 'Modals',
    extensionId: 'https://cattymod.app/extensions/modals.js',
    iconURL: modalsIcon,
    insetIconURL: cattymodInsetIcon,
	customInsetColor: '#4197FF',
    description: 'Create Scratch 3 style popup windows, embeds, and interactive prompts.',
    featured: true,
    tags: ['cattymod', 'ui'],
    credits: 'Noahscratch493'
},
{
    name: 'Python (cattymod)',
    extensionId: 'https://cattymod.app/extensions/python.js',
    iconURL: pythoncattymodIcon,
    insetIconURL: cattymodInsetIcon,
	customInsetColor: '#4197FF',
    description: 'Run Python code and integrate Python scripts directly into your projects.',
    featured: true,
    tags: ['cattymod', 'programminglanguage'],
    credits: 'Noahscratch493'
},
{
    name: 'JavaScript (cattymod)',
    extensionId: 'https://cattymod.app/extensions/javascript.js',
    iconURL: javascriptcattymodIcon,
    insetIconURL: cattymodInsetIcon,
	customInsetColor: '#4197FF',
    description: 'Run JavaScript commands and more inside of your project.',
    featured: true,
    tags: ['cattymod', 'programminglanguage'],
    credits: 'Noahscratch493'
},
{
    name: 'DangoAI',
    extensionId: 'https://cattymod.app/extensions/dangoai.js',
    iconURL: dangoaiIcon,
    insetIconURL: cattymodInsetIcon,
	customInsetColor: '#4197FF',
    description: 'Add AI Chatbots to your CattyMod Projects!',
    featured: true,
    tags: ['cattymod', 'ai'],
    credits: 'Noahscratch493'
},
{
    name: 'Speech to Text',
    extensionId: 'https://cattymod.app/extensions/stt.js',
    iconURL: sttIcon,
    insetIconURL: cattymodInsetIcon,
	customInsetColor: '#4197FF',
    description: 'Speak to your projects!',
    featured: true,
    tags: ['cattymod', 'microphone'],
    credits: 'Noahscratch493'
},
{
    name: 'Audio Recorder',
    extensionId: 'https://cattymod.app/extensions/dangoaudio.js',
    iconURL: dangoaudioIcon,
    insetIconURL: cattymodInsetIcon,
	customInsetColor: '#4197FF',
    description: 'Record your voice in CattyMod!',
    featured: true,
    tags: ['cattymod', 'microphone'],
    credits: 'Noahscratch493'
},
{
    name: "I'm not a robot",
    extensionId: 'https://cattymod.app/extensions/captcha.js',
    iconURL: captchacattymodIcon,
    insetIconURL: cattymodInsetIcon,
	customInsetColor: '#4197FF',
    description: 'Use Captcha tests in CattyMod, powered by hCaptcha!',
    featured: true,
    tags: ['cattymod', 'puzzles'],
    credits: 'Noahscratch493'
},
{        //Applele mod
        name: 'Applele Blocks',
        extensionId: 'https://dimixixixiixix.github.io/Applele-extensions-idk-/Extensions/Applele',
        iconURL: 'https://dimixixixiixix.github.io/Applele-extensions-idk-/banners/applele.png',
        description: 'Simple Applele Blocks.',
        customInsetColor: '#000000',
        insetIconURL: 'unknownsmallicon',
        featured: true,
        tags: ['applele'],
        extDeveloper: 'Dimix'
    },
    {
        name: 'Golden Applele Economy!',
        extensionId: 'https://dimixixixiixix.github.io/Applele-extensions-idk-/Extensions/golden-applele',
        iconURL: 'https://dimixixixiixix.github.io/Applele-extensions-idk-/banners/economy.png',
        description: 'Economy extension, based on the discord bot unbelievaboat.',
        customInsetColor: '#000000',
        insetIconURL: 'unknownsmallicon',
        featured: true,
        tags: ['applele', 'economy'],
        extDeveloper: 'Dimix'
    },
    {
        name: 'Green-Applele Shops',
        extensionId: 'https://dimixixixiixix.github.io/Applele-extensions-idk-/Extensions/green-applele',
        iconURL: 'https://dimixixixiixix.github.io/Applele-extensions-idk-/banners/green-applele.png',
        description: 'A better version of the Golden-Applele Extension, make shops',
        customInsetColor: '#000000',
        insetIconURL: 'unknownsmallicon',
        featured: true,
        tags: ['applele', 'shops'],
        extDeveloper: 'Dimix'
    },
    {
        name: 'Applele Soccer Predictions!',
        extensionId: 'https://dimixixixiixix.github.io/Applele-extensions-idk-/Extensions/applele-predict',
        iconURL: 'https://dimixixixiixix.github.io/Applele-extensions-idk-/banners/applele-predictions.png',
        description: 'Makes predictions for the world cup (you can add your own teams too! but by defualt the only teams with ratings by default are the teams that were in the world cup)',
        customInsetColor: '#000000',
        insetIconURL: 'unknownsmallicon',
        featured: true,
        tags: ['applele', 'soccer', 'predictions'],
        extDeveloper: 'Dimix'
    },
    {
        name: 'Applele Gemini',
        extensionId: 'https://dimixixixiixix.github.io/Applele-extensions-idk-/Extensions/Gemini',
        iconURL: 'https://dimixixixiixix.github.io/Applele-extensions-idk-/banners/Gemini.png',
        description: 'Talk with AI using blocks!',
        customInsetColor: '#000000',
        insetIconURL: 'unknownsmallicon',
        featured: true,
        tags: ['applele', 'ai', 'gemini'],
        extDeveloper: 'Dimix'
    },
    {
        name: 'Applele Translations',
        extensionId: 'https://dimixixixiixix.github.io/Applele-extensions-idk-/Extensions/tra',
        iconURL: 'https://dimixixixiixix.github.io/Applele-extensions-idk-/banners/tra.png',
        description: 'Useful extension for translations or making your own language',
        customInsetColor: '#000000',
        insetIconURL: 'unknownsmallicon',
        featured: true,
        tags: ['applele', 'translations', 'language'],
        extDeveloper: 'Dimix'
    },
    {
        name: 'MEGA Operators!',
        extensionId: 'https://dimixixixiixix.github.io/Applele-extensions-idk-/Extensions/megaop',
        iconURL: 'https://dimixixixiixix.github.io/Applele-extensions-idk-/banners/megaop.png',
        description: 'Extra math & strings operators for PenguinMod (and PotentiaMod)',
        customInsetColor: '#000000',
        insetIconURL: 'unknownsmallicon',
        featured: true,
        tags: ['applele', 'operators', 'math', 'strings'],
        extDeveloper: 'Dimix'
    },
	{    // nitro bolt
		name: 'Vectors',
        extensionId: 'https://extensions.nitrobolt.org/ddededodediamante/Vectors.js',
        credits: 'ddededodediamante',
        iconURL: 'https://extensions.nitrobolt.org/images/ddededodediamante/Vectors.svg',
        tags: ['nitrobolt'],
		insetIconURL: nitroboltIcon,
	    customInsetColor: '#FF5726',
        description: 'Manipulate vectors with common math operations.',
        featured: true
    },
    {
        name: 'NitroBolt Comments',
        extensionId: 'https://extensions.nitrobolt.org/Comments.js',
        iconURL: 'https://extensions.nitrobolt.org/images/Comments.svg',
        tags: ['nitrobolt'],
		insetIconURL: nitroboltIcon,
	    customInsetColor: '#FF5726',
        description: 'Organize and label your code.',
        featured: true
    },
    {
        name: 'Rich Presence',
        extensionId: 'https://extensions.nitrobolt.org/CubesterYT/RichPresence.js',
		credits: 'CubesterYT',
        iconURL: 'https://extensions.nitrobolt.org/images/unknown.svg',
        tags: ['nitrobolt'],
		insetIconURL: nitroboltIcon,
	    customInsetColor: '#FF5726',
        description: 'Adds rich presence support to your project.',
        featured: true
    },
    {
        name: 'Libxmp',
        extensionId: 'https://extensions.nitrobolt.org/NishiOwO/libxmp.js',
		credits: 'NishiOwO',
        iconURL: 'https://extensions.nitrobolt.org/images/NishiOwO/libxmp.svg',
        tags: ['nitrobolt'],
		insetIconURL: nitroboltIcon,
	    customInsetColor: '#FF5726',
        description: 'Play tracker modules using Libxmp.',
        featured: true
    },
    {
        name: 'ODE',
        extensionId: 'https://extensions.nitrobolt.org/NishiOwO/ode.js',
		credits: 'NishiOwO',
        iconURL: 'https://extensions.nitrobolt.org/images/NishiOwO/ode.svg',
        tags: ['nitrobolt'],
		insetIconURL: nitroboltIcon,
	    customInsetColor: '#FF5726',
        description: '3D physics using ODE.',
        featured: true
	},
	{    // dash blocks
		name: 'Playgama Bridge SDK',
        description: 'Blocks that initialize and interact with the Playgama Bridge SDK. Official.',
        extensionId: 'https://github.com/playgama/bridge-scratch/releases/latest/download/PlaygamaBridge.js',
		iconURL: defaultExtensionIcon,
        credits: 'Playgama, sergei-playgama and DBDev-IT',
		insetIconURL: dashblocksIcon,
        tags: ['dash'],
		customInsetColor: '#F98947',
		featured: true
    },
    {
        name: 'YaGames SDK',
        description: 'Blocks that initialize and interact with the Yandex Games SDK. Unofficial.',
        extensionId: 'https://dashblocks.org/extensions/static/extensions/timaaos/YaGames.js',
        iconURL: 'https://dashblocks.org/extensions/static/images/timaaos/YaGames.svg',
        credits: 'timaaos, scratch_craft_2, DBDev-IT, and Den4ik-12',
		insetIconURL: dashblocksIcon,
        tags: ['dash'],
		customInsetColor: '#F98947',
		featured: true
    },
    {
        name: 'Telegram Bot API',
        description: 'Blocks that interact with the Telegram API for bots. Unofficial.',
        extensionId: 'https://dashblocks.org/extensions/static/extensions/damir2809/TelegramBotAPI.js',
        iconURL: 'https://dashblocks.org/extensions/static/images/damir2809/TelegramBotAPI.svg',
        credits: 'DBDev-IT, scratch_craft_2, ttt999, By-ROlil-CO, AnonimKing24, and Den4ik-12',
        internetConnectionRequired: true,
		insetIconURL: dashblocksIcon,
        tags: ['dash'],
		customInsetColor: '#F98947',
		featured: true
    },
    {
        name: 'Discord Webhook API',
        description: 'Blocks that interact with the Discord Webhook API. Unofficial.',
        extensionId: 'https://dashblocks.org/extensions/static/extensions/damir2809/DiscordWebhookAPI.js',
		iconURL: defaultExtensionIcon,
        credits: 'DBDev-IT',
        internetConnectionRequired: true,
		insetIconURL: dashblocksIcon,
        tags: ['dash'],
		customInsetColor: '#F98947',
		featured: true
    },
    {
        name: 'Pathfinding',
        description: 'Find paths from one position to another, avoiding obstacles.',
        extensionId: 'https://dashblocks.org/extensions/static/extensions/Den4ik-12/Pathfinding.js',
        iconURL: 'https://dashblocks.org/extensions/static/images/Den4ik-12/Pathfinding.svg',
        credits: 'Den4ik-12',
		insetIconURL: dashblocksIcon,
        tags: ['dash'],
		customInsetColor: '#F98947',
		featured: true
    },
    {
        name: 'Wheel Scroll',
        description: 'Blocks for detecting mouse wheel scrolling.',
        extensionId: 'https://dashblocks.org/extensions/static/extensions/Den4ik-12/WheelScroll.js',
        iconURL: 'https://dashblocks.org/extensions/static/images/Den4ik-12/WheelScroll.svg',
        credits: 'Den4ik-12',
		insetIconURL: dashblocksIcon,
        tags: ['dash'],
		customInsetColor: '#F98947',
		featured: true
    },
    {
        name: 'Maps',
        description: 'Blocks for working with Map, which is more powerful than Object.',
        extensionId: 'https://dashblocks.org/extensions/static/extensions/Den4ik-12/Maps.js',
        iconURL: 'https://dashblocks.org/extensions/static/images/Den4ik-12/Maps.svg',
        credits: 'Den4ik-12',
		insetIconURL: dashblocksIcon,
        tags: ['dash'],
		customInsetColor: '#F98947',
		featured: true
    },
    {
        name: 'Dash Targets',
        description: 'Easily manage your sprites, clones, and their properties.',
        extensionId: 'https://dashblocks.org/extensions/static/extensions/Den4ik-12/Targets.js',
        iconURL: 'https://dashblocks.org/extensions/static/images/Den4ik-12/Targets.svg',
        credits: 'Den4ik-12',
		insetIconURL: dashblocksIcon,
        tags: ['dash'],
		customInsetColor: '#F98947',
		featured: true
    },
    {
        name: 'Modals',
        description: 'Control classic modal windows in browsers!',
        extensionId: 'https://dashblocks.org/extensions/static/extensions/scratch_craft_2/Modals.js',
        iconURL: 'https://dashblocks.org/extensions/static/images/scratch_craft_2/Modals.png',
        credits: 'scratch_craft_2',
		insetIconURL: dashblocksIcon,
        tags: ['dash'],
		customInsetColor: '#F98947',
		featured: true
    },
    {
        name: 'MediaRecorder',
        description: 'Record your projects directly in Dash!',
        extensionId: 'https://dashblocks.org/extensions/static/extensions/scratch_craft_2/MediaRecorder.js',
		iconURL: defaultExtensionIcon,
        credits: 'scratch_craft_2',
		insetIconURL: dashblocksIcon,
        tags: ['dash'],
		customInsetColor: '#F98947',
		featured: true
    },
    {
        name: 'Arduino ULTIMATE',
        description: 'Allows you to control Arduino directly from the browser. Supports digital/analog I/O, PWM, Servo, I2C, basic sensors and devices.',
		iconURL: 'https://ozrobotics.com/wp-content/uploads/2022/07/Adeept-04-12.jpg',
        extensionId: 'https://dashblocks.org/extensions/static/extensions/scratch_craft_2/ArduinoULTIMATE.js',
        insetIconURL: dashblocksIcon,
        credits: 'scratch_craft_2',
        tags: ['dash', 'hardware', 'iot'],
		customInsetColor: '#F98947',
		bluetoothRequired: true,
        featured: true
    },
    {
        name: 'Notification',
        description: 'Send notifications with icons.',
        extensionId: 'https://dashblocks.org/extensions/static/extensions/shilenin/Notification.js',
        iconURL: 'https://dashblocks.org/extensions/static/images/shilenin/Notification.svg',
        credits: 'shilenin',
		insetIconURL: dashblocksIcon,
        tags: ['dash'],
		customInsetColor: '#F98947',
		featured: true
    },
    {
        name: 'Code Cleaner',
        description: 'Clean and optimize your code!',
        extensionId: 'https://dashblocks.org/extensions/static/extensions/shilenin/CodeCleaner.js',
        iconURL: 'https://raw.githubusercontent.com/Mirazstudio-offical/Dash_code_cleaner_extension/refs/heads/main/logo.svg',
        credits: 'shilenin',
		insetIconURL: dashblocksIcon,
        tags: ['dash'],
		customInsetColor: '#F98947',
		featured: true
    },
    {
        name: 'JavaScript Runner',
        description: 'Run the JavaScript code!',
        extensionId: 'https://dashblocks.org/extensions/static/extensions/shaman2016/JavaScriptRunner.js',
        iconURL: 'https://dashblocks.org/extensions/static/images/shaman2016/JavaScriptRunner.svg',
        credits: 'polzovatel_8787 and DBDev-IT',
		insetIconURL: dashblocksIcon,
        tags: ['dash'],
		customInsetColor: '#F98947',
		featured: true
    },
    {
        name: 'Auto Save',
        description: 'Several features for games',
        extensionId: 'https://dashblocks.org/extensions/static/extensions/QBacks/AutoSave.js',
        iconURL: 'https://dashblocks.org/extensions/static/images/QBacks/AutoSave.svg',
        credits: 'QBacks',
		insetIconURL: dashblocksIcon,
        tags: ['dash'],
		customInsetColor: '#F98947',
		featured: true
	},
	{    // mistwarp
		name: 'Async Skins',
        extensionId: 'https://extensions.mistium.com/featured/Async%20Skins.js',
        credits: 'Mistium',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/Async%20Skins.png',
        tags: ['mistwarp'],
        insetIconURL: mistwarpIcon,
        customInsetColor: '#D399E5',
        description: 'Have your sprites render as other images or costumes.',
        featured: true
    },
{
        name: 'MistWarp Canvas',
        extensionId: 'https://extensions.mistium.com/featured/Canvas.js',
        credits: 'Mistium',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/Canvas.png',
        tags: ['mistwarp'],
        insetIconURL: mistwarpIcon,
        customInsetColor: '#D399E5',
        description: 'Create and manipulate canvases with this extension.',
        featured: true
    },
    {
        name: 'Discord Bot',
        extensionId: 'https://extensions.mistium.com/featured/DiscordBot.js',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/DiscordBot.png',
        tags: ['mistwarp'],
        description: 'Makes Discord bots.',
		insetIconURL: mistwarpIcon,
		customInsetColor: '#D399E5',
        credits: 'Mistium',
        featured: true
    },
    {
        name: 'EvalPlus',
        extensionId: 'https://extensions.mistium.com/featured/EvalPlus.js',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/EvalPlus.png',
        tags: ['mistwarp'],
        description: 'Evaluate JS better (plus some dom stuff).',
		insetIconURL: mistwarpIcon,
		customInsetColor: '#D399E5',
        credits: 'Mistium',
        featured: true
    },
    {
        name: 'Github (Mist)',
        extensionId: 'https://extensions.mistium.com/featured/Github.js',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/Github.png',
        tags: ['mistwarp'],
        description: 'Access GitHub from Scratch.',
		insetIconURL: mistwarpIcon,
		customInsetColor: '#D399E5',
        credits: 'Mistium',
        featured: true
    },
    {
        name: 'HTMLInputs',
        extensionId: 'https://extensions.mistium.com/featured/HTMLInputs.js',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/HTMLInputs.png',
        tags: ['mistwarp'],
        description: 'Manage html inut elements on the stage.',
		insetIconURL: mistwarpIcon,
		customInsetColor: '#D399E5',
        credits: 'Mistium',
        featured: true
    },
{
        name: 'Iframe+',
        extensionId: 'https://extensions.mistium.com/featured/Iframe+.js',
        credits: 'Mistium',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/Iframe+.png',
        tags: ['mistwarp'],
       insetIconURL: mistwarpIcon,
       customInsetColor: '#D399E5',
        description: 'Have many iframes at once.',
        internetConnectionRequired: true,
        featured: true
    },
{
        name: 'IndexedDB',
        extensionId: 'https://extensions.mistium.com/featured/IndexedDB.js',
        credits: 'Mistium',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/IndexedDB.png',
        tags: ['mistwarp'],
       insetIconURL: mistwarpIcon,
       customInsetColor: '#D399E5',
        description: 'Access and write to IndexedDB.',
        internetConnectionRequired: true,
        featured: true
    },
{
        name: 'KeyHistory',
        extensionId: 'https://extensions.mistium.com/featured/KeyHistory.js',
        credits: 'Mistium',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/KeyHistory.png',
        tags: ['mistwarp'],
       insetIconURL: mistwarpIcon,
       customInsetColor: '#D399E5',
        description: 'Manage previous keys simply',
        featured: true
    },
	    {
        name: 'MediaUtils',
        extensionId: 'https://extensions.mistium.com/featured/MediaUtils.js',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/MediaUtils.png',
        tags: ['mistwarp'],
        description: 'Just some uilities for media devices.',
		insetIconURL: mistwarpIcon,
		customInsetColor: '#D399E5',
        credits: 'Mistium',
        featured: true
    },
	    {
        name: 'Mist\'s Utils',
        extensionId: 'https://extensions.mistium.com/featured/Mist\'s%20Utils.js',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/Mist\'s%20Utils.png',
        tags: ['mistwarp'],
        description: 'A bunch of compiled stuff',
		insetIconURL: mistwarpIcon,
		customInsetColor: '#D399E5',
        credits: 'Mistium',
        featured: true
    },
	    {
        name: 'MistFetch',
        extensionId: 'https://extensions.mistium.com/featured/MistFetch.js',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/MistFetch.png',
        tags: ['mistwarp'],
        description: 'Fetch extension for http and stuff.',
		insetIconURL: mistwarpIcon,
		customInsetColor: '#D399E5',
        credits: 'Mistium',
        featured: true
    },
{
        name: 'OASM',
        extensionId: 'https://extensions.mistium.com/featured/OASM.js',
        credits: 'Mistium',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/OASM.png',
        tags: ['mistwarp'],
		insetIconURL: mistwarpIcon,
		customInsetColor: '#D399E5',
        description: 'Run the full oasm interpreter except very fast.',
        internetConnectionRequired: true,
        featured: true
    },
	    {
        name: 'Persistent File System',
        extensionId: 'https://extensions.mistium.com/featured/Persistent%20File%20System.js',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/Persistent%20File%20System.png',
        tags: ['mistwarp'],
        description: 'Persistent file system using IndexedDB.',
		insetIconURL: mistwarpIcon,
		customInsetColor: '#D399E5',
        credits: 'Mistium',
        featured: true
    },
{
        name: 'Python',
        extensionId: 'https://extensions.mistium.com/featured/Python.js',
        credits: 'Mistium',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/Python.png',
        tags: ['mistwarp'],
		insetIconURL: mistwarpIcon,
		customInsetColor: '#D399E5',
        description: 'Run python with piodide.',
        internetConnectionRequired: false,
        featured: true
    },
	    {
        name: 'RDF',
        extensionId: 'https://extensions.mistium.com/featured/RDF.js',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/RDF.png',
        tags: ['mistwarp'],
        description: 'Type restricted data formatting',
		insetIconURL: mistwarpIcon,
		customInsetColor: '#D399E5',
        credits: 'Mistium',
        featured: true
    },
 {
        name: 'Rotur',
        extensionId: 'https://extensions.mistium.com/featured/Rotur.js',
        credits: 'Mistium',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/Rotur.png',
        tags: ['mistwarp'],
		insetIconURL: mistwarpIcon,
		customInsetColor: '#D399E5',
        description: 'Utilise Rotur in your projects.',
        internetConnectionRequired: true,
        featured: true
    },
    {
        name: 'RoturVoice',
        extensionId: 'https://extensions.mistium.com/featured/roturVoice.js',
        credits: 'Mistium',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/roturVoice.png',
        tags: ['mistwarp'],
		insetIconURL: mistwarpIcon,
		customInsetColor: '#D399E5',
        description: 'Voice and video calling for GaiaMod and other Scratch mods.',
        internetConnectionRequired: true,
        featured: true
    },
 {
        name: 'Shaders',
        extensionId: 'https://extensions.mistium.com/featured/Shaders.js',
        credits: 'Mistium',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/Shaders.png',
        tags: ['mistwarp'],
        insetIconURL: mistwarpIcon,
        customInsetColor: '#D399E5',
        description: 'Run GLSL shaders on your sprites.',
        internetConnectionRequired: false,
        featured: true
    },
	    {
        name: 'MistWarp Tables',
        extensionId: 'https://extensions.mistium.com/featured/Tables.js',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/Tables.png',
        tags: ['mistwarp'],
        description: 'basically just compiled 2d arrays',
		insetIconURL: mistwarpIcon,
		customInsetColor: '#D399E5',
        credits: 'Mistium',
        featured: true
    },
{
        name: 'Virtual File System',
        extensionId: 'https://extensions.mistium.com/featured/Virtual%20File%20System.js',
        credits: 'Mistium',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/Virtual%20File%20System.png',
        tags: ['mistwarp'],
        insetIconURL: mistwarpIcon,
        customInsetColor: '#D399E5',
        description: 'in memory file system as an ext goes pretty crazy.',
        internetConnectionRequired: true,
        featured: true
    },
{
        name: 'WebsocketPlus',
        extensionId: 'https://extensions.mistium.com/featured/WebsocketPlus.js',
        credits: 'Mistium',
        iconURL: 'https://raw.githubusercontent.com/Mistium/extensions.mistium/main/images/WebsocketPlus.png',
        tags: ['mistwarp'],
        insetIconURL: mistwarpIcon,
        customInsetColor: '#D399E5',
        description: 'Connect and manage multiple websocket connections.',
        internetConnectionRequired: true,
        featured: true
    },
	{  // AstraEditor 
	  extensionId: 'https://editors.astras.top/extensions/cyberexplorertools.js',
      name: 'Cyberexplorer\'s Toolbox Mini',
      description: 'A toolbox mini.',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/cyberexplorertools.png',
      credits: 'Cyberexplorer',
      featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/prohibitedWordsExtension.js',
      name: 'XJY\'s blocked words',
      description: 'Makes it easier for you to manage blocked words, suitable for chat features',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/prohibitedWordsExtension.png',
      credits: '小金鱼',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/cyberexplorerfilereader.js',
      name: 'Cyberexplorer\'s File Reader',
      description: 'Open files and folders, and return contents in specified formats.',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/cyberexplorerfilereader.png',
      credits: 'Cyberexplorer',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/cyberexplorerterminal.js',
      name: 'Cyberexplorer\'s Terminal',
      description: 'Better than the terminal addon!',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/cyberexplorerterminal.png',
      credits: 'Cyberexplorer',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/hashhelper.js',
      name: '哈希助手',
      description: '提供一些哈希函数，包括SHA-1、SHA-256、CRC32和HMAC-SHA256，用于数据完整性的验证。',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/hashhelper.png',
      credits: 'fhy-action',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/WinUI3.js',
      name: '类WinUI3弹窗',
      description: '弹窗！更好用的弹窗！',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/WinUI3.png',
      credits: 'E.R.T.J',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/textprocessing.js',
      name: 'TextProcessing',
      description: 'Provides a rich set of text processing blocks for advanced text manipulation scenarios: case conversion, search & replace, regex, split/join, statistics, text cleaning, and more.',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/textprocessing.png',
      credits: 'fhy-action',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/ImageProcessor.js',
      name: 'image processor',
      description: 'A simple image processing',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/ImageProcessor.png',
      credits: 'CramYing',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/textcheck.js',
      name: 'Text Check',
      description: 'This is a text checking extension that provides blocks to check if an input is a valid character/number and whether it contains specified special characters.',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/textcheck.png',
      credits: 'GALAXY__a',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/EsayWindows10Windows11Animations.js',
      name: 'Imitating Windows10&11 window pop-up animations',
      description: 'Let your Scratch OS project have window pop-up animations similar to Windows 10 & 11.',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/EsayWindows10Windows11Animations.png',
      credits: '蓝莓是颗果',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/SheepToolkit.js',
      name: 'SheepToolkit',
      description: 'Some strange blocks.',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/SheepToolkit.png',
      credits: '小小羊',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/ningqiRepetitiveblock.js',
      name: 'ningqi-Repetitive block',
      description: 'Let you simplify some repetitive building blocks',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/ningqiRepetitiveblock.png',
      credits: 'ningqi',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/ningqiVariableTool.js',
      name: 'ningqiVariableTool',
      description: 'Allows you to create new variables within the extension, list',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/ningqiVariableTool.png',
      credits: 'ningqi',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/ningqiSensings.js',
      name: 'ningqiSensings',
      description: 'Check for some things that may not be part of the scratchwork',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/ningqiSensings.png',
      credits: 'ningqi',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/ningqiCollect.js',
      name: 'ningqi Collection1.5',
      description: 'Collected a bunch of useful and fun things!',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/ningqiCollect.png',
      credits: 'ningqi',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/ningqiMultiSourceExtensions.js',
      name: 'Multi-Source Extensions List',
      description: 'Fetches extension lists from AstraEditor or ningqiCollectCollection repositories, and allows loading extensions from arbitrary URLs.',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/ningqiMultiSourceExtensions.png',
      credits: 'ningqi',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/windowstoast.js',
      name: 'Windows toast',
      description: 'Send Windows Toast notifications with icon, sound and duration settings',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/windowstoast.png',
      credits: 'DVD',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/browserDetector.js',
      name: 'Browser Check',
      description: 'Detects the browser type running the project, supports multiple browser identification',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/browserDetector.png',
      credits: 'DVD',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/betterIframe.js',
      name: 'Better Iframe',
      description: 'Better Iframe framework, containing more features!',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/betterIframe.png',
      credits: 'fhy-action',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/NTcolor.js',
      name: 'NTcolor',
      description: 'URL-Only High-Performance Color Analyzer',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/NTcolor.png',
      credits: 'NTUN',
	  featured: true
    },
    {
      extensionId: 'https://editors.astras.top/extensions/lmslogic.js',
      name: 'Logic Operations',
      description: 'Provides various logic gates, boolean operations, and bitwise operations.',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/lmslogic.png',
      credits: 'fhy-action',
	  featured: true
    },
	    {
      extensionId: 'https://editors.astras.top/extensions/NTeaseMusic.js',
      name: 'NTeaseMusic',
      description: 'Quickly and easily access NetEase Cloud Music for some analysis.',
      tags: ['astraeditor'],
	  insetIconURL: astraeditorIcon,
	  customInsetColor: '#0099FF',
      iconURL: 'https://editors.astras.top/extensions/images/NTeaseMusic.png',
      credits: 'NTawa',
	  featured: true
	},
    {    // Openwarp
        name: 'Cloud Variables+',
        extensionId: 'https://rw-extensions.pages.dev/yesshape/cloudvariablesplus.js',
        iconURL: 'https://rw-extensions.pages.dev/yesshape/images/cloudvariablesplus.svg',
        description: 'Additional cloud variable blocks enable advanced functions such as creating, modifying, and deleting cloud variables, connecting to different cloud variable servers, and changing project IDs.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['ow'],
        extDeveloper: 'Yesshape'
    },
    {
        name: 'Mouse+',
        extensionId: 'https://rw-extensions.pages.dev/yesshape/mouseplus.js',
        iconURL: 'https://rw-extensions.pages.dev/yesshape/images/mouseplus.svg',
        description: 'Control the mouse position, customize the cursor style, display a virtual pointer, and support pointer locking.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['ow'],
        extDeveloper: 'Yesshape'
    },
    {
        name: 'Select Box',
        extensionId: 'https://rw-extensions.pages.dev/yesshape/selectbox.js',
        iconURL: 'https://rw-extensions.pages.dev/yesshape/images/selectbox.svg',
        description: 'Added checkbox functionality.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['ow'],
        extDeveloper: 'Yesshape'
    },
    {
        name: 'Input Box',
        extensionId: 'https://rw-extensions.pages.dev/yesshape/inputbox.js',
        iconURL: 'https://rw-extensions.pages.dev/yesshape/images/inputbox.svg',
        description: 'Added input field functionality.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['ow'],
        extDeveloper: 'Yesshape'
    },
    {
        name: 'Advanced Keys',
        extensionId: 'https://rw-extensions.pages.dev/yesshape/advancedkeys.js',
        iconURL: 'https://rw-extensions.pages.dev/yesshape/images/advancedkeys.svg',
        description: 'Advanced features such as extended key detection and key combination detection.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['ow'],
        extDeveloper: 'Yesshape'
    },
    {
        name: 'Text to HTML',
        extensionId: 'https://rw-extensions.pages.dev/yesshape/texttohtml.js',
        iconURL: 'https://rw-extensions.pages.dev/yesshape/images/unknown.svg',
        description: 'It can convert some basic HTML formatting.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['ow'],
        extDeveloper: 'Comtbwp'
    },
    {
        name: 'MMO',
        extensionId: 'https://rw-extensions.pages.dev/yesshape/MMOGameOnlineV9.js',
        iconURL: 'https://rw-extensions.pages.dev/yesshape/images/MMOGameOnlineV9.svg',
        description: 'Massively Multiplayer Online.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['ow'],
        extDeveloper: 'Hugh'
    },
    {
        name: 'Image Size',
        extensionId: 'https://rw-extensions.pages.dev/yesshape/imagesize.js',
        iconURL: 'https://rw-extensions.pages.dev/yesshape/images/imagesize.svg',
        description: 'Get the height and width of the image.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['ow'],
        extDeveloper: 'Yesshape'
    },
    {
        name: 'javascript (openwarp)',
        extensionId: 'https://rw-extensions.pages.dev/yesshape/javascript.js',
        iconURL: 'https://rw-extensions.pages.dev/yesshape/images/unknown.svg',
        description: '使用javascript代码',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['ow'],
        extDeveloper: 'Yesshape'
	},
    {    // CapivaraMod 
        name: 'Matrix (capivara)',
        extensionId: 'https://capivaramod.github.io/extensions/capivaramod/matrix',
        iconURL: 'https://capivaramod.github.io/extensions/images/capivaramod/matrix.png',
        description: 'A Matrix-style text effect for Scratch.',
        insetIconURL: capivaramodinsetIcon,
        customInsetColor: '#638528',
        featured: true,
        tags: ['capivara'],
        extDeveloper: 'CapivaraMod'
    },
    {
        name: 'Minecraft skin',
        extensionId: 'https://capivaramod.github.io/extensions/capivaramod/minecraftskin',
        iconURL: 'https://capivaramod.github.io/extensions/images/capivaramod/minecraftskin.png',
        description: 'An easier way to get Minecraft skins.',
        insetIconURL: capivaramodinsetIcon,
        customInsetColor: '#638528',
        featured: true,
        tags: ['capivara'],
        extDeveloper: 'CapivaraMod'
    },
    {
        name: 'Number Abbreviator',
        extensionId: 'https://capivaramod.github.io/extensions/capivaramod/abreviadornumerico',
        iconURL: 'https://capivaramod.github.io/extensions/images/capivaramod/abreviadornumerico.png',
        description: 'Adds a reporter block that converts large numbers into an abbreviated format (e.g., 10928 -> 10.9k)',
        insetIconURL: capivaramodinsetIcon,
        customInsetColor: '#638528',
        featured: true,
        tags: ['capivara'],
        extDeveloper: 'CapivaraMod'
    },
    {
        name: 'Colors (capivara)',
        extensionId: 'https://capivaramod.github.io/extensions/capivaramod/colors',
        iconURL: 'https://capivaramod.github.io/extensions/images/capivaramod/colors.png',
        description: 'adds color manipulation blocks.',
        insetIconURL: capivaramodinsetIcon,
        customInsetColor: '#638528',
        featured: true,
        tags: ['capivara'],
        extDeveloper: 'CapivaraMod'
    },
    {
        name: 'Vector (capivara)',
        extensionId: 'https://capivaramod.github.io/extensions/capivaramod/vector',
        iconURL: 'https://capivaramod.github.io/extensions/images/capivaramod/vector.png',
        description: 'adds vector blocks.',
        insetIconURL: capivaramodinsetIcon,
        customInsetColor: '#638528',
        featured: true,
        tags: ['capivara'],
        extDeveloper: 'CapivaraMod'
    },
    {
        name: 'Extra Motion',
        extensionId: 'https://capivaramod.github.io/extensions/capivaramod/movimentacaoextra',
        iconURL: 'https://capivaramod.github.io/extensions/images/capivaramod/movimentacaoextra.png',
        description: 'adds extra movement blocks.',
        insetIconURL: capivaramodinsetIcon,
        customInsetColor: '#638528',
        featured: true,
        tags: ['capivara'],
        extDeveloper: 'CapivaraMod'
    },
    {
        name: 'Polygons',
        extensionId: 'https://capivaramod.github.io/extensions/capivaramod/poligonos',
        iconURL: 'https://capivaramod.github.io/extensions/images/capivaramod/poligonos.png',
        description: 'adds new polygon blocks designed to calculate area and perimeter.',
        insetIconURL: capivaramodinsetIcon,
        customInsetColor: '#638528',
        featured: true,
        tags: ['capivara'],
        extDeveloper: 'CapivaraMod'
    },
    {
        name: 'Capivara Mod Time',
        extensionId: 'https://capivaramod.github.io/extensions/capivaramod/tempo',
        iconURL: 'https://capivaramod.github.io/extensions/images/capivaramod/tempo.png',
        description: 'adds new blocks for calculating time and viewing the time.',
        insetIconURL: capivaramodinsetIcon,
        customInsetColor: '#638528',
        featured: true,
        tags: ['capivara'],
        extDeveloper: 'CapivaraMod'
    },
    {
        name: 'Star Wars API (unofficial)',
        extensionId: 'https://capivaramod.github.io/extensions/capivaramod/starwarsapi',
        iconURL: 'https://capivaramod.github.io/extensions/images/capivaramod/starwarsapi.png',
        description: 'offers integration with the Star Wars API (https://swapi.dev/) to fetch information about characters and planets.',
        insetIconURL: capivaramodinsetIcon,
        customInsetColor: '#638528',
        featured: true,
        tags: ['capivara'],
        extDeveloper: 'CapivaraMod'
    },
    {
        name: 'Screenshot (capivara)',
        extensionId: 'https://capivaramod.github.io/extensions/capivaramod/capturadetela',
        iconURL: 'https://capivaramod.github.io/extensions/images/capivaramod/capturadetela.png',
        description: 'adds new blocks to take screenshots of the stage.',
        insetIconURL: capivaramodinsetIcon,
        customInsetColor: '#638528',
        featured: true,
        tags: ['capivara'],
        extDeveloper: 'CapivaraMod'
    },
    {
        name: 'Browser (capivara)',
        extensionId: 'https://capivaramod.github.io/extensions/capivaramod/navegador',
        iconURL: 'https://capivaramod.github.io/extensions/images/capivaramod/navegador.png',
        description: 'Adds blocks for interacting with the browser.',
        insetIconURL: capivaramodinsetIcon,
        customInsetColor: '#638528',
        featured: true,
        tags: ['capivara'],
        extDeveloper: 'CapivaraMod'
    },
    {
        name: 'Extra Appearance',
        extensionId: 'https://capivaramod.github.io/extensions/capivaramod/aparenciaextra',
        iconURL: 'https://capivaramod.github.io/extensions/images/capivaramod/aparenciaextra.png',
        description: 'adds new appearance blocks.',
        insetIconURL: capivaramodinsetIcon,
        customInsetColor: '#638528',
        featured: true,
        tags: ['capivara'],
        extDeveloper: 'CapivaraMod'
    },
    {
        name: 'Morse Code Translator (modified version)',
        extensionId: 'https://capivaramod.github.io/extensions/capivaramod/morsecode',
        iconURL: 'https://capivaramod.github.io/extensions/images/capivaramod/morsecode.png',
        description: 'Original created by https://github.com/Flappy25.',
        insetIconURL: capivaramodinsetIcon,
        customInsetColor: '#638528',
        featured: true,
        tags: ['capivara'],
        extDeveloper: 'Flappy25 (original version), Modified by CapivaraMod'
    },
    {
        name: 'Text Comparison Extension (modified version)',
        extensionId: 'https://capivaramod.github.io/extensions/capivaramod/textcomparison',
        iconURL: 'https://capivaramod.github.io/extensions/images/capivaramod/textcomparison.png',
        description: 'Original created by https://github.com/Flappy25.',
        insetIconURL: capivaramodinsetIcon,
        customInsetColor: '#638528',
        featured: true,
        tags: ['capivara'],
        extDeveloper: 'Flappy25 (original version), Modified by CapivaraMod'
    },
    {
        name: 'Morse Code Sound',
        extensionId: 'https://capivaramod.github.io/extensions/capivaramod/morsecodesong',
        iconURL: 'https://capivaramod.github.io/extensions/images/capivaramod/morsecodesong.png',
        description: 'play Morse code sounds.',
        insetIconURL: capivaramodinsetIcon,
        customInsetColor: '#638528',
        featured: true,
        tags: ['capivara'],
        extDeveloper: 'CapivaraMod'
    },
    {
        name: 'CapivaraMod Utilities',
        extensionId: 'https://capivaramod.github.io/extensions/capivaramod/capivaramodutilities',
        iconURL: 'https://capivaramod.github.io/extensions/images/capivaramod/capivaramodutilities.png',
        description: 'utility block for CapivaraMod.',
        insetIconURL: capivaramodinsetIcon,
        customInsetColor: '#638528',
        featured: true,
        tags: ['capivara'],
        extDeveloper: 'CapivaraMod'
    },
	{  // bilup
	  extensionId: 'https://extensions.bilup.org/colortools.js',
      name: 'Color Toolset',
      description: 'Tons of color-related tools, meow. you can mix colors, invert them, find complementary colors, convert formats, and more — super useful tools, meow',
      iconURL: 'https://extensions.bilup.org/images/colortools.svg',
      credits: 'MR醉诗',
	  tags: ['bilup'],
	  insetIconURL: bilupIcon,
	  customInsetColor: '#75C1C4',
	  featured: true
    },
    {
      extensionId: 'https://extensions.bilup.org/easyblock.js',
      name: 'Easy Block+',
      description: 'Make creation simpler and more convenient.',
      iconURL: 'https://extensions.bilup.org/images/easyblock.svg',
      credits: 'DL_Grass',
	  tags: ['bilup'],
	  insetIconURL: bilupIcon,
	  customInsetColor: '#75C1C4',
	  featured: true
    },
    {
      extensionId: 'https://extensions.bilup.org/stringtools.js',
      name: 'String Tools',
      description: 'Make handling strings more convenient',
      iconURL: 'https://extensions.bilup.org/images/stringtools.svg',
      credits: 'DL_Grass',
	  tags: ['bilup'],
	  insetIconURL: bilupIcon,
	  customInsetColor: '#75C1C4',
	  featured: true
    },
    {
      extensionId: 'https://extensions.bilup.org/approaches.js',
      name: 'Approaches!',
      description: 'Nonlinear approach functions.',
      iconURL: 'https://extensions.bilup.org/images/approaches.svg',
      credits: 'DL_Grass and 蓝立方Blue3',
	  tags: ['bilup'],
	  insetIconURL: bilupIcon,
	  customInsetColor: '#75C1C4',
	  featured: true
    },
    {
      extensionId: 'https://extensions.bilup.org/shangcloud.js',
      name: 'ShangCloud',
      description: 'ShangCloud SDK for Scratch',
      iconURL: 'https://extensions.bilup.org/images/shangcloud.png',
      credits: 'Yearnstudio',
	  tags: ['bilup'],
	  insetIconURL: bilupIcon,
	  customInsetColor: '#75C1C4',
	  featured: true
    },
	{
      extensionId: 'https://extensions.bilup.org/aiblocks.js',
      name: 'AI in Blocks',
      description: 'Create AI instances and interact with them using streaming responses.',
      iconURL: 'https://extensions.bilup.org/images/aiblocks.svg',
      credits: 'RyaninCn11',
	  tags: ['bilup', 'ai'],
	  insetIconURL: bilupIcon,
	  customInsetColor: '#75C1C4',
	  featured: true
    },
	{
      extensionId: 'https://extensions.bilup.org/ai.js',
      name: 'AI (Bilup)',
      description: 'Chat with AI in Scratch. Supports OpenAI and Anthropic APIs with streaming responses.',
      iconURL: 'https://extensions.bilup.org/images/ai.svg',
      credits: 'Kimos Frontender',
	  tags: ['bilup', 'ai'],
	  insetIconURL: bilupIcon,
	  customInsetColor: '#75C1C4',
	  featured: true
	},
	{         // 02Engine
		    extensionId: 'https://extensions.02engine.02studio.xyz/extension/kylin.js',
            name: 'kylin',
            description: 'Kylin is the first-ever obfuscator for Scratch (Turbowarp) that enables you to encrypt your project, preventing it from being stolen or hacked.',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/kylin.png',
            credits: 'FurryR',
			tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/babylon3d.js',
            name: 'Babylon3D',
            description: 'Best scratch 3D engine.Based on babylonjs.',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/babylon3d.png',
            credits: 'PPN-design',
            credits: 'FurryR',
			tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
        name: 'TensorFlow.js',
        extensionId: 'https://github.com/DDguan2010/02engine-extensions/raw/refs/heads/master/extension/tensorflow.js',
       extDeveloper: 'PPN-design',
        iconURL: 'https://extensions.02engine.02studio.xyz/image/tensorflow.png',
        tags: ['zerotwoengine', 'ai'],
        insetIconURL: zeroTwoEngineIcon,
		customInsetColor: '#00BAAD',
        description: "Scratch neural network engine based on TensorFlow.js.",
        internetConnectionRequired: false,
        featured: true
    },
       {
        name: 'Hugging Face Transformers',
        extensionId: 'https://raw.githubusercontent.com/DDguan2010/02engine-extensions/refs/heads/master/extension/transformers.js',
       extDeveloper: 'PPN-design',
        iconURL: 'https://extensions.02engine.02studio.xyz/image/transformers.png',
        tags: ['zerotwoengine', 'ai'],
        insetIconURL: zeroTwoEngineIcon,
		customInsetColor: '#00BAAD',
        description: "Transformers for Scratch. Based on Hugging Face Transformers.js.",
        internetConnectionRequired: false,
        featured: true
    },
       {
        name: 'QwQAI',
        extensionId: 'https://raw.githubusercontent.com/DDguan2010/02engine-extensions/refs/heads/master/extension/QwQAI%E5%A4%A7%E6%A8%A1%E5%9E%8B.js',
        credits: 'zekkei',
        iconURL: 'https://extensions.02engine.02studio.xyz/image/QwQAI%E5%A4%A7%E6%A8%A1%E5%9E%8B.jpg',
        tags: ['zerotwoengine', 'ai'],
        insetIconURL: zeroTwoEngineIcon,
		customInsetColor: '#00BAAD',
        description: "Interact with a QwQ model by Tongyi Qianwen and some other models as well.",
        internetConnectionRequired: false,
        featured: true
    },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/小金鱼的屏蔽词.js',
            name: '小金鱼的屏蔽词',
            description: '小金鱼编写的屏蔽词扩展，可以应用于聊天软件中。',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/小金鱼的屏蔽词.png',
            credits: '小金鱼',
            credits: 'FurryR',
			tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/本地数据库.js',
            name: '本地数据库',
            description: '更好地将数据储存在本地，与[本地储存]扩展不冲突。（即可储存同名数据而不冲突）',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/本地数据库.jpg',
            credits: 'zekkei',
            credits: 'FurryR',
			tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/kmsBlur.js',
            name: '𝙆𝙢𝙨 𝘽𝙡𝙪𝙧',
            description: '使角色迅速模糊.',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/kmsBlur.png',
            credits: 'Kimos',
            credits: 'FurryR',
			tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/seacloud.js',
            name: 'SeaCloud',
            description: 'Account management tools used for SCOS on 02Engine, simplifying',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/seacloud.png',
            credits: 'Deep-Sea',
            credits: 'FurryR',
			tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/kmsTween.js',
            name: '补间 Plus',
            description: '计算三次贝塞尔曲线的动画进度和时间，需要一定的Css基础。',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/补间 Plus.png',
            credits: '孔明',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/msj的工具箱.js',
            name: 'msj的工具箱',
            description: '包含和网络、文件处理、文件下载和计算有关的实用工具，但还在测试阶段',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/msj的工具箱.png',
            credits: '玩MC的Sc俊杰',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
        name: 'Neural Networks',
        extensionId: 'https://raw.githubusercontent.com/DDguan2010/02engine-extensions/refs/heads/master/extension/%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C.js',
       extDeveloper: '瓜子',
        iconURL: 'https://extensions.02engine.02studio.xyz/image/%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C.jpg',
        tags: ['zerotwoengine', 'ai'],
        insetIconURL: zeroTwoEngineIcon,
		customInsetColor: '#00BAAD',
        description: "A very easy-to use neural network extension.",
        internetConnectionRequired: false,
        featured: true
    },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/MoistsTechnology.js',
            name: 'MoistsTechnology',
            description: '一个由汐.mec开发的千奇百怪工具箱',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/MoistsTechnology.png',
            credits: '汐.mec',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/texturefix.js',
            name: 'Texture Canvas',
            description: 'Better conveniently draw rect,images and textures on standalone canvas',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/texturefix.png',
            credits: 'Xbodw',
			tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/objectArray.js',
            name: 'Object and Array',
            description: 'Better JSON Features',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/test.png',
            credits: 'Xbodw',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/B小猫.js',
            name: 'B小猫',
            description: '通过哔哩哔哩公开接口获取海量信息，喵(=・ω・=)~',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/B小猫.png',
            credits: '10000why',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/更好的浏览器扩展.js',
            name: '更好的浏览器扩展',
            description: '让你的舞台可以显示更多的iframe',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/更好的浏览器扩展.jpg',
            credits: '是zx34呀',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/方向猫扩展.js',
            name: '方向猫扩展',
            description: '(●ˇ∀ˇ●)~ 显示上下左右移动端辅助按钮',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/方向猫扩展.png',
            credits: '10000why',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/快速注册登录.js',
            name: '快速注册登录',
            description: '一个显示注册登录界面的扩展，可以帮你省下一些制作登陆界面或注册界面的时间（当然前提是你对界面美观不在乎）',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/快速注册登录.jpg',
            credits: '数字生命3179',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/安卓adb工具.js',
            name: '安卓adb工具',
            description: '本扩展可以在你的作品里添加一些安卓功能',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/安卓adb工具.jpg',
            credits: '青柠工作室',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/一万的框选框.js',
            name: '一万的框选框',
            description: '实现在舞台上框选角色并经行侦测。',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/一万的框选框.png',
            credits: '10000why',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
        name: 'Bezier Curve',
        extensionId: 'https://raw.githubusercontent.com/DDguan2010/02engine-extensions/refs/heads/master/extension/%E8%B4%9D%E5%A1%9E%E5%B0%94%E6%9B%B2%E7%BA%BF.js',
       extDeveloper: '空明2403',
        iconURL: 'https://extensions.02engine.02studio.xyz/image/bezier-curve.png',
        tags: ['zerotwoengine'],
        insetIconURL: zeroTwoEngineIcon,
		customInsetColor: '#00BAAD',
        description: "Generates Bezier curves, supports control point settings and calculates coordinates and tangent angles of any point on the curve.",
        internetConnectionRequired: false,
        featured: true
    },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/更好的询问框.js',
            name: '更好的询问框',
            description: '一个更加美观的询问框',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/更好的询问框.png',
            credits: '瓜子',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
        name: 'Cocrea Extension Wrapper',
        extensionId: 'https://raw.githubusercontent.com/DDguan2010/02engine-extensions/refs/heads/master/extension/wrapper.global.js',
       extDeveloper: 'Xbdowf, FurryR',
        iconURL: 'https://extensions.02engine.02studio.xyz/image/ccw.svg',
        tags: ['zerotwoengine'],
        insetIconURL: zeroTwoEngineIcon,
		customInsetColor: '#00BAAD',
        description: "A Bootstrap extension for Gandi IDE loaders in GaiaMod.",
        internetConnectionRequired: false,
        featured: true
    },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/textToURL.js',
            name: 'Text to URL',
            description: 'Generate a URL that displays custom text in the browser, and parse the text from the generated URL',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/textToURL.png',
            credits: 'Turboratch',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/projectLocking.js',
            name: '作品锁',
            description: '让你的项目更加安全。',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/projectLocking.png',
            credits: '朱元翔, YL_YOLO and 10000why',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/3d-basicrt.js',
            name: '3d-basicrt',
            description: '喵，这是一个简单易上手的3D扩展，快来试试吧！',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/3d-basicrt.png',
            credits: '果汁的梦',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/音频可视化.js',
            name: '音频可视化',
            description: '让音频有了形状',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/音频可视化扩展.png',
            credits: 'YL_YOLO',
			tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/GmyOS.js',
            name: 'GmyOS',
            description: 'GmyOS 是一个复古 DOS 风格的 Scratch 扩展，能打开可拖动终端窗口，支持命令行、虚拟文件系统和简易汇编指令。',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/GmyOS.png',
            credits: 'Gmy',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/简_艺术字.js',
            name: '简_艺术字',
            description: '简单的艺术字显示扩展',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/简_艺术字.png',
            credits:  'YL_YOLO',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/移动端按键映射.js',
            name: '移动端按键映射',
            description: 'Advanced touch blocks and joystick with key simulation (触屏块加摇杆并且可实现按键模拟)',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/移动端按键映射.png',
            credits:  'YL_YOLO',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/SF文件系统.js',
            name: 'SF文件系统',
            description: '让数据有了形状',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/SF文件系统.png',
            credits: 'Starfall Twilight',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/简·HTML.js',
            name: '简·HTML',
            description: '一款强大的HTML构建拓展（建议与“内嵌框架”搭配使用）',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/简·HTML.png',
            credits: 'Starfall Twilight',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/简易3D.js',
            name: '简易3D',
            description: '轻松制作适用于GPU加速的3D项目',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/简易3D.png',
            credits: 'Vadik1 and Starfall Twilight',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/全局提示.js',
            name: '全局提示',
            description: '信息全掌握',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/全局提示.png',
            credits: 'Starfall Twilight',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/微CSV.js',
            name: '微CSV',
            description: '轻表格 轻数据 轻管理',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/微CSV.png',
            credits: 'Starfall Twilight',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/星级评分.js',
            name: '星级评分',
            description: '快捷获取用户评价',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/星级评分.png',
            credits: 'Starfall Twilight',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/字符串处理.js',
            name: '字符串处理',
            description: '一些快捷的字符串处理积木',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/字符串处理.png',
            credits: 'Starfall Twilight',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/网页嗅探器.js',
            name: '网页嗅探器',
            description: '让你轻松获取到网页上的内容，只要是能获取到的，都能下！',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/网页嗅探器.png',
            credits: 'F_code',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/hermiteCurve.js',
            name: 'hermite曲线',
            description: '保证定点定速度的自定义曲线。',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/hermiteCurve.png',
            credits: '空明2403',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/WitCatMarkDown.js',
            name: 'WitCat MarkDown',
            description: 'Render Markdown content with custom syntax, tables, code highlighting, and interactive triggers.',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/markdown.svg',
            credits: 'WitCat and yuan',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/拼音转文字.js',
            name: '拼音转文字',
            description: '将拼音转换为汉字。',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/拼音转文字.png',
            credits: 'Uonsan',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
          extensionId: 'https://extensions.02engine.02studio.xyz/extension/github面板.js',
          name: 'github面板',
          description: 'github面板。',
          iconURL: 'https://extensions.02engine.02studio.xyz/image/GitHub面板.jpg',
          credits: 'yuan',
          tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/让变量列表换行.js',
            name: '让变量列表换行',
            description: '让变量列表换行的工具',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/让变量列表换行.jpg',
            credits: 'yuan',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/寻路.js',
            name: '寻路',
            description: '寻路。',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/寻路.jpg',
            credits: 'yuan',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/musicplus.js',
            name: 'Music Plus',
            description: 'Music extension, but advanced!',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/musicplus.png',
            credits: 'ChessBrainIsNotHuman',
            tags: ['zerotwoengine', 'ai'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/DebuggerExtensionTS.js',
            name: '调试器',
            description: '调试器',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/调试器.png',
            credits: 'TheShovel and yuan',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
        },
        {
            extensionId: 'https://extensions.02engine.02studio.xyz/extension/settingspanel.js',
            name: 'panel',
            description: 'panel',
            iconURL: 'https://extensions.02engine.02studio.xyz/image/panel.svg',
            credits: 'yuan',
            tags: ['zerotwoengine'],
            insetIconURL: zeroTwoEngineIcon,
	     	customInsetColor: '#00BAAD',
            featured: true
	},
	{    // remixwarp 
        name: 'Pathfinding',
        extensionId: 'https://rw-extensions.pages.dev/remixwarp/pathfinding/寻路.js',
        iconURL: 'https://rw-extensions.pages.dev/remixwarp/pathfinding/寻路.png',
        description: 'Multiple pathfinding algorithms including A*, BFS, Dijkstra, JPS, with debug window display on stage.',
        customInsetColor: '#000000',
        insetIconURL: remixwarpinsetIcon,
        featured: true,
        tags: ['rw'],
        extDeveloper: '该账号差一点注销'
    },
    {
        name: 'Windows of OS',
        extensionId: 'https://rw-extensions.pages.dev/remixwarp/windows-of-os/windows-of-os.js',
        iconURL: 'https://rw-extensions.pages.dev/remixwarp/windows-of-os/win-of-os.png',
        description: 'An extension that simulates an operating system, including CMD terminal, register management, external program loading, custom windows, and GUI components.',
        customInsetColor: '#000000',
        insetIconURL: remixwarpinsetIcon,
        featured: true,
        tags: ['rw'],
        extDeveloper: 'gmy-xxl'
    },
    {
        name: 'Audio Encoder',
        extensionId: 'https://rw-extensions.pages.dev/remixwarp/audio-encoder/audio-encoder.js',
        iconURL: 'https://rw-extensions.pages.dev/remixwarp/audio-encoder/audio-encoder.svg',
        description: 'Store your voice as text.',
        customInsetColor: '#000000',
        insetIconURL: remixwarpinsetIcon,
        featured: true,
        tags: ['rw'],
        extDeveloper: '10000why'
    },
    {
        name: 'NTcolor (1)',
        extensionId: 'https://rw-extensions.pages.dev/remixwarp/ntcolor/ntcolor.js',
        iconURL: 'https://rw-extensions.pages.dev/remixwarp/ntcolor/ntcolor.png',
        description: 'URL-Only High-Performance Color Analyzer.',
        customInsetColor: '#000000',
        insetIconURL: remixwarpinsetIcon,
        featured: true,
        tags: ['rw'],
        extDeveloper: 'NTUN'
    },
    {
        name: 'Simple3D (Chinese)',
        extensionId: 'https://rw-extensions.pages.dev/remixwarp/simple3d-cn/simple3d-cn.js',
        iconURL: 'https://rw-extensions.pages.dev/remixwarp/simple3d-cn/simple3d-cn.png',
        description: 'Chinese localized version of the Simple3D extension. Create 3D projects in Scratch with ease.',
        customInsetColor: '#000000',
        insetIconURL: remixwarpinsetIcon,
        featured: true,
        tags: ['rw'],
        extDeveloper: 'Xeltalliv, SF-Twilight (Translator)'
    },
    {
        name: 'A* Odyssey',
        extensionId: 'https://rw-extensions.pages.dev/remixwarp/astar-odyssey/astar-odyssey.js',
        iconURL: 'https://rw-extensions.pages.dev/remixwarp/astar-odyssey/astar-odyssey.svg',
        description: 'Make pathfinding faster.',
        customInsetColor: '#000000',
        insetIconURL: remixwarpinsetIcon,
        featured: true,
        tags: ['rw'],
        extDeveloper: 'Arkos, 朱元翔'
	},
	{    // gandi ide
		name: 'Better Quake',
        extensionId: 'https://raw.githubusercontent.com/Gandi-IDE/custom-extension/refs/heads/main/extensions/QuakeStudio/BetterQuake/BetterQuake.js',
        iconURL: 'https://github.com/Gandi-IDE/custom-extension/blob/main/extensions/QuakeStudio/assets/banner.png?raw=true',
        credits: 'fath11',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Better shader loader.',
        featured: true
    },
	{
        name: 'Cocrea Fetch API',
        extensionId: 'https://gaiamod-main.github.io/extensions/GaiaWindWave90/CocreaFetch.js',
        iconURL: cocreaFetchThumb,
        credits: 'fath11',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Fetches API from Cocrea.',
        featured: true
    },
	{
        name: 'Nostalgist',
        extensionId: 'https://m.ccw.site/user_projects_assets/b45605a0ce457806eb9a6d4a675058e6.js',
        iconURL: 'https://m.ccw.site/works-covers/1a43ba56-d1a9-4e55-aa93-c5c2c0397381.png',
        credits: '酷可mc',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Supports games on platforms such as FC, SFC, MEGADRIVE, GB, GBC, GBA, and more!',
        featured: true
    },
	{
        name: 'Better Pop-Ups',
        extensionId: 'https://gaiamod-main.github.io/extensions/BetterPopUps.js',
        iconURL: 'https://m.ccw.site/works-covers/31844375-9b2b-4a7c-abc1-268adb9c7008.png',
        credits: 'skydog221',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Makes pop-ups better using SweetAlert!',
        featured: true
	},
	{
        name: 'Scratch Hub',
        extensionId: 'https://raw.githubusercontent.com/kylekidscode/Nb-mod-ExtensionsGallery/refs/heads/main/static/Extensions/Gandi%20ide/ScratchHub/Scratchhub.js',
        iconURL: ScratchHubIcon,
        credits: 'fath11',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Allow you to interact with ScratchDB API to get users and projects data!',
        featured: true
	},
	{
        name: 'Three',
        extensionId: 'https://raw.githubusercontent.com/kylekidscode/Nb-mod-ExtensionsGallery/refs/heads/main/static/Extensions/Gandi%20ide/ScratchHub/Scratchhub.js',
        iconURL: ThreeIcon,
        credits: 'Dave Cleve',
        tags: ['gandiide', 'programminglanguage'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Never considered to be such realistic',
        featured: true
    },
	{
        name: 'Dolly Pro 1.2.4',
        extensionId: 'https://m.ccw.site/user_projects_assets/a093723478387c8a2e96fcf301f538ed.js',
        iconURL: 'https://m.ccw.site/works-covers/eb7fe635-91d5-4b50-9fd8-458f988d6782.png',
        credits: 'Arkos',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Create better clones with this one!',
        featured: true
    },
	{
        name: 'Webpage Walker',
        extensionId: 'https://m.ccw.site/user_projects_assets/1c86cee6a6479bd689727d2a79b8c226.js',
        iconURL: 'https://m.ccw.site/works-covers/68a90dfc-2065-4378-8cc9-74dc240806ca.png',
        credits: '海糖西瓜君',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Bring characters off the stage!',
        featured: true
    },
	{
        name: 'Mouse Game Pop-Up',
        extensionId: 'https://m.ccw.site/user_projects_assets/7d6758a5943a16e2b00f5b3079fd281e.js',
        iconURL: 'https://m.ccw.site/works-covers/70489530-2dab-4e82-86c0-013cc28963d3.png',
        credits: '末·开心的小默鼠[森林镇]（鼠鼠团）',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Better game making.',
        featured: true
    },
	{
        name: 'Sky Dog\'s Window Manipulation',
        extensionId: 'https://gaiamod-main.github.io/extensions/SkyDogWindowRig.js',
        iconURL: 'https://m.ccw.site/works-covers/6cc77124-4ead-4306-8327-15797f464da2.jpg',
        credits: 'skydog221',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Manipulate the window object! Set the page icon！',
        featured: true
    },
	{
        name: 'Dynamic Pop-up Tool',
        extensionId: 'https://m.ccw.site/user_projects_assets/a12e32d88eb5553fb009b363667964fa.js',
        iconURL: 'https://m.ccw.site/works-covers/19c9ed87-01bd-42e6-94ed-cb7ac2467dd7.png',
        credits: '橙膏_Orangy',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Packed with astonishing features and amazing animations!',
        featured: true
    },
	{
        name: 'DeepSeek AI',
        extensionId: 'https://m.ccw.site/user_projects_assets/5aa5866f0bedeb4825e519517cbbddd5.js',
        iconURL: 'https://m.ccw.site/works-covers/5b52badb-e4b4-4260-8ccb-53e7f97e2ab4.jpg',
        credits: 'Lumi',
        tags: ['gandiide', 'ai'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Interact with DeepSeek AI.',
        featured: true
    },
	{
        name: 'ModelAPI',
        extensionId: 'https://m.ccw.site/user_projects_assets/fdbef358cefa9d313839046d9f57882a.js',
        iconURL: 'https://m.ccw.site/works-covers/9b730676-37ca-418b-8404-39622fad0d50.png',
        credits: 'Minecraft_H2o',
        tags: ['gandiide', 'ai'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Easy to use off-site AI.',
        featured: true
    },
	{
        name: 'Defense Expansion',
        extensionId: 'https://m.ccw.site/user_projects_assets/3e26d2da1e3d6e00b90c113e297d1b71.js',
        iconURL: 'https://m.ccw.site/works-covers/058294b9-7cb7-44d4-8a23-17c5710aefc7.png',
        credits: 'BF(朋友接管',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Control the game using surprises!',
        featured: true
    },
	{
        name: 'HTML-Assisted Extension',
        extensionId: 'https://m.ccw.site/user_projects_assets/8c266216bdba04391489e45d12523f76.js',
        iconURL: 'https://m.ccw.site/works-covers/64c0b4f7-6d81-417d-813f-4f0f48252736.png',
        credits: '末·开心的小默鼠[森林镇]（鼠鼠团',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Common HTML tools. *sees a Sprunki*',
        featured: true
    },
	{
        name: 'Editor Button',
        extensionId: 'https://m.ccw.site/user_projects_assets/c1ddc50da31b6b27231ee2cef28845a5.js',
        iconURL: 'https://m.ccw.site/works-covers/9c678132-b1a4-41c8-b8db-11e90ad32513.png',
        credits: '罴',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Change the editor button colors with one click!',
        featured: true
    },
	{
        name: 'W\'s Toolbox',
        extensionId: 'https://m.ccw.site/user_projects_assets/9149543eecf6cdcc03adcab268483811.js',
        iconURL: 'https://m.ccw.site/works-covers/5314d481-cf64-4622-8677-518593e7fc02.png',
        credits: '꧁༺世纪末W༻꧂㍿༺ۣۖ仙ۣۖ༒ۣ入ۣۖ',
        tags: ['gandiide', 'ai'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'It\'s... generated with an AI?',
        featured: true
    },
	{
        name: 'Shake Effect',
        extensionId: 'https://m.ccw.site/user_projects_assets/a19d59f88c932f287e70fe4d5ce541b3.js',
        iconURL: 'https://m.ccw.site/works-covers/3f920745-ac34-494a-99a5-0e5907e30d7d.png',
        credits: 'PPPoE?',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Shake! Shake! Shake it up!',
        featured: true
    },
	{
        name: 'AI Pro',
        extensionId: 'https://m.ccw.site/user_projects_assets/63361b138bcfbc5c1213a8d05ac6bf44.js',
        iconURL: 'https://m.ccw.site/works-covers/248542684/56547bf123453882e02339b5651a4647.png',
        credits: '邪恶T氏（专骗小初音）',
        tags: ['gandiide', 'ai'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Use the power of AI in GaiaMod!',
        featured: true
    },
	{
        name: 'The Extension That Cannot be Removed',
        extensionId: 'https://m.ccw.site/user_projects_assets/088b323562626c383dac99376ea7bd11.js',
        iconURL: 'https://m.ccw.site/works-covers/3f920745-ac34-494a-99a5-0e5907e30d7d.png',
        credits: 'Unknown',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'This only works with Gandi IDE as GaiaMod is capable of easily removing it.',
        featured: true
    },
	{
        name: 'AI Master',
        extensionId: 'https://m.ccw.site/user_projects_assets/3fea7ba24b658904eb9e297d2a7fe23f.js',
        iconURL: 'https://m.ccw.site/works-covers/a24d1b38-5e01-4d83-854f-ab021e96061d.png',
        credits: '北海智造',
        tags: ['gandiide', 'ai'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Uses Pollinations API.',
        featured: true
    },
	{
        name: 'Lambda Blocks',
        extensionId: 'https://m.ccw.site/user_projects_assets/5da115b1bfa161cad8f2529f40f2ec55.js',
        iconURL: 'https://m.ccw.site/works-covers/e05d7ba7-c4b3-4f5a-bbf5-b2a51cd2559a.png',
        credits: 'Cappu',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Lambda yes, Procedure no!',
        featured: true
    },
	{
        name: 'Normal Scratch Blocks',
        extensionId: 'https://m.ccw.site/user_projects_assets/543cba7bb0bf353516090403e539482f.js',
        iconURL: 'https://m.ccw.site/works-covers/fd22effb-1fd0-4363-90ef-9589caf75806.png',
        credits: '往昔余庆',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Fully compatible with a normal Scratch I guess.',
        featured: true
    },
	{
        name: 'Extension Management',
        extensionId: 'https://m.ccw.site/user_projects_assets/24420f3b76f6558800327563e5dcce9c.js',
        iconURL: 'https://m.ccw.site/works-covers/d117e69e-dad0-4390-b86c-0056a4992836.png',
        credits: 'Unknown',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Manages extensions.',
        featured: true
    },
	{
        name: 'Realtime Speech-To-Text',
        extensionId: 'https://m.ccw.site/user_projects_assets/f3ea1f605acbe43b1f7d71de2b8ebdc7.js',
        iconURL: 'https://static.vecteezy.com/system/resources/previews/055/824/183/non_2x/speech-to-text-concept-speech-recognition-speech-scanning-voice-to-text-speech-recognition-service-user-recognizes-voice-and-translates-to-text-with-speaker-flat-illustration-vector.jpg',
        credits: '智溯CS',
        tags: ['gandiide'],
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
        description: 'Enables real-time speech-to-text conversion.',
        featured: true
	},
    {    // cyserexthub
        name: 'HTML (cyscrexthub)',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784261581575_65pi4lbto_HTML.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/cover_1786614031560_0khewp.png',
        description: 'Powerful HTML tools',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: 'MarkDown弹窗',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784261670683_0wghtzmnf_MarkDown弹窗.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784261670683_0wghtzmnf_MarkDown弹窗.png',
        description: 'Markdown popup - Better popups',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: 'UI工具箱',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784261722930_jrjj6i9wq_UI工具箱.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784261722930_jrjj6i9wq_UI工具箱.png',
        description: 'UI Toolbox - A more comprehensive UI system',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '并行音频',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784261807812_bt3xq7aoa_并行音频.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784261807812_bt3xq7aoa_并行音频.png',
        description: 'A better audio system',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '高级封屏',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784261994364_tni5h8i9o_高级封屏.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784261994364_tni5h8i9o_高级封屏.png',
        description: 'Prevents F12 from being used',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '高斯模糊',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784262057671_1hksjgi4s_高斯模糊.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784262057671_1hksjgi4s_高斯模糊.png',
        description: 'Gaussian blur effect',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '剪切板+ (1)',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784262107137_mn619a5w2_剪切板_.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784262107137_mn619a5w2_剪切板_.png',
        description: 'Clipboard manager',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '灵动弹窗 (3)',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784262216883_xzd9iheyx_灵动弹窗.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784262216883_xzd9iheyx_灵动弹窗.png',
        description: 'More dynamic popups',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '毛玻璃Mac风窗口',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784262411379_6x9htwtp0_毛玻璃Mac风窗口.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784262411379_6x9htwtp0_毛玻璃Mac风窗口.png',
        description: 'A more convenient way to create macOS-style interfaces',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '高斯模糊+',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784262466152_caecltx0y_高斯模糊_.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784262466152_caecltx0y_高斯模糊_.png',
        description: 'More powerful Gaussian blur effects',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '天气',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784262544144_0v96uv5ce_天气.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784262544144_0v96uv5ce_天气.png',
        description: 'Weather information provider',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '网页控制',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784262593902_uwdeni5p5_网页控制.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784262593902_uwdeni5p5_网页控制.png',
        description: 'Web Control 1',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '网页控制 2',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784262656240_r105t0mw6_网页控制.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784262656240_r105t0mw6_网页控制.png',
        description: 'Web Control 2',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '网页嵌入',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784262733809_k8i6zlrm6_网页嵌入.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784262733809_k8i6zlrm6_网页嵌入.png',
        description: 'Embed web pages',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '文件管理',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784262776019_008ouvyrk_文件管理.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784262776019_008ouvyrk_文件管理.png',
        description: 'File management system',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '液体玻璃弹窗',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784262927067_vm4ymdb1b_液体玻璃弹窗.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784262927067_vm4ymdb1b_液体玻璃弹窗.png',
        description: 'Liquid glass popups',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '网页控制+ 3',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784262994182_l4xyqkczo_网页控制_.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784262994182_l4xyqkczo_网页控制_.png',
        description: 'Web Control+',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '着色器+',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784263818807_u6riupcnh_着色器_.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784263818807_u6riupcnh_着色器_.png',
        description: 'Who can understand the joy of creating custom shaders?',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '数字签名',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784263860179_7mwne8wub_数字签名.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784263860179_7mwne8wub_数字签名.png',
        description: 'Protect the copyright of your projects',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '日出日落计算器',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784294115696_7g47mnsr2_日出日落计算器.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784294115696_7g47mnsr2_日出日落计算器.png',
        description: 'An extension generated with DeepSeek that calculates the Sun’s position and sunrise and sunset times using SunCalc. It also includes additional time-processing blocks.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'qazk'
    },
    {
        name: '文本',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784340508325_yxi9u34zl_文本.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784340508325_yxi9u34zl_文本.png',
        description: 'A text extension modified with DeepSeek. The original TurboWarp text extension does not distinguish between uppercase and lowercase letters. This modified version supports case sensitivity and lets you change it manually using a dropdown menu.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'qazk'
    },
    {
        name: '本地存储',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784340620628_q7q1xty14_本地存储.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784340620628_q7q1xty14_本地存储.png',
        description: 'A local storage extension modified with DeepSeek. The original TurboWarp version does not support operating on multiple namespaces simultaneously, retrieving the current namespace name, or checking whether a key exists. This modified version supports all of these features, including operations across multiple namespaces.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'qazk'
    },
    {
        name: '通知',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784340884612_kwhh4telz_通知.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784340884612_kwhh4telz_通知.png',
        description: 'A notification extension modified with DeepSeek. The original TurboWarp notification system does not support custom titles, muting, custom icons, or persistent display. This modified version supports custom titles, mute settings, icons, and display modes.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'qazk'
    },
    {
        name: '坐标转换',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784340997652_vmkgeioxg_坐标转换.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784340997652_vmkgeioxg_坐标转换.png',
        description: 'A coordinate conversion extension generated with DeepSeek. It adds trigonometric functions and degrees-minutes-seconds conversion not available in the original version. Supports conversion between Cartesian and polar coordinates, various trigonometric calculations, angle unit conversion, decimal-to-sexagesimal angle conversion, and trigonometric power operations.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'qazk'
    },
    {
        name: '浏览器弹窗扩展',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784442675184_l84tvsgck_浏览器弹窗扩展.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784442675184_l84tvsgck_浏览器弹窗扩展.png',
        description: 'Browser popup extension',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '侧边栏弹窗',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784443176741_qc1xryrgd_侧边栏弹窗.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784443176741_qc1xryrgd_侧边栏弹窗.png',
        description: 'A more convenient way to create suspenseful interactive masterpieces',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '无敌弹窗',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784443355249_jgurog4zd_无敌弹窗.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784443355249_jgurog4zd_无敌弹窗.png',
        description: 'Ultimate popups',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '通用弹窗',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784443464997_tybk6avbb_通用弹窗.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784443464997_tybk6avbb_通用弹窗.png',
        description: 'General-purpose popups',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: 'TextDB',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784443942043_p6gbmu75s_TextDB.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784443942043_p6gbmu75s_TextDB.png',
        description: 'Improved text cloud storage',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: 'inlineblock',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784444283178_6gsswc62x_inlineblock.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784444283178_6gsswc62x_inlineblock.png',
        description: 'Place this block inside a number or text input. Tip: Put the return block inside the inline block. You can place other blocks inside inline. Do not confuse this with the return block from custom blocks. Make sure you do not use the inline block without placing a return block inside it.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'auu'
    },
    {
        name: '舞台覆盖层',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784452834796_4a88q81vq_舞台覆盖层.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784452834796_4a88q81vq_舞台覆盖层.png',
        description: 'A stage overlay extension generated with DeepSeek. It adds an overlay above all sprites on the stage without interfering with clicks. Its color and opacity can be customized. RGB color values range from 0 to 255, and opacity ranges from 0 to 100.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'qazk'
    },
    {
        name: 'WebHook',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784641053968_p9x5ckf4r_WebHook.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784641053968_p9x5ckf4r_WebHook.png',
        description: '✨ A better WebHook experience',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: 'GLM AI',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784641354900_p1rr9ygq8_GLM_AI.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784641354900_p1rr9ygq8_GLM_AI.webp',
        description: 'Created with DeepSeek using the free GLM AI service',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'dhdbvcg'
    },
    {
        name: '白猫的输入框',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784686837462_3w3z746e4_白猫的输入框.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784686837462_3w3z746e4_白猫的输入框.png',
        description: 'White Cat Input Box',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '数字签名Plus',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784806969453_6qaw92plv_数字签名Plus.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784806969453_6qaw92plv_数字签名Plus.png',
        description: 'Protect the copyright of your projects',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '本地储存',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784808537295_3crwhkx9u_本地储存.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784808537295_3crwhkx9u_本地储存.png',
        description: 'Local storage',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: 'Easy UI',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784808551377_fze1pi83o_Easy_UI.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784808551377_fze1pi83o_Easy_UI.png',
        description: 'Easy UI',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '本地文件储存',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784808569283_nparxmgwy_本地文件储存.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784808569283_nparxmgwy_本地文件储存.png',
        description: 'Local file storage',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: 'Open UI',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1784808582484_bwjthvoyo_Open_UI.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1784808582484_bwjthvoyo_Open_UI.png',
        description: 'Open UI',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '7z压缩拓展',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1785059421009_b24yy0vbo_7z压缩拓展.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1785059421009_b24yy0vbo_7z压缩拓展.png',
        description: 'Compress text using the 7z format',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'sss'
    },
    {
        name: 'tar.xz压缩拓展',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1785059526934_wrdaz3d7d_tar_xz压缩拓展.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1785059526934_wrdaz3d7d_tar_xz压缩拓展.png',
        description: 'Compress text using the tar.xz format',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'sss'
    },
    {
        name: 'HTML实验室 (2)',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1785060139192_qa0w0i7kh_HTML实验室.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1785060139192_qa0w0i7kh_HTML实验室.png',
        description: 'HTML Laboratory',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '框选扩展',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1785060263535_tt4x3u4vx_框选扩展.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1785060263535_tt4x3u4vx_框选扩展.png',
        description: 'Selection box extension',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '临时云变量',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1785060337376_a0jktouf8_临时云变量.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1785060337376_a0jktouf8_临时云变量.png',
        description: 'Temporary cloud variables',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '遥感扩展',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1785060436120_yegn099at_遥感扩展.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1785060436120_yegn099at_遥感扩展.png',
        description: 'Remote sensing extension',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '移动端',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1785060511824_gq6d9sw9s_移动端.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1785060511824_gq6d9sw9s_移动端.png',
        description: 'Mobile support',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '作品锁 (2)',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1785061522218_gw5hcuc39_作品锁.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1785061522218_gw5hcuc39_作品锁.png',
        description: 'Protect your projects',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: 'YOLO的内嵌框架',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1785061836346_6y7c2985k_YOLO的内嵌框架.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1785061836346_6y7c2985k_YOLO的内嵌框架.png',
        description: 'YOLO embedded framework',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '网络请求',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1785061883307_2ln45xgk6_网络请求.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1785061883307_2ln45xgk6_网络请求.png',
        description: 'Send requests to websites using GET, POST, PUT, PATCH, DELETE, HEAD, and OPTIONS methods. You can customize the response format as UTF-8 text, Base64, or a data URL.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'qazk'
    },
    {
        name: 'Three3D',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1785571343237_clp1cav5h_Three3D_js.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1785571343237_clp1cav5h_Three3D_js.png',
        description: 'Three3D',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '广播+',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1785571410654_f0t1gqz74_广播_.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1785571410654_f0t1gqz74_广播_.png',
        description: 'Broadcast+',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '灵动弹窗',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1785571475732_mosuh83av_灵动弹窗.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1785571475732_mosuh83av_灵动弹窗.jpeg',
        description: 'Instructions: In TurboWarp (or another modified editor, compatible with Gandi), select "Custom Extension", load this file, and check "Run without sandbox".',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: '勇敢的菠萝吖'
    },
    {
        name: 'Simple3D汉化版',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1785846312325_wr5xz1u1a_Simple3D汉化版.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1785846312325_wr5xz1u1a_Simple3D汉化版.jpg',
        description: 'Chinese-translated version of the TurboWarp Simple3D extension',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'qazk'
    },
    {
        name: '简单计算',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1786174081138_ekv0ojk3g_简单计算.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1786174081138_ekv0ojk3g_简单计算.png',
        description: 'Calculate mathematical expressions or simplify algebraic expressions',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'qazk'
    },
    {
        name: '类WinUI3弹窗 (1)',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1786174124890_nazsihhde_类WinUI3弹窗.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1786174124890_nazsihhde_类WinUI3弹窗.PNG',
        description: 'A community extension called WinUI 3 Popups. Its main purpose is to add various popup interaction features to the Scratch programming environment. It allows users to easily create and use different types of popups in their Scratch projects, such as notification popups, confirmation popups, and input popups. It can also retrieve popup return values, improving project interactivity and user experience. Note: Some of the code was created with Doubao AI. Overall, this is an impressive project! Thank you for your support! This is the largest project I have made so far, with over 1,000 lines of code.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'E.R.T.J'
    },
    {
        name: '飞书',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1786501890060_socqesjfw_飞书.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1786501890060_socqesjfw_飞书.png',
        description: 'Feishu - ✨ A better WebHook experience',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: 'Morgan的工具箱',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1786502003290_e9p0qtvkb_Morgan的工具箱.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1786502003290_e9p0qtvkb_Morgan的工具箱.png',
        description: 'This extension was created by Chess Brain Studio',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'dhdbvcg'
    },
    {
        name: '自定义积木+',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1786519093931_i9azxhn4x_自定义积木_.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1786519093931_i9azxhn4x_自定义积木_.png',
        description: 'Custom Blocks+',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Maxkore'
    },
    {
        name: '可回收音频',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1786591471577_vmaoumcs2_可回收音频.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1786591471577_vmaoumcs2_可回收音频.png',
        description: 'Cache and reuse audio from projects and external sources',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: '大尾巴奇'
    },
    {
        name: '并行音频Plus',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1786591495550_92dmjg4gt_并行音频Plus.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/ext_1786591495550_92dmjg4gt_并行音频Plus.png',
        description: 'Allows you to efficiently play the same audio multiple times simultaneously',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: '大尾巴奇'
    },
    {
        name: '计算器扩展',
        extensionId: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/files/ext_1786597332384_n4divqqkn_计算器扩展.js',
        iconURL: 'https://rw-extensions.pages.dev/cy-scr-ext-hub/extend/covers/cover_1786598562773_uc4xfs.png',
        description: 'This extension currently contains the largest collection of mathematical features. The current version already includes set-related functionality. It can be imported into TW, 02, PM, and other editors. If the import fails, the most likely cause is a download issue, so try downloading it again. If that does not work, please report the problem to the author as soon as possible: https://space.bilibili.com/3546949919705808. This is the latest version. For other versions, visit my GitHub.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['cyscrexthub'],
        extDeveloper: 'Bluest_iloveblue5715'
	},
    {    // Aftercode
        name: 'Async Await',
        extensionId: 'https://aftercode-official.github.io/Aftercode-extensions/ezx6t/sibuext.js',
        iconURL: 'https://avatars.githubusercontent.com/u/319112398?s=200&v=4',
        description: 'Async Await Extension for Scratch',
        customInsetColor: '#000000',
        insetIconURL: Aftercodeicon,
        featured: true,
        tags: ['ac'],
        extDeveloper: 'ezx6t'
    },
    {
        name: 'Motion Sensor',
        extensionId: 'https://aftercode-official.github.io/Aftercode-extensions/_kitty-the-cat_/motion-sensor.js',
        iconURL: 'https://aftercode-official.github.io/Aftercode-extensions/images/_kitty-the-cat_/motion-sensor.png',
        description: 'Motion Sensor Extension for Scratch',
        customInsetColor: '#000000',
        insetIconURL: Aftercodeicon,
        featured: true,
        tags: ['ac'],
        extDeveloper: '_Kitty-the-cat_'
    },
    {
        name: 'Vector Pen',
        extensionId: 'https://aftercode-official.github.io/Aftercode-extensions/katboizz/Vector-pen.js',
        iconURL: 'https://aftercode-official.github.io/Aftercode-extensions/images/katboizz/Vector-pen.png',
        description: 'Draws a vector pen on the stage. Thanks to Koji Yokokawa for the vector pen code and Xcratch for the original code.',
        customInsetColor: '#000000',
        insetIconURL: Aftercodeicon,
        featured: true,
        tags: ['ac'],
        extDeveloper: 'katboizz'
    },
    {
        name: 'Complex number v3',
        extensionId: 'https://aftercode-official.github.io/Aftercode-extensions/cunken/complex-math.js',
        iconURL: 'https://aftercode-official.github.io/Aftercode-extensions/images/cunken/complex-math.png',
        description: 'Extension for complex numbers and quaternions.',
        customInsetColor: '#000000',
        insetIconURL: Aftercodeicon,
        featured: true,
        tags: ['ac'],
        extDeveloper: 'Cunken'
    },
    {
        name: 'Bytebeat player',
        extensionId: 'https://aftercode-official.github.io/Aftercode-extensions/katboizz/Bytebeat-player.js',
        iconURL: 'https://aftercode-official.github.io/Aftercode-extensions/images/katboizz/Bytebeat-player.svg',
        description: 'Play, edit, and read songs from any Bytebeat composer.',
        customInsetColor: '#000000',
        insetIconURL: Aftercodeicon,
        featured: true,
        tags: ['ac'],
        extDeveloper: 'katboizz'
    },
    {
        name: 'ExtAxle',
        extensionId: 'https://aftercode-official.github.io/Aftercode-extensions/katboizz/Extension-builder.js',
        iconURL: 'https://aftercode-official.github.io/Aftercode-extensions/images/katboizz/Extension-builder.svg',
        description: 'Build and dynamically load JavaScript extensions into Scratch or TurboWarp visually.',
        customInsetColor: '#000000',
        insetIconURL: Aftercodeicon,
        featured: true,
        tags: ['ac'],
        extDeveloper: 'katboizz'
    },
    {
        name: 'javascript v2',
        extensionId: 'https://aftercode-official.github.io/Aftercode-extensions/katboizz/javascript.js',
        iconURL: 'https://aftercode-official.github.io/Aftercode-extensions/images/katboizz/javascript.svg',
        description: 'JavaScript code editor and runner for Scratch.',
        customInsetColor: '#000000',
        insetIconURL: Aftercodeicon,
        featured: true,
        tags: ['ac', 'programminglanguage'],
        extDeveloper: 'katboizz'
    },
    {
        name: 'Visualizer plus',
        extensionId: 'https://aftercode-official.github.io/Aftercode-extensions/katboizz/Visualizer.js',
        iconURL: 'https://aftercode-official.github.io/Aftercode-extensions/images/katboizz/Visualizer.svg',
        description: 'An optimized audio visualizer for your project, featuring a WebGL Shader Editor.',
        customInsetColor: '#000000',
        insetIconURL: Aftercodeicon,
        featured: true,
        tags: ['ac'],
        extDeveloper: 'katboizz, StudioDANV'
    },
    {
        name: 'Extra Effects',
        extensionId: 'https://aftercode-official.github.io/Aftercode-extensions/katboizz/Extra-effects.js',
        iconURL: 'https://aftercode-official.github.io/Aftercode-extensions/images/katboizz/Extra-effects.svg',
        description: 'Advanced shader effects extension for Scratch. Special thanks to ObviousAlexC for the system shaders used in this extension.',
        customInsetColor: '#000000',
        insetIconURL: Aftercodeicon,
        featured: true,
        tags: ['ac'],
        extDeveloper: 'katboizz'
    },
    {
        name: 'DOM plugin v4',
        extensionId: 'https://aftercode-official.github.io/Aftercode-extensions/katboizz/DOM-tools.js',
        iconURL: 'https://aftercode-official.github.io/Aftercode-extensions/images/katboizz/DOM-tools.svg',
        description: 'Customize DOM elements in your project.',
        customInsetColor: '#000000',
        insetIconURL: Aftercodeicon,
        featured: true,
        tags: ['ac'],
        extDeveloper: 'katboizz'
    },
    {
        name: 'Web Screen',
        extensionId: 'https://aftercode-official.github.io/Aftercode-extensions/_kitty-the-cat_/Web-Screen.js',
        iconURL: 'https://avatars.githubusercontent.com/u/319112398?s=200&v=4',
        description: 'Display text and characters over the entire web page in an Aftercode project.',
        customInsetColor: '#000000',
        insetIconURL: Aftercodeicon,
        featured: true,
        tags: ['ac'],
        extDeveloper: '_Kitty-the-cat_'
    },
    {
        name: 'DANV Collaborative Workspace',
        extensionId: 'https://aftercode-official.github.io/Aftercode-extensions/DANV/collab-ext.js',
        iconURL: 'https://aftercode-official.github.io/Aftercode-extensions/images/DANV/collab-ext.png',
        description: 'A real-time teamwork and collaboration platform for projects.',
        customInsetColor: '#000000',
        insetIconURL: Aftercodeicon,
        featured: true,
        tags: ['ac'],
        extDeveloper: 'StudioDANV'
    },
    {
        name: 'Asset Downloader & Temp Vars',
        extensionId: 'https://aftercode-official.github.io/Aftercode-extensions/cunken/cunken-ext.js',
        iconURL: 'https://aftercode-official.github.io/Aftercode-extensions/images/cunken/cunken-ext.png',
        description: 'Various utilities from Cunken.',
        customInsetColor: '#000000',
        insetIconURL: Aftercodeicon,
        featured: true,
        tags: ['ac'],
        extDeveloper: 'Cunken'
	},
    {    // crispstrobe
        name: 'LEGO EV3Dev Python',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/ev3dev_py_transpile.js',
        iconURL: 'https://crispstrobe.github.io/extensions/images/CrispStrobe/ev3dev_py_transpile.svg',
        description: 'Control EV3Dev via Live Streaming or generate/run Python code on the brick.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'LEGO EV3 LMS Transpiler',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/ev3_lms_transpile.js',
        iconURL: 'https://crispstrobe.github.io/extensions/images/CrispStrobe/ev3_lms_transpile.svg',
        description: 'Supports both Live Streaming and transpiling to LMS bytecode for original EV3 firmware.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'LEGO Boost Universal',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/legoboost_universal.js',
        iconURL: 'https://crispstrobe.github.io/extensions/images/CrispStrobe/legoboost_universal.svg',
        description: 'Universal control for LEGO Boost (BLE/Scratch Link/Bridge).',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'LEGO NXT Universal',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/legonxt_transpile_universal.js',
        iconURL: 'https://crispstrobe.github.io/extensions/images/CrispStrobe/legonxt_transpile_universal.svg',
        description: 'Universal connection (BTC, Scratch Link, Bridge). Supports both Live Streaming and NXC Compilation.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'LEGO SPIKE Prime / Robot Inventor',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/legospike_turbowarp_transpile.js',
        iconURL: 'https://crispstrobe.github.io/extensions/images/CrispStrobe/legospike_turbowarp_transpile.svg',
        description: 'Control a SPIKE Prime or Robot Inventor hub over Scratch Link, Web Bluetooth or a local bridge, on either firmware generation, and transpile blocks to SPIKE Python.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'LEGO Powered Up (crispstrobe)',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/lego_poweredup.js',
        iconURL: 'https://crispstrobe.github.io/extensions/images/CrispStrobe/lego_poweredup.svg',
        description: 'Control LEGO Powered Up hubs and motors.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'LEGO WeDo 2.0 Universal',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/lego_wedo2_universal.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Universal control for LEGO WeDo 2.0 sets (BLE/Scratch Link).',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'LEGO Spike Prime (Legacy)',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/legospikeprime_btc_scratchlink.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Control Spike Prime via Scratch Link (Old Firmware/BTC).',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'LEGO Spike Prime (BLE)',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/legospike_ble.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Control Spike Prime via Bluetooth Low Energy (New Firmware).',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'LEGO Spike Bridge',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/legospike_bridge.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Bridge connection utility for LEGO Spike.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'LEGO Spike Prime (BLE Alt)',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/legospikeprime_ble.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Alternative BLE control for Spike Prime.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'LEGO EV3 Universal',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/ev3_universal.js',
        iconURL: 'https://crispstrobe.github.io/extensions/images/CrispStrobe/ev3_universal.svg',
        description: 'Universal control for LEGO EV3 Mindstorms (Direct/LMS).',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'LEGO EV3 Direct',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/ev3_direct.js',
        iconURL: 'https://crispstrobe.github.io/extensions/images/CrispStrobe/ev3_direct.svg',
        description: 'Direct control connection for LEGO EV3 (Streaming only).',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'Circuit Cubes',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/circuitcubes.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Drive the three channels of a Circuit Cubes Bluetooth Cube over Web Bluetooth.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'Arrays & Vectors',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/arrays.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Advanced manipulation of arrays, vectors, and tensors.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'Circuit',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/circuit.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Board instruments and controls for the circuit simulator.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'CSP Solver',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/csp.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Simple Constraint-Satisfaction-Problem solver.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'LED Cube',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/ledcube.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Animate a 4x4x4 LED cube: set voxels, fill layers, shift patterns.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'Gamepad (crispstrobe)',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/gamepad.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Use game controllers to control your project.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'Planète Maths',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/planetemaths.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Additional advanced math operations.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'STC12 Live',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/stc12live.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Connect to a real STC12 / 8051 chip over USB serial.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'Bit operations',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/bitops.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Bitwise AND, OR, XOR, NOT and shifts for hardware code.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'Devices',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/devices.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Servo, motor, relay, sensor, display and NeoPixel blocks for circuit projects.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'micro:bit plus',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/microbitplus.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'A fuller micro:bit block set — display, sensors, pins, radio — for the MicroPython simulator.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'Circuit Playground',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/circuitplayground.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Adafruit Circuit Playground Express on-board devices — the NeoPixel ring, buttons, slide switch, motion, light, temperature, sound, touch and speaker — as VM state a device pane draws and drives.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'Text to Speech (crispstrobe)',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/brickwright_tts.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'On-device speech with no cloud round trip — the Web Speech API, or a local recogniser worker. A drop-in for the stock AWS text2speech extension.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'CrispStrobe'
    },
    {
        name: 'Sprite Utils',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/spriteutils.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Distance, angle and velocity helpers between sprites, ported from the MakeCode Arcade Sprite Utils extension.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'Joey Wunderlich, CrispStrobe'
    },
    {
        name: 'Status Bars',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/statusbars.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Health, energy and other bars that follow sprites, ported from the MakeCode Arcade Status Bars extension.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'Joey Wunderlich, CrispStrobe'
    },
    {
        name: 'Carnival Games',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/carnival.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Countdown and timer games with saved best scores, plus throwable balls with aim and power, ported from the MakeCode Arcade Carnival extension.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'Microsoft Corporation, CrispStrobe'
    },
    {
        name: 'Saved Settings',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/settingsblocks.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Save and read named numbers, text and number lists that persist between runs, ported from the MakeCode settings blocks.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'Microsoft Corporation, CrispStrobe'
    },
    {
        name: 'NeoPixel Strips',
        extensionId: 'https://crispstrobe.github.io/extensions/CrispStrobe/neopixel.js',
        iconURL: 'https://potentiamod.github.io/extensions/img/placeholder-icon.svg',
        description: 'Virtual NeoPixel LED strips drawn on the stage: colours, rainbow, brightness, shift, rotate and ranges, ported from the MakeCode NeoPixel driver.',
        customInsetColor: '#000000',
        insetIconURL: unknownsmallicon,
        featured: true,
        tags: ['crispstrobe'],
        extDeveloper: 'Microsoft Corporation, CrispStrobe
	},
    {   // turbo ide
        name: (
            <FormattedMessage
                defaultMessage="DANV Cloud DB"
                description="Name of the DANV Cloud DB extension"
                id="mw.turboshare.danvCloudDB.name"
            />
        ),
        extensionId: 'danvCloudDB',
        extensionURL: `${process.env.ROOT || '/'}static/turboshare-extensions/CloudDB.js`,
        iconURL: turboshareCloudDBIcon,
        description: (
            <FormattedMessage
                defaultMessage="Cloud variables and data storage for multi-player games"
                description="Description of the DANV Cloud DB extension"
                id="mw.turboshare.danvCloudDB.description"
            />
        ),
        tags: ['othermods', 'ac'],
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="WOW Economy"
                description="Name of the WOW Economy extension"
                id="mw.turboshare.danvWowEconomy.name"
            />
        ),
        extensionId: 'danvWowEconomy',
        extensionURL: `${process.env.ROOT || '/'}static/turboshare-extensions/WOWEconomy.js`,
        iconURL: turboshareWOWEconomyIcon,
        description: (
            <FormattedMessage
                defaultMessage="WOW energy currency system integration"
                description="Description of the WOW Economy extension"
                id="mw.turboshare.danvWowEconomy.description"
            />
        ),
        tags: ['othermods', 'ac'],
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Embed Windows v2"
                description="Name of the Embed Windows v2 extension"
                id="mw.turboshare.embedWindowsv2.name"
            />
        ),
        extensionId: 'EmbedWindowsv2',
        extensionURL: `${process.env.ROOT || '/'}static/turboshare-extensions/EmbedWindows.js`,
        iconURL: turboshareEmbedWindowsIcon,
        description: (
            <FormattedMessage
                defaultMessage="Create fake windows in your project page"
                description="Description of the Embed Windows v2 extension"
                id="mw.turboshare.embedWindowsv2.description"
            />
        ),
        tags: ['othermods'],
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="TurboForge Studio"
                description="Name of the TurboForge Studio extension"
                id="mw.turboshare.turboforge.name"
            />
        ),
        extensionId: 'turboforge',
        extensionURL: `${process.env.ROOT || '/'}static/turboshare-extensions/TurboForge.js`,
        iconURL: turboforgeBannerIcon,
        description: (
            <FormattedMessage
                defaultMessage="Build custom extensions with AI BeaBea"
                description="Description of the TurboForge Studio extension"
                id="mw.turboshare.turboforge.description"
            />
        ),
        tags: ['othermods'],
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="BeaBea Coding Agent"
                description="Name of the BeaBea Coding Agent extension"
                id="mw.turboshare.beabeaCodingAgent.name"
            />
        ),
        extensionId: 'beabeaCodingAgent',
        extensionURL: `${process.env.ROOT || '/'}static/turboshare-extensions/BeaBeaCodingAgent.js`,
        iconURL: beabeaBannerIcon,
        description: (
            <FormattedMessage
                defaultMessage="AI-powered coding agent studio with BeaBea"
                description="Description of the BeaBea Coding Agent extension"
                id="mw.turboshare.beabeaCodingAgent.description"
            />
        ),
        tags: ['othermods'],
        featured: true	
	},
	{    // turbowarp plus 
        name: 'TurboWarp Title Menu',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-title-menu/refs/heads/main/dist/turbowarp-title-menu.js',
        iconURL: defaultExtensionIcon,
        description: 'Reusable title, application menu, and DSL source storage controls for TurboWarp.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp Visual Tracking',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-visual-tracking/refs/heads/main/dist/visual-tracking.js',
        iconURL: defaultExtensionIcon,
        description: 'Initial scaffold for visual-tracking.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'Runtime Expression',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-runtime-expression/refs/heads/main/dist/runtime-expression.js',
        iconURL: defaultExtensionIcon,
        description: 'Safely evaluate JavaScript-like conditions over Temporary Variables runtime variables.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp Time Space Sync',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-time-space-sync/refs/heads/main/dist/time-space-sync.js',
        iconURL: defaultExtensionIcon,
        description: 'Optical time correspondence and camera placement calibration.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp UUID',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-uuid/refs/heads/main/dist/turbowarp-uuid.js',
        iconURL: defaultExtensionIcon,
        description: 'Generate UUID v4/v7 and validate UUID strings in TurboWarp.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp Photogrammetry',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-photogrammetry/refs/heads/main/dist/photogrammetry.js',
        iconURL: defaultExtensionIcon,
        description: 'Initial scaffold for photogrammetry.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp React Islands',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-react-islands/refs/heads/main/dist/turbowarp-react-islands.js',
        iconURL: defaultExtensionIcon,
        description: 'Describe React islands from TurboWarp blocks for turbowarp-http-server HTML responses.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp 3D Scene Runtime',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-3d-scene-runtime/refs/heads/main/dist/3d-scene-runtime.js',
        iconURL: defaultExtensionIcon,
        description: 'Applies a 3D/AR scene description by dispatching its call plan to turbowarp-aframe and turbowarp-ar.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'Diagnostic Overlay',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-diagnostic-overlay/refs/heads/main/dist/diagnostic-overlay.js',
        iconURL: defaultExtensionIcon,
        description: 'Render structured diagnostics as safe SVG overlays on the TurboWarp stage.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp HTML',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-html/refs/heads/main/dist/turbowarp-html.js',
        iconURL: defaultExtensionIcon,
        description: 'Build escaped HTML fragments with immutable reporter blocks.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp Camera Calibration',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-camera-calibration/refs/heads/main/dist/camera-calibration.js',
        iconURL: defaultExtensionIcon,
        description: 'Calibrate a shared Camera Source camera and publish its intrinsic calibration profile.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'Text Lines',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-text-lines/refs/heads/main/dist/text-lines.js',
        iconURL: defaultExtensionIcon,
        description: 'Count, read, and split text by lines in TurboWarp.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp YAML/JSON',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-yaml-json/refs/heads/main/dist/turbowarp-yaml-json.js',
        iconURL: defaultExtensionIcon,
        description: 'Safely parse or build YAML and JSON data with immutable reporter blocks.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'WebUSB PaSoRi',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-webusb-pasori/refs/heads/main/dist/webusb-pasori.js',
        iconURL: defaultExtensionIcon,
        description: 'Read NFC card IDm and PMm values with Sony PaSoRi over WebUSB.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'Camera Source',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-camera-source/refs/heads/main/dist/camera-source.js',
        iconURL: defaultExtensionIcon,
        description: 'Share one MediaDevices camera stream between TurboWarp extensions.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'Document Data',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-document-data/refs/heads/main/dist/document-data.js',
        iconURL: defaultExtensionIcon,
        description: 'Named HTML and Markdown document trees for TurboWarp and HTTP bodies.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'QR Display',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-qr-display/refs/heads/main/dist/qr-display.js',
        iconURL: defaultExtensionIcon,
        description: 'Show any text as a QR code on a TurboWarp sprite.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'jsQR',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-jsqr/refs/heads/main/dist/jsqr.js',
        iconURL: defaultExtensionIcon,
        description: 'Read QR codes, including Structured Append sequences, from a shared TurboWarp camera source. Decodes with zxing-cpp.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp HTTP Server',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-http-server/refs/heads/main/dist/turbowarp-http-server.js',
        iconURL: defaultExtensionIcon,
        description: 'Connect TurboWarp blocks to an HTTP bridge server over WebSocket.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'Extended Notification',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-extended-notification/refs/heads/main/dist/extended-notification.js',
        iconURL: defaultExtensionIcon,
        description: 'Wait for custom notifications or key presses with optional timeouts.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'Binary Data',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-binary-data/refs/heads/main/dist/binary-data.js',
        iconURL: defaultExtensionIcon,
        description: 'Store named binary data and expose immutable raw body snapshots.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp Markdown',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-markdown/refs/heads/main/dist/turbowarp-markdown.js',
        iconURL: defaultExtensionIcon,
        description: 'Build Markdown documents with immutable reporter blocks.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp Cloudflare Worker',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-cloudflare-worker/refs/heads/main/dist/turbowarp-cloudflare-worker.js',
        iconURL: defaultExtensionIcon,
        description: 'Cloudflare Workers generation blocks for turbowarp-http-server.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'Named Data',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-named-data/refs/heads/main/dist/named-data.js',
        iconURL: defaultExtensionIcon,
        description: 'Shared named-data references and provider registry for TurboWarp extensions.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'Structured Data',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-structured-data/refs/heads/main/dist/structured-data.js',
        iconURL: defaultExtensionIcon,
        description: 'Named structured data with JSON/YAML codecs for TurboWarp and server compilation.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp Named Functions',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-named-functions/refs/heads/main/dist/turbowarp-named-functions.js',
        iconURL: defaultExtensionIcon,
        description: 'Named JSON functions that scripts can call by name, synchronously or asynchronously.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp Voice Chat',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-voice-chat/refs/heads/main/dist/turbowarp-voice-chat.js',
        iconURL: defaultExtensionIcon,
        description: 'Voice chat with an AI: OpenAI Realtime or browser speech, tools from blocks, and forced coffee breaks.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'Teachable Machine',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-teachable-machine/refs/heads/main/dist/teachable-machine.js',
        iconURL: defaultExtensionIcon,
        description: 'Use Teachable Machine pose, image, or audio models for recognition in TurboWarp.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'WebRTC Manual Pairing',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-webrtc/refs/heads/main/dist/turbowarp-webrtc.js',
        iconURL: defaultExtensionIcon,
        description: 'Peer-to-peer DataChannel messaging for TurboWarp with manual pairing codes.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp WebRTC QRCode Pairing',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-webrtc-qrcode-pairing/refs/heads/main/dist/webrtc-qrcode-pairing.js',
        iconURL: defaultExtensionIcon,
        description: 'Exchanges WebRTC offers and answers by carrying them optically as QR codes.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp Web Speech',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-web-speech/refs/heads/main/dist/turbowarp-web-speech.js',
        iconURL: defaultExtensionIcon,
        description: 'Speech recognition and speech synthesis in the browser with the Web Speech API.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp AR',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-ar/refs/heads/main/dist/ar.js',
        iconURL: defaultExtensionIcon,
        description: 'A TurboWarp extension for camera-source based AR target state.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp A Frame',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-aframe/refs/heads/main/dist/turbowarp-aframe.js',
        iconURL: defaultExtensionIcon,
        description: 'A TurboWarp extension for declarative A-Frame scene graphs.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'Asset Cache',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-asset-cache/refs/heads/main/dist/asset-cache.js',
        iconURL: defaultExtensionIcon,
        description: 'Register, cache, display, and play image, audio, and runtime text assets in TurboWarp.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'Asset Manager',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-asset-manager/refs/heads/main/dist/asset-manager.js',
        iconURL: defaultExtensionIcon,
        description: 'Register, cache, display, and play image, audio, and runtime text assets in TurboWarp.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'KVS',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-kvs/refs/heads/main/dist/kvs.js',
        iconURL: defaultExtensionIcon,
        description: 'A portable namespace and key value store for TurboWarp.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'Async Input',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-async-input/refs/heads/main/dist/async-input.js',
        iconURL: defaultExtensionIcon,
        description: 'Bind keyboard and current-sprite pointer input to Temporary Variables runtime variables.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp OpenAI Realtime API',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-openai-realtime-api/refs/heads/main/dist/turbowarp-openai-realtime-api.js',
        iconURL: defaultExtensionIcon,
        description: 'Talk with the OpenAI Realtime API from TurboWarp through a localhost relay.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp Jotai Adapter',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-jotai-adapter/refs/heads/main/dist/turbowarp-jotai-adapter.js',
        iconURL: defaultExtensionIcon,
        description: 'TurboWarp blocks for producing Jotai bridge JSON.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
    },
    {
        name: 'TurboWarp Example Extension',
        extensionId: 'https://raw.githubusercontent.com/kubohiroya/turbowarp-extension-template/refs/heads/main/dist/example-extension.js',
        iconURL: defaultExtensionIcon,
        description: 'A TypeScript-based TurboWarp extension.',
        featured: true,
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        tags: ['uncategorized'],
        extDeveloper: 'Hiroya Kubo.'
	},
    {     // Lemon
        name: 'SQLSnap! Fileshare',
        extensionId: 'https://bludisanlemon.github.io/lemons-gallery/extensions/Bitter_130/SQLSnapFileshare.js',
        iconURL: 'https://bludisanlemon.github.io/lemons-gallery/images/Bitter_130/SQLSnapFileshare.png',
        description: 'Port of the SQLSnap! Fileshare extension for cloud file share utilization.',
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        featured: true,
        tags: ['Lemons Gallery'],
        extDeveloper: 'Bitter_160.'
    },
    {
        name: 'Weather API',
        extensionId: 'https://bludisanlemon.github.io/lemons-gallery/extensions/Lemon/WeatherAPI.js',
        iconURL: 'https://bludisanlemon.github.io/lemons-gallery/images/Lemon/WeatherAPI.png',
        description: 'Get weather information of a place using the Weather API.',
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        featured: true,
        tags: ['Lemons Gallery'],
        extDeveloper: 'BludIsAnLemon, 0znzw.'
    },
    {
        name: 'Screenshot (Slow)',
        extensionId: 'https://bludisanlemon.github.io/lemons-gallery/extensions/Lemon/screenshot.js',
        iconURL: 'https://bludisanlemon.github.io/lemons-gallery/images/Lemon/screenshot.png',
        description: 'Screenshot the entire page in one click.',
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        featured: true,
        tags: ['Lemons Gallery'],
        extDeveloper: 'BludIsAnLemon.'
    },
    {
        name: 'Auto Clicker Detection',
        extensionId: 'https://bludisanlemon.github.io/lemons-gallery/extensions/Lemon/autoclick_detect.js',
        iconURL: 'https://bludisanlemon.github.io/lemons-gallery/images/Lemon/autoclick_detect.png',
        description: 'Easily detect auto clickers.',
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        featured: true,
        tags: ['Lemons Gallery'],
        extDeveloper: 'BludIsAnLemon.'
    },
    {
        name: 'Live Keyboard Input',
        extensionId: 'https://bludisanlemon.github.io/lemons-gallery/extensions/silly%20software/LiveKeyboard.js',
        iconURL: defaultExtensionIcon,
        description: 'Get keyboard input from the user, as if they were typing in a textbox!',
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        featured: true,
        tags: ['Lemons Gallery'],
        extDeveloper: 'silly software.'
    },
    {
        name: 'URL Music extension',
        extensionId: 'https://bludisanlemon.github.io/lemons-gallery/extensions/silly%20software/URL_music.js',
        iconURL: defaultExtensionIcon,
        description: 'Play, pause, seek, set the volume and get data about songs from URL-s!',
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        featured: true,
        tags: ['Lemons Gallery'],
        extDeveloper: 'silly software.'
    },
    {
        name: 'IndexedDB',
        extensionId: 'https://bludisanlemon.github.io/lemons-gallery/extensions/silly%20software/IndexedDB.js',
        iconURL: 'https://bludisanlemon.github.io/lemons-gallery/images/silly%20software/indexedDB.png',
        description: 'Save more than 5mb of data locally!',
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        featured: true,
        tags: ['Lemons Gallery'],
        extDeveloper: 'silly software.'
    },
    {
        name: 'TurboAST',
        extensionId: 'https://bludisanlemon.github.io/lemons-gallery/extensions/Lemon/TurboAST.js',
        iconURL: 'https://bludisanlemon.github.io/lemons-gallery/images/Lemon/TurboAST.png',
        description: 'AST creation made easier.',
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        featured: true,
        tags: ['Lemons Gallery'],
        extDeveloper: 'BludIsAnLemon.'
    },
    {
        name: 'Waveforms',
        extensionId: 'https://bludisanlemon.github.io/lemons-gallery/extensions/Lemon/Waveforms.js',
        iconURL: 'https://bludisanlemon.github.io/lemons-gallery/images/Lemon/Waveforms.png',
        description: 'Use real time waveform calculations in your project.',
        insetIconURL: unknownsmallicon,
        customInsetColor: '#000000',
        featured: true,
        tags: ['Lemons Gallery'],
        extDeveloper: 'BludIsAnLemon, Mistium, 0znzw.'
	},
    {    // axolay
        name: 'HTML',
        extensionId: 'https://greedyallay.github.io/extensions/resources/extensions/html.js',
        iconURL: 'https://greedyallay.github.io/extensions/resources/html.png',
        insetIconURL: unknownsmallicon,
        description: 'Create, style, and manage interactive HTML overlay elements directly on the stage.',
        featured: true,
        tags: ['allay']
    },
    {
        name: 'Tiles (UPDATED)',
        extensionId: 'https://greedyallay.github.io/extensions/resources/extensions/tiles.js',
        iconURL: 'https://greedyallay.github.io/extensions/resources/tiles.png"',
        insetIconURL: unknownsmallicon,
        description: 'Build scrollable grids of interactive cards with titles, descriptions, thumbnails, and custom CSS styling.',
        featured: true,
        tags: ['allay']
    },
    {
        name: 'On-screen Controls',
        extensionId: 'https://greedyallay.github.io/extensions/resources/extensions/controls.js',
        iconURL: 'https://greedyallay.github.io/extensions/resources/controls.png',
        insetIconURL: unknownsmallicon,
        description: 'Customisable multitouch controls for any game.',
        featured: true,
        tags: ['allay']
    },
    {
        name: 'Simple Console',
        extensionId: 'https://greedyallay.github.io/extensions/resources/extensions/console.js',
        iconURL: 'https://greedyallay.github.io/extensions/resources/console.png"',
        insetIconURL: unknownsmallicon,
        description: 'Display an on-screen text console overlay for logging messages and prompting user input.',
        featured: true,
        tags: ['allay']
    },
    {
        name: 'Ollama',
        extensionId: 'https://greedyallay.github.io/extensions/resources/extensions/ollama.js',
        iconURL: 'https://greedyallay.github.io/extensions/resources/ollama.png"',
        insetIconURL: unknownsmallicon,
        description: 'Send prompts to local or remote Ollama AI models and customize system messages.',
        featured: true,
        tags: ['allay']
    },
    {
        name: 'Simple Hashing',
        extensionId: 'https://greedyallay.github.io/extensions/resources/extensions/hashing.js',
        iconURL: 'https://greedyallay.github.io/extensions/resources/hashing.png"',
        insetIconURL: unknownsmallicon,
        description: 'Generate SHA-256 cryptographic hashes from any text string.',
        featured: true,
        tags: ['allay']
	},
	{    // gvdvdxxmod
		name: 'HTML5 Elements',
        extensionId: 'html5',
		insetIconURL: gm2HTML5Small,
        iconURL: gm2HTML5Large,
        description: 'Create HTMl5 elements. Display sprite costumes out of the stage!',
        featured: true,
        credits: 'Gvbvdxx',
        tags: ['gvbvdxxmod']
    },
{
        name: 'Gvbvdxx Extras',
        extensionId: 'extra',
		iconURL: defaultExtensionIcon,
        description: 'Unfinished Gvbvdxx Mod Helper App.',
        featured: true,
        credits: 'Gvbvdxx',
        tags: ['gvbvdxxmod']
    },
{
        name: 'Website API',
        extensionId: 'websites',
		iconURL: websitesBigIcon,
        insetIconURL: websitesSmallIcon,
        description: 'Website API',
        featured: true,
        credits: 'Gvbvdxx',
        tags: ['gvbvdxxmod']
    },
{
        name: 'Websockets',
        extensionId: 'websocket',
        iconURL: wsbig,
        insetIconURL: wssmall,
        description: 'Connect to servers!',
        featured: true,
        credits: 'Gvbvdxx',
        tags: ['gvbvdxxmod']
    },
    {
        name: 'Roku',
        extensionId: 'roku',
        internetConnectionRequired: true,
        credits: 'Gvbvdxx',
        iconURL: roku,
		insetIconURL: rokuSmall,
        tags: ['gvbvdxxmod', 'iot'],
        description: 'Interact with your Roku tv via the GM2Helper software!',
        featured: true
    },
    {
        name: 'NES Emulator',
        extensionId: 'nesemulator', // update reference once file names are updated
        tags: ['gvbvdxxmod'],
        bluetoothRequired: false,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: false,
        iconURL: NESEmuThumb,
        insetIconURL: NESInsetIcon,
        description: 'Use the power of the NES emulation in GaiaMod!',
        featured: true,
        credits: 'Gvbvdxx'
    },
{
        name: 'Sound Analyser',
        extensionId: 'sndanalyser',
        iconURL: sndanalyserBig,
        description: 'Read the information about sounds playing from the project.',
        featured: true,
		tags: ['gvbvdxxmod'],
        credits: 'Gvbvdxx'
    },
	{
        name: 'User Data',
        extensionId: 'userdata',
        iconURL: userdatabig,
        insetIconURL: userdatasmall,
        description: 'Get The User\'s Data',
        featured: true,
        tags: ['gvbvdxxmod'],
        credits: 'Gvbvdxx'
	},
	{
        name: 'Audio Context',
        extensionId: 'audioctx',
        iconURL: audioctxbig,
        insetIconURL: audioctxsmall,
        description: 'Play 8-bit sounds',
        featured: true,
        tags: ['gvbvdxxmod'],
        credits: 'Gvbvdxx'
	},
{
        name: 'Beepbox Synth',
        extensionId: 'beepboxsynth',
        iconURL: beepboxbig,
        insetIconURL: beepboxsmall,
        description: 'Play beepbox songs',
        featured: true,
        tags: ['gvbvdxxmod'],
        credits: 'Gvbvdxx'
	},
	 {
        name: 'Better Audio',
        extensionId: 'betteraudio',
        iconURL: betteraudioBigIcon,
        insetIconURL: betteraudioSmallIcon,
        description: 'etter Audio For Scratch',
        featured: true,
        tags: ['gvbvdxxmod'],
        credits: 'Gvbvdxx'
	},
	 {
        name: 'JS (GM2)',
        extensionId: 'dialogs',
        iconURL: jsDialogsBigIcon,
        insetIconURL: jsDialogsSmallIcon,
        description: 'JS Blocks',
        featured: true,
        tags: ['gvbvdxxmod'],
        credits: 'Gvbvdxx'
	},
    {
        name: 'speech4pc',
        extensionId: 'speech4pc',
        iconURL: speech4pcDialogsBigIcon,
        insetIconURL: speech4pcDialogsSmallIcon,
        description: 'Pc Version Of Text To Speech.',
        featured: true,
        tags: ['gvbvdxxmod'],
        credits: 'Gvbvdxx'
	},
	{    // others
        name: 'App Utilities',
        extensionId: 'appmaker',
        iconURL: appMakerIconURL,
		insetIconURL: appMakerInsetIconURL,
        credits: 'LibreKitten',
        tags: ['othermods'],
        description: 'Develop apps in GaiaMod.',
        featured: true
    },
	{
        name: 'Miku Hatsune Block',
        extensionId: 'https://m.ccw.site/user_projects_assets/c5eb4c7b755a7b739e6699b72e281194.js',
        iconURL: 'https://m.ccw.site/works-covers/50973288-24ef-4017-b0c4-44541deac7ad.PNG',
        credits: 'Lumi',
        tags: ['othermods', 'gandiide'],
		insetIconURL: ccwIcon,
        description: 'Opens a Miku link.',
        featured: true
    },
	{
        name: 'Smart Lumies',
        extensionId: 'smartLumies',
        collaborator: 'PlusPlus',
        iconURL: smartLumiesIconURL,
        insetIconURL: smartLumiesInsetIconURL,
        description: 'Have fun with Smart Lumies Cube in GaiaMod!',
		tags: ['othermods', 'iot'],
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: false,
        useAutoScan: false,
        connectionIconURL: smartLumiesConnectionIconURL,
        connectionSmallIconURL: smartLumiesConnectionSmallIconURL,
        connectionTipIconURL: smartLumiesConnectionTipIconURL,
        connectingMessage: 'Have your Cube nearby.',
        helpLink: 'https://smartlumies.com'
    },
	{
        name: 'Magic Blue UU',
        extensionId: 'magicBlueUU',
        collaborator: 'PlusPlus',
        iconURL: magicBlueUUIconURL,
        insetIconURL: magicBlueUUInsetIconURL,
		tags: ['othermods', 'hardware', 'iot'],
        description: (
            <FormattedMessage
                defaultMessage='Magic Blue UU extension.'
                description='Description for the Magic Blue UU extension'
                id='gui.extension.magicBlueUU.description'
            />
        ),
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: false,
        useAutoScan: false,
        connectingMessage: (
            <FormattedMessage
                defaultMessage='Connecting'
                description='Have your Magic Blue UU nearby.'
                id='gui.extension.magicBlueUU.connectingMessage'
            />
        )
    },
	{
        name: 'Kobold AI',
        extensionId: 'https://p7scratchextensions.pages.dev/ext/KoboldAI/main.js',
        extDeveloper: 'Pooiod7',
        description: 'Generate text and images for free with the power of The Horde',
        iconURL: 'https://p7scratchextensions.pages.dev/ext/KoboldAI/cover.svg',
        tags: ['othermods', 'ai'],
        internetConnectionRequired: true,
        featured: true
    },
	{
        name: 'Extension Management',
        extensionId: 'https://m.ccw.site/user_projects_assets/24420f3b76f6558800327563e5dcce9c.js',
        iconURL: 'https://m.ccw.site/works-covers/d117e69e-dad0-4390-b86c-0056a4992836.png',
        credits: 'Unknown',
        tags: ['othermods'],
		insetIconURL: ccwIcon,
        description: 'Manages extensions.',
        featured: true
    },
	{
        name: 'Ohbot',
        extensionId: 'ohbot',
        iconURL: ohbotIconURL,
        insetIconURL: ohbotInsetIconURL,
		credits: 'Ohbot',
		tags: ['othermods', 'hardware', 'iot'],
        description: 'Control your Ohbot',
        featured: true
    },
	{
        name: 'Marty the Robot',
        extensionId: 'marty',
        collaborator: 'Robotical',
        iconURL: 'https://scratch3beta.robotical.io/static/assets/f1f767c70b08089a3940f35ebfdc315e.png',
        insetIconURL: 'https://scratch3beta.robotical.io/static/assets/825efb8616528b0a1ed8fe7d6f325408.svg',
        description: 'Play and program with Marty.',
        tags: ['othermods', 'hardware', 'iot'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: true
	},
	{
        name: 'Cozmo',
        extensionId: 'cozmo',
        tags: ['cognimates', 'othermods'],
		isNew: false,
        iconURL: require('../extensions/cognimates/cozmo-ext.png'),
		insetIconURL: require('../extensions/cognimates/cozmo-small.jpg'),
		customInsetColor: '#FFFFFF',
		collaborator: 'Anki',
        description: 'Play with Cozmo in PotentiaMod.',
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: 'Tinkibot',
        extensionId: 'tinkibot',
		tags: ['othermods'],
		isNew: false,
        iconURL: require('../extensions/tinkibot/tinkibot.png'),
		insetIconURL: require('../extensions/tinkibot/tinkimo-small.png'),
		customInsetColor: '#FFFFFF',
		collaborator: 'Tinkimo',
        description: 'Control one or more Tinkibots',
        featured: true,
        internetConnectionRequired: false,
        incompatibleWithScratch: true
    },
  {
    name: 'Google Maps',
    extensionId: "googleMap",
    collaborator: "Champierre, TYiC",
	tags: ['othermods'],
	isNew: false,
	iconURL: require('../extensions/googleMap/googleMap.png'),
	insetIconURL: require('../extensions/googleMap/googleMap-small.png'),
    description: 'Display geographic location using the latitude and longitude coordinates (Experimental).',
    featured: true,
    disabled: false,
    internetConnectionRequired: true,
    useAutoScan: false,
    helpLink: "https://github.com/estea8968/scratch3-internet",
        incompatibleWithScratch: true
  },
	{
        name: 'Ruby',
        extensionId: 'ruby',
        tags: ['othermods'],
		isNew: false,
        iconURL: require('../extensions/smalruby-ruby/smalruby-ruby.svg'),
	    insetIconURL: require('../extensions/smalruby-ruby/smalruby-ruby-small.svg'),
		collaborator: 'SmallRuby',
        description: 'Use Ruby methods in PotentiaMod.',
        featured: true,
        disabled: false,
        bluetoothRequired: false,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: false,
        useAutoScan: false,
        incompatibleWithScratch: true
    },
	{
        name: 'Alexa',
        extensionId: 'alexa',
        tags: ['cognimates', 'othermods'],
		isNew: false,
        iconURL: require('../extensions/cognimates/Alexa_extension.png'),
		collaborator: 'Amazon',
        description: 'Talk to Alexa in PotentiaMod.',
        featured: true,
        incompatibleWithScratch: true
    },
  {
    name:'Google Sheets',
    extensionId: "rwGoogle",
    collaborator: "estea chen, TYiC",
	tags: ['othermods'],
	isNew: false,
    iconURL: require('../extensions/rwgoogle/rwgoogle.png'),
	insetIconURL: require('../extensions/rwgoogle/clound-small.png'),
    description: 'Read and write Google Sheets and Google Forms.',
    featured: true,
    disabled: false,
    // bluetoothRequired: false,
    internetConnectionRequired: true,
    // launchPeripheralConnectionFlow: false,
    useAutoScan: false,
    helpLink: "https://github.com/estea8968/scratch3-internet",
        incompatibleWithScratch: true
  },
	{
        name: 'QR Code',
        extensionId: 'qrcode',
        tags: ['othermods'],
		isNew: false,
        collaborator: 'Sugiura Lab',
        iconURL: require('../extensions/qrcode/qrcode.png'),
		insetIconURL: require('../extensions/qrcode/qrcode-small.svg'),
		description: 'Scans things with a QR Code extension.',
        featured: true,
        disabled: false,
        internetConnectionRequired: false,
        bluetoothRequired: false,
        incompatibleWithScratch: true
    },
	{
    name: "LineNotify",
    extensionId: "linenotify",
    collaborator: "estea chen",
	tags: ['othermods'],
	isNew: false,
    iconURL: require('../extensions/linenotify/linenotify.svg'),
	insetIconURL: require('../extensions/linenotify/linenotify_small.svg'),
    description: "Use Line Notify to send messages.",
    featured: true,
    disabled: false,
    internetConnectionRequired: true,
    bluetoothRequired: false,
    incompatibleWithScratch: true
  },
	{
        name: 'KidsBoard',
        extensionId: 'kidsboard',
        collaborator: 'Nekoma Manufacturing',
        iconURL: require('../extensions/kidsboard/kidsboard.svg'),
	    insetIconURL: require('../extensions/kidsboard/kidsboard-small.svg'),
		tags: ['othermods'],
		isNew: false,
        description: 'Connect KidsBoard via Bluetooth to operate the LEDs, buttons, speaker, and sensors.',
        featured: true,
        bluetoothRequired: true,
        incompatibleWithScratch: true
    },
	{
        name: 'EIM Messaging',
        extensionId: 'eim',
        iconURL: require('../extensions/eim/illustration.jpg'),
		insetIconURL: require('../extensions/eim/small.svg'),
        tags: ['othermods'],
		isNew: false,
		collaborator: 'CodeLab',
        description: 'Everything is a mesage! Contains capabilities of all the other extensions.',
        featured: true,
        incompatibleWithScratch: true
    }, 
	{
        name: 'Face Emotion Sensing',
        extensionId: 'poseFace',
        tags: ['othermods'],
		isNew: false,
        iconURL: require('../extensions/poseFace/pose-face.png'),
		insetIconURL: require('../extensions/poseFace/pose-face-small.svg'),
		collaborator: 'Raise Playground',
        description: 'Sense face movement with the camera with added emotion detection.',
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: 'Body Sensing',
        extensionId: 'poseBody',
        tags: ['othermods'],
		isNew: false,
        iconURL: require('../extensions/poseBody/pose-body.png'),
		insetIconURL: require('../extensions/poseBody/pose-body-small.svg'),
		collaborator: 'Raise Playground',
        description: 'Sense body position with the camera.',
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: 'Hand Sensing',
        extensionId: 'poseHand',
        tags: ['othermods'],
		isNew: false,
        iconURL: require('../extensions/poseHand/pose-hand.png'),
		insetIconURL: require('../extensions/poseHand/pose-hand-small-3.svg'),
		collaborator: 'Raise Playground',
        description: 'Sense hand position with the camera.',
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: 'Object Detection',
        extensionId: 'objectDetection',
		tags: ['othermods'],
		isNew: false,
        iconURL: require('../extensions/objectDetection/objectdetection.png'),
		insetIconURL: require('../extensions/objectDetection/objectdetectionsmall.svg'),
        description: 'Detect and identify objects in the camera view.',
		collaborator: 'Raise Playground',
        featured: true,
        incompatibleWithScratch: true
    },
	{
    name: "Text Sentiment",
    extensionId: "textSentiment",
    collaborator: "TYiC",
	tags: ['othermods'],
	isNew: false,
    iconURL: require('../extensions/textSentiment/textSentiment.png'),
	insetIconURL: require('../extensions/textSentiment/textSentiment-small.png'),
    description: "Text Sentiment.",
    featured: true,
    disabled: false,
    internetConnectionRequired: true,
    useAutoScan: false,
    helpLink: "https://github.com/estea8968/scratch3-internet",
    incompatibleWithScratch: true
  },
  {
        name: 'Smart Lights',
        extensionId: 'hue',
        tags: ['cognimates', 'othermods'],
		isNew: false,
        iconURL: require('../extensions/cognimates/Hue_extension.png'),
		collaborator: 'Cognimates',
        description: 'Blocks used for changing and modifying lights.',
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: 'Feelings',
        extensionId: 'sentiment',
        tags: ['cognimates', 'othermods'],
		isNew: false,
        iconURL: require('../extensions/cognimates/sentiment_ext.png'),
		insetIconURL: require('../extensions/cognimates/sentiment-small.svg'),
		collaborator: 'Cognimates',
        description: 'Detects feelings',
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: 'Wemo',
        extensionId: 'wemo',
        tags: ['cognimates', 'othermods'],
		isNew: false,
        iconURL: require('../extensions/cognimates/wemo_ext.png'),
		collaborator: 'Cognimates',
        description: 'Play with Wemo in PotentiaMod.',
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: (
            <FormattedMessage
                defaultMessage="HighClass"
                description="Name of HighClass extension"
                id="sn.hc.name"
            />
        ),
        extensionId: 'hc',
		tags: ['othermods'],
		isNew: false,
		collaborator: 'Cubix Entertainment',
        iconURL: require('../extensions/hc/hc.svg'),
	    insetIconURL: require('../extensions/hc/hc-small.svg'),
        description: (
            <FormattedMessage
                defaultMessage="Special Blocks that make development alot easier. Also compatible with PotentiaMod."
                description="Description of HighClass extension"
                id="sn.hc.description"
            />
        ),
        featured: true,
        incompatibleWithScratch: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Snap"
                description="Name of Snext Audio Player extension"
                id="sn.snap.name"
            />
        ),
        extensionId: 'snap',
		tags: ['othermods'],
		isNew: false,
		collaborator: 'Cubix Entertainment',
        iconURL: require('../extensions/snap/snap.svg'),
	    insetIconURL: require('../extensions/snap/snap-small.svg'),
        description: (
            <FormattedMessage
                defaultMessage="SNext Audio Player or SNAP is an extension developed to allow developers to play audio from an external source."
                description="Description of SNext Audio Player extension"
                id="sn.snap.description"
            />
        ),
        featured: true,
        internetConnectionRequired: true,
        incompatibleWithScratch: true
    },
	{
        name: (
            <FormattedMessage
                defaultMessage="Robobo"
                description="Robobo 3.0 Extension"
                id="gui.extension.robobo.name"
            />
        ),
        extensionId: 'robobo',
        iconURL: require('../extensions/robobo/robobo.png'),
	    insetIconURL: require('../extensions/robobo/robobo-small.svg'),
		tags: ['othermods'],
		isNew: false,
		collaborator: 'MINT',
        description: (
            <FormattedMessage
                defaultMessage="Robobo extension."
                description="Description for the 'Music' extension"
                id="gui.extension.robobo.description"
            />
        ),
        featured: true,
        internetConnectionRequired: true,
        incompatibleWithScratch: true
    },    
	{
    name: 'LEGO Mario',
    extensionId: 'legoMario',
    collaborator: 'bricklife',
    iconURL: require('../extensions/legomario/legomario.png'),
    insetIconURL: require('../extensions/legomario/legomario-small.svg'),
    description: 'Know what he\'s doing!',
	tags: ['othermods'],
	isNew: false,
    featured: true,
    disabled: false,
    bluetoothRequired: true,
    internetConnectionRequired: true,
    launchPeripheralConnectionFlow: true,
    useAutoScan: true,
    connectionIconURL: require('../extensions/legomario/legomario-illustration.svg'),
    connectionSmallIconURL: require('../extensions/legomario/legomario-small.svg'),
    connectionTipIconURL: require('../extensions/legomario/legomario-button-illustration.svg'),
    connectingMessage: 'Connecting',
    helpLink: 'https://scratch.mit.edu/boost',
    incompatibleWithScratch: true
    },
	{
    name: 'LEGO Luigi',
    extensionId: 'legoLuigi',
    collaborator: 'bricklife',
    iconURL: require('../extensions/legoluigi/legoluigi.png'),
    insetIconURL: require('../extensions/legoluigi/legoluigi-small.svg'),
    description: 'Know what he\'s doing!',
	tags: ['othermods'],
	isNew: false,
    featured: true,
    disabled: false,
    bluetoothRequired: true,
    internetConnectionRequired: true,
    launchPeripheralConnectionFlow: true,
    useAutoScan: true,
    connectionIconURL: require('../extensions/legoluigi/legoluigi-illustration.svg'),
    connectionSmallIconURL: require('../extensions/legoluigi/legoluigi-small.svg'),
    connectionTipIconURL: require('../extensions/legoluigi/legoluigi-button-illustration.svg'),
    connectingMessage: 'Connecting',
    helpLink: 'https://scratch.mit.edu/boost',
    incompatibleWithScratch: true
    },
	{
    name: 'LEGO Peach',
    extensionId: 'legoPeach',
    collaborator: 'bricklife',
    iconURL: require('../extensions/legopeach/legopeach.png'),
    insetIconURL: require('../extensions/legopeach/legopeach-small.svg'),
    description: 'Know what she\'s doing!',
	tags: ['othermods'],
	isNew: false,
    featured: true,
    disabled: false,
    bluetoothRequired: true,
    internetConnectionRequired: true,
    launchPeripheralConnectionFlow: true,
    useAutoScan: true,
    connectionIconURL: require('../extensions/legopeach/legopeach-illustration.svg'),
    connectionSmallIconURL: require('../extensions/legopeach/legopeach-small.svg'),
    connectionTipIconURL: require('../extensions/legopeach/legopeach-button-illustration.svg'),
    connectingMessage: 'Connecting',
    helpLink: 'https://scratch.mit.edu/boost',
    incompatibleWithScratch: true
    },
	{
		    name: 'CloudLink Ω',
            extensionId: 'https://snail-ide.js.org/clomega.js',
            tags: ['penguinmod', 'turbowarp'],
            iconURL: clomegaIcon,
            description: 'Register and login to accounts via Cloud Link 5 (WIP Extension!!!)',
            featured: true,
            extDeveloper: 'MikeDev',
            internetConnectionRequired: false
        },
        {
            name: 'CloudLink 5',
            extensionId: 'https://snail-ide.js.org/cl5.js',
            tags: ['penguinmod', 'turbowarp'],
            insetIconURL: cloudlinkIcon,
            iconURL: clfiveIcon,
            description: 'A powerful websocket extension for Scratch with account systems, and much more to offer. (WIP Extension!!!)',
            featured: true,
            extDeveloper: 'MikeDev',
            internetConnectionRequired: false
	},
    {
        name: 'Assets Store',
        extensionId: 'https://raw.githubusercontent.com/bahr-projects/bahr-projects.github.io/refs/heads/main/turbostore/versions/v0.1.js',
        iconURL: defaultExtensionIcon,
        insetIconURL: unknownsmallicon,
        description: 'Browse, search, and add community costumes, sounds, sprites, and extensions directly into your project.',
        featured: false,
        tags: ['othermods']
    },
    {
        name: 'Snap! Utilities',
        extensionId: 'https://raw.githubusercontent.com/PenguinModding/PenguinModding.github.io/main/hosted-extensions/cattos-extension.xml',
        iconURL: defaultExtensionIcon,
        insetIconURL: unknownsmallicon,
        description: 'Adds Snap! custom blocks for dictionaries, vectors, set operations, error handling, and advanced list utilities.',
        featured: false,
        tags: ['othermods']
    },
    {
        name: 'Threads',
        extensionId: 'https://raw.githubusercontent.com/the-can-of-soup/pm_threads/main/soup_threads.js',
        iconURL: defaultExtensionIcon,
        insetIconURL: unknownsmallicon,
        description: 'Take full control of the sequencer so you can fix all of those pesky one-frame-off bugs.',
        featured: false,
        tags: ['othermods']
    },
    {
        name: 'Speech to Text',
        extensionId: 'https://raw.githubusercontent.com/PenguinModding/PenguinModding.github.io/main/hosted-extensions/wiis-extension.js',
        iconURL: defaultExtensionIcon,
        insetIconURL: unknownsmallicon,
        description: 'Continuously transcribe spoken audio into text using browser speech recognition.',
        featured: false,
        tags: ['othermods']
    },
    {
        name: 'Image Utils',
        extensionId: 'https://raw.githubusercontent.com/PenguinModding/PenguinModding.github.io/main/hosted-extensions/image-utils.js',
        iconURL: defaultExtensionIcon,
        insetIconURL: unknownsmallicon,
        description: 'Create, edit, blend, and manipulate pixel images, textures, and gradients.',
        featured: false,
        tags: ['othermods']
    },
    {
        name: 'Mutable Objects',
        extensionId: 'https://raw.githubusercontent.com/PenguinModding/PenguinModding.github.io/main/hosted-extensions/mutable-objects.js',
        iconURL: defaultExtensionIcon,
        insetIconURL: unknownsmallicon,
        description: 'Combine all of the benefits of Lists and Arrays, and more! Supports infinite recursion and has cross-compat with Arrays and Iterators.',
        featured: false,
        tags: ['othermods']
	},
	{
        name: 'Ada Browser',
        tags: ['othermods'],
        extensionId: 'adabrowser',
        iconURL: 'https://www.adacraft.org/studio/static/assets/40998229311219c2117265d5e4bd9745.png',
        insetIconURL: 'https://www.adacraft.org/studio/static/assets/f1fe0bbe960a0d60c783b111c84b837e.svg',
        description: 'Some new blocks to interact with the browser',
        credits: 'Adacraft',
        featured: true
    },
	{
        name: 'Adacraft GIF',
        extensionId: 'gif',
        tags: ['othermods'],
        iconURL: 'https://www.adacraft.org/studio/static/assets/e482db7668b6f6bbc8ce5223e4427e96.png',
        insetIconURL: 'https://www.adacraft.org/studio/static/assets/bbb78885842b3cd65078881647f674f2.svg',
        description: 'Some new blocks to encode GIF files.',
        credits: 'Adacraft',
        featured: true
    },
	{
        name: 'Echidna',
        extensionId: 'echidna',
        collaborator: 'echidna',
        iconURL: echidnaIconURL,
        insetIconURL: echidnaInsetIconURL,
        description: (
            <FormattedMessage
                defaultMessage="Connect your projects with the world."
                description="Description for the 'echidna' extension"
                id="gui.extension.echidna.description"
            />
        ),
        featured: true,
		tags: ['othermods', 'iot'],
        helpLink: 'http://echidna.es/'
    },
	{
        name: 'scratch2maqueen',
        extensionId: 'scratch2maqueen', // update reference once file names are updated
        tags: ['othermods', 'hardware', 'iot'],
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: true,
        iconURL: 'https://raw.githubusercontent.com/champierre/scratch2maqueen/master/scratch-gui/src/lib/libraries/extensions/scratch2maqueen/scratch2maqueen.png',
        insetIconURL: 'https://raw.githubusercontent.com/champierre/scratch2maqueen/master/scratch-gui/src/lib/libraries/extensions/scratch2maqueen/scratch2maqueen-small.png',
        description: 'Control DFRobot Maqueen.',
        featured: true,
        credits: 'Vernier',
    },
	{
        name: 'ChatGPT2Scratch',
        extensionId: 'chatgpt2scratch',
        iconURL: chatgpt2scratchIconURL,
        insetIconURL: chatgpt2scratchInsetIconURL,
        credits: 'ichiroc',
        featured: true,
        bluetoothRequired: false,
        internetConnectionRequired: true,
        tags: ['othermods', 'ai'],
        description: 'Interact with ChatGPT in Scratch!',
        featured: true
    },
    {
        name: 'ML2Scratch',
        extensionId: 'ml2scratch',
        iconURL: ml2scratchIconURL,
        insetIconURL: ml2scratchInsetIconURL,
		credits: 'champierre',
        featured: true,
        bluetoothRequired: false,
        internetConnectionRequired: true,
        tags: ['othermods', 'ai'],
        description: 'Lets you train with Machine Learning blocks.',
        featured: true
    },
    {
        name: 'TM2Scratch',
        extensionId: 'tm2scratch',
        iconURL: tm2scratchIconURL,
        insetIconURL: tm2scratchInsetIconURL,
		credits: 'Tsukurusha, YengawaLab and Google',
        featured: true,
        bluetoothRequired: false,
        internetConnectionRequired: true,
        tags: ['othermods', 'ai'],
        description: 'Lets you train with images and audio.',
        featured: true
    },
    {
        name: 'TMPose2Scratch',
        extensionId: 'tmpose2scratch',
        iconURL: tmpose2scratchIconURL,
        insetIconURL: tmpose2scratchInsetIconURL,
		credits: 'champierre',
        featured: true,
        bluetoothRequired: false,
        internetConnectionRequired: true,
        tags: ['othermods', 'ai'],
        description: 'Lets you train with poses.',
        featured: true
    },
    {
        name: 'HandPose2Scratch',
        extensionId: 'handpose2scratch',
        credits: 'champierre',
        description: 'Hand tracking in Scratch.',
        iconURL: handpose2scratchIconURL,
        insetIconURL: handpose2scratchInsetIconURL,
        tags: ['othermods', 'ai'],
        internetConnectionRequired: true,
        featured: true
    },	
    {
        name: 'Posenet2Scratch',
        extensionId: 'posenet2scratch',
        iconURL: posenet2scratchIconURL,
        insetIconURL: posenet2scratchInsetIconURL,
        credits: 'champierre',
        featured: true,
        bluetoothRequired: false,
        internetConnectionRequired: true,
        tags: ['othermods', 'ai'],
        description: 'Detect human poses quickly and accurately with a normal WebCam without using a special device',
        featured: true
    },
    {
        name: 'Facemesh2scratch',
        extensionId: 'facemesh2scratch',
        iconURL: facemesh2scratchIconURL,
        insetIconURL: facemesh2scratchInsetIconURL,
        credits: 'champierre',
        internetConnectionRequired: true,
        tags: ['othermods', 'ai'],
        description: 'Use facetracking in your projects!',
        featured: true
    },
    {
        name: 'Scratch2WebSerialAPI',
        extensionId: 'scratch2webserialapi',
        iconURL: scratch2webserialapiIconURL,
        insetIconURL: scratch2webserialapiInsetIconURL,
        credits: 'champierre',
        internetConnectionRequired: true,
        tags: ['othermods', 'iot'],
        description: 'Do more complex things with hardware via the serial ports.',
        featured: true
    },
    {
        name: 'ImageClassifer2Scratch',
        extensionId: 'ic2scratch',
        iconURL: ic2scratchIconURL,
        insetIconURL: ic2scratchInsetIconURL,
        credits: 'champierre',
        internetConnectionRequired: true,
        tags: ['othermods', 'ai'],
        description: 'Image Classification Blocks.',
        featured: true
    },
	{
        name: 'Extension Manager',
        extensionId: 'https://gaiamod-main.github.io/extensions/GaiaWindWave90/extensionManager.js',
        iconURL: 'https://cicpowerbox.us/wp-content/uploads/2021/08/CIC-POWERBOX-CROSSOVER-3.png',
        credits: 'soiz1, with modifications by GaiaWindWave90',
        tags: ['othermods'],
        description: 'Manages extensions.',
        internetConnectionRequired: false,
        featured: true
    },
 {
        name: 'Bluetooth Request',
        extensionId: 'https://bludisanlemon.github.io/lemons-gallery/extensions/Lemon/bluetooth.js',
        credits: 'BludIsAnLemon',
        iconURL: 'https://bludisanlemon.github.io/lemons-gallery/images/Lemon/bluetooth.png',
        tags: ['othermods', 'Lemons Gallery'],
        description: "Allows you to send out bluetooth requests to nearby bluetooth devices.",
        internetConnectionRequired: false,
        featured: true
    },
	
    {
        name: 'XML',
        extensionId: 'jwXML',
        iconURL: jwXMLExtensionIcon,
        tags: ['penguinmod', 'datamgmt'],
        description: 'Creating, parsing and modifying XML data.',
        extDeveloper: 'jwklong',
        featured: true
	},
    {
        name: 'LEGO Duplo Train',
        extensionId: 'duploTrain',
        collaborator: 'bricklife',
        iconURL: 'https://bricklife.com/scratch-gui/static/assets/12fd44910fedc5b99761e024ddf05c59.png',
        insetIconURL: 'https://bricklife.com/scratch-gui/static/assets/4e8df03eb146bd7f93b355c62450029b.svg',
        description: 'Build and control your train!',
        tags: ['othermods', 'hardware', 'iot'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: true

    },
{
        name: 'LEGO Powered Up',
        extensionId: 'poweredUp',
        collaborator: 'bricklife',
        iconURL: 'https://bricklife.com/scratch-gui/static/assets/27d60d6cf54cf80ce2bbb8493e43262e.png',
        insetIconURL: 'https://bricklife.com/scratch-gui/static/assets/9a7b1e04a4d5afda42d2d4bb2de61247.svg',
        description: 'Build with motors and sensors!',
        tags: ['othermods', 'hardware', 'iot'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: true
    },
    {
        name: 'LEGO SPIKE Prime',
        extensionId: 'spikePrime',
        collaborator: 'bricklife',
        iconURL: spikePrimeIconURL,
        insetIconURL: spikePrimeInsetIconURL,
        description: 'LEGO SPIKE Prime extension.',
		tags: ['othermods', 'hardware', 'iot'],
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: true,
        useAutoScan: false,
        connectionIconURL: spikePrimeConnectionIconURL,
        connectionSmallIconURL: spikePrimeConnectionSmallIconURL,
        connectingMessage: 'Connecting',
        helpLink: 'https://github.com/bricklife/scratch-lego-bluetooth-extensions'
    },
	 {
        name: 'ELLabs Extension',
        extensionId: 'ellabsextension',
        iconURL: ExtensionIconURL,
        insetIconURL: ExtensionInsetIconURL,
		collaborator: 'ishakboufatah',
        description: 'ELLabs Scratch extension',
		tags: ['othermods', 'iot'],
        featured: true,
        disabled: false
    },
	{
        name: 'Zumi AI (with dongle)',
        extensionId: 'zumiAIS',
        collaborator: 'ROBOLINK',
        iconURL: esp32SerialIconURL,
        insetIconURL: esp32SerialInsetIconURL,
        description: (
            <FormattedMessage
                id='gui.extension.zumiAIS.description'
                defaultMessage='Zumi AI for Scratch 3 with Bluetooth'
            />
        ),
        featured: true,
        disabled: false,
        bluetoothRequired: false,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: false,
        useAutoScan: false,
		tags: ['othermods', 'hardware', 'ai', 'iot'],
        connectionIconURL: esp32SerialConnectionIconURL,
        connectionSmallIconURL: esp32SerialConnectionSmallIconURL,
        connectingMessage: 'connecting...', //

        helpLink: 'https://your-custom-help-link.com'
    },

    {
        name: 'Zumi AI (with bluetooth)',
        extensionId: 'zumiAIB',
        collaborator: 'ROBOLINK',
        iconURL: esp32BluetoothIconURL,
        insetIconURL: esp32BluetoothInsetIconURL,
        description: (
            <FormattedMessage
                id='gui.extension.zumiAIB.description'
                defaultMessage='Zumi AI for Scratch 3 with Bluetooth'
            />
        ),
        featured: true,
        disabled: false,
        bluetoothRequired: false,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: false,
        useAutoScan: false,
		tags: ['othermods', 'hardware', 'ai', 'iot'],
        connectionIconURL: esp32BluetoothConnectionIconURL,
        connectionSmallIconURL: esp32BluetoothConnectionSmallIconURL,
        connectingMessage: 'connecting...', // 👈

        helpLink: 'https://your-custom-help-link.com'
    },
	 {        
        name: 'PlayGo',
        extensionId: 'playgo',
        collaborator: 'tdrobotica',
        iconURL: playgoIconURL,
        insetIconURL: playgoInsetIconURL,
        description: 'Playgo Scratch extension',
		tags: ['othermods', 'hardware', 'iot'],
		internetConnectionRequired: true,
		bluetoothRequired: true,
        featured: true,        
    }, 
    {
        name: 'PlayIoT',
        extensionId: 'playiot',
        collaborator: 'tdrobotica',
        iconURL: playIoTIconURL,
        insetIconURL: playIoTInsetIconURL,
		description: 'PlayIoT Scratch extension',
		tags: ['othermods', 'hardware', 'iot'],
		internetConnectionRequired: true,
		bluetoothRequired: true,
        featured: true,        
    },
	{
        name: 'AKARI Blocks',
        extensionId: 'akariblocks',
        collaborator: 'AKARI Groups',
        iconURL: akariBlocksImage,
        insetIconURL: akariBlocksButtonImage,
        description: 'AKARI control block',
		tags: ['othermods', 'hardware', 'iot'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: false
    },
    {
        name: 'AKARI Camera',
        extensionId: 'akaricamera',
        collaborator: 'AKARI Groups',
        iconURL: akariCameraImage,
        insetIconURL: akariCameraButtonImage,
        description: 'AKARI camera block',
		tags: ['othermods', 'hardware', 'iot'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: false
    },
    {
        name: 'AKARI Blocks(Simple)',
        extensionId: 'akariblockssimple',
        collaborator: 'AKARI Groups',
        iconURL: akariBlocksSimpleImage,
        insetIconURL: akariBlocksSimpleButtonImage,
        description: 'Simple Akari blocks.',
		tags: ['othermods', 'hardware', 'iot'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: false
    },
    {
        name: 'AKARI Camera(Simple)',
        extensionId: 'akaricamerasimple',
        collaborator: 'AKARI Groups',
        iconURL: akariCameraSimpleImage,
        insetIconURL: akariCameraSimpleButtonImage,
        description: 'Simple Akari camera blocks.',
		tags: ['othermods', 'hardware', 'iot'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: false
    },
	{
        name: 'MatataBot',
        extensionId: 'matatabot',
        collaborator: 'matatalab',
        iconURL: matatabotIconURL,
        insetIconURL: matatabotInsetIconURL,
		tags: ['othermods', 'hardware', 'iot'],
        description: 'Connect your projects with the MatataBot.',
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: false,
        useAutoScan: false,
        connectionIconURL: matatabotConnectionIconURL,
        connectionSmallIconURL: matatabotConnectionSmallIconURL,
        connectingMessage: 'Connecting',
        helpLink: 'https://matatalab.com/'
    },
	{
        name: 'Vgate iCar Pro',
        extensionId: 'iCarPro',
        collaborator: 'PlusPlus',
        iconURL: iCarProIconURL,
        insetIconURL: iCarProInsetIconURL,
		tags: ['othermods', 'hardware', 'iot'],
        description: (
            <FormattedMessage
                defaultMessage='Vgate iCar Pro extension.'
                description='Description for the Vgate iCar Pro extension'
                id='gui.extension.iCarPro.description'
            />
        ),
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: false,
        useAutoScan: false,
        connectingMessage: (
            <FormattedMessage
                defaultMessage='Connecting'
                description='Have your iCar Pro nearby.'
                id='gui.extension.iCarPro.connectingMessage'
            />
        )
    },
{
        name: 'JDCode',
        extensionId: 'jdcode',
        collaborator: 'Junilab Inc.',
        iconURL: jdcodeIconURL,
        insetIconURL: jdcodeInsetIconURL,
        description: 'JDCode Drone with GaiaMod',
        featured: true,
        bluetoothRequired: true,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: true,
		tags: ['othermods', 'hardware', 'iot'],
        useAutoScan: false,
        connectionIconURL: jdcodeConnectionIconURL,
        connectionSmallIconURL: jdcodeConnectionSmallIconURL,
        connectingMessage: 'Connecting',
        helpLink: 'http://www.junilab.co.kr/sub/jdkit.php'
    },
    {
        name: 'JCBoard',
        extensionId: 'jcboard',
        collaborator: 'Junilab Inc.',
        iconURL: jcboardIconURL,
        insetIconURL: jcboardInsetIconURL,
        description: 'JCBoard with GaiaMod',
        featured: true,
        bluetoothRequired: true,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: true,
		tags: ['othermods', 'hardware', 'iot'],
        useAutoScan: false,
        connectionIconURL: jcboardConnectionIconURL,
        connectionSmallIconURL: jcboardConnectionSmallIconURL,
        connectingMessage: 'Connecting',
        helpLink: 'http://www.junilab.co.kr/sub/jcboard.php'
    },
    {
        name: 'UglyBot',
        extensionId: 'uglybot',
        collaborator: 'Junilab Inc.',
        iconURL: uglybotIconURL,
        insetIconURL: uglybotInsetIconURL,
        description: 'UglyBot with GaiaMod',
        featured: true,
        bluetoothRequired: true,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: true,
		tags: ['othermods', 'hardware', 'iot'],
        useAutoScan: false,
        connectionIconURL: uglybotConnectionIconURL,
        connectionSmallIconURL: uglybotConnectionSmallIconURL,
        connectingMessage: 'Connecting',
        helpLink: 'http://www.junilab.co.kr/sub/uglybot.php'
    },
    {
        name: 'Robodog',
        extensionId: 'robodog',
        collaborator: 'Junilab Inc.',
        iconURL: robodogIconURL,
        insetIconURL: robodogInsetIconURL,
        description: 'RoboDog with GaiaMod',
        featured: true,
        bluetoothRequired: true,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: true,
		tags: ['othermods', 'hardware', 'iot'],
        useAutoScan: false,
        connectionIconURL: robodogConnectionIconURL,
        connectionSmallIconURL: robodogConnectionSmallIconURL,
        connectingMessage: 'Connecting',
        helpLink: 'http://jcblock.co.kr'
    },
    {
        name: 'Firmtech Drone2',
        extensionId: 'firmtech',
        collaborator: 'www.codingkit.co.kr',
        iconURL: firmtechIconURL,
        insetIconURL: firmtechInsetIconURL,
        description: 'Firmtech Drone2 with GaiaMod',
        featured: true,
        bluetoothRequired: true,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: true,
		tags: ['othermods', 'hardware', 'iot'],
        useAutoScan: false,
        connectionIconURL: firmtechConnectionIconURL,
        connectionSmallIconURL: firmtechConnectionSmallIconURL,
        connectingMessage: 'Connecting',
        helpLink: 'http://www.codingkit.co.kr'
    },
    {
        name: 'AIDrone',
        extensionId: 'aidrone',
        collaborator: 'ir-brain',
        iconURL: aidroneIconURL,
        insetIconURL: aidroneInsetIconURL,
        description: 'AI Drone with GaiaMod',
        featured: true,
		tags: ['othermods', 'ai', 'hardware', 'iot'],
        bluetoothRequired: true,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: true,
        useAutoScan: false,
        connectionIconURL: aidroneConnectionIconURL,
        connectionSmallIconURL: aidroneConnectionSmallIconURL,
        connectingMessage: 'Connecting',
        helpLink: 'http://www.ir-brain.com/'
    },
    {
        name: 'AICoBot',
        extensionId: 'aicobot',
        collaborator: 'K-EdTech',
        iconURL: aicobotIconURL,
        insetIconURL: aicobotInsetIconURL,
        description: 'AICoBot with GaiaMod',
        featured: true,
		tags: ['othermods', 'ai', 'hardware', 'iot'],
        bluetoothRequired: true,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: true,
        useAutoScan: false,
        connectionIconURL: aicobotConnectionIconURL,
        connectionSmallIconURL: aicobotConnectionSmallIconURL,
        connectingMessage: 'Connecting',
        helpLink: 'http://www.k-edtech.co.kr'
    },
	{
        name: 'Scratch Emo',
        extensionId: 'emo',
        collaborator: 'Yukai Engineering Inc.',
		tags: ['othermods', 'hardware', 'iot'],
        iconURL: emoBlockImage,
        insetIconURL: emoBlockInsertIconImage,
        description: 'Play with BOCCO emo!',
        featured: true,
        disabled: false,
        internetConnectionRequired: true,
        bluetoothRequired: false,
    },
	 {
        name: 'Miss Mix A Lot',
        extensionId: 'missmixalot',
        collaborator: 'Coding Class Odense',
        iconURL: missmixalotIconURL,
        insetIconURL: missmixalotInsetIconURL,
		tags: ['othermods', 'iot'],
        description: 'Miss Mix A Lot blocks.',
        featured: true,
        disabled: false,
        internetConnectionRequired: true,
        bluetoothRequired: false,
        helpLink: 'https://codingclassodense.dk/',
    },
	{
        name: 'Snap Circuits U33',
        extensionId: 'snapCircuitsU33',
        collaborator: 'PlusPlus',
        iconURL: snapCircuitsU33IconURL,
        insetIconURL: snapCircuitsU33InsetIconURL,
		tags: ['othermods', 'hardware', 'iot'],
        description: (
            <FormattedMessage
                defaultMessage='Snap Circuits U33 extension.'
                description='Description for the Snap Circuits U33 extension'
                id='gui.extension.snapCircuitsU33.description'
            />
        ),
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: false,
        useAutoScan: false,
        connectingMessage: (
            <FormattedMessage
                defaultMessage='Connecting'
                description='Have your Snap Circuits U33 nearby.'
                id='gui.extension.snapCircuitsU33.connectingMessage'
            />
        )
	},
	{
        name: 'Kinect',
        extensionId: 'kinect',
        collaborator: 'GitBlock',
        iconURL: kinectImage,
        insetIconURL: kinectInsetImage,
        description: 'Kinect blocks.',
		tags: ['othermods', 'hardware', 'iot'],
        featured: true
	},
    {
        name: 'Kori Assistant',
        extensionId: 'kori',
        collaborator: 'OpenAI',
        iconURL: koriIconURL,
        insetIconURL: koriInsetIconURL,
		connectionIconURL: koriConnectionIconURL,
        connectionSmallIconURL: koriConnectionSmallIconURL,
		connectingMessage: 'Connecting',
        tags: ['othermods', 'ai', 'hardware', 'iot'],
        description: 'Experiment with Generative AI.',
        bluetoothRequired: true,
        internetConnectionRequired: true,
		launchPeripheralConnectionFlow: true,
		useAutoScan: false,
		helpLink: 'https://scratch.mit.edu/kori',
        featured: true
		    },
	{
        name: 'Libra',
        collaborator: 'Clipteam',
        extensionId: 'libra',
        iconURL: libraImage,
        insetIconURL: libraInsetImage,
        description: 'Libra Redlist extension.',
        featured: true,
		tags: ['othermods']
    },
	{
        name: 'ClipCC Blocks',
        collaborator: 'Clipteam',
        extensionId: 'clipblocks',
        iconURL: 'https://github.com/SoilZhu/clipcc-gui/blob/master/src/lib/libraries/extensions/clipcc/CCUnknownExtension.jpg?raw=true',
		insetIconURL: 'https://raw.githubusercontent.com/SoilZhu/clipcc-gui/5005874fe09e4431c5c7b4c006fcfc80db4d0eb8/src/lib/libraries/extensions/clipcc/CCUnknownExtension.svg',
        description: 'Clip Blocks extension.',
        featured: true,
		tags: ['othermods']
    },
		{
        name: 'Echidna',
        extensionId: 'echidna',
        collaborator: 'echidna',
        iconURL: echidnaIconURL,
        insetIconURL: echidnaInsetIconURL,
        description: (
            <FormattedMessage
                defaultMessage="Connect your projects with the world."
                description="Description for the 'echidna' extension"
                id="gui.extension.echidna.description"
            />
        ),
        featured: true,
		tags: ['othermods', 'iot'],
        helpLink: 'http://echidna.es/'
    },
	{
        name: 'LASS',
        extensionId: 'gasoLASS',
        collaborator: 'gasolin',
        iconURL: lassImage,
        description: 'Fetch LASS.',
		tags: ['othermods', 'iot'],
        featured: true,
        disabled: false,
        internetConnectionRequired: true,
        useAutoScan: false,
        helpLink: 'https://github.com/gasolin/scratch3-internet',
    },
	{
        name: 'ThingSpeak',
        extensionId: 'gasoThingSpeak',
        collaborator: 'gasolin',
        iconURL: thingspeakImage,
        description: 'ThingSpeak blocks.',
        featured: true,
        disabled: false,
		tags: ['othermods', 'iot'],
        internetConnectionRequired: true,
        useAutoScan: false,
        helpLink: 'https://github.com/gasolin/scratch3-internet',
    },
	{
        name: 'IFTTT',
        extensionId: 'gasoIFTTT',
        collaborator: 'gasolin',
        iconURL: iftttImage,
        description: 'IFTTT Webhook',
        featured: true,
        disabled: false,
		tags: ['othermods', 'iot'],
        internetConnectionRequired: true,
        useAutoScan: false,
        helpLink: 'https://github.com/gasolin/scratch3-internet',
    },
	{
        name: 'Web kit',
        extensionId: 'webkit',
        iconURL: toonco1ImageURL,
        insetIconURL: toonco1ImageSmallURL,
		credits: 'toonco1',
		tags: ['othermods', 'iot'],
        description: 'Make your own webkit in GaiaMod!',
        featured: true,
    },
    {
        name: 'Body Blocks',
        extensionId: 'bodyblocks',
        iconURL: bodyblocksIconURL,
        insetIconURL: bodyblocksInsetIconURL,
		credits: 'Stephen Howell',
		tags: ['othermods'],
        description: 'Control sprites with body movements.\nRequires Android phone app.',
        featured: true
    },
	{
        name: 'WebMIDI',
        extensionId: 'webmidi',
        iconURL: webmidiIconURL,
        insetIconURL: webmidiInsetIconURL,
        tags: ['othermods', 'hardware', 'noisemaker'],
        description: 'Web MIDI for Musical Instrument',
        featured: true
    },
	{
        name: 'Another MIDI',
        extensionId: 'midi',
        collaborator: 'UchiwaFuujinn',
        iconURL: midiIconURL,
        insetIconURL: midiInsetIconURL,
		tags: ['othermods', 'hardware', 'noisemaker'],
        description: 'A second Web MIDI extension.',
        featured: true,
        disabled: false
    },
	{
        name: 'GitBlock Community',
        extensionId: 'community',
        collaborator: 'GitBlock',
        iconURL: communityImage,
        insetIconURL: communityInsetImage,
        description: 'Community blocks.',
		tags: ['othermods'],
        featured: true
    },
{
        name: 'PictoBloxMath',
        extensionId: 'pictobloxmath',
        iconURL: PictoBloxMathIconURL,
        insetIconURL: PictoBloxMathInsetIconURL,
        description: 'New extension for Square',
		tags: ['othermods'],
		credits: 'rachit-keshari',
        featured: true,
    },
    {
        name: 'PictoBloxString',
        extensionId: 'pictobloxstring',
        iconURL: PictoBloxStringIconURL,
        insetIconURL: PictoBloxStringInsetIconURL,
        description: 'New extension for PictoBlox String',
		tags: ['othermods'],
		credits: 'rachit-keshari',
        featured: true,
    },
      {
        name: 'NFT Collection Utilities',
        extensionId: 'nft',
        iconURL: nftIconURL,
        insetIconURL: nftInsetIconURL,
        credits: 'Digital Education Safety',
		tags: ['othermods'],
        description: 'Create NFTs',
        featured: true
    },
	  {
        name: 'Extra Utilities',
        extensionId: 'extraUtilz',
        collaborator: 'SCR4TCH | by Arslaan Pathan',
        iconURL: 'data:image/png;base64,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',
        insetIconURL: 'data:image/png;base64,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',
        description: 'Some extra utilities for advanced users.',
		tags: ['othermods'],
        featured: true
    },
	{
        name: 'Minecraft EDU',
        extensionId: 'minecraft',
        collaborator: 'PlusPlus',
        iconURL: minecraftIconURL,
        insetIconURL: minecraftInsetIconURL,
		tags: ['othermods'],
        description: (
            <FormattedMessage
                defaultMessage='Minecraft EDU extension.'
                description='Description for the Minecraft EDU extension'
                id='gui.extension.minecraft.description'
            />
        ),
        featured: true,
        disabled: false
    },
 {
        name: 'Puzzle',
        extensionId: 'puzzle',
        collaborator: 'GitBlock',
        iconURL: puzzleImage,
        insetIconURL: puzzleInsetImage,
        description: 'Puzzle blocks.',
		tags: ['othermods'],
        featured: true
    },
	{
        name: 'Toolbox',
        extensionId: 'toolbox',
        collaborator: 'PlusPlus',
        iconURL: toolboxIconURL,
        insetIconURL: toolboxInsetIconURL,
		tags: ['othermods'],
        description: (
            <FormattedMessage
                defaultMessage='Blocks that help the user in one way or another.'
                description='Description for the Toolbox extension'
                id='gui.extension.toolbox.description'
            />
        ),
        featured: true,
        disabled: false
    },
	{
        name: 'OROCA Edubot',
        extensionId: 'edubot',
        collaborator: 'OROCA',
        iconURL: edubotIconURL,
        insetIconURL: edubotInsetIconURL,
        description: 'Play with powerful small robot!',
		tags: ['othermods', 'iot'],
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: false,
        connectionIconURL: edubotConnectionIconURL,
        connectionSmallIconURL: edubotConnectionSmallIconURL,
        connectingMessage: 'Connecting',
        helpLink: "https://github.com/oroca/OROCA-EduBot",
    },
    {
        name: 'MAKEITALL jikko',
        extensionId: 'jikko',
        collaborator: 'MAKEITALL',
        iconURL: jikkoIconURL,
        insetIconURL: jikkoInsetIconURL,
        description: 'Hello jikko world!',
		tags: ['othermods', 'iot'],
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: false,
        connectionIconURL: jikkoConnectionIconURL,
        connectionSmallIconURL: jikkoConnectionSmallIconURL,
        connectingMessage: 'Connecting'
    },
	{
        name: 'Lpp',
        extensionId: 'https://electramod-extensions-gallery.vercel.app/internal_extensions/lpp/index.global.js',
        iconURL: LppExtensionIcon,
        tags: ['othermods'],
        description: '🛠️ (Experimental) A high-level programming language based on Scratch.',
        credits: 'FurryR',
        featured: true
	},
	{
        name: 'Uk map',
        extensionId: 'scratch3-uk-map-extension',
        iconURL: ukmapIcon,
        tags: ['othermods'],
        description: 'no description provided :(.',
        credits: 'Dalelane',
        featured: true
	 },
	 {      name: (
        <FormattedMessage
            defaultMessage="Claude AI"
            description="Name for the Claude AI extension"
            id="gui.extension.claudeai.name"
        />
    ),
    extensionId: 'claudeai',
	collaborator: 'Unknown',
    iconURL: require('../Othermods/images (3).jpeg'),
	tags: ['othermods', 'ai'],
    description: (
        <FormattedMessage
            defaultMessage="Talk to Anthropic's Claude models directly in your project."
            description="Description for the Claude AI extension"
            id="gui.extension.claudeai.description"
        />
    ),
    featured: true,
    internetConnectionRequired: true
     },
	 {
        name: 'OneGpio Arduino',
        extensionId: 'onegpioArduino',
        collaborator: 'Mr. Y\'s Lab',
        iconURL: onegpioArduinoImage,
        insetIconURL: onegpioArduinoInsetIconURL,
        description: 'OneGPIOArduino',
        tags: ['othermods', 'hardware', 'iot'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: false,
        helpLink: 'https://mryslab.github.io/s3-extend/'
    },
    {
        name: 'OneGpio Raspberry Pi',
        extensionId: 'onegpioRpi',
        collaborator: 'Mr. Y\'s Lab',
        iconURL: onegpioRpiImage,
        insetIconURL: onegpioRpiInsetIconURL,
        description: 'OneGPIORpi',
        tags: ['othermods', 'hardware', 'iot'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: false,
        helpLink: 'https://mryslab.github.io/s3-extend/'

    },
    {
        name: 'OneGpio ESP-8266',
        extensionId: 'onegpioEsp',
        collaborator: 'Mr. Y\'s Lab',
        iconURL: onegpioEspImage,
        insetIconURL: onegpioEspInsetIconURL,
        description: 'OneGPIOEsp',
        tags: ['othermods', 'hardware', 'iot'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: false,
        helpLink: 'https://mryslab.github.io/s3-extend/'

    },
    {
        name: 'OneGpio Picoboard',
        extensionId: 'onegpioPicoboard',
        collaborator: 'Mr. Y\'s Lab',
        iconURL: onegpioPicoboardImage,
        insetIconURL: onegpioPicoboardInsetIconURL,
        description: 'OneGPIOPicoboard',
        tags: ['othermods', 'hardware', 'iot'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: false,
        helpLink: 'https://mryslab.github.io/s3-extend/'

    },
    {
        name: 'OneGpio Playground Express',
        extensionId: 'onegpioCpx',
        collaborator: 'Mr. Y\'s Lab',
        iconURL: onegpioCpxImage,
        insetIconURL: onegpioCpxInsetIconURL,
        description: 'OneGPIOCpx',
        tags: ['othermods', 'hardware', 'iot'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: false,
        helpLink: 'https://mryslab.github.io/s3-extend/'

    },
    {
        name: 'OneGpio RoboHAT MM1',
        extensionId: 'onegpioRoboHAT',
        collaborator: 'Mr. Y\'s Lab',
        iconURL: onegpioRoboHATImage,
        insetIconURL: onegpioRoboHATInsetIconURL,
        description: 'OneGPIORoboHAT',
        tags: ['othermods', 'hardware', 'iot'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: false,
        helpLink: 'https://mryslab.github.io/s3-extend/'

    },
    {
        name: 'OneGpio Raspberry Pi Pico',
        extensionId: 'onegpioRpiPico',
        collaborator: 'Mr. Y\'s Lab',
        iconURL: onegpioRpiPicoImage,
        insetIconURL: onegpioRpiPicoInsetIconURL,
        description: 'onegpioRpiPico',
        tags: ['othermods', 'hardware', 'iot'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: false,
        helpLink: 'https://mryslab.github.io/s3-extend/'
    },
    {
        name: 'micro:bit',
        extensionId: 'microbit',
        collaborator: 'micro:bit',
        iconURL: microbitIconURL,
        insetIconURL: microbitInsetIconURL,
        tags: ['scratch', 'hardware'],
        description: (
            <FormattedMessage
                defaultMessage="Connect your projects with the world."
                description="Description for the 'micro:bit' extension"
                id="gui.extension.microbit.description"
            />
        ),
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: false,
        connectionIconURL: microbitConnectionIconURL,
        connectionSmallIconURL: microbitConnectionSmallIconURL,
        connectingMessage: (
            <FormattedMessage
                defaultMessage="Connecting"
                description="Message to help people connect to their micro:bit."
                id="gui.extension.microbit.connectingMessage"
            />
        ),
        helpLink: 'https://scratch.mit.edu/microbit'
    },
    {
        name: 'LEGO MINDSTORMS EV3',
        extensionId: 'ev3',
        collaborator: 'LEGO',
        iconURL: ev3IconURL,
        insetIconURL: ev3InsetIconURL,
        tags: ['scratch', 'hardware'],
        description: (
            <FormattedMessage
                defaultMessage="Build interactive robots and more."
                description="Description for the 'LEGO MINDSTORMS EV3' extension"
                id="gui.extension.ev3.description"
            />
        ),
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: false,
        connectionIconURL: ev3ConnectionIconURL,
        connectionSmallIconURL: ev3ConnectionSmallIconURL,
        customInsetColor: '#FFBF00',
        connectingMessage: (
            <FormattedMessage
                defaultMessage="Connecting. Make sure the pin on your EV3 is set to 1234."
                description="Message to help people connect to their EV3. Must note the PIN should be 1234."
                id="gui.extension.ev3.connectingMessage"
            />
        ),
        helpLink: 'https://scratch.mit.edu/ev3'
    },
    {
        name: 'LEGO BOOST',
        extensionId: 'boost',
        collaborator: 'LEGO',
        iconURL: boostIconURL,
        insetIconURL: boostInsetIconURL,
        tags: ['scratch', 'hardware'],
        description: (
            <FormattedMessage
                defaultMessage="Bring robotic creations to life."
                description="Description for the 'LEGO BOOST' extension"
                id="gui.extension.boost.description"
            />
        ),
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: true,
        connectionIconURL: boostConnectionIconURL,
        connectionSmallIconURL: boostConnectionSmallIconURL,
        connectionTipIconURL: boostConnectionTipIconURL,
        customInsetColor: '#FFAB19',
        connectingMessage: (
            <FormattedMessage
                defaultMessage="Connecting"
                description="Message to help people connect to their BOOST."
                id="gui.extension.boost.connectingMessage"
            />
        ),
        helpLink: 'https://scratch.mit.edu/boost'
    },
    {
        name: 'LEGO Education WeDo 2.0',
        extensionId: 'wedo2',
        collaborator: 'LEGO',
        iconURL: wedo2IconURL,
        insetIconURL: wedo2InsetIconURL,
        description: (
            <FormattedMessage
                defaultMessage="Build with motors and sensors."
                description="Description for the 'LEGO WeDo 2.0' extension"
                id="gui.extension.wedo2.description"
            />
        ),
        featured: true,
        disabled: false,
        tags: ['scratch', 'hardware'],
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: true,
        connectionIconURL: wedo2ConnectionIconURL,
        connectionSmallIconURL: wedo2ConnectionSmallIconURL,
        connectionTipIconURL: wedo2ConnectionTipIconURL,
        customInsetColor: '#FF6680',
        connectingMessage: (
            <FormattedMessage
                defaultMessage="Connecting"
                description="Message to help people connect to their WeDo."
                id="gui.extension.wedo2.connectingMessage"
            />
        ),
        helpLink: 'https://scratch.mit.edu/wedo'
    },
    {
        name: 'Go Direct Force & Acceleration',
        extensionId: 'gdxfor',
        collaborator: 'Vernier',
        iconURL: gdxforIconURL,
        insetIconURL: gdxforInsetIconURL,
        customInsetColor: '#4C97FF',
        tags: ['scratch', 'hardware'],
        description: (
            <FormattedMessage
                defaultMessage="Sense push, pull, motion, and spin."
                description="Description for the Vernier Go Direct Force and Acceleration sensor extension"
                id="gui.extension.gdxfor.description"
            />
        ),
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: false,
        connectionIconURL: gdxforConnectionIconURL,
        connectionSmallIconURL: gdxforConnectionSmallIconURL,
        connectingMessage: (
            <FormattedMessage
                defaultMessage="Connecting"
                description="Message to help people connect to their force and acceleration sensor."
                id="gui.extension.gdxfor.connectingMessage"
            />
        ),
        helpLink: 'https://scratch.mit.edu/vernier'
    },
	 {
		//Extension Galleries       
		name: 'GaiaMod Extension Gallery',
        href: 'https://gaiawindwave90.github.io/gm-extensions/',
        extensionId: 'special_gaiamodExtensionLibrary',
        iconURL: gaiaExGalleryThumb,
        description: 'See all of GaiaMod\'s extensions, even user-submitted. Opens in a new tab.',
        tags: ['gaiamod', 'library'],
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="PenguinMod Extra Extensions"
                description="Name of library item to open the Extra Extensions gallery"
                id="pm.extraLibraryExtensions.name"
            />
        ),
        href: 'https://extensions.penguinmod.com',
        extensionId: 'special_penguinmodExtensionLibrary',
        iconURL: penguinmodLibraryExtensionIcon,
        description: (
            <FormattedMessage
                defaultMessage="See some user-submitted extensions. Opens in a new tab."
                description="Description of library item to open the Extra Extensions gallery"
                id="pm.extraLibraryExtensions.description"
            />
        ),
        tags: ['penguinmod', 'library'],
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="TurboWarp Extension Gallery"
                description="Name of extensions.turbowarp.org in extension library"
                id="tw.extensionGallery.name"
                values={{
                    APP_NAME: "TurboWarp"
                }}
            />
        ),
        href: 'https://extensions.turbowarp.org/',
        extensionId: 'special_turbowarpExtensionLibrary',
        iconURL: galleryIcon,
        description: (
            <FormattedMessage
                // eslint-disable-next-line max-len
                defaultMessage="We list many TurboWarp extensions here for convenience, but you can find even more on extensions.turbowarp.org."
                description="Description of extensions.turbowarp.org in extension library"
                id="tw.extensionGallery.description"
            />
        ),
        tags: ['tw', 'turbowarp', 'library'],
        featured: true
	},
    {
        name: (
            <FormattedMessage
                defaultMessage="TutelMod Extra Extensions"
                description="Name of library item to open the Extra Extensions gallery"
                id="tutel.extraLibraryExtensions.name"
            />
        ),
        href: 'https://tutelmod.github.io/TutelMod-ExtensionsGallery/?editor=true',
        extensionId: 'special_tutelmodExtensionLibrary',
        iconURL: tutelmodLibraryExtensionIcon,
        description: (
            <FormattedMessage
                defaultMessage="See some user-submitted extensions for the TutelMod community. Opens in a new tab."
                description="Description of library item to open the Extra Extensions gallery"
                id="tm.extraLibraryExtensions.description"
            />
        ),
        tags: ['othermods', 'library', 'tutelmod'],
        featured: true
    },
	{
        name: 'SharkPool\'s Extension Collection',
        href: 'https://sharkpool-sp.github.io/SharkPools-Extensions/',
        extensionId: 'special_sharkpoolExtensionLibrary',
        iconURL: sharkpoolGalleryIcon,
        description: 'Tons of extensions created by SharkPool.\n\nClick on an extension while this menu is open to add it to your project.',
        credits: 'sharkpool',
        tags: ['library', 'sharkpool'],
        featured: true
    },
	{
        name: 'AppleleMod Extra Extensions',
        href: 'https://dimixixixiixix.github.io/Applele-extensions-idk-/',
        extensionId: 'applelemodExtensionLibrary',
        iconURL: defaultExtensionIcon,
        description: 'See some AppleleMod External extensions. Opens in a new tab.',
		collaborator: 'Dimix',
        tags: ['othermods'],
		isNew: false,
        featured: true
	},
	{
        name: 'NeublaMod Extension Gallery',
        href: 'https://neubla-mod-extensions-gallery.github.io',
        extensionId: 'neublamodExtensionLibrary',
        iconURL: require('../Neublamod/Neublamodgallery.png'),
        description: 'See all of NeublaMod\'s extensions, even user-submitted. Opens in a new tab.',
		collaborator: 'Neublamod',
        tags: ['neublamod', 'library'],
		isNew: false,
        featured: true
	},
    {
		name: 'Cocrea World Extension Marketplace',
        href: 'https://assets.ccw.site/extensions/',
		extensionId: 'ccwExtensionmarketplace',
        iconURL: defaultExtensionIcon,
		insetIconURL: ccwIcon,
        customInsetColor: '#1C1B25',
		description: 'see all of gandi-ides extensions. opens in a new tab.',
		credits: 'gandi ide',
        tags: ['gandiide', 'library']
    },
	{
        name: 'CapivaraMod Extension Gallery',
        href: 'https://capivaramod.github.io/extensions/',
        extensionId: 'CapivaramodExtensionLibrary',
        iconURL: capivaragalleryIcon,
		insetIconURL: capivaramodinsetIcon,
        customInsetColor: '#638528',
        description: 'Learn more about extensions at capivaramod.github.io/extensions/.',
        credits: 'CapivaraMod',
        tags: ['library', 'capivara'],
        featured: true
    },
	{
		name: 'electricprogramming\'s Extension Gallery',
        href: 'https://electricprogramming-scratch-exts.vercel.app/',
        extensionId: 'electricprogrammingExtensionGallery',
        iconURL: defaultExtensionIcon,
        description: 'see all of electricprogramming\'s Extensions. Opens in a new tab.',
        credits: 'electricprogramming',
        tags: ['library', 'othermods'],
        featured: true
    },
    {
        name: 'Andreitom1\'s Extension Collection',
        href: 'https://tomtomproductions.neocities.org/extension_collection',
        extensionId: 'Andreitom1ExtensionCollection',
        iconURL: Andreitom1ExtensionCollectionicon,
        description: 'see all of Andreitom1\'s Extensions. Opens in a new tab.',
        credits: 'Andreitom1',
        tags: ['library', 'othermods'],
        featured: true
	},
	{
		name: 'Almeja\'s Extension Gallery',
        href: 'https://alejo14.vercel.app/extensions.html',
        extensionId: 'almegaExtensionLibrary',
        iconURL: AlmejaExtensionGalleryicon,
        description: 'see all of almejas Extensions. Opens in a new tab.',
        credits: 'alejo 2014',
        tags: ['library'],
        featured: true
	},
    {
        name: 'MubiLop Extension Gallery',
        href: 'https://mubi.tech/gallery.html',
        extensionId: 'special_mubimExtensionLibrary',
        iconURL: mubiLibraryExtensionIcon,
        description: 'Extensions made by MubiLop. disabled due to link not working',
        tags: ['othermods', 'library', 'disabled'],
		disabled: true,
        featured: true
	},
    {
        name: 'Pooiod7\'s Scratch Extensions',
        href: 'https://p7scratchextensions.pages.dev/',
        extensionId: 'Pooiod7ExtensionLibrary',
        iconURL: Pooiod7extgalleryicon,
        description: 'see all of pooiod7s extensions. Opens in a new tab',
        tags: ['othermods', 'library'],
        featured: true
	},
    {
        name: 'Ziplox Extension Gallery',
        href: 'https://ziplox.neocities.org/extensions/',
        extensionId: 'ZiploxExtensionLibrary',
        iconURL: ziploxextgalleryicon,
        description: 'see all of ziplox extensions. Opens in a new tab',
        tags: ['othermods', 'library'],
        featured: true
	},
    {
        name: 'Cattymod Extension Gallery',
        href: 'https://cattymod.app/extensions/',
        extensionId: 'cattymodextgalleryIcon',
        iconURL: cattymodextgalleryIcon,
        description: 'Browse and load extensions made for CattyMod.',
        tags: ['cattymod', 'library'],
        featured: true
	},
    {
        name: 'Callum\'s Ultimate Gallery',
        href: 'https://gallery.callumjt.dev/',
        extensionId: 'special_callumExtensionLibrary',
        iconURL: callumLibraryExtensionIcon,
        description: 'A massive gallery for all known tw extensions. disabled due to link not working',
        tags: ['othermods', 'library', 'disabled'],
		disabled: true,
        featured: true
	},
    {
        name: "Espresso Extension Hub",
        iconURL: defaultExtensionIcon,
        href: 'https://extensions.espressoblocks.com',
        extensionId: 'special_espressoExtensionHub',
        description: 'Manage your extensions.',
        tags: ['othermods', 'library'],
        featured: true
	},
    {
        name: 'Survs Gallery',
        iconURL: defaultExtensionIcon,
        href: 'https://web.archive.org/web/20240115232913/https://surv.is-a.dev/survs-gallery/',
        extensionId: 'surfextensiongallery',
        description: 'See all of Surv\'s extensions, even user-submitted. Opens in a new tab.',
        tags: ['othermods', 'library'],
        featured: true
	},
	{
        name: 'PotentiaMod Extension Gallery',
        href: 'https://potentiamod.github.io/pot-extensions/',
        extensionId: 'secret_extensionLibrary',
        iconURL: 'https://potentiamod.github.io/static/assets/160e7ca1ae1002eae8b787664d92e5b0.svg',
        description: 'See all of PotentiaMod\'s extensions, even user-submitted. Opens in a new tab.',
        tags: ['gaiamod', 'othermods', 'library', 'potentia'],
        featured: true
    },
	{
        name: 'Former VM Extension Collection',
        href: 'https://gaiawindwave90.github.io/VM-to-JS-Extensions/?originSpecial=false',
        extensionId: 'special_VMExtLibrary',
        iconURL: VMicon,
        description: 'Tons of extensions converted from built-ins.\n\nClick on an extension to add it to your project.',
        collaborator: 'Listed in the site',
        tags: ['gaiamod', 'othermods', 'library', 'potentia'],
        featured: true
	},
    {
        name: 'ArkIDE Extra Extensions',
        href: 'https://extensions.arkide.site/',
        extensionId: 'special_arkideExtensionLibrary',
        iconURL: 'https://studio.arkide.site/static/assets/ec6c0b201605163f47d10636142e36b9.svg',
        description: 'See some Ark IDE External extensions, even user-submitted. Opens in a new tab.',
        tags: ['arkide', 'library'],
        featured: true
    },
    {
        name: 'ElectraMod Extra Extensions',
        href: 'https://electramod-extensions-gallery.vercel.app',
        extensionId: 'special_electramodExtensionLibrary',
        iconURL: 'https://raw.githubusercontent.com/ElectraMod/scratch-gui/4751b8232c951c6119cca8776054fa5b496c30dc/src/lib/libraries/extensions/electramod/library.svg',
        description: 'See some user-submitted, ElectraMod External extensions. Opens in a new tab.',
        tags: ['electramod', 'library'],
        featured: true
    },
    {
        name: 'DinosaurMod Extra Extensions',
        href: 'https://dinosaurmod.github.io/extensions/',
        extensionId: 'special_dinosaurmodExtensionLibrary',
        iconURL: 'https://raw.githubusercontent.com/Dinosaurmod/Dinosaurmod.github.io/d32911e4a99caafcc7ba7523b468cf91de061b7e/src/lib/libraries/extensions/dinosaurmod/gallery.svg',
        description: 'See some Dinosaurmod and user-submitted extensions. Opens in a new tab.',
        tags: ['dinosaurmod', 'library'],
        featured: true
    },
    {
        name: 'Snail-IDE Extra Extensions',
        href: 'https://snail-ide-extensions-gallery.vercel.app/',
        extensionId: 'special_snailideExtensionLibrary',
        iconURL: snailIDEGalleryThumb,
        description: 'See some Snail-IDE and user-submitted extensions. Opens in a new tab.',
        tags: ['snailide', 'library'],
        featured: true
    },
	{
        name: 'Dash Extra Extensions',
        href: 'https://dashblocks.org/extensions/',
        extensionId: 'special_dashExtensionLibrary',
        iconURL: 'https://raw.githubusercontent.com/DashBlocks/scratch-gui/3ce7fe9c45c09bc33b5da54b7b9db449344bdfec/src/lib/libraries/extensions/gallery/gallery.svg',
        description: 'See some Dash External extensions. Opens in a new tab.',
        tags: ['dash', 'library'],
        featured: true
    },
	{
        name: 'NitroBolt Extra Extensions',
        href: 'https://extensions.nitrobolt.org',
        extensionId: 'special_nbExtensionLibrary',
        iconURL: 'https://raw.githubusercontent.com/Nitro-Bolt/scratch-gui/7412982dfed046f57c55bf18b279b7700367c6c6/src/lib/libraries/extensions/gallery/gallery-nb.svg',
        description: 'See some NitroBolt External extensions. Opens in a new tab.',
        tags: ['nitrobolt', 'library'],
        featured: true
    },
	{
        name: 'AstraEditor Extra Extensions',
        href: 'https://editors.astras.top/extensions/',
        extensionId: 'special_aeExtensionLibrary',
        iconURL: 'https://github.com/AstraEditor/scratch-gui/blob/develop/src/lib/libraries/extensions/gallery/aegallery.png?raw=true',
        description: 'See some AstraEditor External extensions. Opens in a new tab.',
        tags: ['astraeditor', 'library'],
        featured: true
    },
	{
        name: 'Bilup Extra Extensions',
        href: 'https://extensions.bilup.org/',
        extensionId: 'special_bilupExtensionLibrary',
        iconURL: 'https://raw.githubusercontent.com/Bilup/scratch-gui/bb372dc0774976a20c4a82636ca0a0db6c55d7d0/src/lib/libraries/extensions/gallery/gallery.svg',
        description: 'See some Bilup External extensions. Opens in a new tab.',
        tags: ['bilup', 'library'],
        featured: true
    },
	{
        name: 'AmpMod Extra Extensions',
        href: 'https://ampmod.codeberg.page/extensions/',
        extensionId: 'special_ampmodExtensionLibrary',
        iconURL: ampmodgalleryThumb,
        description: 'See some AmpMod External extensions. Opens in a new tab.',
        tags: ['othermods', 'library'],
        featured: true
    },
	{
        name: 'OmniBlocks Extra Extensions',
        href: 'https://omniblocks.github.io/extensions/',
        extensionId: 'special_omniblocksExtensionLibrary',
        iconURL: obgalleryIcon,
        description: 'See some OmniBlocks External extensions. Opens in a new tab.',
        tags: ['othermods', 'library'],
        featured: true
	},
    {
        name: 'Scratch Repo Mega Extension Gallery',
        href: 'https://scratchmegarepo.pages.dev/extensions',
        extensionId: 'special_scratchmegaExtensionLibrary',
        iconURL: scratchmegarepoThumb,
        description: 'A mega gallery for most of the extensions',
        tags: ['library'],
        featured: true
    },
    {
        name: 'Mistium\'s Extensions Gallery',
        href: 'https://extensions.mistium.com/',
        extensionId: 'special_mistiumExtensionLibrary',
        iconURL: 'https://raw.githubusercontent.com/ElectraMod/scratch-gui/4751b8232c951c6119cca8776054fa5b496c30dc/src/lib/libraries/extensions/mistium/library.svg',
        description: 'Extensions made by Mistium',
        tags: ['mistwarp', 'library'],
        featured: true
    },
    {
        name: 'ElmoBear\'s Extension Gallery',
        href: 'https://kylekart.github.io/ScratchExtensions/',
        extensionId: 'special_elmobearExtensionLibrary',
        iconURL: defaultExtensionIcon,
        description: 'Extensions made by ElmoBear',
        tags: ['library'],
        featured: true
    },
        {
        name: 'Ruby Extension Gallery',
        href: 'https://ruby-devs.vercel.app/gallery',
        extensionId: 'rubyextension',
        iconURL: 'https://github.com/Snail-IDE/snail-ide.github.io/blob/develop/src/lib/libraries/extensions/snail-ide/ruby.png?raw=true',
        description: 'View the Useful Ruby Team Extensions!',
        credits: 'Ruby Team',
        tags: ['library'],
        featured: true
	},
    {
        name: 'CattyMod Extension Gallery',
        href: 'https://cattymod.app/extensions/',
        extensionId: 'cattymodextensions',
        iconURL: 'cattymodextgalleryIcon',
        description: 'Browse and load extensions made for CattyMod.',
		insetIconURL: cattymodInsetIcon,
	    customInsetColor: '#4197FF',
        credits: 'cattymod',
        tags: ['library', 'cattymod'],
        featured: true
    },
    {    // Extension creators
        name: 'KittenBot Extension Maker',
        href: 'https://kittenbot.github.io/scratch3-extension/',
        extensionId: 'special_kittenBotExtensionMaker',
        iconURL: kittenbotThumb,
        description: 'Create extensions with KittenBot!',
        tags: ['othermods', 'builders', 'extcreate'],
        featured: true
    },
	{
        // not really an extension, but it's easiest to present it as one
        name: 'ExtForge',
        href: 'https://jwklong.github.io/extforge',
        extensionId: 'special_extforge',
        iconURL: ExtForgeIcon,
        description: 'Create extensions with a block-based UI.',
        extDeveloper: 'jwklong',
        isNew: true,
        tags: ['extcreate'],
        featured: true
	},
	{
		name: 'TutelForge',
        href: 'https://tutelmod.github.io/TutelForge',
        extensionId: 'special_tutelforge',
        iconURL: defaultExtensionIcon,
        description: 'A fork of ExtForge that focuses on creating extensions for the TutelMod community.',
        extDeveloper: 'vedal789',
        isNew: true,
        tags: ['extcreate', 'othermods'],
        featured: true,
        credits: 'Forked from ExtForge by jwklong'
	},
    {
        name: 'ExtCreate',
        href: 'https://extcreate.snail-ide.com/',
        extensionId: 'special_ExtCreate',
        iconURL: 'https://raw.githubusercontent.com/Snail-IDE/snail-ide.github.io/2d2190779715b9d4d14e6c62dbd487f0563dbba0/src/lib/libraries/extensions/ext-create/logo.svg',
        insetIconURL: 'https://raw.githubusercontent.com/ElectraMod/scratch-gui/4751b8232c951c6119cca8776054fa5b496c30dc/src/lib/libraries/extensions/ext-create/inset.svg',
        customInsetColor: '#FFF',
        description: 'Snail IDE version of TurboBuilder. Disabled due to the link not working.',
        credits: 'Started by JeremyGamer13, continued by jwklong, modified by nmsderp.',
        tags: ['snail-ide', 'builders', 'extcreate', 'disabled'],
        disabled: true,
        featured: true
    },
    {
        name: 'DinoBuilder',
        href: 'https://dinobuilder.vercel.app',
        extensionId: 'special_dinoBuilder',
        iconURL: 'https://github.com/Dinosaurmod/Dinosaurmod.github.io/blob/develop/src/lib/libraries/extensions/dinosaurmod/dinobuilder.png?raw=true',
        description: 'Create your own amazing extensions using a TurboBuilder Mod scratch-based UI!',
        credits: 'MrIncredibleMaker',
        tags: ['dinosaurmod', 'builders', 'extcreate'],
        featured: true
    },
    {
        name: 'ElectraBuilder',
        href: 'https://electrabuilder.vercel.app/',
        extensionId: 'special_electraBuilder',
        iconURL: 'https://raw.githubusercontent.com/ElectraMod/scratch-gui/4751b8232c951c6119cca8776054fa5b496c30dc/src/lib/libraries/extensions/electramod/electrabuilder.svg',
        insetIconURL: 'https://github.com/ElectraMod/scratch-gui/blob/develop/src/lib/libraries/extensions/electramod/electrabuilder.png?raw=true',
        description: 'ElectraMod version of TurboBuilder',
        credits: 'Started by JeremyGamer13, continued by jwklong, modified by Aness6040',
        tags: ['electramod', 'builders', 'extcreate'],
        featured: true
    },
    {
        name: 'GaiaMod Extension Editor',
        href: 'https://gaiamod-main.github.io/Extension-Editor/',
        extensionId: 'GMExtEditor',
		iconURL: require('../extensions/extension-builders/GaiaExtEditor.svg'),
	    insetIconURL: require('../extensions/extension-builders/GaiaExtEditor-small.svg'),
		credits: 'gaiawindwave90',
        description: 'Either create or edit extensions with a modfication of Astra Editor Extension Editor.',
        tags: ['gaiamod', 'builders', 'extcreate'],
        featured: true,
    },
    {
        name: 'TurboBuilder',
        href: 'https://turbobuilder.vercel.app/',
        extensionId: 'special_turboBuilder',
        iconURL: turboBuilderIcon,
        description: 'Create your own amazing extensions using a scratch-based UI!',
        credits: 'Started by JeremyGamer13, continued by jwklong',
        tags: ['turbowarp', 'builders', 'extcreate'],
        featured: true
	},
    {
        name: 'TurboBuilder - Dev Branch',
        href: 'https://dev-turbobuilder.vercel.app/',
        extensionId: 'turboBuilderDev',
        iconURL: require('../extensions/extension-builders/turbobuilder-dev.png'),
        description: 'Publicly available developer branch, with the latest features.',
        collaborator: 'Started by JeremyGamer13, continued by jwklong',
        tags: ['tw', 'builders', 'dev', 'turbowarp', 'extcreate'],
        featured: true
    },
    {
        name: 'PenguinBuilder',
        href: 'https://penguinbuilder.github.io/editor/',
        extensionId: 'special_PenguinBuilder',
        iconURL: 'https://u.cubeupload.com/Mr_rudy/costume1.png',
        description: 'Create your own extensions using Blockly.',
        credits: 'chickencuber',
        tags: ['penguinmod', 'builders', 'extcreate'],
        featured: true
    }
];


/*
----------------------------------------------
Secret extensions that only showed up when a certain password is entered as url params in the url address bar.
----------------------------------------------
*/
if (IsSecretExt) {
const hiddenExt = [
         {
            name: 'Ding Dong Ditch',
            extensionId: 'https://gaiawindwave90.github.io/gm-extensions/GaiaWindWave90/DingDongDitch.js',
            iconURL: 'https://gaiawindwave90.github.io/gm-extensions/images/GaiaWindWave90/DingDongDitch.svg',
            description: 'Some extension that I did for fun.',
			tags: ['special', 'gaiamod', 'jokes'],
            insetIconURL: gaiamodIcon,
		    gaiaModRequired: true,
            credits: 'GaiaWindWave90 with some blocks from other users.',
            featured: true
        },

		{
            name: 'Pony Spawner',
            extensionId: 'https://gaiawindwave90.github.io/gm-extensions/GaiaWindWave90/PonySpawner.js',
            iconURL: 'https://preview.redd.it/hot-take-as-much-as-i-love-mlp-fim-i-think-the-root-of-all-v0-y1j8qxt9yx681.jpg?width=640&crop=smart&auto=webp&s=11c28c7269ad61287050bddb3059abf1d95129c8',
            description: 'Spawn characters from MLP:FIM on GaiaMod.',
			tags: ['special', 'gaiamod'],
            insetIconURL: gaiamodIcon,
            credits: 'GaiaWindWave90',
            featured: true
		 },
		 {
            name: 'Sprite Controller',
            extensionId: 'https://dde-ext-gallery.vercel.app/extensions/code/spriteController.js',
            iconURL: 'https://dde-ext-gallery.vercel.app/extensions/thumbnail/spriteController.svg',
            description: 'Control or send events to sprites',
			tags: ['special', 'othermods'],
            credits: 'ddededodediamante',
            featured: true
        },
        {
            name: 'MR BEAST UTILITIES',
            extensionId: 'https://turbololder.vercel.app/extensions/mrbeastutil.js',
            iconURL: 'https://turbololder.vercel.app/images/Mr_Beast_Utilitities.svg',
            description: 'the best blockes ever',
			tags: ['special', 'turbowarp', 'joke'],
			insetIconURL: turbowarpIcon,
            customInsetColor: '#ff4d4d',
            extDeveloper: 'JeremyGamer13',
            featured: true
        },
		{
            name: 'Potato Extension',
            extensionId: 'https://dde-ext-gallery.vercel.app/extensions/code/potatoExtension.js',
            iconURL: 'https://dde-ext-gallery.vercel.app/extensions/thumbnail/potatoExtension.svg',
            description: 'yummy potatoes 🥔',
			tags: ['special', 'othermods', 'joke'],
            credits: 'ddededodediamante',
            featured: true
        },
        {
            name: 'Jungle Inferno',
            extensionId: 'https://turbololder.vercel.app/extensions/jungleinferno.js',
            iconURL: 'https://turbololder.vercel.app/images/none.png',
            description: 'a good',
			tags: ['special', 'turbowarp', 'joke'],
			insetIconURL: turbowarpIcon,
            customInsetColor: '#ff4d4d',
            extDeveloper: 'LilyMakesThings',
            featured: true
        },
		 {
            name: 'Speech Synthesis',
            extensionId: 'https://dde-ext-gallery.vercel.app/extensions/code/speechSynthesis.js',
            iconURL: 'https://dde-ext-gallery.vercel.app/extensions/thumbnail/speechSynthesis.svg',
            description: 'Play and customize TTS audio',
			tags: ['special', 'othermods', 'noisemaker'],
            credits: 'ddededodediamante',
            featured: true
        },
        {
            name: 'Fleef',
            extensionId: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/legacy-extensions/fleef.js',
            iconURL: defaultExtensionIcon,
            description: 'this extension refuses to be committed.',
            extDeveloper: 'MrIncredibleMaker',
			tags: ['special', 'dinosaurmod', 'joke'],
			insetIconURL: dinosaurmodIcon,
		    customInsetColor: '#80f41a',
            featured: true
		    },
        {
        name: 'Utilites',
        tags: ['special', 'othermods'],
        extensionId: 'utils',
        iconURL: utilsIcon,
        description: 'Utilites for Scratch',
        featured: true,
        credits: 'The_Mad_Punter'
    },
	{
        name: 'GameUtils',
        tags: ['special', 'othermods'],
        extensionId: 'gameutils',
        iconURL: gameutilsIcon,
        description: 'The Extension that Loads Sprites, costumes, etc.',
        featured: true,
        collaborator: 'showierdata9978'
    },
	{
        name: 'ShredSDK',
        tags: ['special', 'othermods'],
        extensionId: 'shredsdk',
        iconURL: shredsdkIcon,
        description: 'A development kit for making good web games',
        featured: true,
        credits: 'The_Mad_Punter'
    },
	{
        name: 'SenCu',
        extensionId: 'sencu',
        iconURL: 'https://sec2.github.io/_scratch-gui/static/assets/b6759eb848ba8206025865888105a0a7.jpg',
        description: 'Play with a SenCu Extension for GaiaMod!',
		tags: ['special', 'othermods', 'iot'],
        featured: true,
        disabled: false,
    },
	{
        name: 'DINNYE',
        extensionId: 'dinnye',
        collaborator: 'völgyváros',
		iconURL: 'https://dinnye-tabor.github.io/scratch-gui/static/assets/00f0fe02e7c6fe3fc2c38abdb91bf09a.jpg',
        insetIconURL: 'https://dinnye-tabor.github.io/scratch-gui/static/assets/665527ddcbe239394f2df7cc3c595bd7.png',
        description: "Control your Melon robots with this!",
		tags: ['special', 'othermods', 'iot'],
        featured: true,
        disabled: false,
        internetConnectionRequired: true,
        bluetoothRequired: false
    },
	{
        name: 'Line',
        extensionId: 'line',
        credits: 'Ankurugranpa',
        iconURL: lineBlockImage,
        insetIconURL: lineBlockButtonImage,
		tags: ['special', 'othermods'],
        description: 'Connect to LINE message API!',
        featured: true,
        disabled: false,
        internetConnectionRequired: true,
        bluetoothRequired: false,
    }
];

    hiddenExt.forEach(ext => {
        menuItems.push(ext);
    });
}

if (IsMysteriousExt && IsSecretExt) {
const mysteryExtension = [
	{
        name: '???',
        extensionId: 'https://gaiamod-main.github.io/extensions/MysteryExtension.js',
        iconURL: mysteryThumb,
		insetIconURL: mysteryInsetIcon,
        credits: 'arajf',
        tags: ['othermods', 'jokes'],
        description: 'What\'s this extension doing here? You only know it when you use it.',
        featured: true
    },
];
mysteryExtension.forEach(ext => {
        menuItems.push(ext);
    });
}

/*
----------------------------------------------
### NOTE TO PENGUINMOD/GAIAMOD/POTENTIAMOD/NEUBLAMOD FORKS: ###
Please DO NOT make the extensions below accessible in the editor without livetests!
They are NOT fully developed for people to use and create full projects with!

These extensions could have missing features, cause random errors, broken projects, or even crash the editor!
Moving these into the main extension list will cause people who use your fork to assume they are ready for them to use!

Please keep these in livetests to reduce bug reports on your fork! :)
----------------------------------------------
*/
if (IsLocal || IsLiveTests) {
    const extras = [
        {
            name: (
                <FormattedMessage
                    defaultMessage="HTML Canvas"
                    description="Name of Text extension"
                    id="canvas.name"
                />
            ),
            extensionId: 'newCanvas',
            iconURL: canvasExtensionBanner,
            tags: ['penguinmod'],
            insetIconURL: canvasExtensionIcon,
            customInsetColor: '#0094FF',
            description: (
                <FormattedMessage
                    defaultMessage="Extra drawing tools using an HTML Canvas. Works well when used with other extensions."
                    description="Description of Text extension"
                    id="text.description"
                />
            ),
            featured: true
        },
        {
            name: 'OLD Canvas',
            extensionId: 'canvas',
            iconURL: canvasExtensionBanner,
            tags: ['penguinmod'],
            insetIconURL: canvasExtensionIcon,
            customInsetColor: '#0094FF',
            description: 'depracated version of HTML Canvas.',
            featured: true
        },
        {
            name: 'Legacy Files',
            extensionId: 'jgFiles',
            iconURL: defaultExtensionIcon,
            tags: ['penguinmod', 'datamgmt'],
            description: 'Basic blocks for files. This has been replaced by the TurboWarp files extension.',
            featured: true
        },
        {
            name: 'Clone Communication',
            extensionId: 'jgClones',
            iconURL: jgCloneManagerExtensionIcon,
            tags: ['penguinmod'],
            description: 'Mainly sharing data between clones and the main sprite, but also some other small features. This has been replaced by the TurboWarp Clones+ extension.',
            featured: true
        },
        {
            name: (
                <FormattedMessage
                    defaultMessage="TurboWarp Blocks"
                    description="Name of TW extension"
                    id="tw.twExtension.name"
                    values={{
                        APP_NAME: "TurboWarp"
                    }}
                />
            ),
            extensionId: 'tw',
            twDeveloper: 'GarboMuffin',
            tags: ['turbowarp'],
            insetIconURL: turbowarpIcon,
            iconURL: twIcon,
            description: 'Weird new blocks. Replaced by Sensing Expansion.',
            featured: true
        },
        {
            name: 'the doo doo extension',
            extensionId: 'jgDooDoo',
            iconURL: defaultExtensionIcon,
            tags: ['penguinmod', 'joke'],
            description: 'dr bob eae',
            featured: true
        },
        {
            name: 'an amazing extension',
            extensionId: 'jgBestExtension',
            iconURL: 'https://extensions.penguinmod.com/images/JeremyGamer13/epic.avif',
            internetConnectionRequired: true,
            tags: ['penguinmod', 'joke'],
            description: 'this is SUCH A GOOD EXTENSION USE IT NOW',
            featured: true
        },
        {
            name: 'Epic utilities',
            extensionId: 'https://extensions.penguinmod.com/extensions/SharkPool/AprilFools.js',
            iconURL: 'https://extensions.penguinmod.com/images/JeremyGamer13/epicutils.avif',
            tags: ['penguinmod', 'joke'],
            description: 'the super good utilities brought to you by todays sponsor sharkpool (the epic utilities)',
            featured: true
        },
        {
            name: 'image blocks',
            extensionId: 'https://extensions.penguinmod.com/extensions/Ashime/funneimageblocks.js',
            iconURL: 'https://extensions.penguinmod.com/images/JeremyGamer13/screenshot1.avif',
            tags: ['penguinmod', 'joke'],
            internetConnectionRequired: true,
            description: 'who needs cat blocks when you have penguin block',
            extDeveloper: 'Ashimee, 0znzw, CST1229',
            featured: true
        },
        {
            name: 'fire in the hole',
            extensionId: 'https://extensions.penguinmod.com/extensions/JeremyGamer13/FireInTheHole.js',
            iconURL: 'https://library.penguinmod.com/files/emojis/cluelesssmile.png',
            tags: ['penguinmod', 'joke'],
            internetConnectionRequired: true,
            description: 'april fools took too long man this joke is not funny anymore',
            featured: true
        },
        {
            name: 'Unite',
            extensionId: 'jwUnite',
            iconURL: jwUniteExtensionIcon,
            tags: ['penguinmod'],
            description: 'Legacy extension that was eventually merged into the default toolbox.',
            featured: true
        },
        {
            name: 'Debugging',
            extensionId: 'jgDebugging',
            iconURL: jgDebuggingIcon,
            tags: ['penguinmod'],
            description: 'Log information and run commands. Good for debugging packaged projects or just easily changing things.',
            featured: true
        },
        {
            name: 'Test Extension Loader',
            href: 'https://studio.penguinmod.com/loadExt.html',
            extensionId: 'special_testExtensionLibrary',
            iconURL: defaultExtensionIcon,
            description: 'Test loading extensions from a library. For developers.',
            featured: true
        },
        {
            name: 'Editor',
            href: 'https://studio.penguinmod.com/editor.html',
            extensionId: 'special_editorExtensionLibrary',
            iconURL: penguinmodLibraryExtensionIcon,
            description: 'Opens the editor with this tab as the parent, still with the library opened. For developers.',
            featured: true
        },
        {
            name: 'localhost:5173',
            href: 'http://localhost:5173',
            extensionId: 'special_extensionLibraryLocalhost5173',
            iconURL: defaultExtensionIcon,
            description: 'Opens localhost:5173 in a new tab with this tab as the parent. For developers',
            featured: true
        },
        {
            name: 'localhost:5173?editor=true',
            href: 'http://localhost:5173?editor=true',
            extensionId: 'special_extensionLibraryLocalhost5173EditorTrue',
            iconURL: defaultExtensionIcon,
            description: 'Opens localhost:5173 in a new tab with this tab as the parent. Sets ?editor=true. For developers',
            featured: true
        },
        {
            name: (
                <FormattedMessage
                    defaultMessage="OOP"
                    description="Name of OOP extension"
                    id="jwStructs.jwStructsExtension.name"
                />
            ),
            extensionId: 'jwStructs',
            tags: ['penguinmod'],
            iconURL: jwStructsExtensionIcon,
            description: (
                <FormattedMessage
                    defaultMessage="Removed from list. OOP blocks. OOp is a programming paradigm that uses objects and their interactions to design applications and computer programs."
                    description="Description of OOP extension"
                    id="jwStructs.jwStructsExtension.description"
                />
            ),
            featured: true
        },
        {
            name: 'PenguinMod Permissions',
            extensionId: 'JgPermissionBlocks',
            iconURL: jgPermissionExtensionIcon,
            tags: ['penguinmod'],
            description: 'Legacy extension, old blocks no longer serve a real purpose. Direct blocks to manage permissions that PenguinMod requires you have to do certain tasks.',
            featured: true
        },
        {
            name: 'Jeremys Dev Tools',
            extensionId: 'jgDev',
            iconURL: defaultExtensionIcon,
            tags: ['penguinmod'],
            description: 'Test extension to see if things are possible.\nDO NOT USE THIS IN PRODUCTION as blocks are subject to change and may corrupt your projects.',
            credits: 'Some features added from LilyMakesThings, CubesterYT, TheShovel',
            featured: true
        },
        {
            name: '3D',
            extensionId: 'jg3d',
            iconURL: defaultExtensionIcon,
            tags: ['penguinmod', '3d'],
            customInsetColor: '#B200FF',
            insetIconURL: jg3dInsetExtensionIcon,
            description: 'Do not use for real projects. Not recommended, unstable, and will be rewritten/remade entirely at a later date. In development.',
            featured: true,
            extensionWarningOnImport: true
        },
        {
            name: '3D Physics',
            extensionId: 'fr3d',
            iconURL: fr3dPhysicsExtensionIcon,
            tags: ['penguinmod', '3d'],
            customInsetColor: '#D066FE',
            insetIconURL: fr3dPhysicsInsetExtensionIcon,
            description: 'Physics for the 3D extension.',
            featured: true
        },
        {
            name: '3D Virtual Reality',
            extensionId: 'jg3dVr',
            iconURL: jg3dVrExtensionIcon,
            tags: ['penguinmod', 'hardware', '3d'],
            customInsetColor: '#B200FF',
            insetIconURL: jg3dVrInsetExtensionIcon,
            description: 'Do not use for real projects. Not recommended, unstable, and will be rewritten/remade entirely at a later date. In development. May break compatibility. Allow players to really jump into your world!',
            featured: true,
            extensionWarningOnImport: true
        },
        {
            name: 'Interfaces',
            extensionId: 'jgInterfaces',
            iconURL: jgsilvxrcatInterfacesExtensionIcon,
            credits: 'silvxrcat',
            tags: ['penguinmod'],
            description: 'In development.',
            featured: true
		},
        {
            name: 'Python',
            extensionId: 'pythonExtension',
            iconURL: pythonIcon,
            tags: ['programminglanguage', 'othermods'],
            description: 'Execute python commands on our server and have them used in your projects.',
            featured: true
		},
        {
            name: 'Advanced Text',
            extensionId: 'jgAdvancedText',
            eventSubmittor: 'eggo',
            iconURL: jgAdvancedTextExtensionIcon,
            tags: ['othermods'],
            description: 'In development.\nThis extension is still HIGHLY in development. DO NOT USE THIS IN PRODUCTION as blocks are subject to change and may corrupt your projects.',
            featured: true
        },
        {
            name: 'Wacky Joke Blocks',
            extensionId: 'https://snail-ide.js.org/joke.js',
            collaborator: 'Mr_rudy/nmsderp',
            iconURL: 'https://c8.alamy.com/comp/RB1P6W/young-handsome-business-man-laughing-of-you-pointing-to-the-camera-with-finger-hand-over-chest-shame-expression-RB1P6W.jpg',
            tags: ['snailide', 'jokes'],
            description: 'THIS EXTENSION IS NOW CLASSIFIED AS LEGACY AND WILL NOT BE UPDATED',
            featured: true,
        },
        {
            name: 'Wacky Joke Blocks II',
            extensionId: 'https://www.snail-ide.com/poopoo.js',
            collaborator: 'Mr_rudy/nmsderp',
            iconURL: defaultExtensionIcon,
            tags: ['snailide', 'jokes', 'disabled'],
            description: 'i was bored ok. disabled due to https://www.snail-ide.com/poopoo.js links to an unsupported website on Hostinger ',
			disabled: true,
            featured: true,
	  },
	  {      // this extension is April Fools Exclusive and will only come out to the main extension menu and be removed from livetests every April fools day
		    name: 'April fools',
	        extensionId: 'https://raw.githubusercontent.com/kylekidscode/Nb-mod-ExtensionsGallery/refs/heads/main/static/Extensions/Nbmod/Aprilfoolsextension/aprilfoolsextension.js',
	        iconURL: defaultExtensionIcon,
		    description: 'you got banned from neublamod. APRIL FOOLS :).',
	        customInsetColor: '#330044',
            insetIconURL: neublamodicon,
	        featured: true,
	        tags: ['neublamod'],
            extDeveloper: 'Kyle'
        },
        {
            name: 'p5.js',
            extensionId: 'https://snail-ide.js.org/p5.js',
            collaborator: 'Mr_rudy/nmsderp',
            iconURL: 'https://snail-ide.js.org/p5js.png',
            tags: ['snailide'],
            description: 'A more powerful alternative to the Pen extension.',
            featured: true,
		},
        {
            name: 'Costume Drawing',
            extensionId: 'jgCostumeDrawing',
            iconURL: defaultExtensionIcon,
            tags: ['uncategorized'],
            description: 'Draw on and edit your costumes (either temporarily or not) while the project is running.\nThis extension is still HIGHLY in development. DO NOT USE THIS IN PRODUCTION as blocks are subject to change and may corrupt your projects.',
            featured: true
		},
        {
            name: 'Open Street Map',
            extensionId: 'adacraftleaflet',
            iconURL: mapIconURL,
            tags: ['disabled'],
            description: 'Use maps in your project. W.I.P Extension. disabled due to TypeError: Cannot read properties of null reading style',
			disabled: true,
            featured: true,
            internetConnectionRequired: true
		},
        {
            name: 'Dinosaurmod\'s test extension',
            extensionId: 'https://gabsthecuriouskid.github.io/DinosaurModExtensions/test.js',
            iconURL: defaultExtensionIcon,
            tags: ['dinosaurmod'],
            description: 'Dinosaurmod\'s own Test Extension to see what\'s possible or not. DON\'T USE THIS IN PRODUCTION as blocks can change and may corrupt your projects.',
            featured: true
        },
        {
        name: 'Discord Auth',
        extensionId: 'https://snail-ide.js.org/discord.js',
        snailExt: true,
        iconURL: 'https://snail-ide.js.org/discord-png.png',
		tags: ['snailide'],
        description: "Get data from a Discord user!",
        featured: true
        },
        {
            name: 'Packager Applications',
            extensionId: 'jgPackagerApplications',
            iconURL: jgPackagerApplicationsExtensionIcon,
            insetIconURL: jgPackagerApplicationsInsetExtensionIcon,
            twDeveloper: 'CubesterYT',
            customInsetColor: '#66B8FF',
            tags: ['penguinmod', 'packager'],
            description: 'In development. Do extra things in packaged applications that you can\'t do in the website!',
            featured: true
        },
        {
            name: 'Inline Blocks',
            extensionId: 'pmInlineBlocks',
            iconURL: pmInlineBlocksExtensionIcon,
            tags: ['penguinmod'],
            description: 'Create quick blocks for simple tasks. Insert them into any circle spot and have them return any value you want.',
            featured: true
        },
        {
            name: (
                <FormattedMessage
                    defaultMessage="Pathfinding"
                    description="Name of Pathfinding extension"
                    id="jgPathfinding.Pathfinding.name"
                />
            ),
            extensionId: 'jgPathfinding',
            tags: ['penguinmod'],
            iconURL: jgPathfindingExtensionIcon,
            description: (
                <FormattedMessage
                    defaultMessage="(Unstable and or laggy; Needs further work) Have sprites navigate around obstacles in your game instead of clipping into them."
                    description="Description of Pathfinding extension"
                    id="jgPathfinding.Pathfinding.description"
                />
            ),
            featured: true
        },
        {
            name: 'Animation',
            extensionId: 'jgAnimation',
            iconURL: jgAnimationExtensionIcon,
            tags: ['penguinmod'],
            description: 'In development. Currently buggy and missing features.',
            featured: true
		},
		{
            name: 'Test Extension - potentiamod',
            extensionId: 'test',
            iconURL: potentiamodplaceholder,
            tags: ['potentia', 'othermods', 'dev'],
            description: 'A test extension to see if possible. For developers only.',
            featured: true,
		    extensionWarning: true
        },
        {
            name: 'Virtual Reality',
            extensionId: 'jgVr',
            iconURL: jgVrExtensionIcon,
            tags: ['penguinmod', 'hardware'],
            description: 'In development.',
            extDeveloper: "JeremyGamer13",
            extraLabels: [
                {
                    name: "Uses code from",
                    value: "\"Augmented Reality\" by Vadik1"
                }
            ],
            featured: true,
            extensionWarningOnImport: true
        }
    ];

	
export default menuItems;
