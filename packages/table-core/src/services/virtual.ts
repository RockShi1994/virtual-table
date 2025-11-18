import type { DirectiveBinding } from 'vue';
import { isVue2 } from 'vue-class-setup';

/**
 * 虚拟滚动参数
 */
export interface VirtualScrollOptions {
    /**
     * 容器大小，单位px
     * 仅在初始化时生效，如果实际容器大小与配置的不一致时，会重新计算
     * 如果无法保证容器大小的准确性，可以设置为一个安全范围内的值
     * @default 1000
     */
    size?: number;

    /**
     * 渲染的子项的大小，单位px
     * 所有子项的大小一致时渲染的条目数量是最小的
     * @default 50
     */
    itemSize?: number;

    /**
     * 渲染新条目时缓冲区的大小，单位px
     * 当 bufferSize 小于 size 时，会应用 size 作为 bufferSize
     * @default 1000
     */
    bufferSize?: number;

    /**
     * 距离底部或顶部到达此范围时触发数据更新和钩子，单位px
     * @description 必须小于 bufferSize
     * @default 200
     */
    triggerSize?: number;

    /**
     * 钩子函数配置
     */
    hooks?: {
        /**
         * 加载前置数据钩子
         * 在滚动到第一条数据时触发
         */
        loadBefore?: () => void;
        /**
         * 加载后置数据钩子
         * 在滚动到最后一条数据时触发
         */
        loadAfter?: () => void;
    };
}

// 在初始化时调用
const created = (el: HTMLElement, binding: DirectiveBinding<VirtualScroll>) => {
    const virtualScroll = binding.value;
    virtualScroll?.beforeCreate(el);
};

// 当被绑定的元素插入到 DOM 中时调用
const mounted = (el: HTMLElement, binding: DirectiveBinding<VirtualScroll>) => {
    const virtualScroll = binding.value;
    virtualScroll?.patch(el);
};

// 当指令被从元素上卸载时执行
const unmounted = (
    el: HTMLElement,
    binding: DirectiveBinding<VirtualScroll>
) => {
    const virtualScroll = binding.value;
    virtualScroll?.destroy();
};

/**
 * v-virtual-scroll-dynamic指令，用于实现虚拟滚动功能。
 * 这么处理是为了兼容vue2和vue3的directive定义类型不同
 */
export const vVirtualScroll = isVue2
    ? {
          bind: created,
          inserted: mounted,
          unbind: unmounted
      }
    : {
          created,
          mounted,
          unmounted
      };

/**
 * 虚拟滚动类
 */
class VirtualScroll {
    public options: VirtualScrollOptions;

    public constructor(options: VirtualScrollOptions) {
        this.options = options;
    }

    /**
     * 初始化虚拟滚动
     */
    public beforeCreate(el: HTMLElement) {}

    /**
     * 应用虚拟滚动
     */
    public patch(el: HTMLElement) {}

    /**
     * 销毁虚拟滚动
     */
    public destroy() {}
}
