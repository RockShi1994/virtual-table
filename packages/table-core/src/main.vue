<template>
    <div class="virtual-table-wrapper">
        <div class="virtual-table">
            <table class="virtual-table-header">
                <colgroup>
                    <col v-for="item in colGroup" :style="item"></col>
                </colgroup>
                <table-header :columns="columns"></table-header>
            </table>
            <table class="virtual-table-body">
                <colgroup>
                    <col v-for="item in colGroup" :style="item"></col>
                </colgroup>
                <table-body :columns="columns" :data="data" :row-key="rowKey"></table-body>
            </table>
        </div>
    </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, onUnmounted, onUpdated } from 'vue';
import { Define, PassOnTo, Setup } from 'vue-class-setup';

import TableBody from './components/body.vue';
import TableHeader from './components/header.vue';

import { Column } from './types';

const name = 'virtual-table';

@Setup
class App extends Define<Props, Emit> {
    public readonly columns: Column[] = [];
    public readonly data: any[] = [];
    public readonly rowKey: string = 'key';

    public get colGroup() {
        return this.columns.map((item) => {
            // 假设实际宽度为 40px
            const actualWidth = 200;
            // 宽度设置为 实际宽度 设置宽度 最小宽度 中的最大值
            const width =
                Math.max(actualWidth, item.width || 0, item.minWidth || 0) +
                'px';
            // 最小宽度设置为 实际宽度 最小宽度 中的最大值
            const minWidth = Math.max(actualWidth, item.minWidth || 0) + 'px';
            const maxWidth = item.maxWidth ? item.maxWidth + 'px' : undefined;
            return {
                width: width,
                minWidth: minWidth,
                maxWidth: maxWidth
            };
        });
    }

    @PassOnTo()
    public setup() {
        onMounted(() => {
            console.log('onMounted');
        });
        onUnmounted(() => {
            console.log('onUnmounted');
        });
        onUpdated(() => {
            console.log('onUpdated');
        });
    }
}
export default defineComponent({
    name,
    ...App.inject()
});
</script>
<script setup lang="ts">
export interface Props {
    /**
     * 列配置
     */
    columns: Column[];

    /**
     * 行row使用的key
     */
    rowKey: string;

    /**
     * 传入数据
     */
    data: any[];
}
export interface Emit {
    /**
     * header事件
     */
    (
        event: 'header-click' | 'header-contextmenu' | 'header-dblclick',
        column: Column,
        e: Event
    ): void;
}

defineProps<Props>();

defineEmits<Emit>();
</script>

<style scoped lang="less">
.virtual-table-wrapper {
    // height: 100%;
    overflow: auto;

    border: 1px solid #efeff5;
}
.virtual-table-header {
    width: 100%;
    table-layout: fixed;
    position: sticky;
    top: 0;
    overflow: scroll;
    scrollbar-width: none;

    border-spacing: 0;
}
.virtual-table-body {
    min-width: 100%;
    table-layout: fixed;

    border-spacing: 0;
}
</style>