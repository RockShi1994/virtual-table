<template>
    <!-- <div class="table-header">
        <div class="table-header-row">
            <div class="table-header-cell" v-for="column in columns" :key="column.key">
                {{ column.title }}
            </div>
        </div>
    </div> -->
    <thead>
        <tr>
            <th v-for="column in columns" :key="column.key">
                {{ column.title }}
            </th>
        </tr>
    </thead>
</template>

<script lang="ts">
import { defineComponent, onMounted, onUnmounted, onUpdated } from 'vue';
import { Define, PassOnTo, Setup } from 'vue-class-setup';

import { Column } from '../types';

const name = 'virtual-table-header';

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
}
export interface Emit {
}

defineProps<Props>();

defineEmits<Emit>();
</script>

<style scoped lang="less">
</style>