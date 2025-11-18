// Fork of https://github.com/olahol/scrollparent.js to be able to build with Rollup

import { getParents, getStyle } from './utils';

const regex = /^(auto|scroll)$/;
const canScroll = (
    node: HTMLElement,
    direction?: 'vertical' | 'horizontal'
) => {
    const overflow = getStyle(node, 'overflow');
    const overflowX = getStyle(node, 'overflow-x');
    const overflowY = getStyle(node, 'overflow-y');
    if (direction === 'vertical') {
        return regex.test(overflow) || regex.test(overflowY);
    } else if (direction === 'horizontal') {
        return regex.test(overflow) || regex.test(overflowX);
    }
    return regex.test(overflow);
};

/**
 * 获取父级滚动容器对象
 */
export function getScrollParent(
    node: Element,
    direction?: 'vertical' | 'horizontal'
): HTMLElement | null {
    if (!(node instanceof HTMLElement || node instanceof SVGElement)) {
        return null;
    }

    const parents = getParents(node.parentNode, []);

    let scrollParent: HTMLElement = document.documentElement;

    for (const element of parents) {
        if (canScroll(element, direction)) {
            scrollParent = element;
            break;
        }
    }

    // 如果找到的滚动容器是 BODY, 此时直接返回 HTML 根元素
    if (document.body === scrollParent) {
        return document.documentElement;
    }

    return scrollParent;
}
