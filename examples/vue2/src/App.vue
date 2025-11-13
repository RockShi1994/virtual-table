<template>
    <div>

        <h1>vue2 virtual table example</h1>
        <p>
            这是一个 vue2 虚拟表格示例
        </p>

        <virtual-table :data="[]" row-key="id" :columns="[]"></virtual-table>
    </div>
</template>

<script setup lang="ts">
import { VirtualTable } from '@gez/table-core';

import { defineComponent } from 'vue';
</script>

<style scoped></style>
