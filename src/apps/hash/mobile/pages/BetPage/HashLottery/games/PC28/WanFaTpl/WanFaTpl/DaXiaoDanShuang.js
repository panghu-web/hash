import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetSpecial from '../../../../components/BetSpecial'
import BetPanel from '../../../../components/BetPanel'
import GameIntroduceModal from '../../../../components/GameIntroduceModal'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'

const introduceOptions20 = [
  {
    title: '玩法',
    describes: [
      {
        desc: `
          大小--数字14-27为大；数字0-13为小。
          \n单双--数字1,3,5,~27为单；数字0,2,4,~26为双。
          \n组合--数字15,17,19,21,23,25,27为大单； 数字1,3,5,7,9,11,13为小单。
          \n数字14,16,18,20,22,24,26为大双；数字0,2,4,6,8,10,12为小双。
          \n极值--极小:（0.1.2.3.4.5）；极大:（22.23.24.25.26.27）。
          \n注:下注大,小,单,双,开奖结果为13/14,赔率为1.6倍;下注小单/大双开13/14中奖回本。
        `
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc: `
        大小--数字14-27为大；数字0-13为小。
        \n单双--数字1,3,5,~27为单；数字0,2,4,~26为双。
        \n组合--数字15,17,19,21,23,25,27为大单； 数字1,3,5,7,9,11,13为小单。
        \n数字14,16,18,20,22,24,26为大双；数字0,2,4,6,8,10,12为小双。
        \n极值--极小:（0.1.2.3.4.5）；极大:（22.23.24.25.26.27）。
        \n注:下注大,小,单,双,开奖结果为13/14,赔率为1.6倍;下注小单/大双开13/14中奖回本。
`
      }
    ]
  },
  ...baseEnum.introduces
]

const introduceOptions28 = [
  {
    title: '玩法',
    describes: [
      {
        desc: `
        大小--数字14-27为大；数字0-13为小。
        \n单双--数字1,3,5,~27为单；数字0,2,4,~26为双。
        \n组合--数字15,17,19,21,23,25,27为大单； 数字1,3,5,7,9,11,13为小单。
        \n数字14,16,18,20,22,24,26为大双；数字0,2,4,6,8,10,12为小双。
        \n极值--极小:（0.1.2.3.4.5）；极大:（22.23.24.25.26.27）。
        \n注:开13/14/对子/顺子/豹子,中奖单注组合回本。
`
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc: `
        大小--数字14-27为大；数字0-13为小。
        \n单双--数字1,3,5,~27为单；数字0,2,4,~26为双。
        \n组合--数字15,17,19,21,23,25,27为大单； 数字1,3,5,7,9,11,13为小单。
        \n数字14,16,18,20,22,24,26为大双；数字0,2,4,6,8,10,12为小双。
        \n极值--极小:（0.1.2.3.4.5）；极大:（22.23.24.25.26.27）。
        \n注:开13/14/对子/顺子/豹子,中奖单注组合回本。
        `
      }
    ]
  },
  ...baseEnum.introduces
]
const introduceOptionsMap = {
  '2.0模式-大小单双': introduceOptions20,
  '2.8模式-大小单双': introduceOptions28
}

const layoutStyleStr = `
  > * {
    grid-column: span 4;
  }
  > :nth-child(1) {
    grid-column: span 3;
  }
  > :nth-child(2) {
    grid-column: span 3;
  }
  > :nth-child(3) {
    grid-column: span 3;
  }
  > :nth-child(4) {
    grid-column: span 3;
  }
`

export default props => {
  const { publicState } = props
  const odds = publicState?.game?.odds || ''
  const betOptions = useMemo(
    () => [
      {
        title: '大小单双',
        list: [
          '大',
          '小',
          '单',
          '双',
          '大单',
          '大双',
          '极大',
          '小单',
          '小双',
          '极小'
        ],
        group: odds.split?.('|') || []
      }
    ],
    [odds]
  )
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: true
  })

  const { betList, setBetTotal } = privateState
  const total = betList.reduce((pre, cur) => pre + cur.length, 0)
  useEffect(() => {
    setBetTotal(total)
  }, [total, setBetTotal])
  const _introduceOptions = introduceOptionsMap[publicState?.game?.full_name]
  return (
    <GameLayout>
      {betOptions.map((item, index) => {
        return (
          <BetSpecial
            key={index}
            item={item}
            privateState={privateState}
            publicState={publicState}
            sectionIndex={index}
            span={12}
            layoutStyleStr={layoutStyleStr}
            specialStyle={{
              width: '100%',
              borderRadius: 0
            }}
          />
        )
      })}
      <BetPanel {...props} privateState={privateState} />
      <GameIntroduceModal
        {...props}
        privateState={privateState}
        introduceOptions={_introduceOptions}
      />
    </GameLayout>
  )
}
