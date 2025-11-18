import { getStyle } from './utils';

function checkFloatingElement(element: HTMLElement): boolean {
    const position = getStyle(element, 'position');
    if (position === 'absolute' || position === 'fixed') {
        return false;
    }
    const float = getStyle(element, 'float');
    if (float && float !== 'none') {
        return false;
    }
    if (['style', 'script', 'meta', 'head'].includes(element.tagName))
        return false;
    return true;
}

/**
 * 获取元素与容器的前后差值
 * @param target 目标元素
 * @param container 容器元素
 * @param propNames 属性名配置
 */
export function getNeighborSize(
    target: HTMLElement,
    container: HTMLElement,
    {
        startProp,
        endProp
    }: {
        startProp: 'top' | 'left';
        endProp: 'bottom' | 'right';
    }
): {
    before: number;
    after: number;
} {
    if (!target || !container) {
        console.warn('Both element and ancestor must be defined.');
        return {
            before: 0,
            after: 0
        };
    }

    const targetRect = target.getBoundingClientRect();

    const firstLegalElementChild: HTMLElement =
        Array.prototype.find.call(container.children, checkFloatingElement) ||
        container.firstElementChild;

    const lastLegalElementChild: HTMLElement =
        Array.prototype.find.call(
            Array.from(container.children).reverse(),
            checkFloatingElement
        ) || container.lastElementChild;

    const firstElementRect = firstLegalElementChild.getBoundingClientRect();

    const lastElementRect = lastLegalElementChild.getBoundingClientRect();

    const { [startProp]: targetStart, [endProp]: targetEnd } = targetRect;
    const { [startProp]: containerStart } = firstElementRect;
    const { [endProp]: containerEnd } = lastElementRect;

    // 前差值
    let before = targetStart - containerStart;
    // 后差值
    const after = containerEnd - targetEnd;

    if ([document.documentElement, document.body].includes(container)) {
        before += document.documentElement.scrollTop;
    }

    return {
        before,
        after
    };
}
