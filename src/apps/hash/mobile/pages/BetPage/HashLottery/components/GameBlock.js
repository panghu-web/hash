import React, { useMemo, useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import useFormatBlockData from 'hooks/useFormatBlockData'
// import ReactProgressCircle from 'components/ReactProgressCircle'
import {
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Img,
  Text,
  AroundFlex
} from 'components/El'
import Countdown from 'react-countdown'
import Num from './Num'
import LotteryDrawModal from 'components/HashLottery/LotteryDrawModal'
import { setShowModal } from 'slices/ui'
import FengPan from '../../components/FengPan'
import useSoundEffects from 'hooks/useSoundEffects'
import LHCNum from './LiuHeCai/LHCNum'
import { setVisible } from 'slices/ui'
import LHCGameIntroduction from 'components/HashLottery/LHCGameIntroduction'

const Block = ({
  nextDate,
  setLotteryClose, //封盘开关
  fengPanTime = 3, //封盘时间
  isClearOtherMode = false,
  hideBgSound = false
}) => {
  const { playMusic, stopMusic } = useSoundEffects()
  const dispatch = useDispatch()
  const CountdownBar = useMemo(() => {
    return (
      <Countdown
        overtime={true}
        date={nextDate}
        onTick={time => {
          const sValue = time.total / 1000
          if (sValue <= fengPanTime && sValue >= 0) {
            isClearOtherMode && dispatch(setVisible(false))
            setLotteryClose && setLotteryClose(true)
          } else {
            setLotteryClose && setLotteryClose(false)
          }
          if (hideBgSound) {
            return
          } else if (sValue <= 10 && sValue >= 1) {
            playMusic()
          } else if (sValue <= 0 || sValue > 10) {
            stopMusic()
          }
        }}
        renderer={time => {
          const { hours, minutes, seconds } = time.formatted || {}
          return (
            <CenterFlex minHeight="44px" width="80px">
              <Text
                color="#4080FF"
                fontSize="20px"
                lineHeight="44px"
                fontWeight="bold"
              >
                {time.total <= 0
                  ? '00:00:00'
                  : `${hours}:${minutes}:${seconds}`}
              </Text>
            </CenterFlex>
          )
        }}
      />
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nextDate])
  return CountdownBar
}

const DefaultPreNumCodes = ({
  preNumCodes,
  handleOpenLotteryDrawModal,
  isTimeout,
  hasSum = false
}) => {
  const sumValue = useMemo(
    () => preNumCodes.reduce((pre, cur) => pre + Number(cur.value), 0),
    [preNumCodes]
  )
  return !isTimeout ? (
    <AroundFlex
      height="auto"
      minHeight="64px"
      padding="5px 0"
      onClick={handleOpenLotteryDrawModal}
    >
      {preNumCodes.map((s, i) => (
        <Num content={s.value} active={s.active} key={i} />
      ))}
      {hasSum && Boolean(sumValue) && (
        <>
          <CenterFlex
            width="auto"
            color="#6476a0"
            fontSize="20px"
            fontWeight="bold"
          >
            =
          </CenterFlex>
          <Num content={sumValue} active={true} />
        </>
      )}
    </AroundFlex>
  ) : (
    <CenterFlex
      height="auto"
      minHeight="64px"
      color="#6476a0"
      fontSize="20px"
      padding="5px 0"
    >
      正在开奖中...
    </CenterFlex>
  )
}

const PK10PreNumCodes = ({
  preNumCodes,
  handleOpenLotteryDrawModal,
  isTimeout
}) => {
  return !isTimeout ? (
    <div
      onClick={handleOpenLotteryDrawModal}
      style={{
        position: 'relative',
        width: '100%',
        height: 'auto',
        gap: '5px',
        boxSizing: 'border-box',
        padding: '10px 15px 0',
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gridAutoRows: 'max-content'
      }}
    >
      {preNumCodes.map((s, i) => (
        <Img
          key={i}
          src={require(`assets/hashLottery/b${s.value}.svg`)}
          width="20px"
          height="20px"
        />
      ))}
    </div>
  ) : (
    <CenterFlex
      height="auto"
      minHeight="64px"
      color="#6476a0"
      fontSize="20px"
      padding="5px 0"
    >
      正在开奖中...
    </CenterFlex>
  )
}

const KuaiSanPreNumCodes = ({
  preNumCodes,
  handleOpenLotteryDrawModal,
  isTimeout
}) => {
  return !isTimeout ? (
    <div
      onClick={handleOpenLotteryDrawModal}
      style={{
        position: 'relative',
        width: '100%',
        height: 'auto',
        gap: '10px',
        boxSizing: 'border-box',
        padding: '10px 15px 0',
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gridAutoRows: 'max-content'
      }}
    >
      {preNumCodes.map((s, i) => (
        <Img
          key={i}
          src={require(`assets/hashLottery/s${s.value}.svg`)}
          width="38px"
          height="38px"
        />
      ))}
    </div>
  ) : (
    <CenterFlex
      height="auto"
      minHeight="64px"
      color="#6476a0"
      fontSize="20px"
      padding="5px 0"
    >
      正在开奖中...
    </CenterFlex>
  )
}

const LHCPreNumCodes = ({
  preNumCodes,
  handleOpenLotteryDrawModal,
  isTimeout
}) => {
  const extraNum = preNumCodes.slice(-1)?.[0]
  return !isTimeout ? (
    <AroundFlex
      height="auto"
      minHeight="64px"
      padding="5px 0"
      onClick={handleOpenLotteryDrawModal}
    >
      {preNumCodes?.slice(0, 6).map((s, i) => (
        <LHCNum
          content={s.value}
          key={i}
          showZodiac={true}
          style={{
            width: '22px',
            height: '22px',
            fontSize: '12px'
          }}
        />
      ))}
      <CenterFlex width="auto" color="#6476a0" fontSize="14px" mt="-20px">
        +
      </CenterFlex>
      <LHCNum
        content={extraNum?.value}
        showZodiac={true}
        isExtraNum={true}
        style={{
          width: '22px',
          height: '22px',
          fontSize: '12px'
        }}
      />
    </AroundFlex>
  ) : (
    <CenterFlex
      height="auto"
      minHeight="64px"
      color="#6476a0"
      fontSize="20px"
      padding="5px 0"
    >
      正在开奖中...
    </CenterFlex>
  )
}

const PreNumCodesMap = {
  PK10: PK10PreNumCodes,
  快三: KuaiSanPreNumCodes,
  六合彩: LHCPreNumCodes
}

export default props => {
  const { t } = useTranslation()
  const { publicState } = props
  const {
    nextIndex,
    preIndex,
    showBlock,
    nextDate,
    blockSpace,
    preNumCodes,
    isTimeout
  } = useFormatBlockData({ publicState })
  const dispatch = useDispatch()
  const handleOpenLotteryDrawModal = () => {
    dispatch(setShowModal({ type: 'LotteryDrawModal' }))
  }
  const [lotteryClose, setLotteryClose] = useState(false)
  useEffect(() => {
    setLotteryClose(false)
  }, [nextDate])
  const PreNumCodes =
    PreNumCodesMap[publicState?.data?.group_rule] || DefaultPreNumCodes
  const isLHC = ['六合彩'].includes(publicState?.data?.group_rule)
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const isClearOtherMode =
    isLHC &&
    visible &&
    type === 'Message' &&
    extra?.modalName === 'MarkSixLotteryBetList'
  return (
    <CenterFlex padding="10px 5px 0" height="auto">
      <BetweenFlex height="auto" alignItems="flex-start">
        <BetweenFlex flexDirection="column" width="auto" height="100%">
          <CenterFlex height="auto">
            <Text color="#6476a0" fontSize="12px">
              {t('距')}
              {nextIndex}
              {t('期开奖')}
            </Text>
          </CenterFlex>
          <CenterFlex flex="1" padding="5px 0">
            {showBlock && (
              <Block
                nextDate={nextDate}
                blockSpace={blockSpace}
                setLotteryClose={setLotteryClose}
                fengPanTime={isLHC ? 5 : 3}
                isClearOtherMode={isClearOtherMode}
                hideBgSound={
                  ['快速彩'].includes(publicState?.data?.group_rule) ||
                  ['以太坊极速彩'].includes(publicState?.data?.game_name)
                }
              />
            )}
          </CenterFlex>
        </BetweenFlex>
        <CenterFlex width="1px" bg="#e7ebf9" margin="0 8px" height="100%" />
        <BetweenFlex
          flexDirection="column"
          flex="1"
          height="auto"
          minHeight="64px"
        >
          <BetweenFlex height="12px">
            <StartFlex width="auto" onClick={handleOpenLotteryDrawModal}>
              <Text color="#6476a0" fontSize="12px">
                {t('第')}
                {preIndex?.slice?.(-10)}
                {t('期开奖')}
              </Text>
              <Img
                src={require('assets/icons/sjx_hs.png')}
                width="10px"
                height="auto"
                ml="5px"
                style={{
                  transform: `rotate(0deg)`
                }}
              />
            </StartFlex>
            {isLHC && (
              <CenterFlex
                width="auto"
                height="22px"
                borderRadius="4px"
                padding="0 4px"
                bg="#e1f1ff"
                color="active"
                fontSize="12px"
                onClick={() => {
                  dispatch(
                    setShowModal({
                      type: 'Message',
                      extra: {
                        title: '玩法规则',
                        contentStyle: { padding: 0 },
                        Custom: <LHCGameIntroduction />
                      }
                    })
                  )
                }}
              >
                {t('玩法')}
              </CenterFlex>
            )}
            <CenterFlex
              width="auto"
              height="22px"
              padding="0 4px"
              borderRadius="4px"
              bg="#e1f1ff"
              color="active"
              fontSize="12px"
              onClick={() => {
                dispatch(
                  setShowModal({
                    type: 'SoundSetModal'
                  })
                )
              }}
            >
              <Img
                src={require('assets/icons/voice.png')}
                width="auto"
                height="10px"
                style={{
                  transform: `rotate(0deg)`
                }}
              />
              <Text fontSize="12px" color="active" lineHeight="22px" ml="4px">
                设置
              </Text>
            </CenterFlex>
          </BetweenFlex>
          <PreNumCodes
            preNumCodes={preNumCodes}
            handleOpenLotteryDrawModal={handleOpenLotteryDrawModal}
            isTimeout={isTimeout}
            hasSum={['PC28'].includes(publicState?.data?.group_rule)}
          />
        </BetweenFlex>
      </BetweenFlex>
      <LotteryDrawModal publicState={publicState} />
      {lotteryClose && !['快速彩'].includes(publicState?.data?.group_rule) && (
        <FengPan />
      )}
    </CenterFlex>
  )
}
