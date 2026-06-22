export const tableColumns = [
  { type: 'selection' },
  { label: '操作时间', prop: 'accessDate' },
  { label: '操作模块', prop: 'describe' },
  { type: 'expand', slot: 'expandTest' },
  { label: 'scope演示', slot: 'slotTest' },
  { label: '自定义内容及自定义函数演示', slot: 'customTest' },
  { label: '过滤器演示', slot: 'filterTest' },
  {
    label: 'render演示',
    render: (h, { row, index }) => {
      return (
        <div>
          <el-button>编辑</el-button>
          <el-button>删除</el-button>
        </div>
      )
    }
  }
]

export const getData = function (params) {
  const response = {
    code: 200,
    msg: 'SUCCESS',
    data: [
      {
        accessDate: '2022-07-15 13:24:54',
        describe: '角色管理'
      },
      {
        accessDate: '2022-07-15 13:24:33',
        describe: '用户管理'
      }
    ],
    totalCount: 20,
    pageNum: 1,
    pageSize: 10
  }
  if (params.pageNum === 2) {
    response.data = [
      {
        accessDate: '2022-07-15 13:24:24',
        describe: 'PC'
      },
      {
        accessDate: '2022-07-14 13:24:24',
        describe: '用户管理'
      }
    ]
    response.pageNum = 2
    return response
  }
  return response
}

export const tableColumnsRender = function () {
  return [
    { label: '操作时间', prop: 'accessDate' },
    {
      label: 'render演示',
      render: (h, { row, index }) => {
        return (
          <div>
            <div>{row.describe}</div>
            <el-button onClick={this.handleCustomClick}>编辑</el-button>
            <el-button onClick={this.handleCustomClick}>删除</el-button>
          </div>
        )
      }
    }
  ]
}
