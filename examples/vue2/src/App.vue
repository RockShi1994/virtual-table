<template>
    <div>
        <h1>vue2 virtual table example</h1>
        <p>
            这是一个 vue2 虚拟表格示例
        </p>

        <virtual-table class="demo-virtual-table" :data="data" row-key="id" :columns="columns"></virtual-table>

    </div>
</template>

<script lang="ts">
import { type Column, VirtualTable } from '@gez/table-core';

import { defineComponent } from 'vue';
import { Define, PassOnTo, Setup } from 'vue-class-setup';
import { generateData } from './utils';

@Setup
class App extends Define {
    public columns: Column[] = [
        {
            key: 'id',
            title: 'ID',
            width: 50
        },
        {
            key: 'firstName',
            title: 'First Name',
            width: 100
        },
        {
            key: 'lastName',
            title: 'Last Name',
            width: 100
        },
        {
            key: 'age',
            title: 'Age',
            width: 50
        },
        {
            key: 'column5',
            title: 'Column 5'
        },
        {
            key: 'column6',
            title: 'Column 6'
        },
        {
            key: 'column7',
            title: 'Column 7'
        },
        {
            key: 'column8',
            title: 'Column 8'
        },
        {
            key: 'column9',
            title: 'Column 9'
        },
        {
            key: 'column10',
            title: 'Column 10'
        },
        {
            key: 'column11',
            title: 'Column 11'
        },
        {
            key: 'column12',
            title: 'Column 12'
        },
        {
            key: 'column13',
            title: 'Column 13'
        },
        {
            key: 'column14',
            title: 'Column 14'
        },
        {
            key: 'column15',
            title: 'Column 15'
        }
    ];
    public data = generateData(100);
}
export default defineComponent({
    name: 'App',
    ...App.inject()
});
</script>
<script lang="ts" setup>
defineProps();

defineEmits();
</script>

<style scoped>
.demo-virtual-table {
    height: 400px;
}
</style>
