import { VFC } from "react"
import { findInModulesOrScopes } from '../../lib/moduleCompat'

interface BrowserContainerProps {
    browser: any
    className?: string
    visible?: boolean
    hideForModals?: boolean
    external?: boolean
    displayURLBar?: boolean
    autoFocus?: boolean
}

export const BrowserContainer: VFC<BrowserContainerProps> = findInModulesOrScopes((mod) => {
    if (typeof mod !== 'object') return undefined;
    for (let prop in mod) {
        if (typeof mod[prop] === 'function') {
            const f = mod[prop].toString();
            if (f.includes('displayURLBar') && f.includes('BExternalTriggeredLoad()')) return mod[prop];
        }
    }
}) as VFC<BrowserContainerProps>

