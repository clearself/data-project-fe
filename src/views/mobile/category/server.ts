import { request } from '@/utils/service'
import { parseStrEmpty } from '@/utils/ruoyi'
// 列表接口
export const init = (query: { name?: string }) => {
  return request<ApiResponseData>({
    method: 'GET',
    url: `/mobile/category/list`,
    params: query
  })
}
// 删除
export const deleteItem = (query: { id: string }) => {
  return request<ApiResponseData>({
    method: 'DELETE',
    url: `/mobile/category/${query.id}`,
    params: query
  })
}
// 添加
export const add = (data: { name: string }) => {
  return request<ApiResponseData>({
    method: 'POST',
    url: `/mobile/category`,
    data: data
  })
}

// 更新
export const edit = (data: { categoryId: string; name: string }) => {
  return request<ApiResponseData>({
    method: 'PUT',
    url: `/mobile/category`,
    data: data
  })
}

// 查询详情
export const getDetail = (categoryId?: string) => {
  return request({
    url: '/mobile/category/' + parseStrEmpty(categoryId),
    method: 'get'
  })
}
