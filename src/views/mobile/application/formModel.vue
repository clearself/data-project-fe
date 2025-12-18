<template>
  <a-modal
    destroyOnClose
    v-model:open="showValue"
    :title="status === 'add' ? '新增' : '编辑'"
    width="500px"
    cancelText="取消"
    okText="确认"
    :afterClose="afterClose"
    @ok="handleOk"
  >
    <watermark>
      <a-form class="w100" ref="formRef" :model="formData" labelWrap :labelCol="{ style: { width: '100px' } }">
        <a-row>
          <a-col :span="24">
            <a-form-item label="应用名称" name="name" :rules="rulesRef.name">
              <a-input allowClear placeholder="请输入" v-model:value.trim="formData.name" />
            </a-form-item>
          </a-col>
          <a-col :span="24">
            <a-form-item label="应用地址" name="url" :rules="rulesRef.url">
              <a-input allowClear placeholder="请输入" v-model:value.trim="formData.url" />
            </a-form-item>
          </a-col>

          <a-col :span="24">
            <a-form-item label="应用分类" name="categoryId" :rules="rulesRef.categoryId">
              <a-select
                show-search
                style="width: 100%"
                v-model:value="formData.categoryId"
                placeholder="请选择"
                allow-clear
                :filterOption="filterOption"
                :options="categoryList"
              />
            </a-form-item>
          </a-col>

          <a-col :span="24">
            <a-form-item label="应用ICON" name="iconUrl" :rules="rulesRef.iconUrl">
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
            <a-col :span="24">
              <a-form-item label="排序" name="sort" :rules="rulesRef.sort">
                <a-input-number
                  style="width: 100%"
                  allowClear
                  placeholder="请输入"
                  v-model:value.trim="formData.sort"
                />
              </a-form-item>
            </a-col>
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
import type { UploadProps, UploadChangeParam } from 'ant-design-vue'
import userFilterOption from '@/hooks/userFilterOption'
const { filterOption } = userFilterOption()
import { $t } from '@/i18n'
import { getToken } from '@/utils/auth'
import { add, edit, initCategory } from './server'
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
      if (file.size > 200 * 1024 * 1024) {
        message.info($t('uploadInfo.size'))
        reject('size_exceeded')
      } else {
        resolve(true)
      }
    } else {
      message.info($t('uploadInfo.type'))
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
const categoryList: any = ref([])
const previewVisible = ref(false)
const previewImage = ref('')
const previewTitle = ref('')
const fileList = ref<UploadProps['fileList']>([])

const formRef = ref()
const formData: any = reactive({
  appId: '',
  name: '',
  url: '',
  iconUrl: '',
  categoryId: undefined,
  sort: ''
})
const resetForm = () => {
  formData.appId = ''
  formData.name = ''
  formData.url = ''
  formData.iconUrl = ''
  formData.categoryId = undefined
  formData.sort = ''
  previewImage.value = ''
  previewTitle.value = ''
  fileList.value = []
}
const rulesRef = reactive({
  name: [{ required: true, message: '请输入', trigger: 'blur' }],
  url: [{ required: true, message: '请输入', trigger: 'blur' }],
  sort: [{ required: true, message: '请输入', trigger: 'blur' }],
  iconUrl: [{ required: true, message: '请输入', trigger: 'change' }],
  categoryId: [{ required: true, message: '请选择', trigger: ['blur', 'change'] }]
})
watchEffect(() => {
  if (props.show) {
    if (props.status === 'edit') {
      formData.appId = props.curData.appId
      formData.name = props.curData.name
      formData.url = props.curData.url
      formData.iconUrl = props.curData.iconUrl
      formData.categoryId = props.curData.categoryId
      formData.sort = props.curData.sort

      const names = props.curData.iconUrl.split('.')[0].split('/')
      const name = names[names.length - 1]
      const ext = props.curData.iconUrl.split('.')[1]
      const obj: any = { url: `/api/${props.curData.iconUrl}`, name: name + '.' + ext }
      fileList.value?.push(obj)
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

const getCategory = async () => {
  const res: ApiResponseData = await initCategory()
  console.log(res, 'res1111')
  if (res?.code === 200) {
    const list = res.data
    categoryList.value = list.map((item) => ({
      label: item.name,
      value: item.categoryId
    }))
  }
}
getCategory()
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
      const categoryName = categoryList.value.find((item: any) => item.value === formData.categoryId)?.label
      if (props.status === 'edit') {
        const params: {
          appId: string
          name: string
          url: string
          iconUrl: string
          categoryId: string | undefined
          categoryName: string
          sort: string | undefined
        } = {
          appId: '',
          name: formData.name,
          url: formData.url,
          iconUrl: formData.iconUrl,
          categoryId: formData.categoryId,
          categoryName: categoryName,
          sort: formData.sort
        }
        params.appId = props?.curData?.appId
        const reponse = await edit(params)
        if (reponse?.code === 200) {
          showValue.value = false
          message.success('操作成功')
          emit('success')
        }
      } else {
        const params: {
          name: string
          url: string
          iconUrl: string
          categoryId: string | undefined
          categoryName: string
          sort: string | undefined
        } = {
          name: formData.name,
          url: formData.url,
          iconUrl: formData.iconUrl,
          categoryId: formData.categoryId,
          categoryName: categoryName,
          sort: formData.sort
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

.ant-upload-select-picture-card i {
  font-size: 32px;
  color: #999;
}

.ant-upload-select-picture-card .ant-upload-text {
  margin-top: 8px;
  color: #666;
}
</style>
