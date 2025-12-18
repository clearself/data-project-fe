import { request } from '@/utils/service'
import { parseStrEmpty } from '@/utils/ruoyi'
// 列表接口
export const init = (query: { name?: string }) => {
  return request<ApiResponseData>({
    method: 'GET',
    url: `/mobile/app/list`,
    params: query
  })
}
// 删除
export const deleteItem = (query: { id: string }) => {
  return request<ApiResponseData>({
    method: 'DELETE',
    url: `/mobile/app/${query.id}`,
    params: query
  })
}
// 添加
export const add = (data: {
  name: string
  url: string
  iconUrl: string
  categoryId: string | undefined
  categoryName: string
  sort: string | undefined
}) => {
  return request<ApiResponseData>({
    method: 'POST',
    url: `/mobile/app`,
    data: data
  })
}

// 更新
export const edit = (data: {
  appId: string
  name: string
  url: string
  iconUrl: string
  categoryId: string | undefined
  categoryName: string
  sort: string | undefined
}) => {
  return request<ApiResponseData>({
    method: 'PUT',
    url: `/mobile/app`,
    data: data
  })
}

// 查询用户详情
export const getDetail = (appId: string) => {
  return request({
    url: '/mobile/app/' + parseStrEmpty(appId),
    method: 'get'
  })
}

// 列表接口
export const initCategory = () => {
  return request<ApiResponseData>({
    method: 'GET',
    url: `/mobile/category/dropdown`
  })
}
