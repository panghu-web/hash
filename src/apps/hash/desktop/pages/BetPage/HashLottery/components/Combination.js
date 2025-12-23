import React, { useMemo, Fragment } from 'react'
import { BetweenFlex, CenterFlex, Text, StartFlex, Img } from 'components/El'
import { GameBlockLayout } from './GameLayoutCom'
import { getNumCodeList, verifyBlockHash } from 'utils'
// import Num from './Num'
import { useDispatch } from 'react-redux'
import { setShowModal } from 'slices/ui'
import Popover from '../../components/Popover'
import LHCGameIntroduction from 'components/HashLottery/LHCGameIntroduction'
import LHCNum from '../components/LiuHeCai/LHCNum'

const ButtonGroup = props => {
  const { introduceOptions, publicState } = props
  const { data } = publicState
  const { group_rule } = data
  const dispatch = useDispatch()
  const handleOpenCHO = type => {
    dispatch(setShowModal({ type }))
  }
  const formatIntroduction = key =>
    introduceOptions
      ?.filter(s => s.title === key)
      ?.map(s => s?.describes?.map(s => s.desc)?.join(''))
      ?.join('')
  const game_introduction = formatIntroduction('玩法')
  const winning_example = formatIntroduction('中奖')
  const heads_up_instructions = formatIntroduction('单挑规则')
  const hasColdHotAndOmission = !['快三', 'PC28'].includes(group_rule) //是否显示冷热遗漏
  return (
    <BetweenFlex height="auto" padding="0 15px 10px">
      <StartFlex width="auto" style={{ gap: '10px' }}>
        <Popover width="300px" content={<Text>{game_introduction}</Text>}>
          <CenterFlex
            width="90px"
            height="22px"
            borderRadius="4px"
            bg="#e1f1ff"
            style={{
              cursor: 'pointer'
            }}
          >
            <Text color="active" fontSize="12px" lineHeight="22px">
              玩法介绍
            </Text>
          </CenterFlex>
        </Popover>
        <Popover width="300px" content={<Text>{winning_example}</Text>}>
          <CenterFlex
            width="90px"
            height="22px"
            borderRadius="4px"
            bg="#e1f1ff"
            style={{
              cursor: 'pointer'
            }}
          >
            <Text color="active" fontSize="12px" lineHeight="22px">
              中奖示例
            </Text>
          </CenterFlex>
        </Popover>
        <Popover width="300px" content={<Text>{heads_up_instructions}</Text>}>
          <CenterFlex
            width="90px"
            height="22px"
            borderRadius="4px"
            bg="#e1f1ff"
            style={{
              cursor: 'pointer'
            }}
          >
            <Text color="active" fontSize="12px" lineHeight="22px">
              单挑说明
            </Text>
          </CenterFlex>
        </Popover>
      </StartFlex>
      {hasColdHotAndOmission && (
        <StartFlex width="auto" style={{ gap: '10px' }}>
          <CenterFlex
            width="66px"
            height="22px"
            borderRadius="4px"
            bg="#e1f1ff"
            style={{
              cursor: 'pointer'
            }}
            onClick={() => {
              handleOpenCHO('ColdHotSetModal')
            }}
          >
            <Text color="active" fontSize="12px" lineHeight="22px">
              冷热
            </Text>
          </CenterFlex>
          <CenterFlex
            width="66px"
            height="22px"
            borderRadius="4px"
            bg="#e1f1ff"
            style={{
              cursor: 'pointer'
            }}
            onClick={() => {
              handleOpenCHO('OmissionSetModal')
            }}
          >
            <Text color="active" fontSize="12px" lineHeight="22px">
              遗漏
            </Text>
          </CenterFlex>
        </StartFlex>
      )}
    </BetweenFlex>
  )
}
const DefaultPreNumCodes = ({ hasSum, data, chain, group_rule }) => {
  return (
    <StartFlex
      flexDirection="column"
      height={`${data.length * 60}px`}
      maxHeight="300px"
    >
      {data.map((item, index) => {
        const sumValue = item.numCodeList.reduce(
          (pre, cur) => pre + Number(cur.value),
          0
        )
        return (
          <BetweenFlex height="60px" flexDirection="column" key={index}>
            <BetweenFlex
              height="30px"
              borderBottom="1px solid #e7eaf9"
              padding="0 15px"
            >
              <StartFlex width="auto">
                <Text fontSize="12px" color="#6476a0">
                  {item?.periods?.slice?.(-10)}期
                </Text>
              </StartFlex>
              <StartFlex
                width="auto"
                style={{
                  cursor: 'pointer'
                }}
                onClick={() => {
                  verifyBlockHash(item?.block_num, { chain })
                }}
              >
                <Text fontSize="12px" color="#6476a0">
                  区块哈希
                </Text>
                <Text fontSize="12px" color="active">
                  验证
                </Text>
              </StartFlex>
            </BetweenFlex>
            <CenterFlex
              height="30px"
              borderBottom={'1px solid #e7eaf9'}
              padding="0 15px"
              bg="#fff"
            >
              {item.numCodeList.map((s, i) => (
                <Fragment key={i}>
                  {group_rule === 'PK10' ? (
                    <Img
                      key={i}
                      src={require(`assets/hashLottery/b${s.value}.svg`)}
                      width="20px"
                      height="20px"
                      margin="0 3px"
                    />
                  ) : group_rule === '快三' ? (
                    <Img
                      key={i}
                      src={require(`assets/hashLottery/s${s.value}.svg`)}
                      width="26px"
                      height="26px"
                      margin="0 10px"
                    />
                  ) : (
                    <CenterFlex
                      style={{
                        width: '20px',
                        height: '20px',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        color: '#575e71',
                        margin: '0 4px'
                      }}
                    >
                      {s.value}
                    </CenterFlex>
                  )}
                </Fragment>
              ))}
              {hasSum && Boolean(sumValue) && (
                <>
                  <CenterFlex
                    style={{
                      width: '20px',
                      height: '20px',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      color: '#575e71',
                      margin: '0 4px'
                    }}
                  >
                    =
                  </CenterFlex>

                  <CenterFlex
                    style={{
                      width: '20px',
                      height: '20px',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      color: '#575e71',
                      margin: '0 4px'
                    }}
                  >
                    {sumValue}
                  </CenterFlex>
                </>
              )}
            </CenterFlex>
          </BetweenFlex>
        )
      })}
    </StartFlex>
  )
}
const LHCPreNumCodes = ({ hasSum, data, chain, group_rule }) => {
  return (
    <StartFlex
      flexDirection="column"
      height={`${data.length * 86}px`}
      maxHeight="300px"
    >
      {data.map((item, index) => {
        const extraNum = item.numCodeList?.slice(-1)?.[0]
        return (
          <BetweenFlex height="86px" flexDirection="column" key={index}>
            <BetweenFlex
              height="30px"
              borderBottom="1px solid #e7eaf9"
              padding="0 15px"
            >
              <StartFlex width="auto">
                <Text fontSize="12px" color="#6476a0">
                  {item?.periods?.slice?.(-10)}期
                </Text>
              </StartFlex>
              <StartFlex
                width="auto"
                style={{
                  cursor: 'pointer'
                }}
                onClick={() => {
                  verifyBlockHash(item?.block_num, { chain })
                }}
              >
                <Text fontSize="12px" color="#6476a0">
                  区块哈希
                </Text>
                <Text fontSize="12px" color="active">
                  验证
                </Text>
              </StartFlex>
            </BetweenFlex>
            <CenterFlex
              height="56px"
              borderBottom={'1px solid #e7eaf9'}
              bg="#fff"
              style={{ gap: '4px' }}
            >
              {item.numCodeList?.slice(0, 6).map((s, i) => (
                <LHCNum
                  content={s.value}
                  key={i}
                  showZodiac={true}
                  style={{
                    width: '26px',
                    height: '26px',
                    fontSize: '12px'
                  }}
                />
              ))}
              <CenterFlex
                width="auto"
                color="#6476a0"
                fontSize="14px"
                fontWeight="600"
                mt="-24px"
              >
                +
              </CenterFlex>
              <LHCNum
                content={extraNum?.value}
                showZodiac={true}
                isExtraNum={true}
                style={{
                  width: '26px',
                  height: '26px',
                  fontSize: '12px'
                }}
              />
            </CenterFlex>
          </BetweenFlex>
        )
      })}
    </StartFlex>
  )
}
const CustomPreNumCodesMap = {
  六合彩: LHCPreNumCodes
}
const HistoryLotteryDraw = props => {
  const { publicState } = props
  const { game, lotteryDrawData } = publicState
  const trendField = publicState?.data?.trendField
  const group_rule = publicState.data?.group_rule
  const chain = publicState.data?.chain
  const data = useMemo(
    () =>
      lotteryDrawData?.map((item, index) => {
        return {
          ...item,
          numCodeList: getNumCodeList({
            trendField,
            block: item,
            game
            // ...(defaultFameNumCode ? { defaultFameNumCode } : {})
          })
        }
      }) || [],
    [game, lotteryDrawData, trendField]
  )
  const hasSum = ['PC28'].includes(group_rule)
  const Com = CustomPreNumCodesMap[group_rule] || DefaultPreNumCodes
  return (
    <>
      <CenterFlex
        height="40px"
        color="#575e71"
        fontSize="14px"
        borderBottom="solid 1px #e7ebf9"
      >
        历史开奖
      </CenterFlex>
      <div
        style={{
          height: '100%',
          width: '100%',
          overflow: 'auto',
          maxHeight: '100%',
          boxSizing: 'border-box',
          padding: '0 15px',
          flex: '1',
          borderLeft: '1px solid #e7eaf9',
          borderRight: '1px solid #e7eaf9'
        }}
      >
        <Com
          hasSum={hasSum}
          data={data}
          chain={chain}
          group_rule={group_rule}
        />
      </div>
      <CenterFlex height="auto" padding="10px 0">
        <CenterFlex
          style={{
            cursor: 'pointer'
          }}
          height="34px"
          width="100px"
          borderRadius="6px"
          bg="#c5cee0"
          color="#6476a0"
          fontSize="14px"
          onClick={() => {
            window._open(
              `${window.location.origin}/hashLotteryChart${window.location.search}`
            )
          }}
        >
          查看更多
        </CenterFlex>
      </CenterFlex>
    </>
  )
}
export default ({ SwitchGame, children, ...props }) => {
  const { publicState } = props
  const { data } = publicState
  const { group_rule } = data
  const showButtonGroup = !['六合彩'].includes(group_rule)
  const showLHCWanFaJieSao = ['六合彩'].includes(group_rule)
  const dispatch = useDispatch()
  return (
    <div style={{ display: 'flex' }}>
      <GameBlockLayout width="880px" style={{ padding: 0 }}>
        {SwitchGame}
        {showButtonGroup && <ButtonGroup {...props} />}
        {showLHCWanFaJieSao && (
          <BetweenFlex padding="0 10px" height="auto">
            <StartFlex width="auto">
              <CenterFlex
                width="90px"
                height="22px"
                borderRadius="4px"
                bg="#e1f1ff"
                style={{
                  cursor: 'pointer'
                }}
                onClick={() => {
                  dispatch(
                    setShowModal({
                      type: 'Message',
                      extra: {
                        maxWidth: '600px',
                        title: '玩法规则',
                        contentStyle: { padding: 0 },
                        Custom: <LHCGameIntroduction />
                      }
                    })
                  )
                }}
              >
                <Text color="active" fontSize="12px" lineHeight="22px">
                  玩法介绍
                </Text>
              </CenterFlex>
            </StartFlex>
          </BetweenFlex>
        )}

        {children}
      </GameBlockLayout>
      <GameBlockLayout width="310px" ml="10px" style={{ padding: 0 }}>
        <HistoryLotteryDraw {...props} />
      </GameBlockLayout>
    </div>
  )
}
