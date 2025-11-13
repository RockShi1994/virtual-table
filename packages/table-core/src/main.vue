<template>
    <div>
        <h1>Hello World</h1>
    </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, onUnmounted, onUpdated } from 'vue';
import { Define, PassOnTo, Setup } from 'vue-class-setup';

import { Column } from './types';

const name = 'virtual-table';

@Setup
class App extends Define<Props> {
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
    rowKey?: string;

    /**
     * 传入数据
     */
    data: any[];
}
export interface Emit {
}

defineProps<Props>();

defineEmits<Emit>();
</script>

<style scoped lang="less">
</style>