import { useEffect, useMemo, useState } from 'react'
import { setLocalCache, getLocalCache } from 'utils'

const trendChartModelListMap = {
  时时彩: [
    {
      title: '五星',
      sort: 0.1,
      stencil: 'NumberCode',
      numCode: [0, 1, 2, 3, 4],
      fields: [{ label: '组选', dataKey: 'groupSelection' }]
    },
    {
      title: '前四',
      sort: 0.2,
      stencil: 'NumberCode',
      numCode: [0, 1, 2, 3],
      fields: [{ label: '组选', dataKey: 'groupSelection' }]
    },
    {
      title: '后四',
      sort: 0.3,
      stencil: 'NumberCode',
      numCode: [1, 2, 3, 4],
      fields: [{ label: '组选', dataKey: 'groupSelection' }]
    },
    {
      title: '前三',
      sort: 1,
      stencil: 'NumberCode',
      numCode: [0, 1, 2],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '豹子', dataKey: 'isTriplet' },
        { label: '对子', dataKey: 'isPair' },
        { label: '组三', dataKey: 'isGroupThree' },
        { label: '组六', dataKey: 'isGroupSix' }
      ]
    },
    {
      title: '中三',
      sort: 2,
      stencil: 'NumberCode',
      numCode: [1, 2, 3],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '豹子', dataKey: 'isTriplet' },
        { label: '对子', dataKey: 'isPair' },
        { label: '组三', dataKey: 'isGroupThree' },
        { label: '组六', dataKey: 'isGroupSix' }
      ]
    },
    {
      title: '后三',
      sort: 3,
      stencil: 'NumberCode',
      numCode: [2, 3, 4],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '豹子', dataKey: 'isTriplet' },
        { label: '对子', dataKey: 'isPair' },
        { label: '组三', dataKey: 'isGroupThree' },
        { label: '组六', dataKey: 'isGroupSix' }
      ]
    },
    {
      title: '前二',
      sort: 4,
      stencil: 'NumberCode',
      numCode: [0, 1],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '对子', dataKey: 'isPair' }
      ]
    },
    {
      title: '后二',
      sort: 5,
      stencil: 'NumberCode',
      numCode: [3, 4],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '对子', dataKey: 'isPair' }
      ]
    },
    {
      title: '龙虎',
      sort: 5,
      stencil: 'DragonAndTiger',
      numCode: [0, 1, 2, 3, 4],
      fields: [
        { label: '万千', numCode: [0, 1] },
        { label: '万百', numCode: [0, 2] },
        { label: '万十', numCode: [0, 3] },
        { label: '万个', numCode: [0, 4] },
        { label: '千百', numCode: [1, 2] },
        { label: '千十', numCode: [1, 3] },
        { label: '千个', numCode: [1, 4] },
        { label: '百十', numCode: [2, 3] },
        { label: '百个', numCode: [2, 4] },
        { label: '十个', numCode: [3, 4] }
      ]
    }
  ],
  快速彩: [
    {
      title: '五星',
      sort: 0.1,
      stencil: 'NumberCode',
      numCode: [0, 1, 2, 3, 4],
      fields: [{ label: '组选', dataKey: 'groupSelection' }]
    },
    {
      title: '前四',
      sort: 0.2,
      stencil: 'NumberCode',
      numCode: [0, 1, 2, 3],
      fields: [{ label: '组选', dataKey: 'groupSelection' }]
    },
    {
      title: '后四',
      sort: 0.3,
      stencil: 'NumberCode',
      numCode: [1, 2, 3, 4],
      fields: [{ label: '组选', dataKey: 'groupSelection' }]
    },
    {
      title: '前三',
      sort: 1,
      stencil: 'NumberCode',
      numCode: [0, 1, 2],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '豹子', dataKey: 'isTriplet' },
        { label: '对子', dataKey: 'isPair' },
        { label: '组三', dataKey: 'isGroupThree' },
        { label: '组六', dataKey: 'isGroupSix' }
      ]
    },
    {
      title: '中三',
      sort: 2,
      stencil: 'NumberCode',
      numCode: [1, 2, 3],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '豹子', dataKey: 'isTriplet' },
        { label: '对子', dataKey: 'isPair' },
        { label: '组三', dataKey: 'isGroupThree' },
        { label: '组六', dataKey: 'isGroupSix' }
      ]
    },
    {
      title: '后三',
      sort: 3,
      stencil: 'NumberCode',
      numCode: [2, 3, 4],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '豹子', dataKey: 'isTriplet' },
        { label: '对子', dataKey: 'isPair' },
        { label: '组三', dataKey: 'isGroupThree' },
        { label: '组六', dataKey: 'isGroupSix' }
      ]
    },
    {
      title: '前二',
      sort: 4,
      stencil: 'NumberCode',
      numCode: [0, 1],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '对子', dataKey: 'isPair' }
      ]
    },
    {
      title: '后二',
      sort: 5,
      stencil: 'NumberCode',
      numCode: [3, 4],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '对子', dataKey: 'isPair' }
      ]
    },
    {
      title: '龙虎',
      sort: 5,
      stencil: 'DragonAndTiger',
      numCode: [0, 1, 2, 3, 4],
      fields: [
        { label: '万千', numCode: [0, 1] },
        { label: '万百', numCode: [0, 2] },
        { label: '万十', numCode: [0, 3] },
        { label: '万个', numCode: [0, 4] },
        { label: '千百', numCode: [1, 2] },
        { label: '千十', numCode: [1, 3] },
        { label: '千个', numCode: [1, 4] },
        { label: '百十', numCode: [2, 3] },
        { label: '百个', numCode: [2, 4] },
        { label: '十个', numCode: [3, 4] }
      ]
    }
  ],
  十一选五: [
    {
      title: '五星',
      sort: 0.1,
      stencil: 'SyxwNumberCode',
      numCode: [0, 1, 2, 3, 4],
      fields: []
    },
    {
      title: '前四',
      sort: 0.2,
      stencil: 'SyxwNumberCode',
      numCode: [0, 1, 2, 3],
      fields: []
    },
    {
      title: '后四',
      sort: 0.3,
      stencil: 'SyxwNumberCode',
      numCode: [1, 2, 3, 4],
      fields: []
    },
    {
      title: '前三',
      sort: 1,
      stencil: 'SyxwNumberCode',
      numCode: [0, 1, 2],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '顺子', dataKey: 'isStraight' }
      ]
    },
    {
      title: '中三',
      sort: 1.5,
      stencil: 'SyxwNumberCode',
      numCode: [1, 2, 3],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '顺子', dataKey: 'isStraight' }
      ]
    },
    {
      title: '后三',
      sort: 1,
      stencil: 'SyxwNumberCode',
      numCode: [2, 3, 4],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '顺子', dataKey: 'isStraight' }
      ]
    },
    {
      title: '前二',
      sort: 4,
      stencil: 'SyxwNumberCode',
      numCode: [0, 1],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '对子', dataKey: 'isPair' },
        { label: '龙虎', dataKey: 'isDragonTiger' }
      ]
    },
    {
      title: '后二',
      sort: 5,
      stencil: 'SyxwNumberCode',
      numCode: [3, 4],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '对子', dataKey: 'isPair' },
        { label: '龙虎', dataKey: 'isDragonTiger' }
      ]
    }
  ],
  PK10: [
    {
      title: '前五',
      sort: 0.1,
      stencil: 'PK10NumberCode',
      numCode: [0, 1, 2, 3, 4],
      fields: []
    },
    {
      title: '后五',
      sort: 0.2,
      stencil: 'PK10NumberCode',
      numCode: [5, 6, 7, 8, 9],
      fields: []
    },
    {
      title: '前四',
      sort: 0.3,
      stencil: 'PK10NumberCode',
      numCode: [0, 1, 2, 3],
      fields: []
    },
    {
      title: '后四',
      sort: 0.4,
      stencil: 'PK10NumberCode',
      numCode: [6, 7, 8, 9],
      fields: []
    },
    {
      title: '前三',
      sort: 0.5,
      stencil: 'PK10NumberCode',
      numCode: [0, 1, 2],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '大小', dataKey: 'pk10Size' },
        { label: '单双', dataKey: 'pk10OddAndEven' },
        { label: '和值大小', dataKey: 'pk10SumSize' },
        { label: '和值单双', dataKey: 'pk10SumOddAndEven' }
      ]
    },
    {
      title: '后三',
      sort: 0.6,
      stencil: 'PK10NumberCode',
      numCode: [7, 8, 9],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '大小', dataKey: 'pk10Size' },
        { label: '单双', dataKey: 'pk10OddAndEven' },
        { label: '和值大小', dataKey: 'pk10SumSize' },
        { label: '和值单双', dataKey: 'pk10SumOddAndEven' }
      ]
    },
    {
      title: '前二',
      sort: 0.7,
      stencil: 'PK10NumberCode',
      numCode: [0, 1],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '大小', dataKey: 'pk10Size' },
        { label: '单双', dataKey: 'pk10OddAndEven' },
        { label: '和值大小', dataKey: 'pk10SumSize' },
        { label: '和值单双', dataKey: 'pk10SumOddAndEven' }
      ]
    },
    {
      title: '后二',
      sort: 0.7,
      stencil: 'PK10NumberCode',
      numCode: [8, 9],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '大小', dataKey: 'pk10Size' },
        { label: '单双', dataKey: 'pk10OddAndEven' },
        { label: '和值大小', dataKey: 'pk10SumSize' },
        { label: '和值单双', dataKey: 'pk10SumOddAndEven' }
      ]
    },
    {
      title: '龙虎',
      sort: 0.8,
      stencil: 'PK10DragonAndTiger',
      numCode: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      fields: [
        { label: '1-VS-10', numCode: [0, 9] },
        { label: '2-VS-9', numCode: [1, 8] },
        { label: '3-VS-8', numCode: [2, 7] },
        { label: '4-VS-7', numCode: [3, 6] },
        { label: '5-VS-6', numCode: [4, 5] }
      ]
    }
  ],
  快三: [
    {
      title: '三星',
      sort: 0.1,
      stencil: 'KSNumberCode',
      numCode: [0, 1, 2],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '豹子', dataKey: 'isTriplet' },
        { label: '顺子', dataKey: 'isStraight' }
      ]
    },
    {
      title: '前二',
      sort: 0.2,
      stencil: 'KSNumberCode',
      numCode: [0, 1],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '对子', dataKey: 'isPair' }
      ]
    },
    {
      title: '后二',
      sort: 0.3,
      stencil: 'KSNumberCode',
      numCode: [1, 2],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '对子', dataKey: 'isPair' }
      ]
    }
  ],
  PC28: [
    {
      title: '三星',
      sort: 1,
      stencil: 'NumberCode',
      numCode: [0, 1, 2],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '豹子', dataKey: 'isTriplet' },
        { label: '顺子', dataKey: 'isStraight' }
      ]
    },
    {
      title: '前二',
      sort: 2,
      stencil: 'NumberCode',
      numCode: [0, 1],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '对子', dataKey: 'isPair' }
      ]
    },
    {
      title: '后二',
      sort: 3,
      stencil: 'NumberCode',
      numCode: [1, 2],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '对子', dataKey: 'isPair' }
      ]
    }
  ],
  '3D': [
    {
      title: '三星',
      sort: 1,
      stencil: 'NumberCode',
      numCode: [0, 1, 2],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '豹子', dataKey: 'isTriplet' },
        { label: '对子', dataKey: 'isPair' },
        { label: '组三', dataKey: 'isGroupThree' },
        { label: '组六', dataKey: 'isGroupSix' }
      ]
    },
    {
      title: '前二',
      sort: 2,
      stencil: 'NumberCode',
      numCode: [0, 1],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '对子', dataKey: 'isPair' }
      ]
    },
    {
      title: '后二',
      sort: 3,
      stencil: 'NumberCode',
      numCode: [1, 2],
      fields: [
        { label: '和值', dataKey: 'sum' },
        { label: '对子', dataKey: 'isPair' }
      ]
    }
  ],
  六合彩: [
    {
      title: '六合彩走势图',
      sort: 1,
      stencil: 'LHCTrendChart',
      numCode: [0, 1, 2, 4, 5, 6],
      fields: []
    }
  ]
}

const allCodeMap = {
  时时彩: {
    0: '万位',
    1: '千位',
    2: '百位',
    3: '十位',
    4: '个位'
  },
  快速彩: {
    0: '万位',
    1: '千位',
    2: '百位',
    3: '十位',
    4: '个位'
  },
  十一选五: {
    0: '第一球',
    1: '第二球',
    2: '第三球',
    3: '第四球',
    4: '第五球'
  },
  PK10: {
    0: '冠军',
    1: '亚军',
    2: '季军',
    3: '第四名',
    4: '第五名',
    5: '第六名',
    6: '第七名',
    7: '第八名',
    8: '第九名',
    9: '第十名'
  },
  快三: {
    0: '第一球',
    1: '第二球',
    2: '第三球'
  },
  PC28: {
    0: '第一球',
    1: '第二球',
    2: '第三球'
  },
  '3D': {
    0: '第一球',
    1: '第二球',
    2: '第三球'
  },
  六合彩: {
    0: '正1特',
    1: '正2特',
    2: '正3特',
    3: '正4特',
    4: '正5特',
    5: '正6特',
    6: '特码'
  }
}

const limitList = [30, 50, 100]

export default ({ data }) => {
  const group_rule = data?.group_rule || '时时彩'
  const STATE_KEY = `${group_rule}_TrendChart`
  const trendChartModelList =
    trendChartModelListMap[group_rule] || trendChartModelListMap['时时彩']

  const initState = useMemo(
    () =>
      group_rule === '六合彩'
        ? {
            trendChartModel: trendChartModelList[0],
            limit: limitList[0],
            showPolyline: true,
            showMissNumber: true
          }
        : getLocalCache(STATE_KEY) || {
            trendChartModel: trendChartModelList[0],
            limit: limitList[0],
            showPolyline: true,
            showMissNumber: true
          },
    [STATE_KEY, trendChartModelList, group_rule]
  )

  const [trendChartLocalState, setTrendChartLocalState] = useState(initState)

  useEffect(() => {
    setTrendChartLocalState(initState)
    setLocalCache(STATE_KEY, initState)
  }, [STATE_KEY, initState])

  const handleChange = (field, value) => {
    const _state = {
      ...trendChartLocalState,
      [field]: value
    }
    setTrendChartLocalState(_state)
    setLocalCache(STATE_KEY, _state)
  }

  return {
    ...trendChartLocalState,
    limitList,
    trendChartModelList,
    handleChange,
    codeMap: allCodeMap[group_rule] || allCodeMap['时时彩']
  }
}
