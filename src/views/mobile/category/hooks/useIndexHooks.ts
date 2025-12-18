export const useList = () => {
  // 设置列
  const columns = [
    {
      title: '序号',
      dataIndex: 'index',
      width: 50
    },
    {
      title: '分类名称',
      dataIndex: 'name',
      ellipsis: true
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
