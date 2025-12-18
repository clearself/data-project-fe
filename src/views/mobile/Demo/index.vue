<template>
  <a-card size="small">
    <div class="mt-1 w100" id="userTable">
      <a-table
        :row-class-name="getRowClassName"
        bordered
        size="small"
        :columns="columnsList"
        rowKey="key"
        :data-source="tableData"
        :pagination="false"
        :scroll="{ y: scrollY }"
      />
    </div>
  </a-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import useTable from '@/hooks/useTable'
const { scrollY } = useTable()
const tableData: any = ref([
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
])

const sortColumn = ['area', 'month', 'country'] //需要排序合并的列，排序顺序即数组字段先后顺序。

/*
 *递归比较函数（用于比较多字段顺序）
 *参数：
 *	a、b 是list.sort()方法默认会传递进来的比较字段。
 *	c: 需要排序的字段，默认从第一个sortColumn元素开始进行排序
 *	i: 递归临界判断字段，默认为0
 */
const compare = function (a, b, c = sortColumn[0], i = 0) {
  if (a[c] == b[c]) {
    //等于的话进行判断是否还有后续字段需要排序，没有则返回0；有则递归进行后续字段排序处理。
    if (i == sortColumn.length - 1) {
      //没有后续字段
      i = 0
      return 0
    }
    i += 1
    return compare(a, b, sortColumn[i], i) //递归排序后续字段
  } else if (a[c] > b[c]) {
    //大于返回1
    return 1
  } else {
    //小于返回-1
    return -1
  }
}
tableData.value.sort(compare) //对数据进行排序
console.log(tableData.value, 'tableData.value')
//合并行
const getRowspan = (dataScroce: any[], filed: string) => {
  console.log(filed, 'filedfiledfiled')
  const spanArr: any[] = []
  let position = 0
  dataScroce.forEach((item, index) => {
    if (index === 0) {
      spanArr.push(1)
      position = 0
    } else {
      //需要合并的地方判断

      if (dataScroce[index][filed] === dataScroce[index - 1][filed]) {
        spanArr[position] += 1
        spanArr.push(0)
      } else {
        spanArr.push(1)
        position = index
      }
    }
  })
  return spanArr
}
const getRowspan1 = (dataScroce: any[], filed: string, parentFiled: string) => {
  console.log(filed, 'filedfiledfiled')
  const spanArr: any[] = []
  let position = 0
  dataScroce.forEach((item, index) => {
    if (index === 0) {
      spanArr.push(1)
      position = 0
    } else {
      //需要合并的地方判断
      if (
        dataScroce[index][parentFiled] === dataScroce[index - 1][parentFiled] &&
        dataScroce[index][filed] === dataScroce[index - 1][filed]
      ) {
        spanArr[position] += 1
        spanArr.push(0)
      } else {
        spanArr.push(1)
        position = index
      }
    }
  })
  return spanArr
}
const getRowspan3 = (dataScroce: any[], filed: string, parentFiled: string, gradePparentFiled: string) => {
  console.log(filed, 'filedfiledfiled')
  const spanArr: any[] = []
  let position = 0
  dataScroce.forEach((item, index) => {
    if (index === 0) {
      spanArr.push(1)
      position = 0
    } else {
      //需要合并的地方判断
      if (
        dataScroce[index][gradePparentFiled] === dataScroce[index - 1][gradePparentFiled] &&
        dataScroce[index][parentFiled] === dataScroce[index - 1][parentFiled] &&
        dataScroce[index][filed] === dataScroce[index - 1][filed]
      ) {
        spanArr[position] += 1
        spanArr.push(0)
      } else {
        spanArr.push(1)
        position = index
      }
    }
  })
  return spanArr
}
//定义合并的时期变量
const rowSpanArr: any = ref([])
const rowGradeSpanArr: any = ref([])
const rowSpanClassArr: any = ref([])

rowSpanArr.value = getRowspan(tableData.value, 'area')
rowGradeSpanArr.value = getRowspan1(tableData.value, 'month', 'area')
rowSpanClassArr.value = getRowspan3(tableData.value, 'country', 'month', 'area')
console.log(rowSpanArr, 'rowSpanArr')
const columnsList = ref<any[]>([
  {
    title: '区域',
    dataIndex: 'area',
    key: 'area',
    width: '25%',
    align: 'center',
    customCell: (record, rowIndex) => {
      console.log(rowSpanArr.value[rowIndex], '555555555')
      return {
        rowSpan: rowSpanArr.value[rowIndex],
        style: {
          'text-align': 'center', // 单元格文本居中
          'vertical-align': 'middle' // 单元格内容垂直居中
        }
      }
    }
  },
  {
    title: '月份',
    dataIndex: 'month',
    key: 'month',
    width: '25%',
    align: 'center',
    customCell: (record, rowIndex) => {
      return {
        rowSpan: rowGradeSpanArr.value[rowIndex],
        style: {
          'text-align': 'center', // 单元格文本居中
          'vertical-align': 'middle' // 单元格内容垂直居中
        }
      }
    }
  },
  {
    title: '国家',
    dataIndex: 'country',
    key: 'country',
    width: '25%',
    align: 'center',
    customCell: (record, rowIndex) => {
      return {
        rowSpan: rowSpanClassArr.value[rowIndex],
        style: {
          'text-align': 'center', // 单元格文本居中
          'vertical-align': 'middle' // 单元格内容垂直居中
        }
      }
    }
  },
  {
    title: '公司',
    dataIndex: 'company',
    key: 'company',
    width: '25%',
    align: 'center'
  },
  {
    title: '收入',
    dataIndex: 'money',
    key: 'money',
    width: '25%',
    align: 'center'
  }
])

const getRowClassName = (record: any) => {
  console.log(record.month, 'record.month')
  if (record.month.indexOf('汇总') > -1) {
    return 'hui-zong-month'
  } else if (record.area.indexOf('汇总') > -1) {
    return 'hui-zong-area'
  } else {
    return 'bg-white'
  }
}
</script>

<style lang="scss" scoped>
::v-deep(.ant-table-cell.ant-table-cell.ant-table-cell-row-hover) {
  background-color: #ffffff !important;
}
.banner-img {
  max-width: 220px;
  max-height: 150px;
}
::v-deep(.hui-zong-month) {
  background-color: #c5e1b2 !important;
  .ant-table-cell {
    background-color: #c5e1b2 !important;
    &.ant-table-cell-row-hover {
      background-color: #c5e1b2 !important;
    }
  }
}
::v-deep(.hui-zong-area) {
  background-color: #f2df95 !important;
  .ant-table-cell {
    background-color: #f2df95 !important;
    &.ant-table-cell-row-hover {
      background-color: #f2df95 !important;
    }
  }
}
::v-deep(.bg-white) {
  background-color: #ffffff !important;
  .ant-table-cell {
    background-color: #ffffff !important;
    &.ant-table-cell-row-hover {
      background-color: #ffffff !important;
    }
  }
}
::v-deep(.ant-table-wrapper .ant-table-tbody > tr > td) {
  padding: 3px 2px !important;
}
</style>
