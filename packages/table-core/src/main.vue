<template>
    <div>
        {{ rowKey }}
        {{ colGroup.length }}

        {{ columns.length }}

        {{ data.length }}
        <table class="virtual-table">
            <colgroup>
                <col v-for="item in colGroup" :style="item"></col>
            </colgroup>
            <table-header :columns="columns"></table-header>
            <table-body :columns="columns" :data="data" :row-key="rowKey"></table-body>
        </table>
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
            return {
                width: Math.max(item.width || 40, item.minWidth || 40),
                minWidth: Math.max(item.minWidth || 40),
                maxWidth: item.maxWidth || undefined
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
<script lang="ts" setup>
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
.virtual-table {
    height: 100%;
}
</style>