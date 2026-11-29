// Merged from GaiaMod and NitroBolt/PotentiaMod
import bindAll from 'lodash.bindall';
import PropTypes from 'prop-types';
import React from 'react';
import VM from 'scratch-vm';
import {defineMessages, injectIntl, intlShape} from 'react-intl';
import log from '../lib/log';
import {manuallyTrustExtension} from './tw-security-manager-unsandboxed.jsx';

import extensionLibraryContent, {
    galleryStatusItems
} from '../lib/libraries/extensions/index.jsx';
import extensionTags from '../lib/libraries/extension-tags';
import {
    addPackURL,
    getCachedPack,
    getExtensionId,
    getIndividualExtensions,
    getPackURLs,
    removePackURL,
    resolveURL,
    setCachedPack,
    setIndividualExtensions,
    setPackURLs,
    validatePack
} from '../lib/extension-packs';

import LibraryComponent from '../components/library/library.jsx';
import extensionIcon from '../components/action-menu/icon--sprite.svg';
import PMExtensions from '../lib/libraries/extensions/index.jsx';
import ExtensionPackManager from '../components/nb-extension-pack-manager/extension-pack-manager.jsx';

import defaultExtensionBanner from '../penguinmod/extensions/placeholder.png';

import defaultICON from '../lib/libraries/extensions/icons/placeholder.svg';
import POTIcon from '../lib/libraries/extensions/icons/potentiamod.svg';
import TWIcon from '../lib/libraries/extensions/icons/turbowarp.svg';
import GMIcon from '../lib/libraries/extensions/icons/gaiamod.png';

// Take that, MistWarp and Bilup!
const TAG_STATUS_COLORS = {
    online: '#4CAF50',
    local: '#2196F3',
    loading: '#FFC107',
    error: '#F44336'
};

const SidebarStatusDot = ({color, isLoading, className}) => (
    <span
        className={classNames(className, {'sidebar-loading-dot': isLoading})}
        style={{
            display: 'inline-block',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            marginRight: '0.5rem',
            flexShrink: 0,
            background: color,
            boxShadow: `0 0 0 2px ${color}40`
        }}
    />
);

let cachedGallery = null;
let galleryUpdateListeners = [];

const updateGallery = newGallery => {
    cachedGallery = newGallery;
    galleryUpdateListeners.forEach(listener => listener(newGallery));
};

const addGalleryUpdateListener = listener => {
    galleryUpdateListeners.push(listener);
    return () => {
        const index = galleryUpdateListeners.indexOf(listener);
        if (index > -1) {
            galleryUpdateListeners.splice(index, 1);
        }
    };
};

const gallerySources = [
    {
        id: 'potentiamod',
        baseURL: 'https://potentiamod.github.io/pot-extensions/',
        metadataURL: 'https://potentiamod.github.io/pot-extensions/generated-metadata/extensions-v0.json',
        icon: POTIcon,
        tag: 'potentia',
        color: '#4800CC'
    },
    {
        id: 'gaiamod',
        baseURL: 'https://gaiawindwave90.github.io/gm-extensions/',
        metadataURL: 'https://gaiawindwave90.github.io/gm-extensions/generated-metadata/extensions-v0.json',
        icon: GMIcon,
        tag: 'gaia',
        color: '#2D2DD2'
    },
    {
        id: 'turbowarp',
        baseURL: 'https://extensions.turbowarp.org/',
        metadataURL: 'https://extensions.turbowarp.org/generated-metadata/extensions-v0.json',
        icon: TWIcon,
        tag: 'tw',
        color: '#ff4d4d'
    }
];

// Only trust loading extension links from these origins.
// For user-made libraries.
const TRUSTED_LOADEXT_ORIGINS = [
    'https://studio.penguinmod.com', // for development
    'https://extensions.penguinmod.com',
    'https://extensions.turbowarp.org',
    'https://sharkpools-extensions.vercel.app',
    'https://raw.githubusercontent.com/SharkPool-SP/SharkPools-Extensions/main', // Some people cant connect to vercel
    'https://pen-group.github.io',
    'https://gaiamod-main.github.io',
    'https://potentiamod.github.io',
    'https://ziplox.neocities.org',
    'https://capivaramod.github.io',
    'https://raw.githubusercontent.com/kubohiroya',
    'https://aftercode-official.github.io',
    'https://bludisanlemon.github.io',
    'https://kylekart.github.io',
    'https://rw-extensions.pages.dev',
    'https://acidmod.js.org',
    'https://banana-mod.github.io',
    'https://coniblocks.github.io',
    'https://p7scratchextensions.pages.dev',
    'https://cattymod.app',
    'https://electramod-extensions-gallery.vercel.app',
    'https://gaiawindwave90.github.io',
    'https://snail-ide.js.org',
    'https://dimixixixiixix.github.io',
    'https://raw.githubusercontent.com/Dinosaurmod',
    'https://dimka-10.github.io',
    'https://crispstrobe.github.io',
    'https://raw.githubusercontent.com', // mostly untrusted
    'http://localhost:5173', // for development
    'http://localhost:3000' // for development
];

const messages = defineMessages({
    extensionTitle: {
        defaultMessage: 'Choose an Extension',
        description: 'Heading for the extension library',
        id: 'gui.extensionLibrary.chooseAnExtension'
    },
    header: {
        defaultMessage: 'Extensions',
        description: 'Header for extension library',
        id: 'tw.gui.extensionLibrary.header'
    },
    libraryHeader: {
        defaultMessage: 'Extension Library',
        description: 'Header for the extension picker',
        id: 'pm.costumeLibrary.extensionsHeader'
    },
    customGalleryPrompt: {
        defaultMessage: 'Enter custom extension gallery URL:',
        description: 'Prompt for entering custom extension gallery URL',
        id: 'tw.customExtensionGallery.prompt'
    },
    incompatible: {
        // eslint-disable-next-line max-len
        defaultMessage: 'This extension is incompatible with Scratch. Projects made with it cannot be uploaded to the Scratch website. Are you sure you want to enable it?',
        description: 'Confirm loading Scratch-incompatible extension',
        id: 'tw.confirmIncompatibleExtension'
    },
    incompatibletw: {
        // eslint-disable-next-line max-len
        defaultMessage: 'This extension may be incompatible with Turbowarp and its forks. One of the blocks that removes unused extensions may break if imported into Turbowarp. Are you sure you want to do this?',
        description: 'Confirm loading TurboWarp-incompatible extension',
        id: 'pm.confirmIncompatibleExtensionTW'
    },
    extensionWarning: {
        // eslint-disable-next-line max-len
        defaultMessage: 'This extension is not recommended for real projects. It may be unstable and cause problems with your project later on. Are you sure you want to enable it?',
        description: 'Confirm loading buggy and unstable extension',
        id: 'tw.confirmBuggyUnstableExtension'
    },
    bugWarning: {
        // eslint-disable-next-line max-len
        // Copypasted from GvbvdxxMod2
        defaultMessage: 'This extension is not trusted, and it has some glitches and bugs, adding this in might make GaiaMod collapse, or some blocks may not work correctly, BACK UP YOUR PROJECT FIRST BEFORE USING THESE. Do you want to add the extension now?',
        description: 'Confirm loading buggy and unstable extension',
        id: 'tw.confirmBuggyExtension'
    },
    moreSection: {
        defaultMessage: 'More from {source}',
        description: 'Section title for remaining source extensions after the common section',
        id: 'tw.extensionLibrary.section.more'
    },
    emptyTitle: {
        defaultMessage: 'No extensions match those filters',
        description: 'Empty state title in the extension library',
        id: 'tw.extensionLibrary.emptyTitle'
    },
    emptyDescription: {
        defaultMessage: 'Try another source, clear a filter, or search for a different keyword.',
        description: 'Empty state description in the extension library',
        id: 'tw.extensionLibrary.emptyDescription'
    },
    badgeIncompatible: {
        defaultMessage: 'Not Scratch-compatible',
        description: 'Status badge for incompatible extensions',
        id: 'tw.extensionLibrary.badge.incompatible'
    },
    importExtension: {
        defaultMessage: 'Click to import',
        description: 'Action hint for importing an extension',
        id: 'tw.extensionLibrary.action.import'
    }
});

const toLibraryItem = (extension, liveTest = false) => {
    if (typeof extension === 'object') {
        return ({
            rawURL: extension.iconURL || extensionIcon,
            disabled: extension.disabled && !liveTest,
            comingSoon: extension.comingSoon && !liveTest,
            ...extension
        });
    }
    return extension;
};

const translateGalleryItem = (extension, locale) => ({
    ...extension,
    name: extension.nameTranslations[locale] || extension.name,
    description: extension.descriptionTranslations[locale] || extension.description
});

const mapGalleryExtension = (extension, source) => ({
    name: extension.name || extension.eid,
    nameTranslations: extension.nameTranslations || {},
    description: extension.description,
    descriptionTranslations: extension.descriptionTranslations || {},
    extensionId: extension.id || extension.extensionId || extension.eid,
    extensionURL: `${source.baseURL}${extension.slug || extension.URL || extension.url || extension.extensionURL || extension.code}.js`,
    iconURL: extension.image ? `${source.baseURL}${extension.image}` : extension.cover ? `${source.baseURL}${extension.cover}` : extension.banner ? `${source.baseURL}${extension.banner}` : extension.thumb ? `${source.baseURL}${extension.thumb}` : extension.iconURL ? `${source.baseURL}${extension.iconURL}` : defaultExtensionBanner,
    tags: [source.tag],
    customInsetColor: [source.color],
    insetIconURL: [source.icon] || defaultICON,
    credits: [
        ...(extension.original || []),
        ...(extension.creator || []),
        ...(extension.author || []),
        ...(extension.publisher || []),
        ...(extension.by || [])
    ].map(credit => {
        if (credit.link) {
            return (
                <a
                    href={credit.link}
                    target="_blank"
                    rel="noreferrer"
                    key={credit.name}
                >
                    {credit.name}
                </a>
            );
        }
        return credit.name;
    }),
    docsURI: extension.docs ? `${source.baseURL}${extension.slug || extension.URL || extension.url || extension.extensionURL || extension.code}` : null,
    samples: extension.samples ? extension.samples.map(sample => ({
        href: `${process.env.ROOT}editor?project_url=${source.baseURL}samples/${encodeURIComponent(sample)}.sb3`,
        text: sample
    })) : null,
    featured: true,
    showURL: true,
    incompatibleWithScratch: true
});

const mapPackExtension = (extension, pack) => ({
    name: extension.name || extension.eid,
    nameTranslations: extension.nameTranslations || {},
    description: extension.description || '',
    descriptionTranslations: extension.descriptionTranslations || {},
    extensionId: extension.id || extension.extensionId || extension.eid,
    extensionURL: resolveURL(
        extension.slug && extension.slug.endsWith('.js') ?
            extension.slug :
            `${extension.slug || extension.URL || extension.url || extension.extensionURL || extension.code}.js`,
        pack.information.source
    ),
    iconURL: extension.image ? resolveURL(extension.image || extension.cover || extension.thumb || extension.banner || extension.iconURL, pack.information.source) : defaultExtensionBanner,
    insetIconURL: [pack.information.icon] || defaultICON,
    tags: [pack.information.tag],
    customInsetColor: [pack.information.color],
    credits: [
        ...(extension.original || []),
        ...(extension.by || [])
    ].map(credit => (credit.link ? (
        <a
            href={credit.link}
            target="_blank"
            rel="noreferrer"
            key={credit.name}
        >
            {credit.name}
        </a>
    ) : credit.name)),
    docsURI: extension.docs ? resolveURL(extension.slug, pack.information.source) : null,
    samples: extension.samples ? extension.samples.map(sample => ({
        href: `${process.env.ROOT}editor?project_url=${encodeURIComponent(
            resolveURL(`samples/${sample}.sb3`, pack.information.source)
        )}`,
        text: sample
    })) : null,
    incompatibleWithScratch: true,
    featured: true,
    showURL: true
});

const preparePack = (packURL, pack, error) => ({
    url: packURL,
    name: pack.information.name,
    tag: pack.information.tag,
    extensions: pack.extensions.map(extension => mapPackExtension(extension, pack)),
    error
});

const fetchPack = async packURL => {
    try {
        const res = await fetch(packURL);
        if (!res.ok) throw new Error(`[extension pack] HTTP status ${res.status}`);
        const pack = validatePack(await res.json(), packURL);
        setCachedPack(packURL, pack);
        return preparePack(packURL, pack, null);
    } catch (error) {
        const cachedPack = getCachedPack(packURL);
        if (!cachedPack) throw error;
        const pack = validatePack(cachedPack, packURL);
        log.warn(`[extension pack] Using saved copy of ${packURL}`, error);
        return preparePack(packURL, pack, 'Offline — using saved copy');
    }
};

const fetchSavedPacks = async () => {
    const packURLs = getPackURLs();
    const results = await Promise.allSettled(packURLs.map(fetchPack));
    const packs = [];
    results.forEach((result, index) => {
        if (result.status === 'fulfilled') {
            packs.push(result.value);
        } else {
            log.error(result.reason);
            packs.push({
                url: packURLs[index],
                name: packURLs[index],
                tag: '',
                extensions: [],
                error: result.reason.message
            });
        }
    });
    return packs;
};

let cachedPacks = [];
const initialPackLoad = fetchSavedPacks().then(packs => {
    const savedPackURLs = new Set(getPackURLs());
    cachedPacks = packs.filter(pack => savedPackURLs.has(pack.url));
    return packs;
});

let cachedGalleryBySource = null;
let externalGalleryListenerAttached = false;

const fetchLibrary = async () => {
    const results = await Promise.allSettled(gallerySources.map(async source => {
        const res = await fetch(source.metadataURL);
        if (!res.ok) {
            throw new Error(`[${source.id}] HTTP status ${res.status}`);
        }
        const data = await res.json();
        return data.extensions.map(extension => mapGalleryExtension(extension, source));
    }));

    const extensionIds = new Set();
    const galleryBySource = {};

    for (const [index, result] of results.entries()) {
        const source = gallerySources[index];

        if (result.status === 'fulfilled') {
            const extensions = [];
            for (const extension of result.value) {
                // Keep first occurrence, so PotentiaMod wins when IDs overlap.
                if (!extensionIds.has(extension.extensionId)) {
                    extensionIds.add(extension.extensionId);
                    extensions.push(extension);
                }
            }
            galleryBySource[source.id] = {
                status: 'success',
                extensions
            };
        } else {
            log.error(result.reason);
            galleryBySource[source.id] = {
                status: 'error',
                error: result.reason,
                extensions: []
            };
        }
    }

    return galleryBySource;
};

class ExtensionLibrary extends React.PureComponent {
    constructor (props) {
        super(props);
        bindAll(this, [
            'handleItemSelect',
            'wrapperEventHandler',
            'handleAddPack',
            'handleAddExtension',
            'handleRemoveExtension',
            'handleRemovePack',
            'handleReorderExtensions',
            'handleReorderPacks',
            'handleOpenManager',
            'handleCloseManager'
        ]);
        this.pendingExtensions = new Set();
        this.state = {
            gallery: cachedGallery,
            galleryBySource: cachedGalleryBySource,
            galleryTimedOut: false,
            packs: cachedPacks,
            individualExtensions: getIndividualExtensions(),
            managerVisible: false,
            managerError: ''
        };
    }

    componentDidMount () {
        initialPackLoad.then(packs => {
            this.setState(state => {
                const savedPackURLs = getPackURLs();
                const packsByURL = new Map([
                    ...packs.map(pack => [pack.url, pack]),
                    ...state.packs.map(pack => [pack.url, pack])
                ]);
                const currentPacks = savedPackURLs
                    .map(url => packsByURL.get(url))
                    .filter(Boolean);
                cachedPacks = currentPacks;
                return {packs: currentPacks};
            });
        });

        this.unsubscribeGalleryUpdate = addGalleryUpdateListener(newGallery => {
            this.setState({gallery: newGallery});
        });

        if (!externalGalleryListenerAttached) {
            window.addEventListener('message', this.wrapperEventHandler);
            externalGalleryListenerAttached = true;
        }

        if (!this.state.galleryBySource) {
            const timeout = setTimeout(() => {
                this.setState({
                    galleryTimedOut: true
                });
            }, 750);

            fetchLibrary()
                .then(galleryBySource => {
                    cachedGalleryBySource = galleryBySource;
                    this.setState({
                        galleryBySource
                    });
                    clearTimeout(timeout);
                })
                .catch(error => {
                    log.error(error);
                    clearTimeout(timeout);
                });
        }
    }

    componentWillUnmount () {
        if (this.unsubscribeGalleryUpdate) {
            this.unsubscribeGalleryUpdate();
        }
        window.removeEventListener('message', this.wrapperEventHandler);
        externalGalleryListenerAttached = false;
    }

    async handleAddPack (value) {
        if (!value) return;
        try {
            const url = new URL(value.trim()).href;
            const pack = await fetchPack(url);
            addPackURL(url);
            this.setState(state => ({
                packs: [...state.packs.filter(item => item.url !== url), pack],
                managerError: ''
            }), () => {
                cachedPacks = this.state.packs;
            });
        } catch (error) {
            log.error(error);
            this.setState({managerError: `Could not add extension pack: ${error.message}`});
        }
    }

    handleRemovePack (url) {
        removePackURL(url);
        this.setState(state => ({packs: state.packs.filter(item => item.url !== url)}), () => {
            cachedPacks = this.state.packs;
        });
    }

    async handleAddExtension (extension) {
        const name = extension.name.trim();
        try {
            if (!name) throw new Error('Enter a display name.');
            let url;
            let source;
            if (extension.type === 'url') {
                url = new URL(extension.url.trim()).href;
                if (!/^https?:$/.test(new URL(url).protocol)) throw new Error('Enter an HTTP(S) extension URL.');
                const response = await fetch(url);
                if (!response.ok) throw new Error(`Extension returned HTTP ${response.status}.`);
                source = await response.text();
            } else {
                source = extension.source;
                if (!source) throw new Error('Choose a JavaScript file or paste extension code.');
                url = `data:application/javascript,${encodeURIComponent(source)}`;
            }
            const id = getExtensionId(source);
            const item = {name, id, url, sourceType: extension.type, fileName: extension.fileName};
            const individualExtensions = [
                ...this.state.individualExtensions.filter(oldItem => oldItem.id !== id && oldItem.url !== url),
                item
            ];
            setIndividualExtensions(individualExtensions);
            this.setState({individualExtensions, managerError: ''});
        } catch (error) {
            this.setState({managerError: `Could not add extension: ${error.message}`});
        }
    }

    handleRemoveExtension (url) {
        this.setState(state => {
            const individualExtensions = state.individualExtensions.filter(item => item.url !== url);
            setIndividualExtensions(individualExtensions);
            return {individualExtensions};
        });
    }

    handleReorderPacks (fromIndex, toIndex) {
        this.setState(state => {
            const packs = [...state.packs];
            const [pack] = packs.splice(fromIndex, 1);
            packs.splice(toIndex, 0, pack);
            setPackURLs(packs.map(item => item.url));
            cachedPacks = packs;
            return {packs};
        });
    }

    handleReorderExtensions (fromIndex, toIndex) {
        this.setState(state => {
            const individualExtensions = [...state.individualExtensions];
            const [extension] = individualExtensions.splice(fromIndex, 1);
            individualExtensions.splice(toIndex, 0, extension);
            setIndividualExtensions(individualExtensions);
            return {individualExtensions};
        });
    }

    handleOpenManager () {
        this.setState({managerVisible: true, managerError: ''});
    }

    handleCloseManager () {
        this.setState({managerVisible: false, managerError: ''});
    }

    async handleItemSelect (item) {
        // eslint-disable-next-line no-alert
        if (item.isBuggy && !confirm(this.props.intl.formatMessage(messages.bugWarning))) {
            return;
        }
        // eslint-disable-next-line no-alert
        if (item.extensionWarningOnImport && !confirm(this.props.intl.formatMessage(messages.extensionWarning))) {
            return;
        }

        if (item.href) {
            return;
        }

        const extensionId = item.extensionId;
        const isCustomURL = (!item.disabled || !item.comingSoon) && !extensionId;

        if (extensionId === 'custom_extension' || isCustomURL) {
            this.props.onOpenCustomExtensionModal();
            return;
        }

        if (extensionId === 'procedures_enable_return') {
            this.props.onEnableProcedureReturns();
            this.props.onCategorySelected('myBlocks');
            return;
        }

        if (extensionId === 'ccw_extension_loader') {
            this.props.onOpenCCWExtensionModal();
            return;
        }

        if (extensionId === 'special_penguinmodExtensionLibrary') {
            window.open('https://extensions.penguinmod.com/?editor=true');
            return;
        }

        if (extensionId === 'special_gaiamodExtensionLibrary') {
            window.open('https://gaiamod-main.github.io/GaiaMod-ExtensionsGallery/?editor=true');
            return;
        }

        const url = item.extensionURL ? item.extensionURL : extensionId;
        if ((!item.disabled) || (!item.comingSoon)) {
            if (item.extensionURL) {
                manuallyTrustExtension(url);
            }
            if (this.props.vm && this.props.vm.securityManager && this.props.vm.securityManager.canLoadExtensionFromProject) {
                const canLoad = await this.props.vm.securityManager.canLoadExtensionFromProject(url);
                if (!canLoad) return;
            }
            if (this.props.vm.extensionManager.isExtensionLoaded(extensionId)) {
                this.props.onCategorySelected(extensionId);
            } else {
                this.props.vm.extensionManager.loadExtensionURL(url)
                    .then(() => {
                        this.props.onCategorySelected(extensionId);
                    })
                    .catch(err => {
                        log.error(err);
                        // eslint-disable-next-line no-alert
                        alert(err);
                    });
            }
        }
    }

    async wrapperEventHandler (e) {
        /**
         * External gallery support.
         *
         * Supports galleries outside the editor to automatically load extensions without
         * having to manually input the extension code.
         */
        // Don't recursively try to run this event.
        if (e.origin === window.origin) return;

        // Only trust loading extension links from these origins.
        let foundTrustedOrigin = false;
        for (const trustedOrigin of TRUSTED_LOADEXT_ORIGINS) {
            if (e.origin.startsWith(trustedOrigin)) {
                foundTrustedOrigin = true;
                break;
            }
        }
        if (!foundTrustedOrigin) {
            console.log(e.origin);
            e.source.postMessage({
                p4: {
                    type: 'error',
                    error: 'not_trusted'
                }
            }, e.origin);
            return;
        }

        const extensionSource = e.data.loadExt;
        if (!extensionSource || typeof extensionSource !== 'string') {
            e.source.postMessage({
                p4: {
                    type: 'error',
                    error: 'no_extension_source_string'
                }
            }, e.origin);
            return;
        }

        // Load the extension like any other custom extension url (this means sandboxing for some urls)
        console.log('Received request to load', extensionSource, 'from', e.origin);
        if (
            this.props.vm.extensionManager.isExtensionLoaded(extensionSource) ||
            (this.props.vm.extensionManager.workerURLs && this.props.vm.extensionManager.workerURLs.includes(extensionSource))
        ) {
            this.props.onCategorySelected(extensionSource);
            e.source.postMessage({
                p4: {
                    type: 'success',
                    extensionId: extensionSource
                }
            }, e.origin);
        } else {
            if (this.pendingExtensions.has(extensionSource)) {
                // Prevent dual loading.
                return;
            }

            this.pendingExtensions.add(extensionSource);
            this.props.vm.extensionManager.loadExtensionURL(extensionSource)
                .then(() => {
                    this.pendingExtensions.delete(extensionSource);
                    this.props.onCategorySelected(extensionSource);
                    e.source.postMessage({
                        p4: {
                            type: 'success',
                            extensionId: extensionSource
                        }
                    }, e.origin);
                })
                .catch(err => {
                    this.pendingExtensions.delete(extensionSource);
                    log.error(err);
                    // The source website is expected to display the error
                    e.source.postMessage({
                        p4: {
                            type: 'error',
                            error: 'couldnt_load',
                            pmerror: String(err.stack ? err.stack : err)
                        }
                    }, e.origin);
                });
        }
    }

    render () {
        let library = null;
        let tags = extensionTags;
        const liveTest = Boolean(this.props.liveTest);

        if (this.state.galleryBySource || this.state.galleryTimedOut) {
            const locale = this.props.intl.locale;

            tags = [
                ...extensionTags,
                {tag: 'individual', intlLabel: 'Individual'},
                ...this.state.packs
                    .filter(pack => pack.tag)
                    .map(pack => ({tag: pack.tag, intlLabel: pack.name}))
            ];

            library = extensionLibraryContent.map(item => toLibraryItem(item, liveTest));
            library.push('---');

            for (const source of gallerySources) {
                const sourceGallery = this.state.galleryBySource ? this.state.galleryBySource[source.id] : null;
                const sourceStatusItems = galleryStatusItems ? galleryStatusItems[source.id] : null;

                const extensionsToExclude = [
                    'polzovatel8787dashApi'
                ];

                if (sourceGallery && sourceGallery.status === 'success') {
                    if (sourceStatusItems && sourceStatusItems.more) {
                        library.push(toLibraryItem(sourceStatusItems.more, liveTest));
                    }
                    library.push(
                        ...sourceGallery.extensions
                            .filter(i => !extensionsToExclude.includes(i.extensionId))
                            .map(i => translateGalleryItem(i, locale))
                            .map(item => toLibraryItem(item, liveTest))
                    );
                } else if (sourceGallery && sourceGallery.status === 'error') {
                    if (sourceStatusItems && sourceStatusItems.error) {
                        library.push(toLibraryItem(sourceStatusItems.error, liveTest));
                    }
                } else if (sourceStatusItems && sourceStatusItems.loading) {
                    library.push(toLibraryItem(sourceStatusItems.loading, liveTest));
                }

                library.push('---');
            }

            if (this.state.individualExtensions.length) {
                library.push(...this.state.individualExtensions.map(extension => toLibraryItem({
                    name: extension.name,
                    description: '',
                    extensionId: extension.id,
                    extensionURL: extension.url,
                    iconURL: defaultExtensionBanner,
                    tags: ['individual'],
                    incompatibleWithScratch: true,
                    featured: true,
                    showURL: true
                }, liveTest)));
                library.push('---');
            }

            for (const pack of this.state.packs) {
                if (!pack.extensions.length) continue;
                library.push(...pack.extensions
                    .map(i => translateGalleryItem(i, locale))
                    .map(i => toLibraryItem({showURL: true, ...i}, liveTest)));
                library.push('---');
            }

            if (library[library.length - 1] === '---') {
                library.pop();
            }
        }

        if (this.state.managerVisible) {
            return (
                <ExtensionPackManager
                    error={this.state.managerError}
                    extensions={this.state.individualExtensions}
                    packs={this.state.packs}
                    onAddExtension={this.handleAddExtension}
                    onAddPack={this.handleAddPack}
                    onClose={this.handleCloseManager}
                    onRemoveExtension={this.handleRemoveExtension}
                    onRemovePack={this.handleRemovePack}
                    onReorderExtensions={this.handleReorderExtensions}
                    onReorderPacks={this.handleReorderPacks}
                />
            );
        }

        return (
            <LibraryComponent
                data={library}
                filterable
                persistableKey="extensionId"
                id="extensionLibrary"
                actor="ExtensionLibrary"
                tags={tags}
                onTagManager={this.handleOpenManager}
                header={this.props.intl.formatMessage(messages.header)}
                title={this.props.intl.formatMessage(messages.extensionTitle)}
                visible={this.props.visible}
                onItemSelected={this.handleItemSelect}
                onRequestClose={this.props.onRequestClose}
            />
        );
    }
}

ExtensionLibrary.propTypes = {
    intl: intlShape.isRequired,
    liveTest: PropTypes.bool,
    onCategorySelected: PropTypes.func,
    onEnableProcedureReturns: PropTypes.func,
    onOpenCCWExtensionModal: PropTypes.func,
    onOpenCustomExtensionModal: PropTypes.func,
    onOpenCustomGalleryModal: PropTypes.func,
    onRequestClose: PropTypes.func,
    onTagManager: PropTypes.func,
    visible: PropTypes.bool,
    vm: PropTypes.instanceOf(VM).isRequired // eslint-disable-line react/no-unused-prop-types
};

export default injectIntl(ExtensionLibrary);

export {
    updateGallery
};
