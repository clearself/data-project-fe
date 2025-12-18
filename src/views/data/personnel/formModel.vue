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
      <a-form class="w100" ref="formRef" :model="formData" labelWrap :labelCol="{ style: { width: '250px' } }">
        <a-row>
          <a-col :span="24">
            <a-form-item label="企业名称" name="companyName" :rules="rulesRef.companyName">
              <a-input allowClear placeholder="请输入" v-model:value.trim="formData.companyName" />
            </a-form-item>
          </a-col>
          <a-col v-if="status === 'add'" :span="24">
            <a-form-item
              label="企业的统一社会信用代码"
              name="unifiedSocialCreditCode"
              :rules="rulesRef.unifiedSocialCreditCode"
            >
              <a-input allowClear placeholder="请输入" v-model:value.trim="formData.unifiedSocialCreditCode" />
            </a-form-item>
          </a-col>
          <a-col :span="24">
            <a-form-item label="从业人员期末人数(单位：人)">
              <a-input-number
                style="width: 100%"
                allowClear
                placeholder="请输入"
                v-model:value.trim="formData.employeesPeriodEndNum"
              />
            </a-form-item>
          </a-col>
          <a-col :span="24">
            <a-form-item label="当年新增从业人员(单位：人)">
              <a-input-number
                style="width: 100%"
                allowClear
                placeholder="请输入"
                v-model:value.trim="formData.yearAddedEmployeesNum"
              />
            </a-form-item>
          </a-col>
          <a-col :span="24">
            <a-form-item label="具有研究生学历（位）人员(单位：人)">
              <a-input-number
                style="width: 100%"
                allowClear
                placeholder="请输入"
                v-model:value.trim="formData.graduateDegreeNum"
              />
            </a-form-item>
          </a-col>
          <a-col :span="24">
            <a-form-item label="具有大学本科学历（位）人员(单位：人)">
              <a-input-number
                style="width: 100%"
                allowClear
                placeholder="请输入"
                v-model:value.trim="formData.bachelorDegreeNum"
              />
            </a-form-item>
          </a-col>
          <a-col :span="24">
            <a-form-item label="具有大学专科学历（位）人员(单位：人)">
              <a-input-number
                style="width: 100%"
                allowClear
                placeholder="请输入"
                v-model:value.trim="formData.collegeDegreeNum"
              />
            </a-form-item>
          </a-col>
          <a-col :span="24">
            <a-form-item label="本年应付职工薪酬(单位：万元)">
              <a-input-number
                style="width: 100%"
                :precision="2"
                allowClear
                placeholder="请输入"
                v-model:value.trim="formData.yearPay"
              />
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
  }
})
const formRef = ref()
const formData: any = reactive({
  personnelId: '',
  companyName: '',
  unifiedSocialCreditCode: '',
  employeesPeriodEndNum: '',
  yearAddedEmployeesNum: '',
  graduateDegreeNum: '',
  bachelorDegreeNum: '',
  collegeDegreeNum: '',
  yearPay: ''
})
const resetForm = () => {
  formData.personnelId = ''
  formData.companyName = ''
  formData.unifiedSocialCreditCode = ''
  formData.employeesPeriodEndNum = ''
  formData.yearAddedEmployeesNum = ''
  formData.graduateDegreeNum = ''
  formData.bachelorDegreeNum = ''
  formData.collegeDegreeNum = ''
  formData.yearPay = ''
}
const rulesRef = reactive({
  companyName: [{ required: true, message: '请输入', trigger: 'blur' }],
  unifiedSocialCreditCode: [{ required: true, message: '请输入', trigger: 'blur' }]
})
watchEffect(() => {
  if (props.show) {
    if (props.status === 'edit') {
      formData.personnelId = props.curData.personnelId
      formData.companyName = props.curData.companyName
      formData.unifiedSocialCreditCode = props.curData.unifiedSocialCreditCode
      formData.employeesPeriodEndNum = props.curData.employeesPeriodEndNum
      formData.yearAddedEmployeesNum = props.curData.yearAddedEmployeesNum
      formData.graduateDegreeNum = props.curData.graduateDegreeNum
      formData.bachelorDegreeNum = props.curData.bachelorDegreeNum
      formData.collegeDegreeNum = props.curData.collegeDegreeNum
      formData.yearPay = props.curData.yearPay ? Number(props.curData.yearPay) : ''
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
          personnelId: string
          companyName: string
          unifiedSocialCreditCode: string
          employeesPeriodEndNum?: number | string
          yearAddedEmployeesNum?: number | string
          graduateDegreeNum?: number | string
          bachelorDegreeNum?: number | string
          collegeDegreeNum?: number | string
          yearPay?: string
        } = {
          personnelId: '',
          companyName: formData.companyName,
          unifiedSocialCreditCode: formData.unifiedSocialCreditCode,
          employeesPeriodEndNum: formData.employeesPeriodEndNum,
          yearAddedEmployeesNum: formData.yearAddedEmployeesNum,
          graduateDegreeNum: formData.graduateDegreeNum,
          bachelorDegreeNum: formData.bachelorDegreeNum,
          collegeDegreeNum: formData.collegeDegreeNum,
          yearPay: formData.yearPay
        }
        params.personnelId = props?.curData?.personnelId
        const reponse = await edit(params)
        if (reponse?.code === 200) {
          showValue.value = false
          message.success($t('opeateSuccess'))
          emit('success')
        }
      } else {
        const params: {
          companyName: string
          unifiedSocialCreditCode: string
          employeesPeriodEndNum?: number | string
          yearAddedEmployeesNum?: number | string
          graduateDegreeNum?: number | string
          bachelorDegreeNum?: number | string
          collegeDegreeNum?: number | string
          yearPay?: number | string
        } = {
          companyName: formData.companyName,
          unifiedSocialCreditCode: formData.unifiedSocialCreditCode,
          employeesPeriodEndNum: formData.employeesPeriodEndNum,
          yearAddedEmployeesNum: formData.yearAddedEmployeesNum,
          graduateDegreeNum: formData.graduateDegreeNum,
          bachelorDegreeNum: formData.bachelorDegreeNum,
          collegeDegreeNum: formData.collegeDegreeNum,
          yearPay: formData.yearPay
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
