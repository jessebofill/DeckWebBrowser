import { findModuleChild } from 'decky-frontend-lib'

const DFL = () => (window as any).DFL;
const fnSrc = (f: any): string => { try { return Function.prototype.toString.call(f) } catch { return '' } };

export function findInModulesOrScopes<T>(filter: (mod: any) => T | undefined): T | undefined {
    return findModuleChild(filter) ?? DFL()?.findVar?.((v: any) => filter({ v }))
}

// Newer Steam exports the keyboard-aware input/textarea as two identical forwardRef components
export function findSteamInputComponent(): any {
    const modules: Map<string, any> | undefined = DFL()?.modules;
    if (!modules) return undefined;
    let candidates: any[] = [];
    for (const [, mod] of modules) {
        if (!mod || typeof mod !== 'object') continue;
        for (const key of Object.keys(mod)) {
            let v; try { v = mod[key] } catch { continue }
            if (v?.$$typeof !== Symbol.for('react.forward_ref')) continue;
            const src = fnSrc(v.render);
            if (src.includes('virtualKeyboardProps') && src.includes('refKeyboardHandle') && !candidates.includes(v)) candidates.push(v);
        }
        if (candidates.length) break;
    }
    if (candidates.length <= 1) return candidates[0];

    // Pick the one used with a `type` prop (input) rather than the textarea
    const scores = candidates.map(() => 0);
    const scopes: Map<string, any> | undefined = DFL()?.moduleScopes;
    for (const [, scope] of scopes ?? []) {
        if (!scope) continue;
        const aliases: [string, number][] = [];
        const keys = Object.keys(scope);
        for (const key of keys) {
            let v; try { v = scope[key] } catch { continue }
            const i = candidates.indexOf(v);
            if (i >= 0) aliases.push([key.replace(/\$/g, '\\$'), i]);
        }
        if (!aliases.length) continue;
        const patterns = aliases.map(([a, i]) => [new RegExp(`jsxs?\\)\\(${a},\\{[^}]{0,200}?\\btype:`), i] as [RegExp, number]);
        for (const key of keys) {
            let v; try { v = scope[key] } catch { continue }
            if (typeof v !== 'function') continue;
            const src = fnSrc(v);
            for (const [re, i] of patterns) if (re.test(src)) scores[i]++;
        }
    }
    return candidates[scores.indexOf(Math.max(...scores))];
}
