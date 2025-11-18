export function getParents(
    node: Node | HTMLElement | null,
    parents: HTMLElement[]
): HTMLElement[] {
    if (node === null || node.parentNode === null) {
        return parents;
    }

    return getParents(node.parentNode, parents.concat([node as HTMLElement]));
}

export function getStyle(node: HTMLElement, prop: string) {
    return getComputedStyle(node, null).getPropertyValue(prop);
}

export const isWindow = typeof window === 'object';

export const throttleMeasurement = (callback: () => void) => {
    if (isWindow) {
        return requestAnimationFrame(callback);
    }
    return setTimeout(callback);
};
export const cancelMeasurement = (id: number) => {
    if (isWindow) {
        return cancelAnimationFrame(id);
    }
    return clearTimeout(id);
};

/* 空函数 */
export const emptyFunction = () => {};
