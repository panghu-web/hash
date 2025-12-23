import React, { useState, Fragment, useContext, useMemo, useRef } from 'react'
import styled from 'styled-components'
import { Flex, StartFlex, BetweenFlex, Text, Img } from 'components/El'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { useClickAway } from 'ahooks'
import useRealData from 'hooks/useRealData'
import useLotteryBlockData from 'hooks/useLotteryBlockData'
import { TransferLotteryBlock } from '../components/Fusion/Lottery'
import Trend from 'components/FusionGame/Trend'
import BetRecord from '../components/BetRecord'
import BetAddressCard from '../components/Fusion/BetAddressCard'
import LotteryHistoryModal from '../components/Fusion/LotteryHistoryModal'
import WsContext from 'helpers/WsContext'
import { GameBlockLayout, BetContentView } from '../components/GameLayoutCom'
import BetHeader from '../components/Fusion/BetHeader'

const SearchInput = styled.input`
  flex: 1;
  border: none;
  height: 38px;
  padding: 0 10px 0 35px;
  box-sizing: border-box;
  font-size: 14px;
  color: #575e71;
  background: transparent;
  outline: none;
  ::placeholder {
    color: #999;
    font-size: 14px;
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
        width: '100%',
        marginBottom: '10px'
      }}
      ref={refDropdown}
    >
      <BetweenFlex
        style={{ position: 'relative' }}
        bg="#f6f9fe"
        borderRadius="8px"
        height="38px"
      >
        <Img
          src={require('assets/agent/search.png')}
          width="14px"
          height="auto"
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px'
          }}
        />
        <SearchInput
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
        {visible && historyAddressList.length > 0 && (
          <StartFlex
            flexDirection="column"
            borderRadius="0 0 8px 8px"
            bg="#fff"
            style={{
              position: 'absolute',
              left: '0',
              top: '38px',
              width: '100%',
              height: 'auto',
              maxHeight: '200px',
              overflow: 'auto',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              zIndex: 10
            }}
          >
            {historyAddressList.map((s, i) => (
              <StartFlex
                key={i}
                color="#333"
                padding="12px"
                borderBottom={
                  i === historyAddressList.length - 1
                    ? 'none'
                    : '1px solid #ecf3ff'
                }
                fontSize="14px"
                onClick={() => {
                  handleSelect(s)
                  setVisible(false)
                }}
                style={{ cursor: 'pointer' }}
              >
                {s}
              </StartFlex>
            ))}
          </StartFlex>
        )}
        <Text
          onClick={handleSearch}
          style={{
            width: '90px',
            height: '30px',
            lineHeight: '30px',
            textAlign: 'center',
            fontSize: '14px',
            background: '#e1f1ff',
            borderRadius: '6px',
            marginRight: '4px',
            cursor: 'pointer'
          }}
          color="active"
        >
          {t('查询开奖')}
        </Text>
      </BetweenFlex>
    </div>
  )
}

// 融合模式转账投注组件（尾数单双大小 6秒/9秒/15秒/30秒哈希）- Desktop版本
export default ({ BetTypeTab, modelType, setTab, data }) => {
  const { timeDiff, leave } = useContext(WsContext)
  const { address } = useSelector(state => state.user)
  const [lotteryClose, setLotteryClose] = useState(false)

  // 往期开奖弹窗状态
  const [historyModalVisible, setHistoryModalVisible] = useState(false)

  // 走势图类型切换状态 - 从本地存储读取，默认为 ws_ds
  // 使用 trend_type_${type} 作为 localStorage key，与 H5 保持一致
  const storageKey = `trend_type_${data?.type}`

  const [currentTrendField, setCurrentTrendField] = useState(() => {
    const saved = localStorage.getItem(storageKey)
    return saved || 'ws_ds'
  })

  // 当 currentTrendField 改变时，保存到本地存储
  const handleTrendFieldChange = field => {
    setCurrentTrendField(field)
    localStorage.setItem(storageKey, field)
  }

  const pageState = useMemo(
    () => ({
      modelType,
      setTab,
      ...data,
      currentTrendField
    }),
    [modelType, setTab, data, currentTrendField]
  )

  // 彩票开奖区块数据
  const lotteryBlockData = useLotteryBlockData({ leave, pageState })

  // 实时数据处理
  const realTimeData = useRealData({
    pageState,
    leave,
    onLotteryDraw: data => {
      lotteryBlockData.upDateBlockData && lotteryBlockData.upDateBlockData(data)
      setLotteryClose && setLotteryClose(false)
    },
    onNotLotteryDraw: data => {
      lotteryBlockData.upDateBlockData && lotteryBlockData.upDateBlockData(data)
    }
  })

  const { updateCount } = realTimeData

  // 投注记录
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
      <LotteryHistoryModal
        visible={historyModalVisible}
        onClose={() => setHistoryModalVisible(false)}
        pageState={pageState}
        address={address}
        lotteryBlockData={lotteryBlockData}
      />
      <Flex width="100%">
        <GameBlockLayout style={{ width: '880px' }}>
          <BetContentView
            style={{
              padding: '10px 15px 10px'
            }}
          >
            {BetTypeTab}
            <BetHeader pageState={pageState} />
            <div
              style={{
                width: '100%',
                boxSizing: 'border-box'
              }}
            >
              {/* 地址查询 */}
              <SearchAddress />

              {/* 三列布局：单双投注地址 | 开奖倒计时 | 大小投注地址 */}
              <BetweenFlex alignItems="stretch" style={{ gap: '10px' }}>
                {/* 单双投注地址卡片 - 蓝色 */}
                {dsChild && (
                  <div style={{ flex: '1', minWidth: 0, display: 'flex' }}>
                    <BetAddressCard
                      pageState={pageState}
                      address={dsChild.address}
                      label="单双"
                      labelColor="#4088f4"
                      bgGradient="linear-gradient(109.77deg, #5180F6 0%, #7FC0FB 100%)"
                    />
                  </div>
                )}

                {/* 开奖倒计时和走势图 */}
                <div style={{ flex: '1', minWidth: 0, display: 'flex' }}>
                  <TransferLotteryBlock
                    lotteryBlockData={lotteryBlockData}
                    address={address}
                    pageState={pageState}
                    lotteryClose={lotteryClose}
                    setLotteryClose={setLotteryClose}
                    timeDiff={timeDiff}
                    onHistoryClick={() => setHistoryModalVisible(true)}
                    currentTrendField={currentTrendField}
                    onTrendFieldChange={handleTrendFieldChange}
                  />
                </div>

                {/* 大小投注地址卡片 - 绿色 */}
                {dxChild && (
                  <div style={{ flex: '1', minWidth: 0, display: 'flex' }}>
                    <BetAddressCard
                      pageState={pageState}
                      address={dxChild.address}
                      label="大小"
                      labelColor="#24b3a2"
                      bgGradient="linear-gradient(99.17deg, #24B3A2 0.11%, #4EC5B7 100%)"
                    />
                  </div>
                )}
              </BetweenFlex>
              <Trend
                pageState={pageState}
                address={address}
                leave={leave}
                realTimeData={realTimeData}
                lotteryBlockData={lotteryBlockData}
                isShowTypeTab={false}
              />
            </div>
          </BetContentView>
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
          {BetRecordCom}
        </GameBlockLayout>
      </Flex>
    </Fragment>
  )
}
