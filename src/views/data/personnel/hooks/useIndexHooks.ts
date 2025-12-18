export const useList = () => {
  // 设置列
  const columns = [
    {
      title: '序号',
      dataIndex: 'index',
      width: 50
    },
    {
      title: '企业名称',
      dataIndex: 'companyName',
      ellipsis: true
    },
    {
      title: '企业的统一社会信用代码',
      dataIndex: 'unifiedSocialCreditCode'
    },
    {
      title: '从业人员期末人数（单位：人）',
      dataIndex: 'employeesPeriodEndNum'
    },
    {
      title: '当年新增从业人员（单位：人）',
      dataIndex: 'yearAddedEmployeesNum'
    },
    {
      title: '具有研究生学历（位）人员（单位：人）',
      dataIndex: 'graduateDegreeNum',
      width: 160
    },
    {
      title: '具有大学本科学历（位）人员（单位：人）',
      dataIndex: 'bachelorDegreeNum',
      width: 180
    },
    {
      title: '具有大学专科学历（位）人员（单位：人）',
      dataIndex: 'collegeDegreeNum',
      width: 180
    },
    {
      title: '本年应付职工薪酬（单位：万元）',
      dataIndex: 'yearPay',
      width: 130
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
