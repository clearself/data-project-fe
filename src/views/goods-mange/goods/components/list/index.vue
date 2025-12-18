<template>
  <div class="search-wrapper">
    <a-card size="small">
      <a-form :model="searchParams" layout="inline">
        <a-form-item label="SKU">
          <a-input allowClear v-model:value.trim="searchParams.sku" placeholder="请输入" style="width: 220px" />
        </a-form-item>
        <a-form-item label="品名">
          <a-input allowClear v-model:value.trim="searchParams.productName" placeholder="请输入" style="width: 220px" />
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
        <a-button size="small" type="primary" @click="downloadTemplate">
          <template #icon>
            <DownloadOutlined />
          </template>
          下载模版
        </a-button>
        <a-button size="small" type="primary" @click="showUpload = true">
          <template #icon>
            <ImportOutlined />
          </template>
          导入
        </a-button>
        <a-button size="small" type="primary" @click="toExport">
          <template #icon>
            <ExportOutlined />
          </template>
          导出
        </a-button>
        <a-popconfirm title="你确定删除选中商品吗？" cancelText="取消" okText="确认" @confirm="toDeleteAll">
          <a-button size="small" danger>
            <template #icon>
              <DeleteOutlined />
            </template>
            删除
          </a-button>
        </a-popconfirm>
      </a-space>
    </div>
    <div>
      <a-button type="link" ref="ref2" shape="circle">
        <fields-setting tabKey="goods-table" v-model:value="columnsList" :columns="columns" />
      </a-button>
    </div>
  </div>
  <a-card size="small">
    <div class="mt-1 w100" id="goodsTable">
      <a-table
        class="ant-table-striped"
        :row-class-name="(_record: any, index: number) => (index % 2 === 1 ? 'table-striped' : null)"
        bordered
        size="small"
        :columns="columnsList"
        :row-key="(record: any) => record.userId"
        :row-selection="rowSelection('checkbox')"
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
          <template v-if="column.dataIndex === 'url'">
            <a-image :width="25" :src="record.url" />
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
  <form-model
    v-model:show="formShow"
    :status="statusAdd"
    :cur-data="curData"
    :good-type="goodType"
    @success="onSuccess"
  />
  <UploadImport
    isCustomtitle
    temp-url="static/template_download.xlsx"
    :title="type === '1' ? '普通商品' : '组合商品'"
    url="/api/data/personnel/uploadImport"
    v-model:show="showUpload"
  />
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { handleDownLoadByUrl } from '@/utils/tools'
import useTable from '@/hooks/useTable'
const { pagination, loading, scrollY, selectedRowKeys, rowSelection } = useTable()

import { message } from 'ant-design-vue'
import { ImportOutlined, ExportOutlined, DeleteOutlined, DownloadOutlined } from '@ant-design/icons-vue'
import FormModel from './formModel.vue'
import { useList } from './hooks/useIndexHooks'
const { columns } = useList()
import { init, deleteItem, getDetail, exportData } from './server'
const props = defineProps({
  goodType: {
    type: String,
    default: '1'
  }
})
const showUpload = ref<boolean>(false)
const formShow = ref<boolean>(false)
const statusAdd = ref<string>('add')
const tableData = ref<any[]>([])
const columnsList = ref<any[]>([])
const curData = ref({})
const searchParams = reactive({
  sku: '',
  productName: ''
})
const resetForm = () => {
  searchParams.sku = ''
  searchParams.productName = ''
}
// 初始化
onMounted(() => {
  initData()
})
const downloadTemplate = async (tempUrl: string) => {
  const url = import.meta.env.VITE_API_STATIC_URL + tempUrl
  handleDownLoadByUrl(url)
}
const toExport = async () => {
  const params: Pagination & {
    sku?: string
    productName?: string
  } = {
    sku: searchParams.sku,
    productName: searchParams.productName,
    pageNum: pagination.current,
    pageSize: pagination.pageSize
  }
  await exportData(params)
}
const onSuccess = () => {
  // 添加/编辑成功后刷新一下当前数据
  initData()
}

const toDeleteAll = () => {
  if (selectedRowKeys.value.length === 0) {
    message.warning('请先选择要删除的商品！')
    return
  }
  // eslint-disable-next-line no-async-promise-executor
  return new Promise(async (resolve) => {
    const ids = selectedRowKeys.value.join(',')
    const res: ApiResponseData = await deleteItem(ids)
    if (res?.code === 200) {
      selectedRowKeys.value = []
      message.success('操作成功')
      initData()
    }
    resolve(true)
  })
}
const toDelete = (record: any) => {
  // eslint-disable-next-line no-async-promise-executor
  return new Promise(async (resolve) => {
    const res: ApiResponseData = await deleteItem({ id: record.personnelId })
    if (res?.code === 200) {
      message.success('操作成功')
      if (tableData.value.length === 1 && pagination.current > 1) {
        pagination.current = pagination.current - 1
      }
      initData()
    }
    resolve(true)
  })
}
const showEditBox = async (record: any) => {
  const res: any = await getDetail(record.personnelId)
  if (res?.code === 200) {
    const response = res.data
    curData.value = response
    formShow.value = true
  }
}
const initData = async () => {
  loading.value = true
  const params: Pagination & {
    sku?: string
    productName?: string
  } = {
    sku: searchParams.sku,
    productName: searchParams.productName,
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
