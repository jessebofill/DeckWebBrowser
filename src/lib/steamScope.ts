/*
 * Newer Steam clients (SteamOS 3.9.8, Decky 4) are built as ES modules: most components are no longer exported, and CSS
 * class names are plain variables or literals inside the code instead of class map objects. Decky 4 exposes each
 * module's variables by name, so what we need is found by what its code does, and class names are read from that code.
 * On older clients everything here returns undefined and the callers' own lookups are used.
 */

type Scope = Record<string, any>
type ScopeDetails = [scope: Scope, value: any, name: string]

export const sourceOf = (value: any): string => {
    const fn = [value, value?.type, value?.render].find(candidate => typeof candidate === 'function')
    return fn ? Function.prototype.toString.call(fn) : ''
}

/** Finds a Steam component or function whose code contains every given string. */
export const findBySource = (...parts: string[]): ScopeDetails | undefined => {
    const filter = (value: any) => {
        const source = sourceOf(value)
        return !!source && parts.every(part => source.includes(part))
    }
    try {
        return (window as any).DFL?.findScopeDetailsByVar?.(filter)
    } catch {
        return undefined
    }
}

export const findSteamVar = (filter: (value: any) => boolean): any => {
    try {
        return (window as any).DFL?.findVar?.(filter)
    } catch {
        return undefined
    }
}

/** Reads the class names a pattern captures from a component's code, as variable names or as string literals. */
export const readClassNames = (details: ScopeDetails | undefined, pattern: RegExp): string[] | undefined => {
    if (!details) return undefined
    const [scope, component] = details
    const names = sourceOf(component).match(pattern)?.slice(1)
        .map(token => /^[`'"]/.test(token) ? token.slice(1, -1) : scope[token])
    return names?.every(name => typeof name === 'string' && name) ? names : undefined
}
