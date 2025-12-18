export const useList = () => {
  // 设置列
  const columns = [
    {
      title: '序号',
      dataIndex: 'index',
      width: 50
    },
    {
      title: '用户名称',
      dataIndex: 'userName',
      ellipsis: true
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      ellipsis: true
    },
    {
      title: '备注',
      dataIndex: 'remark',
      ellipsis: true
    },
    {
      title: '操作',
      dataIndex: 'operation'
    }
  ]

  return {
    columns
  }
}
