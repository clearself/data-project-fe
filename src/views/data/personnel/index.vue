<template>
  <div class="search-wrapper">
    <a-card size="small">
      <a-form :model="searchParams" layout="inline">
        <a-form-item label="企业名称">
          <a-input allowClear v-model:value.trim="searchParams.companyName" placeholder="请输入" style="width: 220px" />
        </a-form-item>
        <a-form-item label="企业的统一社会信用代码">
          <a-input
            allowClear
            v-model:value.trim="searchParams.unifiedSocialCreditCode"
            placeholder="请输入"
            style="width: 220px"
          />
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
        <a-button size="small" type="primary" @click="showUpload = true">
          <template #icon>
            <ImportOutlined />
          </template>
          批量导入
        </a-button>
        <a-button size="small" type="primary" @click="toExport">
          <template #icon>
            <ExportOutlined />
          </template>
          导出
        </a-button>
      </a-space>
    </div>
    <div>
      <a-button type="link" ref="ref2" shape="circle">
        <fields-setting tabKey="user-table" v-model:value="columnsList" :columns="columns" />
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
        :row-key="(record: any) => record.userId"
        :data-source="tableData"
        :pagination="pagination"
        :loading="loading"
        :scroll="{ y: scrollY }"
        @change="handleTableChange"
      >
        <template #bodyCell="{ column, record, index }">
          <template v-if="column.dataIndex === 'index'">
            <a>
              {{ (pagination.current - 1) * pagination.pageSize + parseInt(index) + 1 }}
            </a>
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
  <UploadImport
    isCustomtitle
    temp-url="static/template_download.xlsx"
    title="数据导入"
    url="/api/data/personnel/uploadImport"
    v-model:show="showUpload"
  />
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import Bus from '@/bus'
import useTable from '@/hooks/useTable'
const { pagination, loading, scrollY } = useTable()

import { message } from 'ant-design-vue'
import { PlusOutlined, ImportOutlined, ExportOutlined } from '@ant-design/icons-vue'
import FormModel from './formModel.vue'
import { useList } from './hooks/useIndexHooks'
const { columns } = useList()
import { init, deleteItem, getDetail, exportData } from './server'
import { $t } from '@/i18n'

const showUpload = ref<boolean>(false)
const formShow = ref<boolean>(false)
const statusAdd = ref<string>('add')
const tableData = ref<any[]>([])
const columnsList = ref<any[]>([])
const curData = ref({})
const searchParams = reactive({
  companyName: '',
  unifiedSocialCreditCode: ''
})
const resetForm = () => {
  searchParams.companyName = ''
  searchParams.unifiedSocialCreditCode = ''
}
// 初始化
onMounted(() => {
  initData()
  Bus.on('importData', () => {
    console.log('importData', '刷新')
    initData()
  })
})

const toExport = async () => {
  const params: Pagination & {
    companyName?: string
    unifiedSocialCreditCode?: string
  } = {
    companyName: searchParams.companyName,
    unifiedSocialCreditCode: searchParams.unifiedSocialCreditCode,
    pageNum: pagination.current,
    pageSize: pagination.pageSize
  }
  await exportData(params)
}
const onSuccess = () => {
  // 添加/编辑成功后刷新一下当前数据
  initData()
}
const toDelete = (record: any) => {
  // eslint-disable-next-line no-async-promise-executor
  return new Promise(async (resolve) => {
    const res: ApiResponseData = await deleteItem({ id: record.personnelId })
    if (res?.code === 200) {
      message.success($t('opeateSuccess'))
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
  const res: any = await getDetail(record.personnelId)
  if (res?.code === 200) {
    const response = res.data
    curData.value = response
    statusAdd.value = 'edit'
    formShow.value = true
  }
}
const initData = async () => {
  loading.value = true
  const params: Pagination & {
    companyName?: string
    unifiedSocialCreditCode?: string
  } = {
    companyName: searchParams.companyName,
    unifiedSocialCreditCode: searchParams.unifiedSocialCreditCode,
    pageNum: pagination.current,
    pageSize: pagination.pageSize
  }
  const res: ApiResponseData = await init(params)
  console.log(res, 'res')
  if (res?.code === 200) {
    loading.value = false
    const { total = 0, list = [] } = res.data
    pagination.total = total
    tableData.value = list
  } else {
    loading.value = false
  }
}

// 搜索
const search = () => {
  pagination.current = 1
  initData()
}

// 重置
const reset = () => {
  pagination.current = 1
  resetForm()
  initData()
}
// 改变页数
const handleTableChange = (page: any) => {
  pagination.current = page.current
  pagination.pageSize = page.pageSize
  initData()
}
</script>

<style lang="scss" scoped></style>
