<template>
  <a-modal
    destroyOnClose
    v-model:open="showValue"
    title="编辑"
    width="800px"
    cancelText="取消"
    okText="确认"
    :afterClose="afterClose"
    :okButtonProps="{ disabled: submitting, loading: submitting }"
    @ok="handleOk"
  >
    <watermark>
      <a-form class="w100" ref="formRef" :model="formData" labelWrap :labelCol="{ style: { width: '100px' } }">
        <a-row>
          <a-col :span="12">
            <a-form-item label="品名" name="productName" :rules="rulesRef.productName">
              <a-input allowClear placeholder="请输入" v-model:value.trim="formData.productName" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="SKU">
              <a-input allowClear placeholder="请输入" disabled v-model:value.trim="formData.sku" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="产品分类" name="productType" :rules="rulesRef.productType">
              <a-select
                show-search
                style="width: 100%"
                v-model:value="formData.productType"
                placeholder="请选择"
                allow-clear
                :filterOption="filterOption"
                :options="productTypeList"
              />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="分类" name="categoryId" :rules="rulesRef.categoryId">
              <a-cascader
                expandTrigger="hover"
                changeOnSelect
                v-model:value="formData.categoryId"
                :options="categoryList"
                placeholder="请选择"
              />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="采购成本">
              <a-input allowClear placeholder="请输入" addon-after="CNY" v-model:value.trim="formData.purchaseCost" />
            </a-form-item>
          </a-col>

          <a-col :span="24">
            <a-form-item label="商品图片">
              <a-upload
                v-model:file-list="fileList"
                action="/api/common/upload"
                accept="*"
                :before-upload="beforeUpload"
                name="file"
                list-type="picture-card"
                @preview="handlePreview"
                :headers="headers"
                @change="handleChange"
              >
                <div v-if="fileList.length < 1">
                  <plus-outlined />
                  <div style="margin-top: 8px">上传</div>
                </div>
              </a-upload>
              <a-modal :open="previewVisible" :title="previewTitle" :footer="null" @cancel="handleCancel">
                <img alt="example" style="width: 100%" :src="previewImage" />
              </a-modal>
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
import { PlusOutlined } from '@ant-design/icons-vue'
import userFilterOption from '@/hooks/userFilterOption'
const { filterOption } = userFilterOption()
import { getToken } from '@/utils/auth'
import type { UploadProps, UploadChangeParam } from 'ant-design-vue'
import { edit } from './server'
const emit = defineEmits(['update:show', 'success'])

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  goodType: {
    type: String,
    default: '1'
  },
  curData: {
    type: Object,
    default: () => {}
  }
})
const submitting = ref(false)
const previewVisible = ref(false)
const previewImage = ref('')
const previewTitle = ref('')
const fileList = ref<UploadProps['fileList']>([])
const formRef = ref()
const productTypeList = ref([
  {
    value: 1,
    label: '普通商品'
  },
  {
    value: 2,
    label: '组合商品'
  }
])
const categoryList = ref([
  {
    label: 'Light',
    value: 'light',
    children: new Array(20).fill(null).map((_, index) => ({ label: `Number ${index}`, value: index }))
  },
  {
    label: 'Bamboo',
    value: 'bamboo',
    children: [
      {
        label: 'Little',
        value: 'little',
        children: [
          {
            label: 'Toy Fish',
            value: 'fish'
          },
          {
            label: 'Toy Cards',
            value: 'cards'
          },
          {
            label: 'Toy Bird',
            value: 'bird'
          }
        ]
      }
    ]
  }
])

const formData: any = reactive({
  productId: '',
  productName: '',
  sku: '',
  productType: undefined,
  categoryId: [],
  purchaseCost: ''
})
const resetForm = () => {
  formData.productId = ''
  formData.productName = ''
  formData.sku = ''
  formData.productType = undefined
  formData.categoryId = []
  formData.purchaseCost = ''
}
const rulesRef = reactive({
  productName: [{ required: true, message: '请输入', trigger: 'blur' }],
  productType: [{ required: true, message: '请选择', trigger: ['blur', 'change'] }],
  categoryId: [{ required: true, message: '请选择', trigger: ['blur', 'change'] }]
})
watchEffect(() => {
  if (props.show) {
    formData.productId = props.curData.personnelId
    formData.productName = props.curData.productName
    formData.sku = props.curData.sku
    formData.productType = props.curData.productType
    formData.categoryId = props.curData.categoryId || []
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

const headers = ref({
  authorization: 'Bearer ' + getToken()
})
const isAcceptFile = (file: any) => {
  if (file) {
    const fileExtension = file.name.indexOf('.') > -1 ? file.name.split('.').pop() : ''
    return fileExtension === 'png' || fileExtension === 'jpg' || fileExtension === 'jpeg'
  }
  return false
}
const beforeUpload: UploadProps['beforeUpload'] = (file) => {
  return new Promise((resolve, reject) => {
    if (isAcceptFile(file)) {
      if (file.size > 100 * 1024 * 1024) {
        message.info('上传图片超出限制10MB')
        reject('size_exceeded')
      } else {
        resolve(true)
      }
    } else {
      message.info('上传图片类型不正确')
    }
  })
}
function getBase64(file: File) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result)
    reader.onerror = (error) => reject(error)
  })
}
const handleCancel = () => {
  previewVisible.value = false
  previewTitle.value = ''
}
const handlePreview = async (file: UploadProps['fileList'][number]) => {
  if (!file.url && !file.preview) {
    file.preview = (await getBase64(file.originFileObj)) as string
  }
  previewImage.value = file.url || file.preview
  previewVisible.value = true
  previewTitle.value = file.name || file.url.substring(file.url.lastIndexOf('/') + 1)
}

const handleChange = (info: UploadChangeParam) => {
  console.log(info, 'info')
  if (info.file.status === 'done') {
    if (info.file.response.code === 0) {
      message.success({
        content: '操作成功'
      })
      formData.iconUrl = info.file.response.data.fileName
      console.log(info, 'info11111')
    } else {
      message.error({
        content: info.file.response.msg
      })
    }
  } else if (info.file.status === 'error') {
    message.error(`${info.file.name} file upload failed.`)
  }
}

const afterClose = () => {
  resetForm()
}

const handleOk = async () => {
  formRef.value
    .validate()
    .then(async () => {
      submitting.value = true
      const params: {
        productId: string
        productName: string
      } = {
        productId: props?.curData?.productId,
        productName: formData.productName
      }
      const res = await edit(params)
      submitting.value = false
      if (res?.code === 200) {
        showValue.value = false
        message.success('操作成功！')
        emit('success')
      }
    })
    .catch((error: any) => {
      submitting.value = false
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
