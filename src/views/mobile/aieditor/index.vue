<template>
  <div class="w100" id="testTable" />
  <div ref="divRef" style="height: 900px" />
  <div>
    <a-button @click="gethtml">确认</a-button>
  </div>
</template>

<script setup lang="ts">
import { AiEditor } from 'aieditor'
import 'aieditor/dist/style.css'
import { greateTable } from '@/utils/tools'
import { onMounted, onUnmounted, ref } from 'vue'
import { sendEmil } from './server'
const divRef = ref()
let aiEditor: AiEditor | null = null

onMounted(() => {
  aiEditor = new AiEditor({
    element: divRef.value as Element,
    toolbarKeys: [
      'undo',
      'redo',
      'brush',
      'eraser',
      '|',
      'heading',
      'font-family',
      'font-size',
      '|',
      'bold',
      'italic',
      'underline',
      'strike',
      'link',
      'code',
      'subscript',
      'superscript',
      'hr',
      'todo',
      'emoji',
      '|',
      'highlight',
      'font-color',
      '|',
      'align',
      'line-height',
      '|',
      'bullet-list',
      'ordered-list',
      'indent-decrease',
      'indent-increase',
      'break',
      '|',
      'image',
      'video',
      'attachment',
      'quote',
      'code-block',
      'table',
      '|',
      'source-code',
      'printer',
      'fullscreen',
      'ai'
    ],
    toolbarExcludeKeys: ['heading', 'font-family', 'font-size', 'ai'],
    placeholder: '点击输入内容...',
    theme: 'light',
    content: '<span style="color: red">测试</span>',
    contentRetention: true,
    draggable: true,
    htmlPasteConfig: {
      pasteAsText: false,
      pasteClean: false,
      clearLineBreaks: true,
      pasteProcessor: (html) => {
        console.log(html, '333333')
        return html
      }
    },
    image: {
      allowBase64: true,
      defaultSize: 350,
      customMenuInvoke: (editor: AiEditor) => {},
      uploadUrl: 'https://your-domain/image/upload',
      uploadFormName: 'image', //上传时的文件表单名称
      uploadHeaders: {
        jwt: 'xxxxx',
        other: 'xxxx'
      },
      uploader: (file, uploadUrl, headers, formName) => {
        //可自定义图片上传逻辑
      },
      uploaderEvent: {
        onUploadBefore: (file, uploadUrl, headers) => {
          //监听图片上传之前，此方法可以不用回任何内容，但若返回 false，则终止上传
        },
        onSuccess: (file, response) => {
          //监听图片上传成功
          //注意：
          // 1、如果此方法返回 false，则图片不会被插入到编辑器
          // 2、可以在这里返回一个新的 json 给编辑器
          // {
          //   "errorCode": 0,
          //   "data": {
          //     "src": "http://your-domain.com/image.jpg",
          //     "alt": "图片 alt"
          //   }
          // }
        },
        onFailed: (file, response) => {
          //监听图片上传失败，或者返回的 json 信息不正确
        },
        onError: (file, error) => {
          //监听图片上传错误，比如网络超时等
        }
      },
      bubbleMenuItems: ['AlignLeft', 'AlignCenter', 'AlignRight', 'delete']
    }
  })

  const list = [
    { key: '1', area: '美洲大区', month: '1月', country: '美国', company: '阿里', money: '1000' },
    { key: '3', area: '美洲大区', month: '1月', country: '美国', company: '字节', money: '1000' },
    { key: '3-0', area: '美洲大区', month: '1月', country: '美国汇总', company: '', money: '3000' },
    { key: '3-1', area: '美洲大区', month: '1月汇总', country: '', company: '', money: '3000' },
    { key: '4', area: '美洲大区', month: '2月', country: '美国', company: '阿里', money: '1000' },
    { key: '5', area: '美洲大区', month: '2月', country: '美国', company: '百度', money: '1000' },
    { key: '6', area: '美洲大区', month: '2月', country: '美国', company: '字节', money: '1000' },
    { key: '6-0', area: '美洲大区', month: '2月', country: '美国汇总', company: '', money: '3000' },
    { key: '7', area: '美洲大区', month: '2月', country: '墨西哥', company: '阿里', money: '1000' },
    { key: '8', area: '美洲大区', month: '2月', country: '墨西哥', company: '百度', money: '1000' },
    { key: '8', area: '美洲大区', month: '2月', country: '墨西哥汇总', company: '', money: '2000' },
    { key: '8-1', area: '美洲大区', month: '2月汇总', country: '', company: '', money: '5000' },
    { key: '9', area: '美洲大区汇总', month: '', country: '', company: '', money: '8000' },
    { key: '10', area: '欧洲大区', month: '1月', country: '美国', company: '阿里', money: '1000' },
    { key: '12', area: '欧洲大区', month: '1月', country: '美国', company: '百度', money: '1000' },
    { key: '13', area: '欧洲大区', month: '1月', country: '美国', company: '字节', money: '1000' },
    { key: '13-0', area: '欧洲大区', month: '1月', country: '美国汇总', company: '', money: '3000' },
    { key: '13-1', area: '欧洲大区', month: '1月汇总', country: '', company: '', money: '3000' },
    { key: '14', area: '欧洲大区', month: '2月', country: '美国', company: '阿里', money: '1000' },
    { key: '15', area: '欧洲大区', month: '2月', country: '美国', company: '百度', money: '1000' },
    { key: '16', area: '欧洲大区', month: '2月', country: '美国', company: '字节', money: '1000' },
    { key: '16-0', area: '欧洲大区', month: '2月', country: '美国汇总', company: '', money: '3000' },
    { key: '17', area: '欧洲大区', month: '2月', country: '墨西哥', company: '阿里', money: '1000' },
    { key: '2', area: '美洲大区', month: '1月', country: '美国', company: '百度', money: '4000' },
    { key: '18', area: '欧洲大区', month: '2月', country: '墨西哥', company: '百度', money: '1000' },
    { key: '18', area: '欧洲大区', month: '2月', country: '墨西哥汇总', company: '', money: '2000' },
    { key: '18-1', area: '欧洲大区', month: '2月汇总', country: '', company: '', money: '5000' },
    { key: '19', area: '欧洲大区汇总', month: '', country: '', company: '', money: '8000' }
  ]

  const sortColumn = ['area', 'month', 'country'] //需要排序合并的列，排序顺序即数组字段先后顺序。
  const ht: string = greateTable(list, sortColumn)
  console.log(ht, 'ht')
  aiEditor.setContent(ht)
})
const gethtml = () => {
  const html = aiEditor.getHtml()
  const arr = html.replaceAll(
    '<table ',
    '<table border="1" style="border-collapse:collapse;border-spacing:0;width:100%;"'
  )
  sendEmil({
    toAddresses: ['fuleiyang@qq.com'],
    subject: '测试',
    text: arr
  })
}
onUnmounted(() => {
  aiEditor && aiEditor.destroy()
})
</script>
