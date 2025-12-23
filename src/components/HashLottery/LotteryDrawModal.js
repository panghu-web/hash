import React from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import MessageModel from 'components/MessageModel'
import { setVisible } from 'slices/ui'
import {
  BetweenFlex,
  CenterFlex,
  Flex,
  Text,
  Img,
  AroundFlex
} from 'components/El'
import { getNumCodeList, verifyBlockHash, hasMobile } from 'utils/utils'
import MobileNum from '@app/mobile/pages/BetPage/HashLottery/components/Num'
import MobileLHCNum from '@app/mobile/pages/BetPage/HashLottery/components/LiuHeCai/LHCNum'
import DesktopNum from '@app/mobile/pages/BetPage/HashLottery/components/Num'
import DesktopLHCNum from '@app/mobile/pages/BetPage/HashLottery/components/LiuHeCai/LHCNum'

const isMobile = hasMobile()
const Num = isMobile ? MobileNum : DesktopNum
const LHCNum = isMobile ? MobileLHCNum : DesktopLHCNum

const bollStyle = {
  width: '24px',
  height: '24px',
  fontSize: '14px',
  marginLeft: '5px'
}

const DefaultNumCodeList = ({ NumCodeList }) => {
  return (
    <CenterFlex width="auto">
      {NumCodeList.map((s, i) => (
        <Num content={s.value} active={s.active} key={i} style={bollStyle} />
      ))}
    </CenterFlex>
  )
}
const PK10PreNumCodes = ({ NumCodeList }) => {
  return (
    <div
      style={{
        position: 'relative',
        boxSizing: 'border-box',
        display: 'grid',
        gap: '5px',
        gridTemplateColumns: `repeat(${isMobile ? 5 : 10}, 1fr)`,
        gridAutoRows: 'max-content'
      }}
    >
      {NumCodeList.map((s, i) => (
        <Img
          key={i}
          src={require(`assets/hashLottery/${isMobile ? 'b' : 'car'}${
            s.value
          }.svg`)}
          {...(isMobile
            ? { width: '14px', height: '14px' }
            : { width: '30px', height: 'auto' })}
        />
      ))}
    </div>
  )
}
const KuaiSanPreNumCodes = ({ NumCodeList }) => {
  return (
    <div
      style={{
        position: 'relative',
        gap: '10px',
        boxSizing: 'border-box',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gridAutoRows: 'max-content'
      }}
    >
      {NumCodeList.map((s, i) => (
        <Img
          key={i}
          src={require(`assets/hashLottery/s${s.value}.svg`)}
          width="38px"
          height="38px"
        />
      ))}
    </div>
  )
}
const LHCNumCodeList = ({ NumCodeList }) => {
  const extraNum = NumCodeList.slice(-1)?.[0]
  return (
    <AroundFlex height="auto" minHeight="64px" padding="5px 0">
      {NumCodeList?.slice(0, 6).map((s, i) => (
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
  )
}
const PreNumCodesMap = {
  PK10: PK10PreNumCodes,
  快三: KuaiSanPreNumCodes,
  六合彩: LHCNumCodeList
}
const Contents = ({ hideClick, publicState, defaultFameNumCode }) => {
  const { lotteryDrawData, game } = publicState
  const trendField = publicState.data?.trendField
  const group_rule = publicState.data?.group_rule
  const chain = publicState?.data?.chain
  const PreNumCodes = PreNumCodesMap[group_rule] || DefaultNumCodeList
  return (
    <div
      style={{
        maxHeight: '380px',
        width: '100%',
        overflowY: 'auto',
        padding: '10px 0'
      }}
    >
      <Flex
        flexDirection="column"
        padding="0 5px"
        style={{
          minHeight: `${36 * lotteryDrawData?.length}px`,
          height: 'auto'
        }}
      >
        {lotteryDrawData?.map((item, index) => {
          const NumCodeList = getNumCodeList({
            trendField,
            block: item,
            game,
            ...(defaultFameNumCode ? { defaultFameNumCode } : {})
          })
          return (
            <BetweenFlex
              height="auto"
              minHeight="36px"
              borderBottom="1px solid #e7eaf9"
              key={index}
              padding="2px 5px"
            >
              <AroundFlex
                flexDirection="column"
                width="auto"
                height="auto"
                style={{ alignItems: 'flex-start' }}
                onClick={() => {
                  verifyBlockHash(item.block_num, { chain })
                }}
              >
                <Text color="#6476A0" fontSize="12px">
                  {item.periods?.slice?.(-10)}
                </Text>
                <Text color="#6476A0" fontSize="12px">
                  区块：
                  <Text
                    color="active"
                    fontSize="12px"
                    style={{ textDecoration: 'underline' }}
                  >
                    {item.block_num}
                  </Text>
                </Text>
              </AroundFlex>
              <PreNumCodes NumCodeList={NumCodeList} />
            </BetweenFlex>
          )
        })}
      </Flex>
    </div>
  )
}

export default ({ publicState, defaultFameNumCode }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type } = useSelector(state => state.ui)
  const show = visible && type === 'LotteryDrawModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      Contents={Contents}
      title={t('开奖记录')}
      buttonShow={false}
      publicState={publicState}
      defaultFameNumCode={defaultFameNumCode}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        background: '#fff',
        height: 'auto'
      }}
    />
  ) : null
}
