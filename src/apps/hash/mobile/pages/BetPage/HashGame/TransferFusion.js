import React, { useState, Fragment, useContext, useRef, useMemo } from 'react'
import styled from 'styled-components'
import { BetweenFlex, StartFlex, ColumnFlex, Img, Text } from 'components/El'
import { useTranslation } from 'react-i18next'
import useRealData from 'hooks/useRealData'
import useLotteryBlockData from 'hooks/useLotteryBlockData'
import GameCover from '../components/GameCover'
import BetAddress from '../components/BetAddress'
import Trend from 'components/FusionGame/Trend'
import { LotteryBlock } from '../components/Lottery'
import BetRecord from '../components/BetRecord'
import WsContext from 'helpers/WsContext'
import { useClickAway } from 'ahooks'
import LotteryHistoryModal from '../components/LotteryHistoryModal'
import SlidePanel from 'components/SlidePanel'
import BetAddressQRCode from '../components/BetAddressQRCode'

const Address = styled.input`
  flex: 1;
  border: 1px solid #e7e7e7;
  border-right: none;
  height: 30px;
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
        padding: '0 10px 5px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: 'auto',
        boxSizing: 'border-box'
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
              top: '32px',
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
            height: '26px',
            lineHeight: '26px',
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

// 融合游戏模式（转账投注 - 6秒/9秒/15秒/30秒哈希）
export default ({ modelType, setTab, data }) => {
  const pageState = useMemo(
    () => ({
      modelType,
      setTab,
      ...data
    }),
    [modelType, setTab, data]
  )

  const { searchAddressState, timeDiff, leave } = useContext(WsContext)
  const { address } = searchAddressState
  const [lotteryClose, setLotteryClose] = useState(false)

  // 往期开奖弹窗状态
  const [historyModalVisible, setHistoryModalVisible] = useState(false)

  // SlidePanel状态
  const [dsPanelVisible, setDsPanelVisible] = useState(false)
  const [dxPanelVisible, setDxPanelVisible] = useState(false)

  // 彩票开奖区块数据
  const lotteryBlockData = useLotteryBlockData({ leave, pageState })

  const realTimeData = useRealData({
    leave,
    pageState,
    onLotteryDraw: data => {
      lotteryBlockData.upDateBlockData && lotteryBlockData.upDateBlockData(data)
      setLotteryClose && setLotteryClose(false)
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

  const BetRecordCom = useMemo(() => {
    return (
      <BetRecord
        pageState={pageState}
        address={address}
        leave={leave}
        updateCount={updateCount}
      />
    )
  }, [pageState, address, leave, updateCount])

  // 获取融合游戏的子游戏地址
  const children = Array.isArray(pageState?.children) ? pageState.children : []
  const dsChild = children.find(child => child.childType === 'ds')
  const dxChild = children.find(child => child.childType === 'dx')

  return (
    <Fragment>
      <SearchAddress {...pageState} />
      {GameCoverCom}
      {/* 单双投注地址 */}
      {dsChild && (
        <div style={{ padding: '0 10px' }}>
          <ColumnFlex
            width="auto"
            mt="10px"
            style={{
              boxShadow: '0 0 12px 0 #cfdff0',
              borderRadius: dsPanelVisible ? '8px 8px 0 0' : '8px',
              overflow: 'hidden'
            }}
          >
            <BetAddress
              {...pageState}
              address={dsChild.address}
              label="单双"
              onQRCodeClick={() => setDsPanelVisible(!dsPanelVisible)}
            />
            <SlidePanel
              visible={dsPanelVisible}
              onClose={() => setDsPanelVisible(false)}
              direction="down"
            >
              <BetAddressQRCode
                address={dsChild.address}
                label="单双"
                name={pageState.name}
                scopeUSDT={pageState.scopeUSDT}
                scopeTRX={pageState.scopeTRX}
              />
            </SlidePanel>
          </ColumnFlex>
        </div>
      )}
      <div style={{ padding: '0 10px 10px' }}>
        <ColumnFlex
          width="auto"
          style={{
            boxShadow: '0 0 12px 0 #cfdff0',
            borderRadius: '8px',
            background: '#fff'
          }}
        >
          <LotteryBlock
            lotteryBlockData={lotteryBlockData}
            address={address}
            pageState={pageState}
            lotteryClose={lotteryClose}
            setLotteryClose={setLotteryClose}
            timeDiff={timeDiff}
            onHistoryClick={() => setHistoryModalVisible(true)}
          />

          <Trend
            pageState={pageState}
            address={address}
            leave={leave}
            realTimeData={realTimeData}
            lotteryBlockData={lotteryBlockData}
          />
        </ColumnFlex>

        {/* 大小投注地址 */}
        {dxChild && (
          <ColumnFlex
            width="auto"
            mt="10px"
            style={{
              boxShadow: '0 0 12px 0 #cfdff0',
              borderRadius: dxPanelVisible ? '8px' : '8px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <SlidePanel
              visible={dxPanelVisible}
              onClose={() => setDxPanelVisible(false)}
              direction="down"
            >
              <BetAddressQRCode
                address={dxChild.address}
                label="大小"
                name={pageState.name}
                scopeUSDT={pageState.scopeUSDT}
                scopeTRX={pageState.scopeTRX}
              />
            </SlidePanel>
            <BetAddress
              {...pageState}
              address={dxChild.address}
              label="大小"
              onQRCodeClick={() => setDxPanelVisible(!dxPanelVisible)}
              style={{ order: 0 }}
            />
          </ColumnFlex>
        )}
        {/* 底部投注记录 */}
        {Boolean(address) && BetRecordCom}
      </div>
      {/* 往期开奖弹窗 */}
      <LotteryHistoryModal
        visible={historyModalVisible}
        onClose={() => setHistoryModalVisible(false)}
        pageState={pageState}
        address={address}
        lotteryBlockData={lotteryBlockData}
      />
    </Fragment>
  )
}
