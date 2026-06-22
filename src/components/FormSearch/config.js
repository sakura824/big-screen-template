export const defaultValue = {
  text: undefined,
  numStr: undefined,
  date: '',
  select: undefined,
  slot: undefined
}

export const dealRowData = (row, grid) => {
  const defaultArea = Math.round(grid / (row.length - 1))
  return calArea(
    row.map(item => setItemDefault(item, defaultArea)),
    grid
  )
}

const calArea = (row, grid) => {
  const rate = row.reduce((a, b) => a + b.area, 0) / (grid + 4)
  if (rate === 1) {
    return row
  } else {
    let surplus = grid
    row = row.map(item => {
      item.area = Math.floor(item.area / rate)
      surplus -= item.area
      return item
    })
    row[row.length - 1].area += surplus
    return row
  }
}

const setItemDefault = (item, defaultArea) => {
  item.area = item.area || defaultArea
  item.props = item.props || {}
  switch (item.type) {
    case 'text': {
      item = setTextDefault(item)
      break
    }
    case 'numStr': {
      item = setNumStrDefault(item)
      break
    }
    case 'cascader': {
      item = setCascaderDefault(item)
      break
    }
    case 'date': {
      item = setDateDefault(item)
      break
    }
    case 'select': {
      item = setSelectDefault(item)
      break
    }
    case 'slot': {
      item = setSlotDefault(item)
      break
    }
  }
  return item
}

function setPropDefault(item, key, defaultValue) {
  if (item.props[key] === undefined) {
    item.props[key] = defaultValue
  }
}

const setTextDefault = item => {
  setPropDefault(item, 'placeholder', '请输入' + item.label)
  return item
}
const setCascaderDefault = item => {
  setPropDefault(item, 'placeholder', '请选择' + item.label)
  return item
}
const setNumStrDefault = item => {
  setPropDefault(item, 'placeholder', '请输入' + item.label)
  return item
}
const setDateDefault = item => {
  setPropDefault(item, 'value-format', 'yyyy-MM-dd')
  if (item.props['type'] === 'daterange') {
    setPropDefault(item, 'range-separator', '-')
    setPropDefault(item, 'start-placeholder', '开始时间')
    setPropDefault(item, 'end-placeholder', '结束时间')
  }
  return item
}
const setSelectDefault = item => {
  setPropDefault(item, 'placeholder', '请选择' + item.label)
  setPropDefault(item, 'clearable', true)
  return item
}
const setSlotDefault = item => {
  return item
}

