export const useList = () => {
  // 设置列
  const columns = [
    {
      title: '排序',
      dataIndex: 'sort',
      width: 100
    },
    {
      title: 'Banner',
      dataIndex: 'banner',
      ellipsis: true
    },
    {
      title: 'Banner名称',
      dataIndex: 'name',
      ellipsis: true
    },
    {
      title: 'Banner 路径',
      dataIndex: 'url'
    },
    {
      title: '操作',
      dataIndex: 'operation',
      width: 120
    }
  ]

  return {
    columns
  }
}
