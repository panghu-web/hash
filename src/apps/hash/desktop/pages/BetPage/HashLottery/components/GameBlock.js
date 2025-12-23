import React, { useMemo, useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { CenterFlex, BetweenFlex, StartFlex, Img, Text } from 'components/El'
import Countdown from 'react-countdown'
import Num from './Num'
import LotteryDrawModal from 'components/HashLottery/LotteryDrawModal'
import { setShowModal } from 'slices/ui'
import FengPan from '../../components/FengPan'
import useSoundEffects from 'hooks/useSoundEffects'
import { setVisible } from 'slices/ui'
import LHCNum from '../components/LiuHeCai/LHCNum'

const Block = ({
  blockSpace,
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
          if (['/hashLotteryChart'].includes(window.location.pathname)) {
            return
          } else if (sValue <= fengPanTime && sValue >= 0) {
            isClearOtherMode && dispatch(setVisible(false))
            setLotteryClose && setLotteryClose(true)
          } else {
            setLotteryClose && setLotteryClose(false)
          }

          if (
            ['/hashLotteryChart'].includes(window.location.pathname) ||
            hideBgSound
          ) {
            return
          } else if (sValue <= 10 && sValue >= 1) {
            playMusic()
          } else if (sValue <= 0 || sValue > 10) {
            stopMusic()
          }
        }}
        renderer={time => {
          const { hours, minutes, seconds } = time.formatted || {}
          const isEnd = time.total <= 0
          return (
            <CenterFlex height="44px" mt="6px">
              <CenterFlex
                width="30px"
                borderRadius="2px"
                fontWeight="bold"
                border="1px solid #6476a0"
                fontSize="28px"
                lineHeight="44px"
                color="#6476a0"
              >
                {isEnd ? 0 : hours?.charAt(0)}
              </CenterFlex>
              <CenterFlex
                width="30px"
                borderRadius="2px"
                fontWeight="bold"
                border="1px solid #6476a0"
                fontSize="28px"
                lineHeight="44px"
                color="#6476a0"
                ml="5px"
              >
                {isEnd ? 0 : hours?.charAt(1)}
              </CenterFlex>
              <CenterFlex
                width="20px"
                fontWeight="bold"
                fontSize="28px"
                lineHeight="44px"
              >
                :
              </CenterFlex>
              <CenterFlex
                width="30px"
                borderRadius="2px"
                fontWeight="bold"
                border="1px solid #6476a0"
                fontSize="28px"
                lineHeight="44px"
                color="#6476a0"
              >
                {isEnd ? 0 : minutes?.charAt(0)}
              </CenterFlex>
              <CenterFlex
                width="30px"
                borderRadius="2px"
                fontWeight="bold"
                border="1px solid #6476a0"
                fontSize="28px"
                lineHeight="44px"
                color="#6476a0"
                ml="5px"
              >
                {isEnd ? 0 : minutes?.charAt(1)}
              </CenterFlex>
              <CenterFlex
                width="20px"
                fontWeight="bold"
                fontSize="28px"
                lineHeight="44px"
              >
                :
              </CenterFlex>
              <CenterFlex
                width="30px"
                borderRadius="3px"
                fontWeight="bold"
                border="1px solid #6476a0"
                fontSize="28px"
                lineHeight="44px"
                color="#6476a0"
              >
                {isEnd ? 0 : seconds?.charAt(0)}
              </CenterFlex>
              <CenterFlex
                width="30px"
                borderRadius="2px"
                fontWeight="bold"
                border="1px solid #6476a0"
                fontSize="28px"
                lineHeight="44px"
                color="#6476a0"
                ml="5px"
              >
                {isEnd ? 0 : seconds?.charAt(1)}
              </CenterFlex>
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
  handleOpenLotteryDrawModal,
  preIndex,
  preNumCodes,
  isTimeout,
  hasSum = false
}) => {
  const { t } = useTranslation()
  const sumValue = useMemo(
    () => preNumCodes.reduce((pre, cur) => pre + Number(cur.value), 0),
    [preNumCodes]
  )
  return (
    <CenterFlex flexDirection="column" width="auto">
      <CenterFlex height="20px">
        <StartFlex width="auto" onClick={handleOpenLotteryDrawModal}>
          <CenterFlex width="180px">
            <Text color="#6476a0" fontSize="12px">
              {t('第')}
              {preIndex?.slice?.(-10)}
              {t('期开奖')}
            </Text>
          </CenterFlex>
          <Img
            src={require('assets/icons/sjx_hs.png')}
            width="10px"
            height="auto"
            style={{
              transform: `rotate(0deg)`
            }}
          />
        </StartFlex>
      </CenterFlex>
      {!isTimeout ? (
        <BetweenFlex
          height="40px"
          onClick={handleOpenLotteryDrawModal}
          mt="10px"
        >
          {preNumCodes.map((s, i) => (
            <Num
              content={s.value}
              active={s.active}
              key={i}
              style={{ margin: '0 10px' }}
            />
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
              <Num
                content={sumValue}
                active={true}
                style={{ margin: '0 10px' }}
              />
            </>
          )}
        </BetweenFlex>
      ) : (
        <CenterFlex height="40px" color="#6476a0" fontSize="20px">
          正在开奖中...
        </CenterFlex>
      )}
    </CenterFlex>
  )
}
const Pk10PreNumCodes = ({
  handleOpenLotteryDrawModal,
  preIndex,
  preNumCodes,
  isTimeout
}) => {
  const { t } = useTranslation()
  return (
    <CenterFlex width="auto" onClick={handleOpenLotteryDrawModal}>
      <CenterFlex height="20px" flexDirection="column">
        <StartFlex width="auto">
          <CenterFlex width="170px">
            <Text color="#6476a0" fontSize="12px">
              {t('第')}
              {preIndex?.slice?.(-10)}
              {t('期开奖')}
            </Text>
          </CenterFlex>
          <Img
            src={require('assets/icons/sjx_hs.png')}
            width="10px"
            height="auto"
            style={{
              transform: `rotate(0deg)`
            }}
          />
        </StartFlex>
        <CenterFlex
          height="auto"
          width="auto"
          color="#6476a0"
          fontSize="12px"
          mt="5px"
        >
          开奖号码
        </CenterFlex>
      </CenterFlex>
      {!isTimeout ? (
        <div
          onClick={handleOpenLotteryDrawModal}
          style={{
            position: 'relative',
            width: '100%',
            height: 'auto',
            gap: '10px',
            boxSizing: 'border-box',
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gridAutoRows: 'max-content',
            marginLeft: '10px'
          }}
        >
          {preNumCodes.map((s, i) => (
            <Img
              key={i}
              src={require(`assets/hashLottery/car${s.value}.svg`)}
              width="40px"
              height="auto"
            />
          ))}
        </div>
      ) : (
        <CenterFlex height="40px" color="#6476a0" fontSize="20px">
          正在开奖中...
        </CenterFlex>
      )}
    </CenterFlex>
  )
}
const KuaiSanPreNumCodes = ({
  handleOpenLotteryDrawModal,
  preIndex,
  preNumCodes,
  isTimeout
}) => {
  const { t } = useTranslation()
  return (
    <CenterFlex width="auto" onClick={handleOpenLotteryDrawModal}>
      <CenterFlex height="20px" flexDirection="column">
        <StartFlex width="auto">
          <CenterFlex width="170px">
            <Text color="#6476a0" fontSize="12px">
              {t('第')}
              {preIndex?.slice?.(-10)}
              {t('期开奖')}
            </Text>
          </CenterFlex>
          <Img
            src={require('assets/icons/sjx_hs.png')}
            width="10px"
            height="auto"
            style={{
              transform: `rotate(0deg)`
            }}
          />
        </StartFlex>
        <CenterFlex
          height="auto"
          width="auto"
          color="#6476a0"
          fontSize="12px"
          mt="5px"
        >
          开奖号码
        </CenterFlex>
      </CenterFlex>
      {!isTimeout ? (
        <div
          onClick={handleOpenLotteryDrawModal}
          style={{
            position: 'relative',
            width: '100%',
            height: 'auto',
            gap: '10px',
            boxSizing: 'border-box',
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gridAutoRows: 'max-content',
            marginLeft: '10px'
          }}
        >
          {preNumCodes.map((s, i) => (
            <Img
              key={i}
              src={require(`assets/hashLottery/s${s.value}.svg`)}
              width="40px"
              height="auto"
            />
          ))}
        </div>
      ) : (
        <CenterFlex height="40px" color="#6476a0" fontSize="20px">
          正在开奖中...
        </CenterFlex>
      )}
    </CenterFlex>
  )
}
const LHCPreNumCodes = ({
  handleOpenLotteryDrawModal,
  preIndex,
  preNumCodes,
  isTimeout
}) => {
  const { t } = useTranslation()
  const extraNum = preNumCodes.slice(-1)?.[0]
  return (
    <CenterFlex flexDirection="column" width="auto">
      <CenterFlex height="20px">
        <StartFlex width="auto" onClick={handleOpenLotteryDrawModal}>
          <CenterFlex width="180px">
            <Text color="#6476a0" fontSize="12px">
              {t('第')}
              {preIndex?.slice?.(-10)}
              {t('期开奖')}
            </Text>
          </CenterFlex>
          <Img
            src={require('assets/icons/sjx_hs.png')}
            width="10px"
            height="auto"
            style={{
              transform: `rotate(0deg)`
            }}
          />
        </StartFlex>
      </CenterFlex>
      {!isTimeout ? (
        <BetweenFlex
          onClick={handleOpenLotteryDrawModal}
          height="auto"
          style={{ gap: '6px' }}
        >
          {preNumCodes?.slice(0, 6).map((s, i) => (
            <LHCNum content={s.value} key={i} showZodiac={true} />
          ))}
          <CenterFlex
            width="auto"
            color="#6476a0"
            fontSize="18px"
            fontWeight="600"
            mt="-24px"
          >
            +
          </CenterFlex>
          <LHCNum
            content={extraNum?.value}
            showZodiac={true}
            isExtraNum={true}
          />
        </BetweenFlex>
      ) : (
        <CenterFlex height="40px" color="#6476a0" fontSize="20px">
          正在开奖中...
        </CenterFlex>
      )}
    </CenterFlex>
  )
}
const PreNumCodesMap = {
  PK10: Pk10PreNumCodes,
  快三: KuaiSanPreNumCodes,
  六合彩: LHCPreNumCodes
}
export default props => {
  const { t } = useTranslation()
  const { publicState, formatBlockData } = props
  const {
    nextIndex,
    preIndex,
    showBlock,
    nextDate,
    blockSpace,
    preNumCodes,
    isTimeout
  } = formatBlockData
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
    <>
      <PreNumCodes
        handleOpenLotteryDrawModal={handleOpenLotteryDrawModal}
        preNumCodes={preNumCodes}
        preIndex={preIndex}
        isTimeout={isTimeout}
        hasSum={['PC28'].includes(publicState?.data?.group_rule)}
      />
      <CenterFlex flexDirection="column" width="auto">
        <CenterFlex height="20px">
          <CenterFlex minWidth="80px" width="80px">
            <Text color="#6476a0" fontSize="12px" lineHeight="20px">
              {t('距')}
              {nextIndex?.slice?.(-10)}
              {t('期开奖')}
            </Text>
          </CenterFlex>
          {!['/hashLotteryChart'].includes(window.location.pathname) && (
            <CenterFlex
              width="90px"
              height="20px"
              ml="10px"
              borderRadius="4px"
              bg="#e1f1ff"
              style={{
                cursor: 'pointer'
              }}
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
              <Text color="active" fontSize="12px" lineHeight="20px" ml="4px">
                游戏设置
              </Text>
            </CenterFlex>
          )}
        </CenterFlex>
        {showBlock ? (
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
        ) : (
          <CenterFlex height="44px" mt="6px" />
        )}
      </CenterFlex>
      <LotteryDrawModal publicState={publicState} />
      {lotteryClose &&
        publicState?.pageTab === 'bet' &&
        !['快速彩'].includes(publicState?.data?.group_rule) && <FengPan />}
    </>
  )
}
