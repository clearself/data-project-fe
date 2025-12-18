export const useList = () => {
  // 设置列
  const columns = [
    {
      title: '应用名称',
      dataIndex: 'name',
      ellipsis: true,
      width: 120
    },
    {
      title: '应用地址',
      dataIndex: 'url'
    },
    {
      title: '应用icon',
      dataIndex: 'icon',
      width: 120
    },
    {
      title: '应用icon路径',
      dataIndex: 'iconUrl'
    },
    {
      title: '应用分类名称',
      dataIndex: 'categoryName',
      ellipsis: true,
      width: 120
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
