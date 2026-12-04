import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import log from '../lib/log';
import bindAll from 'lodash.bindall';
import SecurityManagerModal from '../components/tw-security-manager-modal/security-manager-modal.jsx';
import SecurityModals from '../lib/tw-security-manager-constants';
import { isDefinitelyExecutable } from '../lib/pm-security-manager-download-util.js';

/**
 * Set of extension URLs that the user has manually trusted to load unsandboxed.
 */
const extensionsTrustedByUser = new Set();

const manuallyTrustExtension = url => {
    extensionsTrustedByUser.add(url);
};

/**
 * Trusted URL origins are allowed to load extensions without a sandbox automatically.
 * @param {string} url URL as a string.
 * @returns {boolean} True if the extension can is trusted
 */
const isTrustedExtensionOrigin = url => (
    /* Always trust the official extension repostiories */
  url.startsWith('https://extensions.turbowarp.org/') ||
    url.startsWith('https://extensions.penguinmod.com/') ||
    url.startsWith('https://penguinmod-extensions-gallery.vercel.app/') ||
    url.startsWith('https://gaiamod-main.github.io/') ||
    url.startsWith('https://gaiamod-main.github.io/GaiaMod-Extensions/') ||
    url.startsWith('https://raw.githubusercontent.com/GaiaMod-Main/GaiaMod-Extensions/refs/heads/main/src/extensions/') ||
    url.startsWith('https://raw.githubusercontent.com/champierre/') ||
    url.startsWith('https://snail-ide.js.org/') ||
    url.startsWith('https://snail-ide.vercel.app/') ||
    url.startsWith('https://snail-ide.com/') ||
    url.startsWith('https://editor.snail-ide.com/') ||
    url.startsWith('https://sharkpools-extensions.vercel.app/') || // SharkPool
    url.startsWith('https://sharkpool-sp.github.io/SharkPools-Extensions/') || // SharkPool (github link)
    url.startsWith('https://sharkpools-extensions.vercel.app/extension-code/') || // SharkPool 2
    url.startsWith('https://pen-group.github.io/') || // Pen-Group / ObviousAlexC
    url.startsWith('https://rubyteam.tech/cdn/extensions/') ||
    url.startsWith('https://ruby-devs.vercel.app/gallery/') ||
    url.startsWith('https://ruby-devs.vercel.app/cdn/extensions/') ||
    url.startsWith('https://nmsderp.is-a.dev/') ||
    url.startsWith('https://opensnail.snail-ide.com/api/download/') ||
    url.startsWith('https://raw.githubusercontent.com/Gandi-IDE/custom-extension/refs/heads/main/extensions/QuakeStudio/BetterQuake/') ||
    url.startsWith('https://dumo.is-a.dev/') ||
    url.startsWith('https://ba4x.pro/') ||
    url.startsWith('https://adacraft.notion.site/') ||
    url.startsWith('https://adacraft.org/') ||
    url.startsWith('https://electramod-extensions-gallery.vercel.app/') ||
    url.startsWith('https://electramod.vercel.app/') ||
    url.startsWith('https://streamilator.github.io/') ||
    url.startsWith('https://dinosaurmod.github.io/') ||
    url.startsWith('https://mikedev101.github.io/') ||
    url.startsWith('https://turbololder.vercel.app/') ||
    url.startsWith('https://sayamindu.github.io/scratch-extensions/') ||
    url.startsWith('https://extensions.mistium.com/') ||
    url.startsWith('https://ldsjvg.webwave.dev/') ||
    url.startsWith('https://axolaydev.github.io/') ||
    url.startsWith('https://axolaydev.github.io/extensions/') ||
    url.startsWith('https://raw.githubusercontent.com/axolayDev/extensions/refs/heads/main/resources/extensions/') ||
    url.startsWith('https://p7scratchextensions.pages.dev/ext/') ||
    url.startsWith('https://logiseextensions.netlify.app/') ||
    url.startsWith('https://github.com/playgama/bridge-scratch/') ||
    url.startsWith('https://github.com/DashBlocks/extensions/blob/dff7d864c8e404ac7b028517d281f839c34c4b76/static/extensions/timaaos/') ||
    url.startsWith('https://dashblocks.github.io/extensions/') ||
    url.startsWith('https://dashblocks.org/extensions/static/extensions/') ||
    url.startsWith('https://raw.githubusercontent.com/khanning/scratch-extensions/master/') ||
    url.startsWith('https://dinosaurmod.github.io/extensions/') ||
    url.startsWith('https://raw.githubusercontent.com/GabsTheCuriousKid/DinosaurModExtensions/refs/heads/main/extensions/') ||
    url.startsWith('https://raw.githubusercontent.com/GabsTheCuriousKid/DinosaurModExtensions/refs/heads/main/legacy-extensions/') ||
    url.startsWith('https://banana-mod.github.io/extensions/') ||
    url.startsWith('https://raw.githubusercontent.com/Logise1123/myextensions/') ||
    url.startsWith('https://raw.githubusercontent.com/Dinosaurmod/extensions/refs/heads/main/src/extensions/') ||
    url.startsWith('https://raw.githubusercontent.com/banana-mod/extensions/refs/heads/main/src/extensions/') ||
    url.startsWith('https://github.com/playgama/bridge-scratch/releases/latest/download/') ||
    url.startsWith('https://banana-mod.github.io/') ||
    url.startsWith('https://omniblocks.github.io/') ||
    url.startsWith('https://m.ccw.site/user_projects_assets/') || //Cocrea gets it!
	url.startsWith('https://m.ccw.site') ||
    url.startsWith('https://khanning.github.io/scratch-arduino-extension/') ||
    url.startsWith('https://raw.githubusercontent.com/kokofixcomputers/scratch-extension-collection/refs/heads/main/downloads/') ||
    url.startsWith('https://bludisanlemon.github.io/lemons-gallery/extensions/Lemon/') ||
    url.startsWith('https://acidmod.github.io/extensions/') ||
    url.startsWith('https://acidmod.js.org/extensions/') ||
    url.startsWith('https://raw.githubusercontent.com/AcidMod/extensions/refs/heads/master/extensions/') ||
    url.startsWith('https://extensions.bilup.org/') ||
    url.startsWith('https://raw.githubusercontent.com/Bilup/extensions/refs/heads/main/extensions/') ||
    url.startsWith('https://extensions.nitrobolt.org/') ||
    url.startsWith('https://raw.githubusercontent.com/Nitro-Bolt/extensions/refs/heads/master/extensions/') ||
    url.startsWith('https://raw.githubusercontent.com/David-Orangemoon/Modified-Extension-Loader-Turbowarp/main/custom%20extensions') ||
    url.startsWith('https://raw.githubusercontent.com/ningqi24/TurbowarpExtension/refs/heads/main/.js/') ||
    url.startsWith('https://editors.astras.top/extensions/') ||
    url.startsWith('https://huggingface.co/datasets/soiz1/my-scratch-ai-extensions/raw/main/') ||
    url.startsWith('https://raw.githubusercontent.com/DDguan2010/02engine-extensions/refs/heads/master/extension/') ||
    url.startsWith('https://extensions.02engine.02studio.xyz/extension/') ||
    url.startsWith('https://extensions.arkide.site/extensions/Ark/') ||
    url.startsWith('https://extensions.arkide.site/extensions/Askyy/') ||
    url.startsWith('https://github.com/The-ArkIDE-Project/ArkIDE-ExtensionGallery/blob/main/static/extensions/Ark/') ||
    url.startsWith('https://github.com/The-ArkIDE-Project/ArkIDE-ExtensionGallery/blob/main/static/extensions/Askyy') ||
	url.startsWith('https://raw.githubusercontent.com/kylekidscode') ||
	url.startsWith('https://raw.githubusercontent.com/kylekidscode/Nb-mod-ExtensionsGallery/') ||
	url.startsWith('https://ziplox.neocities.org/extensions/') ||
	url.startsWith('https://alejo14.vercel.app/extensions.html') ||
	url.startsWith('https://skybuilder-extensions.vercel.app/') ||
	url.startsWith('https://dimixixixiixix.github.io/Applele-extensions-idk-/') ||
	url.startsWith('https://cattymod.app/extensions/') ||
	url.startsWith('https://potentiamod.github.io/extensions/') ||
	url.startsWith('https://gaiawindwave90.github.io/VM-to-JS-Extensions/?originSpecial=false') ||
	url.startsWith('https://gaiawindwave90.github.io/VM-to-JS-Extensions/?originSpecial=true') ||
	url.startsWith('https://tringlyman.github.io/Scratch-Extensions/') ||
	url.startsWith('https://p7scratchextensions.pages.dev/') ||
	url.startsWith('https://cst1229.eu.org/extensions') ||
	url.startsWith('https://bludisanlemon.github.io/lemons-gallery/') ||
	url.startsWith('https://wyatt22.neocities.org/MENUEXTENSIONS') ||
	url.startsWith('https://justblox1530.neocities.org/extensions/') ||
	url.startsWith('https://picreatoragain.github.io/piextensions.github.io/') ||
	url.startsWith('https://epic-extension-gallery.github.io/') ||
	url.startsWith('https://tomtomproductions.neocities.org/extension_collection') ||
	url.startsWith('https://raw.githubusercontent.com/Andreitom1/Andreitom1-s-Extension-Collection/refs/heads/main/') ||
	url.startsWith('https://penguinmodding.github.io/') ||
	url.startsWith('https://raw.githubusercontent.com/PenguinModding/PenguinModding.github.io/') ||
	url.startsWith('https://extensions.tutelmod.com/extensions/') ||
	url.startsWith('https://coniblocks.github.io') ||
	url.startsWith('https://crispstrobe.github.io/extensions/') ||
	url.startsWith('https://raw.githubusercontent.com/Turbo-IDE/') ||
	url.startsWith('https://aftercode-official.github.io/Aftercode-extensions/') ||
	url.startsWith('https://capivaramod.github.io/') ||
	url.startsWith('https://dimka-10.github.io/') ||
	url.startsWith('https://raw.githubusercontent.com/kubohiroya/') ||
	url.startsWith('https://turbowarp-extensions.pages.dev') ||
	url.startsWith('https://raw.githubusercontent.com/the-can-of-soup/') ||
	url.startsWith('https://raw.githubusercontent.com/bahr-projects/bahr-projects.github.io/') ||
	url.startsWith('https://rw-extensions.pages.dev/') ||
	url.startsWith('https://surv.is-a.dev/survs-gallery/') ||
   
    

    /* For development */
    url.startsWith('http://localhost:3000') ||
    url.startsWith('http://localhost:8000') ||
    url.startsWith('http://localhost:6000') || // Launcher Home
    url.startsWith('http://localhost:6001') || // Launcher Extensions
    url.startsWith('http://localhost:5173') || // Local Home or Extensions
    url.startsWith('http://localhost:5174') || // Local Home or Extensions

    false // ignore this, just makes copy & paste easier
);
/**
 * Trusted extensions are loaded automatically and without a sandbox.
 * @param {string} url URL as a string.
 * @returns {boolean} True if the extension can is trusted
 */
const isTrustedExtension = () => true;
// always trust all extensions because GaiaMod is for morons.

/**
 * Set of fetch resource origins that were manually trusted by the user.
 * @type {Set<string>}
 */
const fetchOriginsTrustedByUser = new Set();

/**
 * Set of origins manually trusted by the user for embedding.
 * @type {Set<string>}
 */
const embedOriginsTrustedByUser = new Set();

/**
 * @param {URL} parsed Parsed URL object
 * @returns {boolean} True if the URL is part of the builtin set of URLs to always trust fetching from.
 */
const isAlwaysTrustedForFetching = parsed => (
    // If we would trust loading an extension from here, we can trust loading resources too.
    isTrustedExtension(parsed.href) ||

    // Any TurboWarp service such as trampoline
    parsed.origin === 'https://turbowarp.org' ||
    parsed.origin.endsWith('.turbowarp.org') ||
    parsed.origin.endsWith('.turbowarp.xyz') ||

    // Any PenguinMod service such as projects
    parsed.origin === 'https://penguinmod.com' ||
    parsed.origin.endsWith('.penguinmod.com') ||
	
    // Any Astra Editor service such as projects
    parsed.origin === 'https://editors.astras.top/' ||
    parsed.origin.endsWith('.astras.top.com') ||

    // GitHub
    parsed.origin === 'https://raw.githubusercontent.com' ||
    parsed.origin === 'https://gist.githubusercontent.com' ||
    parsed.origin === 'https://api.github.com' ||

    // GitLab API
    // GitLab Pages allows redirects, so not included here.
    parsed.origin === 'https://gitlab.com' ||

    // Sourcehut Pages
    parsed.origin.endsWith('.srht.site') ||

    // Itch
    parsed.origin.endsWith('.itch.io') ||

    // GameJolt
    parsed.origin === 'https://api.gamejolt.com' ||

    // Weasyl
    parsed.origin === 'https://www.weasyl.com/api/' ||
	
    // Tumblr
    parsed.origin === 'https://api.tumblr.com' ||
	
    // Tumblr 2
    parsed.origin.endsWith('.tumblr.com') ||
	
    // FurAffinity
    parsed.origin === 'https://furaffinity-api.herokuapp.com/' ||

    // httpbin
    parsed.origin === 'https://httpbin.org' ||

    // ScratchDB
    parsed.origin === 'https://scratchdb.lefty.one' ||

    // Youtube
    parsed.origin === 'https://youtube.com' ||

    // Beepbox
    parsed.origin === 'https://beepbox.co' ||

    // Dinobox
    parsed.origin === 'https://dinobox.vercel.app'
);

const FETCHABLE_PROTOCOLS = [
    'http:',
    'https:',
    'data:',
    'blob:',
    'ws:',
    'wss:'
];

const VISITABLE_PROTOCOLS = [
    // The important one we want to exclude is javascript:
    'http:',
    'https:',
    'data:',
    'blob:',
    'mailto:',
    'steam:',
    'calculator:'
];

/**
 * @param {string} url Original URL string
 * @param {string[]} protocols List of allowed protocols
 * @returns {URL|null} A URL object if it is valid and of a known protocol, otherwise null.
 */
const parseURL = (url, protocols) => {
    let parsed;
    try {
        parsed = new URL(url);
    } catch (e) {
        return null;
    }
    if (!protocols.includes(parsed.protocol)) {
        return null;
    }
    return parsed;
};

let allowedAudio = false;
let allowedVideo = false;
let allowedReadClipboard = false;
let allowedNotify = false;
let allowedGeolocation = false;
let allowedScreenshotCamera = false;

let rememberFetchSitesDecision = false;
let rememberFetchSitesAllAllowed = false;
let rememberEmbedSitesDecision = false;
let rememberEmbedSitesAllAllowed = false;
let rememberDownloadDecision = false;
let rememberDownloadAllAllowed = false;

/**
 * A list of developer defined names that are not allowed to ask for unsandboxing.
 * @type {Set<string>}
 */
const notAllowedToAskUnsandbox = new Set();

const SECURITY_MANAGER_METHODS = [
    'getSandboxMode',
    'canLoadExtensionFromProject',
    'canFetch',
    'canOpenWindow',
    'canRedirect',
    'canRecordAudio',
    'canRecordVideo',
    'canReadClipboard',
    'canNotify',
    'canGeolocate',
    'canEmbed',
    'canUnsandbox',
    'canScreenshotCamera',
    'canDownload'
];

class TWSecurityManagerComponent extends React.Component {
    constructor(props) {
        super(props);
        bindAll(this, [
            'handleAllowed',
            'handleDenied',
            'projectWillChange'
        ]);
        bindAll(this, SECURITY_MANAGER_METHODS);
        this.nextModalCallbacks = [];
        this.modalLocked = false;
        this.state = {
            type: null,
            data: null,
            callback: null,
            modalCount: 0
        };
    }

    projectWillChange() {
        rememberFetchSitesDecision = false;
        rememberFetchSitesAllAllowed = false;
        rememberEmbedSitesDecision = false;
        rememberEmbedSitesAllAllowed = false;
        rememberDownloadDecision = false;
        rememberDownloadAllAllowed = false;
    }
    componentDidMount() {
        const vmSecurityManager = this.props.vm.extensionManager.securityManager;
        const propsSecurityManager = this.props.securityManager;
        for (const method of SECURITY_MANAGER_METHODS) {
            vmSecurityManager[method] = propsSecurityManager[method] || this[method];
        }
        this.props.vm.runtime.on('RUNTIME_DISPOSED', this.projectWillChange);
    }
    componentWillUnmount() {
        this.props.vm.runtime.off('RUNTIME_DISPOSED', this.projectWillChange);
    }

    // eslint-disable-next-line valid-jsdoc
    /**
     * @returns {Promise<() => Promise<boolean>>} Resolves with a function that you can call to show the modal.
     * The resolved function returns a promise that resolves with true if the request was approved.
     */
    async acquireModalLock() {
        // We need a two-step process for showing a modal so that we don't overwrite or overlap modals,
        // and so that multiple attempts to fetch resources from the same origin will all be allowed
        // with just one click. This means that some places have to wait until previous modals are
        // closed before it knows if it needs to display another modal.

        if (this.modalLocked) {
            await new Promise(resolve => {
                this.nextModalCallbacks.push(resolve);
            });
        } else {
            this.modalLocked = true;
        }

        const releaseLock = () => {
            if (this.nextModalCallbacks.length) {
                const nextModalCallback = this.nextModalCallbacks.shift();
                nextModalCallback();
            } else {
                this.modalLocked = false;
                this.setState({
                    // only clear type in case other data needs to be accessed
                    type: null
                });
            }
        };

        const showModal = async (type, data) => {
            const result = await new Promise(resolve => {
                this.setState(oldState => ({
                    type,
                    data,
                    callback: resolve,
                    modalCount: oldState.modalCount + 1
                }));
            });
            releaseLock();
            return result;
        };

        return {
            showModal,
            releaseLock
        };
    }

    handleAllowed() {
        this.state.callback(true);
    }

    handleDenied() {
        this.state.callback(false);
    }

    /**
     * @param {string} url The extension's URL
     * @returns {string} The VM worker mode to use
     */
    getSandboxMode(url) {
        log.info(`Loading extension ${url} unsandboxed`);
        return 'unsandboxed';
    }

    handleChangeRemember(e) {
        const checked = e.target.checked;
        this.setState(oldState => ({
            data: {
                ...oldState.data,
                remember: checked
            }
        }));
    }

  shouldTrustAllExtensions () {
        return this.props.loadUnsandboxedExtensions === true;
    }

    /**
     * @param {string} url The extension's URL
     * @returns {Promise<boolean>} Whether the extension can be loaded
     */
    async canLoadExtensionFromProject(url) {
        // Automatically allow every extension URL. The VM loader forces
        // these extensions through the unsandboxed extension runner.
        log.info(`Loading extension ${url} automatically without a security prompt`);
        return true;
    }

    /**
     * @param {string} url The resource to fetch
     * @returns {Promise<boolean>} True if the resource is allowed to be fetched
     */
    async canFetch(url) {
        const parsed = parseURL(url, FETCHABLE_PROTOCOLS);
        if (!parsed) {
            return false;
        }
        if (isAlwaysTrustedForFetching(parsed)) {
            return true;
        }
        const { showModal, releaseLock } = await this.acquireModalLock();
        const origin = (parsed.protocol === 'http:' || parsed.protocol === 'https:') ? parsed.origin : null;
        if (rememberFetchSitesDecision) {
            releaseLock();
            if (rememberFetchSitesAllAllowed) {
                log.warn(url, "was automatically fetched without prompt");
            } else {
                log.info(url, "was automatically denied without prompt");
            }
            return rememberFetchSitesAllAllowed;
        }
        if (origin && fetchOriginsTrustedByUser.has(origin)) {
            releaseLock();
            return true;
        }
        const allowed = await showModal(SecurityModals.Fetch, {
            url,
            remember: false,
            onChangeRemember: this.handleChangeRemember.bind(this),
        });
        if (allowed) {
            fetchOriginsTrustedByUser.add(origin);
        }
        if (this.state.data.remember) {
            rememberFetchSitesDecision = true;
            rememberFetchSitesAllAllowed = allowed;
            log.info("Remembering to allow all sites?", rememberFetchSitesAllAllowed);
        }
        return allowed;
    }

    /**
     * @param {string} url The website to open
     * @returns {Promise<boolean>} True if the website can be opened
     */
    async canOpenWindow(url) {
        const parsed = parseURL(url, VISITABLE_PROTOCOLS);
        if (!parsed) {
            return false;
        }
        const { showModal } = await this.acquireModalLock();
        return showModal(SecurityModals.OpenWindow, {
            url
        });
    }

    /**
     * @param {string} url The website to redirect to
     * @returns {Promise<boolean>} True if the website can be redirected to
     */
    async canRedirect(url) {
        const parsed = parseURL(url, VISITABLE_PROTOCOLS);
        if (!parsed) {
            return false;
        }
        const { showModal } = await this.acquireModalLock();
        return showModal(SecurityModals.Redirect, {
            url
        });
    }

    /**
     * @returns {Promise<boolean>} True if audio can be recorded
     */
    async canRecordAudio() {
        if (!allowedAudio) {
            const { showModal } = await this.acquireModalLock();
            allowedAudio = await showModal(SecurityModals.RecordAudio);
        }
        return allowedAudio;
    }

    /**
     * @returns {Promise<boolean>} True if video can be recorded
     */
    async canRecordVideo() {
        if (!allowedVideo) {
            const { showModal } = await this.acquireModalLock();
            allowedVideo = await showModal(SecurityModals.RecordVideo);
        }
        return allowedVideo;
    }

    /**
     * @returns {Promise<boolean>} True if the clipboard can be read
     */
    async canReadClipboard() {
        if (!allowedReadClipboard) {
            const { showModal } = await this.acquireModalLock();
            allowedReadClipboard = await showModal(SecurityModals.ReadClipboard);
        }
        return allowedReadClipboard;
    }

    /**
     * @returns {Promise<boolean>} True if the notifications are allowed
     */
    async canNotify() {
        if (!allowedNotify) {
            const { showModal } = await this.acquireModalLock();
            allowedNotify = await showModal(SecurityModals.Notify);
        }
        return allowedNotify;
    }

    /**
     * @returns {Promise<boolean>} True if geolocation is allowed.
     */
    async canGeolocate() {
        if (!allowedGeolocation) {
            const { showModal } = await this.acquireModalLock();
            allowedGeolocation = await showModal(SecurityModals.Geolocate);
        }
        return allowedGeolocation;
    }

    /**
     * @returns {Promise<boolean>} True if screenshotting the camera is allowed.
     */
    async canScreenshotCamera() {
        if (!allowedScreenshotCamera) {
            const { showModal } = await this.acquireModalLock();
            allowedScreenshotCamera = await showModal(SecurityModals.ScreenshotCamera);
        }
        return allowedScreenshotCamera;
    }

    /**
     * @returns {Promise<boolean>} True if unsandboxing the provided extension name is allowed.
     */
    async canUnsandbox(name) {
        if (notAllowedToAskUnsandbox.has(name)) return false;
        const { showModal } = await this.acquireModalLock();
        const allowedUnsandbox = await showModal(SecurityModals.Unsandbox, { name: name || "" });
        if (!allowedUnsandbox) {
            notAllowedToAskUnsandbox.add(name);
        }
        return allowedUnsandbox;
    }

    /**
     * @param {string} url Frame URL
     * @returns {Promise<boolean>} True if embed is allowed.
     */
    async canEmbed(url) {
        const parsed = parseURL(url, FETCHABLE_PROTOCOLS);
        if (!parsed) {
            return false;
        }
        const origin = (parsed.protocol === 'http:' || parsed.protocol === 'https:') ? parsed.origin : null;
        const { showModal, releaseLock } = await this.acquireModalLock();
        if (rememberEmbedSitesDecision) {
            releaseLock();
            if (rememberEmbedSitesAllAllowed) {
                log.warn(url, "was automatically embedded without prompt");
            } else {
                log.info(url, "was automatically embed denied without prompt");
            }
            return rememberEmbedSitesAllAllowed;
        }
        if (origin && embedOriginsTrustedByUser.has(origin)) {
            releaseLock();
            return true;
        }
        const allowed = await showModal(SecurityModals.Embed, {
            url,
            remember: false,
            onChangeRemember: this.handleChangeRemember.bind(this),
        });
        if (origin && allowed) {
            embedOriginsTrustedByUser.add(origin);
        }
        if (this.state.data.remember) {
            rememberEmbedSitesDecision = true;
            rememberEmbedSitesAllAllowed = allowed;
            log.info("Remembering to allow embedding all sites?", rememberEmbedSitesAllAllowed);
        }
        return allowed;
    }

    /**
     * @param {string} url URL to download
     * @param {string} name Name to download as
     * @returns {Promise<boolean>} True if allowed
     */
    async canDownload(url, name) {
        const parsed = parseURL(url, FETCHABLE_PROTOCOLS);
        if (!parsed) {
            return false;
        }
        // pm: We only prompt the user for known executables.
        // See src/lib/pm-security-manager-download-util.js for details.
        if (!isDefinitelyExecutable(name)) {
            return true;
        }
        const { showModal, releaseLock } = await this.acquireModalLock();
        if (rememberDownloadDecision) {
            releaseLock();
            if (rememberDownloadAllAllowed) {
                log.warn(url, "was automatically downloaded without prompt");
            } else {
                log.info(url, "was automatically download denied without prompt");
            }
            return rememberDownloadAllAllowed;
        }
        const allowed = await showModal(SecurityModals.Download, {
            url,
            name,
            remember: false,
            onChangeRemember: this.handleChangeRemember.bind(this),
        });
        if (this.state.data.remember) {
            rememberDownloadDecision = true;
            rememberDownloadAllAllowed = allowed;
            log.info("Remembering to allow downloading all files?", rememberDownloadAllAllowed);
        }
        return allowed;
    }

    render() {
        if (this.state.type) {
            return (
                <SecurityManagerModal
                    type={this.state.type}
                    data={this.state.data}
                    onAllowed={this.handleAllowed}
                    onDenied={this.handleDenied}
                    key={this.state.modalCount}
                />
            );
        }
        return null;
    }
}

TWSecurityManagerComponent.propTypes = {
    vm: PropTypes.shape({
        runtime: PropTypes.any.isRequired,
        extensionManager: PropTypes.shape({
            securityManager: PropTypes.shape(
                SECURITY_MANAGER_METHODS.reduce((obj, method) => {
                    obj[method] = PropTypes.func.isRequired;
                    return obj;
                }, {})
            ).isRequired
        }).isRequired
    }).isRequired,
    securityManager: PropTypes.shape(Object.fromEntries(SECURITY_MANAGER_METHODS.map(i => [i, PropTypes.func])))
};

TWSecurityManagerComponent.defaultProps = {
    securityManager: {}
};

const mapStateToProps = state => ({
    vm: state.scratchGui.vm
});

const mapDispatchToProps = () => ({});

const ConnectedSecurityManagerComponent = connect(
    mapStateToProps,
    mapDispatchToProps
)(TWSecurityManagerComponent);

export {
    ConnectedSecurityManagerComponent as default,
    manuallyTrustExtension,
    isTrustedExtension,
    isTrustedExtensionOrigin
};
