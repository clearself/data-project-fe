import { request } from '@/utils/service'
import { parseStrEmpty } from '@/utils/ruoyi'
// 列表接口
export const init = (query: { version?: string }) => {
  return request<ApiResponseData>({
    method: 'GET',
    url: `/mobile/version`,
    params: query
  })
}
// 删除
export const deleteItem = (query: { id: string }) => {
  return request<ApiResponseData>({
    method: 'DELETE',
    url: `/mobile/version/${query.id}`,
    params: query
  })
}
// 添加
export const add = (data: {
  versionName: string
  forceRefresh: string
  androidUrl?: string
  iosUrl?: string
  hmUrl?: string
}) => {
  return request<ApiResponseData>({
    method: 'POST',
    url: `/mobile/version`,
    data: data
  })
}

// 更新
export const edit = (data: {
  versionId: string
  versionName: string
  forceRefresh: string
  androidUrl?: string
  iosUrl?: string
  hmUrl?: string
}) => {
  return request<ApiResponseData>({
    method: 'PUT',
    url: `/mobile/version`,
    data: data
  })
}

// 查询详情
export const getDetail = (versionId?: string) => {
  return request({
    url: '/mobile/version/' + parseStrEmpty(versionId),
    method: 'GET'
  })
}
