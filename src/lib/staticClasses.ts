import { findClassModule } from 'decky-frontend-lib'
import { findBySource, readClassNames } from './steamScope'

export const classes = {
    tabbedBrowserContainer: 'tabbedBrowserContainer',
    destructiveModal: 'destructiveModal',
};

type SteamSpinnerClasses = Record<
    'BackgroundAnimation'
    | 'Black'
    | 'Container'
    | 'ContainerBackground'
    | 'ExtraSpace'
    | 'ItemFocusAnim-darkGrey'
    | 'ItemFocusAnim-darkerGrey'
    | 'ItemFocusAnim-darkerGrey-nocolor'
    | 'ItemFocusAnim-green'
    | 'ItemFocusAnim-grey'
    | 'ItemFocusAnim-translucent-white-10'
    | 'ItemFocusAnim-translucent-white-20'
    | 'ItemFocusAnimBorder - darkGrey'
    | 'LoadingStatus'
    | 'Medium'
    | 'Small'
    | 'Spacer'
    | 'SpinnerLoaderContainer'
    | 'focusAnimation'
    | 'hoverAnimation',
    string
>;

type SearchBarClasses = Record<
    'duration-app-launch'
    | 'SearchAndTitleContainer'
    | 'ShowingSearch'
    | 'VR'
    | 'ShowingTitle'
    | 'SearchIconLeft'
    | 'WhiteBackground'
    | 'SearchIconRight'
    | 'ForceExpanded'
    | 'IconMovesOnHover'
    | 'SearchFieldBackground'
    | 'SearchBox'
    | 'Visible'
    | 'BackgroundAnimation'
    | 'ItemFocusAnim-darkerGrey-nocolor'
    | 'ItemFocusAnim-darkerGrey'
    | 'ItemFocusAnim-darkGrey'
    | 'ItemFocusAnim-grey'
    | 'ItemFocusAnim-translucent-white-10'
    | 'ItemFocusAnim-translucent-white-20'
    | 'ItemFocusAnimBorder-darkGrey'
    | 'ItemFocusAnim-green',
    string
>;

type BrowserClasses = Record<
    'duration-app-launch'
    | 'MainBrowserContainer'
    | 'ExternalBrowserContainer'
    | 'MicroTxnContainer'
    | 'Visible'
    | 'BrowserNavRoot'
    | 'MainBrowser'
    | 'URLBar'
    | 'StatusIcon'
    | 'NavigationButton'
    | 'Disabled'
    | 'Toggled'
    | 'URL'
    | 'URLInput'
    | 'InputSupportLevel'
    | 'showSupportLevel'
    | 'RequireTouchscreenLabel'
    | 'BrowserContainer'
    | 'Browser',
    string
>;

const id = '([\\w$]+|`[^`]+`)'

const findSearchBarClasses = () => {
    const searchBox = findBySource('GamepadUI.Search.Root', 'preferredFocus', 'strEnterKeyLabel')
    const input = readClassNames(searchBox, new RegExp(`=[\\w$]+\\(${id},${id}\\),`))
    const background = readClassNames(searchBox, new RegExp(`className:[\\w$]+\\(${id},[\\w$]+&&${id}\\)\\}\\)`))
    const icons = readClassNames(searchBox, new RegExp(`className:[\\w$]+\\(${id},[^)]*\\),width:.*className:[\\w$]+\\(${id},[^)]*\\),width:`))
    if (!input || !background || !icons) return undefined
    return {
        SearchBox: input[0],
        Visible: input[1],
        SearchFieldBackground: background[0],
        WhiteBackground: background[1],
        SearchIconLeft: icons[0],
        SearchIconRight: icons[1],
    } as SearchBarClasses
}

const findBrowserClasses = () => {
    const names = readClassNames(findBySource('CreateBrowserView(`ExternalWeb`'), new RegExp(`ExternalWeb\\(\\),className:${id}`))
    return names && { ExternalBrowserContainer: names[0] } as BrowserClasses
}

const findSpinnerClasses = () => {
    const names = readClassNames(findBySource('Steam Spinner', 'showFooter'), new RegExp(`&&${id},!1\\).*className:${id},children:[\\w$]+\\}\\)\\]`))
    return names && { ContainerBackground: names[0], LoadingStatus: names[1] } as SteamSpinnerClasses
}

const findKeyboardClasses = () => {
    const names = readClassNames(findBySource('`VirtualKeyboardContainer`', 'InitKeyboardLocation'), new RegExp(`navID:\`virtual keyboard\`.*?\\?${id}:`))
    return names && { VirtualKeyboardContainer: names[0] }
}

export const spinnerClasses = (findClassModule(m => !!m['SpinnerLoaderContainer']) ?? findSpinnerClasses()) as SteamSpinnerClasses | undefined;
export const searchBarClasses = (findClassModule(m => !!m['SearchAndTitleContainer']) ?? findSearchBarClasses()) as SearchBarClasses;
export const browserClasses = (findClassModule(m => !!m['MainBrowserContainer']) ?? findBrowserClasses()) as BrowserClasses;
// Two keyboard class modules define VirtualKeyboardContainer; the gamepad UI keyboard is wrapped by the one from the container module
export const virtualKeyboardContainerClasses = (findClassModule(m => !!m['VirtualKeyboardContainer'] && !!m['VirtualKeyboardStandaloneContainer']) ?? findKeyboardClasses()) as Record<'VirtualKeyboardContainer', string> | undefined;
