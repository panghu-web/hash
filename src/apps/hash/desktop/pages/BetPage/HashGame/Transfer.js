import React, {
  useState,
  Fragment,
  useContext,
  useRef,
  useMemo,
  useCallback
} from 'react'
import styled from 'styled-components'
import {
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Img,
  Text,
  Flex
} from 'components/El'
import { useTranslation } from 'react-i18next'
import { Checkbox } from 'antd-mobile'
import { LOTTERY_LIST, CURRENCY_UNIT } from 'enum'
import useRealData from 'hooks/useRealData'
import useLotteryBlockData from 'hooks/useLotteryBlockData'
import GameCover from '../components/GameCover'
import BetAddress from '../components/BetAddress'
import Trend from '../components/Trend'
import { Block, TransferLotteryBlock } from '../components/Lottery'
import BetRecord from '../components/BetRecord'
import MessageModel from 'components/MessageModel'
import { formatDateTime } from 'utils'
import { useDispatch, useSelector } from 'react-redux'
import WsContext from 'helpers/WsContext'
import { useClickAway } from 'ahooks'
import { GameBlockLayout, BetContentView } from '../components/GameLayoutCom'
import BetHeader from '../components/BetHeader'
import { QRCodeSVG } from 'qrcode.react'
import { setShowModal } from 'slices/ui'
import { domToPng } from 'modern-screenshot'
import { Toast } from 'antd-mobile'
import { copyTextToClipboard, downloadImage } from 'utils'

const Address = styled.input`
  flex: 1;
  border: 1px solid #e7e7e7;
  border-right: none;
  height: 36px;
  border-radius: 8px 0 0 8px;
  padding: 0 5px 0 25px;
  box-sizing: border-box;
  font-size: 11px;
  color: #575e71;
  ::placeholder {
    color: #999;
    font-size: 11px;
  }
`
const Time = styled(CenterFlex)`
  height: 36px;
  color: #333;
  .ant-checkbox + span {
    padding-left: 0;
  }
  .am-checkbox {
    width: 17px !important;
    height: 17px !important;
  }
  .am-checkbox-inner {
    border-radius: 0 !important;
    top: -3px !important;
    border: 1px solid #4080ff !important;
  }
`
const Hour = ({ stateKey = '' }) => {
  const { t } = useTranslation()
  const [status, setStatus] = useState(false)
  return (
    <Time>
      <Checkbox
        onChange={() => {
          setStatus(!status)
          console.log(status)
          if (!status) {
            window.localStorage.setItem(stateKey, Date.now())
          } else {
            window.localStorage.setItem(stateKey, null)
          }
        }}
      >
        <span style={{ color: '#333', marginLeft: '5px' }}>
          {t('24小时内不在弹出')}
        </span>
      </Checkbox>
    </Time>
  )
}
const ProgressDetect = styled.div`
  width: 100%;
  height: 10px;
  border-radius: 5px;
  background: #4080ff;
  animation: progressDetect 3s linear;
  @keyframes progressDetect {
    from {
      width: 0;
    }
    to {
      width: 100%;
    }
  }
`
const Detect = ({ billNoData, hideClick, setBillNoData }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex
      flexDirection="column"
      style={{ padding: '0 20px 20px', position: 'relative' }}
    >
      <Text fontSize="12px" color="#555" lineHeight="20px">
        {t('您投注')} {billNoData.bet_amount}{' '}
        {CURRENCY_UNIT[billNoData.currency]}
        {t('的游戏')}【{t(billNoData.game_name)}
        】，{t('正在确认中，确认完毕后将会为您推送开奖结果，请稍后')}...
      </Text>
      <Hour stateKey={'DetectTime'} />
      <div style={{ width: '100%', height: '10px', marginTop: '10px' }}>
        <ProgressDetect
          onAnimationEnd={() => {
            hideClick && hideClick()
            setBillNoData && setBillNoData({})
          }}
        />
      </div>
    </CenterFlex>
  )
}
const ProgressLottery = styled.div`
  width: 100%;
  height: 10px;
  border-radius: 5px;
  background: #4080ff;
  animation: progressLottery 3s linear;
  @keyframes progressLottery {
    from {
      width: 0;
    }
    to {
      width: 100%;
    }
  }
`
const LotteryTips = ({
  billNoData,
  hideClick,
  setBillNoData,
  gameName,
  setTab
}) => {
  const { t } = useTranslation()
  const { hashGameMap } = useSelector(state => state.hash)
  return (
    <CenterFlex flexDirection="column">
      <Text fontSize="12px" color="#555" lineHeight="20px">
        {t('您在')} {formatDateTime(billNoData.created)} {t('下注的')}
        {t(gameName)}
        {t('游戏已开奖')}
      </Text>
      <Hour stateKey={'LotteryTipsTime'} />
      <div
        style={{
          width: '100%',
          height: '10px',
          marginTop: '10px',
          padding: '0 10px',
          boxSizing: 'border-box'
        }}
      >
        <ProgressLottery
          onAnimationEnd={() => {
            hideClick && hideClick()
            setBillNoData({})
          }}
        />
      </div>
      <BetweenFlex
        height="40px"
        mt="10px"
        style={{ borderTop: '1px solid rgba(234, 241, 255, 1)' }}
      >
        <CenterFlex
          flex="1"
          style={{ borderRight: '1px solid rgba(234, 241, 255, 1)' }}
          onClick={() => {
            hideClick && hideClick()
            setBillNoData({})
          }}
        >
          <Text fontSize="12px" color="#aaa">
            {t('取消')}
          </Text>
        </CenterFlex>
        <CenterFlex
          flex="1"
          onClick={() => {
            hideClick && hideClick()
            setBillNoData({})
            setTab(r => hashGameMap[gameName])
          }}
        >
          <Text fontSize="12px" color="active">
            {t('查看')}
          </Text>
        </CenterFlex>
      </BetweenFlex>
    </CenterFlex>
  )
}
const SearchAddress = () => {
  const { t } = useTranslation()
  const { searchAddressState } = useContext(WsContext)
  const {
    searchValue,
    setSearchValue,
    handleSearch,
    handleSelect,
    historyAddressList
  } = searchAddressState
  const [visible, setVisible] = useState(false)
  const refDropdown = useRef(null)
  useClickAway(() => {
    setVisible(false)
  }, [refDropdown])
  return (
    <div
      style={{
        background: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: 'auto',
        boxSizing: 'border-box',
        margin: '10px auto 0'
      }}
      ref={refDropdown}
    >
      <BetweenFlex
        style={{ position: 'relative' }}
        bg="#f6f9fe"
        borderRadius="8px"
      >
        <Img
          src={require('assets/agent/search.png')}
          width="12px"
          height="auto"
          style={{
            position: 'absolute',
            top: '10px',
            left: '10px'
          }}
        />
        <Address
          style={{ border: 'none' }}
          placeholder={t('输入地址查询开奖结果')}
          value={searchValue}
          onChange={e => {
            setSearchValue(e.target.value)
          }}
          onFocus={() => {
            setSearchValue('')
            setVisible(true)
          }}
        />
        {visible && (
          <StartFlex
            flexDirection="column"
            borderRadius="0 0 8px 8px"
            bg="#fff"
            style={{
              position: 'absolute',
              left: '0',
              top: '36px',
              height: 'auto',
              maxWidth: '80%',
              boxShadow: '0 0 15px rgba(0, 0, 0, 0.2)',
              zIndex: 10
            }}
          >
            {historyAddressList.map((s, i) => (
              <StartFlex
                key={i}
                color="#333"
                padding="10px"
                borderBottom={
                  i === historyAddressList.length - 1
                    ? 'none'
                    : '1px solid #ecf3ff'
                }
                fontSize="12px"
                onClick={() => {
                  handleSelect(s)
                  setVisible(false)
                }}
              >
                {s}
              </StartFlex>
            ))}
          </StartFlex>
        )}
        <Text
          onClick={handleSearch}
          style={{
            width: '70px',
            height: '36px',
            lineHeight: '36px',
            textAlign: 'center',
            fontSize: '12px',
            background: '#e1f1ff',
            borderRadius: '4px',
            marginRight: '2px'
          }}
          color="active"
        >
          {t('查询开奖')}
        </Text>
      </BetweenFlex>
    </div>
  )
}

export default ({ BetTypeTab, modelType, setTab, data }) => {
  const pageState = useMemo(
    () => ({
      modelType,
      setTab,
      ...data
    }),
    [modelType, setTab, data]
  )
  const { t } = useTranslation()
  const { searchAddressState, timeDiff, block, leave } = useContext(WsContext)
  const { address } = searchAddressState
  //彩票类型游戏 开奖区块和历史开奖区块
  const isLottery = LOTTERY_LIST.includes(pageState?.type)
  const lotteryBlockData = useLotteryBlockData({ leave, pageState })
  const realTimeData = useRealData({
    leave,
    pageState,
    onLotteryDraw: data => {
      lotteryBlockData.upDateBlockData && lotteryBlockData.upDateBlockData(data)
    },
    onNotLotteryDraw: data => {
      lotteryBlockData.upDateBlockData && lotteryBlockData.upDateBlockData(data)
    }
  })
  const { updateCount, lotteryDrawList, setLotteryDrawList } = realTimeData
  const GameCoverCom = useMemo(() => {
    return (
      <GameCover
        {...pageState}
        lotteryDrawList={lotteryDrawList}
        setLotteryDrawList={setLotteryDrawList}
      />
    )
  }, [pageState, lotteryDrawList, setLotteryDrawList])

  const str_block = JSON.stringify(block)
  const { blockField } = pageState
  const BlockBar = useMemo(
    () => <Block block={JSON.parse(str_block)} blockField={blockField} />,
    [str_block, blockField]
  )
  const ref = useRef()
  const dispatch = useDispatch()
  // 保存二维码
  const handleSaveCode = useCallback(() => {
    domToPng(ref.current, { quality: 1, pixelRatio: 1 })
      .then(dataUrl => {
        downloadImage(
          dataUrl,
          `二维码${Math.floor(Math.random() * 10) + 1}.png`
        )
        Toast.success('二维码保存成功！', 1)
      })
      .catch(console.warn)
    copyTextToClipboard(pageState?.address)
  }, [pageState.address])

  return (
    <Fragment>
      <Flex width="100%">
        <GameBlockLayout style={{ width: '880px' }}>
          <BetContentView>
            <BetHeader pageState={pageState} />
            <div
              style={{
                width: '80%',
                margin: '0 auto',
                boxSizing: 'border-box'
              }}
            >
              {BetTypeTab}
              <SearchAddress {...pageState} />
              {GameCoverCom}
              <BetweenFlex height="auto" alignItems="flex-start">
                <StartFlex
                  flexDirection="column"
                  borderRadius="8px"
                  height="auto"
                  flex="1"
                  style={{ overflow: 'hidden' }}
                >
                  <BetAddress {...pageState} />
                  {isLottery ? (
                    <TransferLotteryBlock
                      lotteryBlockData={lotteryBlockData}
                      address={address}
                      pageState={pageState}
                      timeDiff={timeDiff}
                    />
                  ) : (
                    BlockBar
                  )}
                </StartFlex>
                <CenterFlex
                  bg="#f6f9fe"
                  borderRadius="8px"
                  height="auto"
                  ml="10px"
                  width="196px"
                  padding="10px 0"
                  flexDirection="column"
                  ref={ref}
                >
                  <Text
                    fontSize="12px"
                    color="#ff3636"
                    style={{
                      cursor: 'pointer'
                    }}
                    onClick={() => {
                      dispatch(
                        setShowModal({
                          type: 'MustReadTransferModal',
                          extra: { title: '游戏前必读'}
                        })
                      )
                    }}
                  >
                    请使用
                    <Text fontSize="12px" color="active" fontWeight="bold">
                      &nbsp;去中心化钱包&nbsp;
                    </Text>
                    扫码转账
                  </Text>
                  <CenterFlex
                    height="160px"
                    width="160px"
                    bg="white"
                    padding="5px"
                    margin="5px 0"
                  >
                    {pageState?.address && (
                      <QRCodeSVG value={pageState?.address} size={150} />
                    )}
                  </CenterFlex>
                  <CenterFlex
                    width="auto"
                    height="auto"
                    fontSize="12px"
                    color="active"
                    style={{
                      cursor: 'pointer'
                    }}
                    onClick={() => {
                      dispatch(
                        setShowModal({
                          type: 'MustReadTransferModal',
                          extra: { title: '游戏前必读'}
                        })
                      )
                      handleSaveCode()
                    }}
                  >
                    保存二维码
                  </CenterFlex>
                </CenterFlex>
              </BetweenFlex>
            </div>
          </BetContentView>
          <Trend
            pageState={pageState}
            address={address}
            leave={leave}
            realTimeData={realTimeData}
            lotteryBlockData={lotteryBlockData}
          />
        </GameBlockLayout>
        <GameBlockLayout
          style={{
            width: '310px',
            marginLeft: '10px',
            boxShadow: '0 0 12px 0 #cfdff0',
            background: '#fff',
            borderRadius: '8px'
          }}
        >
          {Boolean(address) && (
            <BetRecord
              pageState={pageState}
              address={address}
              leave={leave}
              updateCount={updateCount}
            />
          )}
        </GameBlockLayout>
      </Flex>
      {realTimeData.visible1 && (
        <MessageModel
          mask={realTimeData.visible1}
          model={realTimeData.visible1}
          title={t('提示')}
          buttonShow={false}
          Contents={Detect}
          {...realTimeData}
          hideMaskClick={() => {
            realTimeData.setVisible1(false)
          }}
          hideClick={() => {
            realTimeData.setVisible1(false)
          }}
          style={{
            height: 'auto',
            background: '#fff'
          }}
        />
      )}
      {realTimeData.visible2 && (
        <MessageModel
          mask={realTimeData.visible2}
          model={realTimeData.visible2}
          title={t('提示')}
          buttonShow={false}
          Contents={LotteryTips}
          {...realTimeData}
          setTab={pageState.setTab}
          hideMaskClick={() => {
            realTimeData.setVisible2(false)
            realTimeData.setNewResult(true)
          }}
          hideClick={() => {
            realTimeData.setVisible2(false)
            realTimeData.setNewResult(true)
          }}
          style={{
            height: 'auto',
            background: '#fff'
          }}
        />
      )}
    </Fragment>
  )
}
