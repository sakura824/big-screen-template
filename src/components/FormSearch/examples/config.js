export const formConfig = [
  [
    {
      type: 'text',
      label: '姓名',
      key: 'name'
    },
    {
      type: 'numStr',
      label: '手机号',
      key: 'telephone'
    },
    {
      type: 'select',
      label: '选择',
      key: 'select',
      options: [
        {
          label: '桔子',
          value: 1
        },
        {
          label: '苹果',
          value: 2
        }
      ]
    },
    {
      type: 'buttons',
      value: ['search', 'reset', 'flex']
    }
  ],
  [
    {
      type: 'slot',
      label: '插槽',
      key: 'slot'
    },
    {
      type: 'date',
      label: '日期范围',
      key: 'dayRange',
      props: {
        type: 'daterange'
      }
    }
  ]
]

export const getData = function (params) {
  console.log('触发请求')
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
