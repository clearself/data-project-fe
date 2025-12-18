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
        <a-row>
          <a-col v-if="status === 'add'" :span="12">
            <a-form-item label="用户名" name="userName" :rules="rulesRef.userName">
              <a-input allowClear placeholder="请输入" v-model:value.trim="formData.userName" />
            </a-form-item>
          </a-col>
          <a-col v-if="status === 'add'" :span="12">
            <a-form-item label="密码" name="password" :rules="rulesRef.password">
              <a-input
                allowClear
                placeholder="用户密码长度必须介于 5 和 20 之间"
                v-model:value.trim="formData.password"
              />
            </a-form-item>
          </a-col>
          <a-col :span="24">
            <a-form-item label="状态" name="status" :rules="rulesRef.status">
              <a-radio-group v-model:value="formData.status" name="dictState">
                <a-radio v-for="item in sysNormalDisable" :key="item.value" :value="item.value">{{
                  item.label
                }}</a-radio>
              </a-radio-group>
            </a-form-item>
          </a-col>
          <a-col :span="24">
            <a-form-item label="备注">
              <a-textarea allowClear placeholder="请输入" v-model:value.trim="formData.remark" />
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
import { $t } from '@/i18n'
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
  },
  sysNormalDisable: {
    type: Array,
    default: () => []
  }
})
const formRef = ref()
const formData = reactive({
  userId: '',
  userName: '',
  password: '',
  status: '0',
  remark: ''
})
const resetForm = () => {
  formData.userId = ''
  formData.userName = ''
  formData.password = ''
  formData.status = '0'
  formData.remark = ''
}
const rulesRef = reactive({
  userName: [{ required: true, message: '请输入', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入', trigger: 'blur' },
    { min: 5, max: 20, message: '用户密码长度必须介于 5 和 20 之间', trigger: 'blur' }
  ],
  status: [{ required: true, message: '请选择', trigger: ['blur', 'change'] }]
})
watchEffect(() => {
  if (props.show) {
    if (props.status === 'edit') {
      formData.userId = props.curData.userId
      formData.userName = props.curData.userName
      formData.status = props.curData.status
      formData.remark = props.curData.remark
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
          userId?: string
          remark?: string
          status: string
        } = {
          status: formData.status,
          remark: formData.remark
        }
        params.userId = props?.curData?.userId
        const reponse = await edit(params)
        if (reponse?.code === 200) {
          showValue.value = false
          message.success($t('opeateSuccess'))
          emit('success')
        }
      } else {
        const params: {
          userName: string
          password: string
          status: string
          remark?: string
        } = {
          userName: formData.userName,
          password: formData.password,
          status: formData.status,
          remark: formData.remark
        }
        const reponse = await add(params)
        if (reponse?.code === 200) {
          showValue.value = false
          message.success($t('opeateSuccess'))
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
