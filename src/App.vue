<template>
  <a-config-provider :locale="locale" :theme="app.themeConfig">
    <router-view />
    <!-- <context-holder /> -->
  </a-config-provider>
</template>

<script setup lang="ts">
import { notification, Button } from 'ant-design-vue'
import { CheckCircleFilled } from '@ant-design/icons-vue'
import { v4 as uuidv4 } from 'uuid'
import { handleDownLoadByUrl } from '@/utils/tools'
import { $t } from '@/i18n'
import { h } from 'vue'
import Bus from '@/bus'
const socket = inject('socket') as any
socket.connect() //连接socket服务器
import { useTheme } from '@/hooks/useTheme'
const { initTheme, initModal } = useTheme()
/** 初始化主题 */
initTheme()
/** 初始化布局模式*/
initModal()
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import enGB from 'ant-design-vue/es/locale/en_GB'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import 'dayjs/locale/en-gb'
import { useAppStore } from '@/store/modules/theme.js'
const app = useAppStore()
import { computed } from 'vue'
// import { contextHolder } from "./helpers/msg-helper";
const locale = computed(() => {
  const lang = localStorage.getItem('language') || 'zh'
  if (lang === 'en') {
    dayjs.locale('en-gb')
    return enGB
  } else {
    dayjs.locale('zh-cn')
    return zhCN
  }
})
const downloadData = async (ossKey: string) => {
  // const res: ApiResponseData = await getFilepathByOssKey(ossKey)
  // if (res?.code === 200) {
  //   handleDownLoadByUrl(res?.data)
  // }
}
socket.on('connect', () => {
  console.log('socket.io连接成功')
})
socket.on('socketTest1', (data: any) => {
  console.log(data, 'socketTest1')
  if (data?.content) {
    if (data.type === 1) {
      Bus.emit('importData')
    }
  }

  const key = uuidv4()
  notification.open({
    class: 'notice-tip-box',
    message: '通知',
    description: data?.content,
    btn: () => [
      h(
        Button,
        {
          size: 'small',
          onClick: () => downloadData(data?.ossKey),
          style: { marginRight: '10px', display: data?.ossKey ? 'inline-block' : 'none' }
        },
        { default: () => '下载' }
      ),
      h(
        Button,
        {
          type: 'primary',
          size: 'small',
          onClick: () => notification.close(key)
        },
        { default: () => '知道了' }
      )
    ],
    icon: () => h(CheckCircleFilled, { style: 'color: rgb(76, 210, 99)' }),
    key
  })
})

onUnmounted(() => {
  socket.close() //连接socket服务器
})
</script>

<style>
.ant-table-tbody > tr > .ant-table-row-cell-break-word:empty::after {
  position: inherit;
  content: '-';
}
.ant-table-tbody > tr > td:empty::after {
  position: inherit;
  content: '-';
}
.ant-descriptions-item-content span:empty::after {
  position: inherit;
  content: '-';
}
.no-empty.ant-descriptions-item-content span:empty::after {
  content: '';
}
</style>
