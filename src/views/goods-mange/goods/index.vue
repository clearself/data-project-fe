<template>
  <div class="w100">
    <a-tabs destroyInactiveTabPane v-model:activeKey="activeKey" @tabClick="handleClick">
      <a-tab-pane key="1" tab="普通商品">
        <GoodsList :good-type="activeKey" />
      </a-tab-pane>
      <a-tab-pane key="2" tab="组合商品">
        <GoodsList :good-type="activeKey" />
      </a-tab-pane>
    </a-tabs>
  </div>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import GoodsList from './components/list/index.vue'
const tabKey = sessionStorage.getItem('goods-table-key') || '1'
const activeKey = ref<string>(tabKey)
const handleClick = (val: string) => {
  sessionStorage.setItem('goods-table-key', val)
}
onUnmounted(() => {
  sessionStorage.removeItem('goods-table-key')
})
</script>

<style lang="scss" scoped></style>
