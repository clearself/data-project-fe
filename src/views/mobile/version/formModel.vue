<template>
  <a-modal
    destroyOnClose
    v-model:open="showValue"
    :title="status === 'add' ? '新增' : '编辑'"
    width="800px"
    cancelText="取消"
    okText="确认"
    :afterClose="afterClose"
    @ok="handleOk"
  >
    <watermark>
      <a-form class="w100" ref="formRef" :model="formData" labelWrap :labelCol="{ style: { width: '100px' } }">
        <a-row :gutter="40">
          <a-col :span="12">
            <a-form-item label="版本号" name="version" :rules="rulesRef.version">
              <a-input allowClear placeholder="请输入" v-model:value.trim="formData.version" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="是否强制更新">
              <a-switch v-model:checked="formData.type" checked-children="是" un-checked-children="否" />
            </a-form-item>
          </a-col>
          <a-col :span="24">
            <a-form-item label="Android 地址">
              <a-input allowClear placeholder="请输入" v-model:value.trim="formData.androidUrl" />
            </a-form-item>
          </a-col>
          <a-col :span="24">
            <a-form-item label="Ios 地址">
              <a-input allowClear placeholder="请输入" v-model:value.trim="formData.iosUrl" />
            </a-form-item>
          </a-col>
          <a-col :span="24">
            <a-form-item label="鸿蒙 地址">
              <a-input allowClear placeholder="请输入" v-model:value.trim="formData.hmUrl" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </watermark>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watchEffect } from 'vue'
import { message } from 'ant-design-vue'
import { add, edit } from './server'
const emit = defineEmits(['update:show', 'success'])

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    default: 'add'
  },
  curData: {
    type: Object,
    default: () => {}
  }
})
const formRef = ref()
const formData: any = reactive({
  versionId: '',
  version: '',
  type: false,
  androidUrl: '',
  iosUrl: '',
  hmUrl: ''
})
const resetForm = () => {
  formData.versionId = ''
  formData.version = ''
  formData.type = false
  formData.androidUrl = ''
  formData.iosUrl = ''
  formData.hmUrl = ''
}
const rulesRef = reactive({
  version: [{ required: true, message: '请输入', trigger: 'blur' }]
})
watchEffect(() => {
  if (props.show) {
    if (props.status === 'edit') {
      formData.versionId = props.curData.versionId
      formData.version = props.curData.versionName
      formData.type = props.curData.forceRefresh == 1 ? true : false
      formData.androidUrl = props.curData.androidUrl
      formData.iosUrl = props.curData.iosUrl
      formData.hmUrl = props.curData.hmUrl
    }
  }
})
const showValue = computed({
  get() {
    return props.show
  },
  set(value: boolean) {
    emit('update:show', value)
  }
})
const afterClose = () => {
  resetForm()
}
const handleOk = async () => {
  formRef.value
    .validate()
    .then(async () => {
      if (props.status === 'edit') {
        const params: {
          versionId: string
          forceRefresh: string
          versionName: string
          androidUrl?: string
          iosUrl?: string
          hmUrl?: string
        } = {
          versionId: '',
          versionName: formData.version,
          forceRefresh: formData.type ? '1' : '0',
          androidUrl: formData.androidUrl,
          iosUrl: formData.iosUrl,
          hmUrl: formData.hmUrl
        }
        params.versionId = props?.curData?.versionId
        const reponse = await edit(params)
        if (reponse?.code === 200) {
          showValue.value = false
          message.success('操作成功')
          emit('success')
        }
      } else {
        const params: {
          versionName: string
          forceRefresh: string
          androidUrl?: string
          iosUrl?: string
          hmUrl?: string
        } = {
          versionName: formData.version,
          forceRefresh: formData.type ? '1' : '0',
          androidUrl: formData.androidUrl,
          iosUrl: formData.iosUrl,
          hmUrl: formData.hmUrl
        }
        const reponse = await add(params)
        if (reponse?.code === 200) {
          showValue.value = false
          message.success('操作成功')
          emit('success')
        }
      }
    })
    .catch((error: any) => {
      console.log(error, 'error')
    })
}
</script>

<style lang="scss" scoped>
.select-box {
  position: relative;
  display: inline-flex;
  width: 100%;
  min-width: 0;
  padding: 4px 11px;
  color: rgba(0, 0, 0, 0.2);
  font-size: 14px;
  line-height: 1.5714285714285714;
  background-color: #ffffff;
  background-image: none;
  border-width: 1px;
  border-style: solid;
  border-color: #d9d9d9;
  border-radius: 6px;
  transition: all 0.2s;
  cursor: pointer;
}
:deep(.tree-border) {
  margin-top: 10px;
  border: 1px solid #d9d9d9;
}
</style>
