<template>
  <div class="modal-wrapper" ref="mymodal">
    <a-modal v-model:open="showValue" width="600px" :footer="null">
      <template #title>
        <div class="ub w100 ub-ac">
          <div v-if="isCustomtitle">
            <div>{{ title }}</div>
          </div>
          <div v-else>
            <div v-if="lang === 'en'">{{ $t('opts.import') + ' ' + title }}</div>
            <div v-else>{{ $t('opts.import') + title }}</div>
          </div>

          <div class="ml-2">
            <a-button size="small" @click="downFile">
              <template #icon>
                <DownloadOutlined />
              </template>
              下载模版
            </a-button>
          </div>
        </div>
      </template>
      <watermark>
        <div class="mt-1 w100 upload-box">
          <a-upload-dragger
            :showUploadList="false"
            :max-count="10"
            accept="*"
            :before-upload="beforeUpload"
            name="file"
            :action="url"
            :headers="headers"
            @change="handleChange"
          >
            <p class="ant-upload-drag-icon">
              <plus-outlined />
            </p>
            <p class="ant-upload-text">
              {{ $t('uploadInfo.method') }}
            </p>
            <p class="ant-upload-hint">
              {{ $t('uploadInfo.tip1') }}
            </p>
          </a-upload-dragger>
        </div>
      </watermark>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { PlusOutlined, DownloadOutlined } from '@ant-design/icons-vue'
import { message } from 'ant-design-vue'
import { handleDownLoadByUrl } from '@/utils/tools'
import { getToken } from '@/utils/auth'
import type { UploadProps, UploadChangeParam } from 'ant-design-vue'
import { $t } from '@/i18n'
const emit = defineEmits(['update:show', 'downTemplate'])

const props = withDefaults(
  defineProps<{
    isCustomtitle?: boolean
    title: string
    show: boolean
    url: string
    tempUrl?: string
    callback?: (ossId?: string) => void
  }>(),
  {
    isCustomtitle: false,
    title: '',
    show: false,
    url: '',
    tempUrl: '',
    callback() {}
  }
)
const headers = ref({
  authorization: 'Bearer ' + getToken()
})
const showValue = computed({
  get() {
    return props.show
  },
  set(value: boolean) {
    emit('update:show', value)
  }
})

const lang = computed(() => {
  return localStorage.getItem('language') || 'zh'
})

const downFile = async () => {
  const url = import.meta.env.VITE_API_STATIC_URL + props.tempUrl
  handleDownLoadByUrl(url)
}
const isAcceptFile = (file: any) => {
  if (file) {
    const fileExtension = file.name.indexOf('.') > -1 ? file.name.split('.').pop() : ''
    return fileExtension === 'xlsx' || fileExtension === 'xl'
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
const handleChange = (info: UploadChangeParam) => {
  console.log(info, 'info')
  if (info.file.status === 'done') {
    if (info.file.response.code === 200) {
      message.success({
        content: $t('uploadInfo.success')
      })
    } else {
      message.error({
        content: info.file.response.msg
      })
    }

    props.callback && props.callback()
  } else if (info.file.status === 'error') {
    message.error(`${info.file.name} file upload failed.`)
  }
}
</script>

<style lang="scss" scoped></style>
