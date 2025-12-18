import { request } from '@/utils/service'
import { request11 } from '@/utils/request'
import { parseStrEmpty } from '@/utils/ruoyi'
// 列表接口
export const init = () => {
  return request<ApiResponseData>({
    method: 'GET',
    url: `/mobile/banner/list`
  })
}
// 删除
export const deleteItem = (query: { id: string }) => {
  return request<ApiResponseData>({
    method: 'DELETE',
    url: `/mobile/banner/${query.id}`,
    params: query
  })
}
// 添加
export const add = (data: { name: string; url: string; sort: number | string }) => {
  return request<ApiResponseData>({
    method: 'POST',
    url: `/mobile/banner`,
    data: data
  })
}

// 更新
export const edit = (data: { bannerId: string; sort: number | string }) => {
  return request<ApiResponseData>({
    method: 'PUT',
    url: `/mobile/banner`,
    data: data
  })
}

// 查询用户详情
export const getDetail = (bannerId: string) => {
  return request({
    url: '/mobile/banner/' + parseStrEmpty(bannerId),
    method: 'get'
  })
}

export const sendEmil = (data: { toAddresses: string[]; subject: string; text: string }) => {
  return request11<ApiResponseData>({
    method: 'POST',
    url: `/oaplus/invoice/sendMail`,
    data: data
  })
}
