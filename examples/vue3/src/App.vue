<template>
    <h1>vue3 virtual table example</h1>
    <p>
        这是一个 vue3 虚拟表格示例
    </p>

    <virtual-table :data="[]" row-key="id" :columns="[]"></virtual-table>
</template>

<script setup lang="ts">
import { VirtualTable } from '@gez/table-core';
</script>

<style scoped></style>
