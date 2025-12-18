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
            <a-form-item label="分类名称" name="name" :rules="rulesRef.name">
              <a-input allowClear placeholder="请输入" v-model:value.trim="formData.name" />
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
  categoryId: '',
  name: ''
})
const resetForm = () => {
  formData.categoryId = ''
  formData.name = ''
}
const rulesRef = reactive({
  name: [{ required: true, message: '请输入', trigger: 'blur' }]
})
watchEffect(() => {
  if (props.show) {
    if (props.status === 'edit') {
      formData.categoryId = props.curData.categoryId
      formData.name = props.curData.name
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
          categoryId: string
          name: string
        } = {
          categoryId: '',
          name: formData.name
        }
        params.categoryId = props?.curData?.categoryId
        const reponse = await edit(params)
        if (reponse?.code === 200) {
          showValue.value = false
          message.success('操作成功')
          emit('success')
        }
      } else {
        const params: {
          name: string
        } = {
          name: formData.name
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
