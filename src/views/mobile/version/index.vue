<template>
  <div class="search-wrapper">
    <a-card size="small">
      <a-form :model="searchParams" layout="inline">
        <a-form-item label="版本号">
          <a-input allowClear v-model:value.trim="searchParams.version" placeholder="请输入" style="width: 220px" />
        </a-form-item>
        <a-form-item>
          <div>
            <a-button :loading="loading" type="primary" @click="search"> 查询 </a-button>
            <a-button :loading="loading" class="ml-1" @click="reset">重置</a-button>
          </div>
        </a-form-item>
      </a-form>
    </a-card>
  </div>
  <div class="ub ub-ac ub-pj top-opt w100">
    <div>
      <a-space>
        <a-button size="small" type="primary" @click="showAddBox">
          <template #icon>
            <PlusOutlined />
          </template>
          新增
        </a-button>
      </a-space>
    </div>
    <div>
      <a-button type="link" ref="ref2" shape="circle">
        <fields-setting tabKey="mobile-version" v-model:value="columnsList" :columns="columns" />
      </a-button>
    </div>
  </div>
  <a-card size="small">
    <div class="mt-1 w100" id="userTable">
      <a-table
        class="ant-table-striped"
        :row-class-name="(_record: any, index: number) => (index % 2 === 1 ? 'table-striped' : null)"
        bordered
        size="small"
        :columns="columnsList"
        :row-key="(record: any) => record.versionId"
        :data-source="tableData"
        :pagination="false"
        :loading="loading"
        :scroll="{ y: scrollY }"
      >
        <template #bodyCell="{ column, record, index }">
          <template v-if="column.dataIndex === 'index'">
            <a>
              {{ parseInt(index) + 1 }}
            </a>
          </template>
          <template v-if="column.dataIndex === 'forceRefresh'">
            <span>
              {{ record.forceRefresh === 1 ? '是' : '否' }}
            </span>
          </template>
          <template v-if="column.dataIndex === 'createTime'">
            <span> {{ timeFormat(new Date(record.createTime).getTime()) }} </span>
          </template>
          <template v-if="column.dataIndex === 'updateTime'">
            <span> {{ timeFormat(new Date(record.updateTime).getTime()) }} </span>
          </template>
          <template v-if="column.dataIndex === 'operation'">
            <a-button type="link" size="small" @click="showEditBox(record)">编辑</a-button>
            <a-popconfirm title="你确定吗？" cancelText="取消" okText="确认" @confirm="toDelete(record)">
              <a-button type="link" size="small" danger>删除</a-button>
            </a-popconfirm>
          </template>
        </template>
      </a-table>
    </div>
  </a-card>
  <form-model v-model:show="formShow" :status="statusAdd" :cur-data="curData" @success="onSuccess" />
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { timeFormat } from '@/utils/tools'
import useTable from '@/hooks/useTable'
const { loading, scrollY } = useTable()

import { message } from 'ant-design-vue'
import { PlusOutlined } from '@ant-design/icons-vue'
import FormModel from './formModel.vue'
import { useList } from './hooks/useIndexHooks'
const { columns } = useList()
import { init, deleteItem, getDetail } from './server'
const formShow = ref<boolean>(false)
const statusAdd = ref<string>('add')
const tableData = ref<any[]>([])
const columnsList = ref<any[]>([])
const curData = ref({})
const searchParams = reactive({
  version: ''
})
const resetForm = () => {
  searchParams.version = ''
}
// 初始化
onMounted(() => {
  initData()
})

const onSuccess = () => {
  // 添加/编辑成功后刷新一下当前数据
  initData()
}
const toDelete = (record: any) => {
  // eslint-disable-next-line no-async-promise-executor
  return new Promise(async (resolve) => {
    const res: ApiResponseData = await deleteItem({ id: record.versionId })
    if (res?.code === 200) {
      message.success('操作成功')
      initData()
    }
    resolve(true)
  })
}
const showAddBox = () => {
  statusAdd.value = 'add'
  formShow.value = true
}
const showEditBox = async (record: any) => {
  const res: any = await getDetail(record.versionId)
  if (res?.code === 200) {
    const response = res.data
    curData.value = response
    statusAdd.value = 'edit'
    formShow.value = true
  }
}
const initData = async () => {
  loading.value = true
  const params: {
    version?: string
  } = {
    version: searchParams.version
  }
  const res: ApiResponseData = await init(params)
  console.log(res, 'res')
  if (res?.code === 200) {
    loading.value = false
    const list = res.data
    tableData.value = list
  } else {
    loading.value = false
  }
}

// 搜索
const search = () => {
  initData()
}

// 重置
const reset = () => {
  resetForm()
  initData()
}
</script>

<style lang="scss" scoped></style>
