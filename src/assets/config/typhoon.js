export const typhoonLevels = [
    {
        name: '热带低压',
        speedRange: [10.8, 17.1],
        level: '6-7级',
        color: '#00FF00',
        icon: '0'
    },
    {
        name: '热带风暴',
        speedRange: [17.2, 24.4],
        level: '8-9级',
        color: '#265EF0',
        icon: '1'
    },
    {
        name: '强热带风暴',
        speedRange: [24.5, 32.6],
        level: '10-11级',
        color: '#FDFA16',
        icon: '2'
    },
    {
        name: '台风',
        speedRange: [32.7, 41.4],
        level: '12-13级',
        color: '#FCAD03',
        icon: '3'
    },
    {
        name: '强台风',
        speedRange: [41.5, 50.9],
        level: '14-15级',
        color: '#F072F5',
        icon: '4'
    },
    {
        name: '超强台风',
        speedRange: [51.0, Infinity],
        level: '16级或以上',
        color: '#F31105',
        icon: '5'
    }
]

export  const typhoonLines = [
  {
    name: '24小时',
    color: '#CA1C1C',
    dashArray: '0',
    coordinates: [
      {
        latitude: 34,
        longitude: 127
      },
      {
        latitude: 22,
        longitude: 127
      },
      {
        latitude: 15,
        longitude: 110
      }
    ]
  },
  {
    name: '48小时',
    color: '#207C1E',
    dashArray: '10, 10',
    coordinates: [
      {
        latitude: 34,
        longitude: 132
      },
      {
        latitude: 22,
        longitude: 132
      },
      {
        latitude: 15,
        longitude: 125
      },
      {
        latitude: 15,
        longitude: 110
      }
    ]
  }
]

