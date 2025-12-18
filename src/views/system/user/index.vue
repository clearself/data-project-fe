<template>
  <div class="search-wrapper">
    <a-card size="small">
      <a-form :model="searchParams" layout="inline">
        <a-form-item label="用户名">
          <a-input allowClear v-model:value.trim="searchParams.userName" placeholder="请输入" style="width: 220px" />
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
      <a-button size="small" type="primary" @click="showAddBox">
        <template #icon>
          <PlusOutlined />
        </template>
        新增
      </a-button>
    </div>
    <div>
      <a-button type="link" ref="ref2" shape="circle">
        <fields-setting tabKey="system-user" v-model:value="columnsList" :columns="columns" />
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
          <template v-if="column.dataIndex === 'createTime'">
            <span>{{ timeFormat(record.createTime) }}</span>
          </template>
          <template v-if="column.dataIndex === 'operation'">
            <a-button type="link" size="small" v-if="record.userId !== 1" @click="showEditBox(record)">编辑</a-button>
            <a-button type="link" size="small" v-if="record.userId !== 1" @click="changePassword(record)"
              >修改密码</a-button
            >
            <a-popconfirm title="你确定吗？" cancelText="取消" okText="确认" @confirm="toDelete(record)">
              <a-button type="link" size="small" v-if="record.userId !== 1" danger>{{ $t('opts.delete') }}</a-button>
            </a-popconfirm>
          </template>
        </template>
      </a-table>
    </div>
  </a-card>
  <form-model
    v-model:show="formShow"
    :status="statusAdd"
    :sysNormalDisable="sysNormalDisable"
    :cur-data="curData"
    @success="onSuccess"
  />

  <password-model v-model:show="formPasswordShow" :cur-data="curData" @success="onSuccess" />
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { timeFormat } from '@/utils/tools'
import useTable from '@/hooks/useTable'
const { pagination, loading, scrollY } = useTable()

import { message } from 'ant-design-vue'
import { PlusOutlined } from '@ant-design/icons-vue'
import FormModel from './formModel.vue'
import PasswordModel from './passwordModel.vue'
import { useList } from './hooks/useIndexHooks'
const { columns } = useList()
import { init, deleteItem, getUser } from './server'
import { $t } from '@/i18n'
import useDictStore from '@/store/modules/dict'
const dict = useDictStore()
const formPasswordShow = ref<boolean>(false)
const formShow = ref<boolean>(false)
const statusAdd = ref<string>('add')
const tableData = ref<any[]>([])
const columnsList = ref<any[]>([])
let curData = reactive({})
const searchParams = reactive({
  userName: '',
  status: undefined
})
const sysNormalDisable = computed(() => {
  return dict.sysNormalDisable
})
const resetForm = () => {
  searchParams.userName = ''
  searchParams.status = undefined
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
    const res: ApiResponseData = await deleteItem({ id: record.userId })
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
  const res: any = await getUser(record.userId)
  if (res?.code === 200) {
    console.log(res, 'user')
    const response = res.data
    curData = response.data
    statusAdd.value = 'edit'
    formShow.value = true
  }
}
const changePassword = async (record: any) => {
  curData = record
  formPasswordShow.value = true
}

const initData = async () => {
  loading.value = true
  const params: Pagination & {
    userName?: string
  } = {
    userName: searchParams.userName,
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
