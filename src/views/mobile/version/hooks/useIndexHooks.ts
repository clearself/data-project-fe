export const useList = () => {
  // 设置列
  const columns = [
    {
      title: '序号',
      dataIndex: 'index',
      width: 50
    },
    {
      title: '版本号',
      dataIndex: 'versionName',
      ellipsis: true
    },
    {
      title: 'Android 地址',
      dataIndex: 'androidUrl',
      ellipsis: true
    },
    {
      title: 'Ios 地址',
      dataIndex: 'iosUrl',
      ellipsis: true
    },
    {
      title: '鸿蒙 地址',
      dataIndex: 'hmUrl',
      ellipsis: true
    },
    {
      title: '是否强制更新',
      dataIndex: 'forceRefresh',
      ellipsis: true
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
