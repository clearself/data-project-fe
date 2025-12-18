export const useList = () => {
  // 设置列
  const columns = [
    {
      title: '序号',
      dataIndex: 'index',
      width: 50
    },
    {
      title: '图片',
      dataIndex: 'url',
      ellipsis: true
    },
    {
      title: 'SKU',
      dataIndex: 'sku'
    },
    {
      title: '品名',
      dataIndex: 'productName'
    },
    {
      title: '分类',
      dataIndex: 'classification'
    },
    {
      title: '采购成本',
      dataIndex: 'purchaseCost'
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      width: 150
    },
    {
      title: '更新时间',
      dataIndex: 'updateTime',
      width: 150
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
