<template>
    <tbody>
        <tr v-for="row in data" :key="row[rowKey]">
            <body-cell v-for="column, index in columns" :key="column.key" :column="column" :row="row" :index="index">
                {{ row[column.key] }}
            </body-cell>
        </tr>
    </tbody>
</template>

<script lang="ts">
import { defineComponent, onMounted, onUnmounted, onUpdated } from 'vue';
import { Define, PassOnTo, Setup } from 'vue-class-setup';

import { Column } from '../types';
import BodyCell from './body-cell';

const name = 'virtual-table-body';

@Setup
class App extends Define<Props> {
    @PassOnTo()
    public setup() {}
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
     * 数据
     */
    data: any[];

    /**
     * 行键
     */
    rowKey: string;
}
export interface Emit {
}

defineProps<Props>();

defineEmits<Emit>();
</script>

<style scoped lang="less">
</style>