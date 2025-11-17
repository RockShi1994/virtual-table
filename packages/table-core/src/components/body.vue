<template>
    <!-- <div class="table-body">
        <div class="table-body-row" v-for="row in data" :key="row[rowKey]">
            <div class="table-body-cell" v-for="column in columns" :key="column.key">
                {{ row[column.dataIndex] }}
            </div>
        </div>
    </div> -->
    <tbody>
        <tr v-for="row in data" :key="row[rowKey]">
            <td v-for="column in columns" :key="column.key">
                {{ row[column.key] }}
            </td>
        </tr>
    </tbody>
</template>

<script lang="ts">
import { defineComponent, onMounted, onUnmounted, onUpdated } from 'vue';
import { Define, PassOnTo, Setup } from 'vue-class-setup';

import { Column } from '../types';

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