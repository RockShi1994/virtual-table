import { defineComponent, h } from 'vue';
import { isVue2 } from 'vue-class-setup';

import type { Column } from '../types';
interface Props {
    row: any;
    index: number;
    column: Column;
}

const name = 'virtual-table-body-cell';

export default defineComponent({
    name,
    props: {
        row: {
            type: Object,
            required: true
        },
        index: {
            type: Number,
            required: true
        },
        column: {
            type: Object,
            required: true
        }
    },
    emits: ['cell-click', 'cell-dblclick', 'cell-contextmenu'],
    slots: Object as any,
    render() {
        const eventMap = isVue2
            ? {
                  on: {
                      click: (e: Event) => {
                          this.$emit('cell-click', e);
                      },
                      dblclick: (e: Event) => {
                          this.$emit('cell-dblclick', e);
                      },
                      contextmenu: (e: Event) => {
                          this.$emit('cell-contextmenu', e);
                      }
                  }
              }
            : {
                  onclick: (e: Event) => {
                      this.$emit('cell-click', e);
                  },
                  ondblclick: (e: Event) => {
                      this.$emit('cell-dblclick', e);
                  },
                  oncontextmenu: (e: Event) => {
                      this.$emit('cell-contextmenu', e);
                  }
              };

        let vNode =
            (this.$props as Props)?.column?.render &&
            ((this.$props as Props)?.column?.render as unknown as Function)(
                (this.$props as Props)?.row,
                (this.$props as Props)?.index,
                (this.$props as Props)?.column
            );
        if (vNode && isVue2 && !Array.isArray(vNode)) vNode = [vNode];

        const defaultSlot = isVue2
            ? this.$slots?.default
            : (this.$slots?.default as unknown as Function)();

        return h(
            'div',
            {
                ...eventMap,
                ...this.$attrs
            },
            vNode || defaultSlot
        );
    }
});
