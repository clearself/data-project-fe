import { request } from '@/utils/service'
import { parseStrEmpty } from '@/utils/ruoyi'
import { downloadBlodData } from '@/utils/tools'
// 列表接口
export const init = (query: Pagination & { companyName?: string; unifiedSocialCreditCode?: string }) => {
  return request<ApiResponseData>({
    method: 'GET',
    url: `/data/personnel/list`,
    params: query
  })
}
// 删除
export const deleteItem = (query: { id: string }) => {
  return request<ApiResponseData>({
    method: 'DELETE',
    url: `/data/personnel/${query.id}`,
    params: query
  })
}
// 添加
export const add = (data: {
  companyName: string
  unifiedSocialCreditCode: string
  employeesPeriodEndNum?: number | string
  yearAddedEmployeesNum?: number | string
  graduateDegreeNum?: number | string
  bachelorDegreeNum?: number | string
  collegeDegreeNum?: number | string
  yearPay?: number | string
}) => {
  return request<ApiResponseData>({
    method: 'POST',
    url: `/data/personnel`,
    data: data
  })
}

// 批量数据导入
export const importData = (
  data: {
    companyName: string
    unifiedSocialCreditCode: string
    employeesPeriodEndNum?: number | string
    yearAddedEmployeesNum?: number | string
    graduateDegreeNum?: number | string
    bachelorDegreeNum?: number | string
    collegeDegreeNum?: number | string
    yearPay?: number | string
  }[]
) => {
  return request<ApiResponseData>({
    method: 'POST',
    url: `/data/personnel/import`,
    data: {
      list: data
    }
  })
}
// 更新
export const edit = (data: {
  personnelId: string
  companyName: string
  unifiedSocialCreditCode: string
  employeesPeriodEndNum?: number | string
  yearAddedEmployeesNum?: number | string
  graduateDegreeNum?: number | string
  bachelorDegreeNum?: number | string
  collegeDegreeNum?: number | string
  yearPay?: number | string
}) => {
  return request<ApiResponseData>({
    method: 'PUT',
    url: `/data/personnel`,
    data: data
  })
}

// 查询用户详情
export const getDetail = (personnelId?: string) => {
  return request({
    url: '/data/personnel/' + parseStrEmpty(personnelId),
    method: 'get'
  })
}
export const exportData = (query: Pagination & { companyName?: string; unifiedSocialCreditCode?: string }) => {
  request<ApiResponseData>({
    method: 'POST',
    url: `/data/personnel/export`,
    headers: {
      isDownLoadImg: true,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    data: query,
    responseType: 'blob'
  }).then((res) => {
    downloadBlodData(res, '企业人员数据.xlsx')
  })
}
