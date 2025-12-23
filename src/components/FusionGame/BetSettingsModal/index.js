import React, { useState } from 'react'
import styled from 'styled-components'
import { FadingCircle } from 'styled-spinkit'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import {
  CenterFlex,
  BetweenFlex,
  Text,
  StartFlex,
  Grid,
  ColumnFlex
} from 'components/El'
import IconFont from 'components/IconFont2'
import { userSettings } from 'slices/user'
import { setBetSettingsActiveTab, setHideBetAreaSettings } from 'slices/panel'
import { CURRENCY_UNIT } from 'enum'

const IMAGES = {
  q1: require('assets/hashLottery/cl/q1.png'),
  q2: require('assets/hashLottery/cl/q2.png'),
  q3: require('assets/hashLottery/cl/q3.png'),
  q4: require('assets/hashLottery/cl/q4.png'),
  q5: require('assets/hashLottery/cl/q5.png'),
  q6: require('assets/hashLottery/cl/q6.png'),
  q7: require('assets/hashLottery/cl/q7.png'),
  q8: require('assets/hashLottery/cl/q8.png'),
  q9: require('assets/hashLottery/cl/q9.png'),
  q10: require('assets/hashLottery/cl/q10.png')
}

const colorMap = {
  1: '#8db7d0',
  2: '#5ca887',
  3: '#d18134',
  4: '#81b34d',
  5: '#9f64e5',
  6: '#d38669',
  7: '#c35f61',
  8: '#5178ba',
  9: '#e432b5',
  10: '#e43235'
}

function formatNumber(num) {
  const str = String(num)

  if (str.length > 5) {
    return str.slice(0, 5) + '..'
  }

  return str
}

const GameAmountSetInput = styled.input`
  flex: 1;
  border-radius: 8px;
  font-size: 14px;
  color: #aab7cf;
  box-sizing: border-box;
  border: 1px solid #e7ebf9;
  height: 38px;
  padding: 0 10px;
  :focus {
    border: 1px solid ${p => p.theme.colors.active};
    color: ${p => p.theme.colors.active};
  }
  ::placeholder {
    color: #aab7cf;
    font-size: 11px;
  }
`

// 投注区域设置内容组件
export const BetAreaSetContent = ({ pageState = {}, fusionGameData = {} }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { defaultBetList = [] } = fusionGameData
  const { hideBetAreaSettings } = useSelector(state => state.panel)
  // 根据 childType 分组
  const groupMap = defaultBetList.reduce((map, item) => {
    if (!map[item.childType]) map[item.childType] = []
    map[item.childType].push(item)
    return map
  }, {})

  return (
    <StartFlex flexDirection="column" width="100%" style={{ gap: '10px' }}>
      <StartFlex>
        <Text color="#868a99" fontSize="12px">
          {t('请设置投注区域显示')}
        </Text>
      </StartFlex>

      <ColumnFlex style={{ gap: '10px' }}>
        {Object.keys(groupMap).map((groupKey, i) => {
          const groupItems = groupMap[groupKey]

          const hiddenGroups = hideBetAreaSettings?.[pageState.type] || []
          const selected = hiddenGroups.includes(groupKey)

          const allGroupKeys = Object.keys(groupMap)
          const isLastVisible =
            !selected && hiddenGroups.length === allGroupKeys.length - 1
          return (
            <CenterFlex
              key={i}
              width="100%"
              height="60px"
              borderRadius="8px"
              bg="#f6f9fe"
              border={`2px solid ${!selected ? '#4080FF' : '#e7ebf9'}`}
              onClick={() => {
                // 不允许全部删除
                if (isLastVisible) return
                dispatch(
                  setHideBetAreaSettings({
                    type: pageState.type,
                    groupKey
                  })
                )
              }}
              style={{ position: 'relative', cursor: 'pointer' }}
            >
              <Grid
                width="100%"
                height="auto"
                padding="10px"
                gridGap="8px"
                gridTemplateColumns="repeat(2, 1fr)"
              >
                {groupItems.map((btn, j) => (
                  <CenterFlex
                    key={j}
                    height="36px"
                    borderRadius="6px"
                    bg="#fff"
                  >
                    <Text color={btn.color} fontSize="18px" fontWeight="600">
                      {btn.name}
                    </Text>
                  </CenterFlex>
                ))}
              </Grid>

              {/* {selected && (
                <CenterFlex
                  width="20px"
                  height="20px"
                  style={{ position: 'absolute', right: '8px', bottom: '8px' }}
                >
                  <IconFont
                    className="icon-duigou"
                    color={'#4080FF'}
                    style={{ fontSize: '16px' }}
                  />
                </CenterFlex>
              )} */}
            </CenterFlex>
          )
        })}
      </ColumnFlex>
    </StartFlex>
  )
}

// 编辑快捷金额内容组件
export const QuickAmountEditContent = ({
  formList,
  setFormList,
  currentIndex,
  setCurrentIndex,
  limit,
  onSubmit,
  loading
}) => {
  const { t } = useTranslation()

  return (
    <>
      <StartFlex>
        <Text color="#868a99" fontSize="12px">
          {t('点击筹码编辑快捷投注金额')}
        </Text>
      </StartFlex>
      <Grid
        height="auto"
        padding="10px 0"
        gridGap="8px"
        gridTemplateColumns={`repeat(5, 1fr)`}
      >
        {formList?.map((s, i) => {
          const active = currentIndex === i
          return (
            <CenterFlex
              key={i}
              height="60px"
              borderRadius="8px"
              bg={'#f6f9fe'}
              border={`1px solid ${active ? '#4080FF' : 'transparent'}`}
              onClick={() => {
                setCurrentIndex(i)
              }}
              style={{ cursor: 'pointer' }}
            >
              <CenterFlex
                width="24px"
                height="24px"
                style={{
                  opacity: active ? '1' : '0.6',
                  background: `url(${IMAGES[`q${i + 1}`]}) no-repeat center`,
                  backgroundSize: '100%'
                }}
              >
                <Text color={colorMap[i + 1]} fontSize="12px" fontWeight="600">
                  {formatNumber(s)}
                </Text>
              </CenterFlex>
            </CenterFlex>
          )
        })}
      </Grid>
      <BetweenFlex height="38px" style={{ gap: '10px', position: 'relative' }}>
        <GameAmountSetInput
          value={formList[currentIndex]}
          onChange={e => {
            let v = e.target.value.replace('.', '').replace(/[^\d]/gi, '')
            if (e.target.value === '0') {
              v = ''
            }
            let value = Number(v) >= limit ? Number(limit) : v
            e.target.value = value
            setFormList(old =>
              old.map((s, i) => (i === currentIndex ? value : s))
            )
          }}
          placeholder={formList[currentIndex] ? '' : '请输入金额'}
          onBlur={e => {
            if (!e.target.value) {
              setFormList(old =>
                old.map((s, i) => (i === currentIndex ? 1 : s))
              )
            }
          }}
        />
        <CenterFlex
          color="white"
          fontSize="14px"
          bg={loading ? '#c5cee0' : '#24b3a2'}
          borderRadius="8px"
          width="72px"
          height="38px"
          onClick={() => !loading && onSubmit()}
          style={{ cursor: 'pointer' }}
        >
          {loading ? <FadingCircle size={16} color={'white'} /> : t('保存')}
        </CenterFlex>
      </BetweenFlex>
    </>
  )
}

// 游戏设置弹窗主组件
export const BetSettingsModal = ({
  fusionGameData,
  visible,
  onClose,
  extra,
  manualBetState,
  pageState,
  selectedChildTypes,
  platform = 'mobile', // 'mobile' | 'desktop'
  Toast // mobile 端的 Toast，desktop 使用 message
}) => {
  const { t } = useTranslation()
  const { f_game = {}, loading: userLoading } = useSelector(state => state.user)
  const { currency } = useSelector(state => state.wallet)
  const { betSettingsActiveTab } = useSelector(state => state.panel)
  const dispatch = useDispatch()
  const { game_id, fixed_amount } = extra
  const [currentIndex, setCurrentIndex] = useState(0)

  // 从 Redux 读取当前激活的 tab
  const activeTab = betSettingsActiveTab

  const limit = extra[`limit${CURRENCY_UNIT[currency]}`]

  const userFixedAmount = f_game?.[game_id]?.[currency]?.fixed_amount
    ?.split(',')
    ?.filter(s => s !== '')
    ?.map(s => Number(s))
  const defaultAmountList =
    userFixedAmount ||
    (fixed_amount?.length > 0
      ? fixed_amount
      : [10, 20, 50, 100, 500, 1000, 2000, 3000, 5000, 10000])
  const [formList, setFormList] = useState(defaultAmountList)

  // 判断是否显示设置投注区域tab（只有融合游戏且有多个子游戏时显示）
  const shouldShowBetAreaTab =
    manualBetState?.hasFusionGame &&
    manualBetState?.enabledChildTypes?.length > 1

  const handleSubmit = () => {
    if (activeTab === 0) {
      // 保存快捷金额
      if (formList.includes(0)) {
        if (platform === 'mobile') {
          Toast.fail('快捷金额不能设置为0', 3)
        } else {
          const { message } = require('antd')
          message.error('快捷金额不能设置为0')
        }
        return
      }
      const params = {
        f_game: {
          [`${game_id}`]: {
            [`${currency}`]: {
              fixed_amount: formList.join(',')
            }
          }
        }
      }
      dispatch(userSettings(params))
        .then(() => {
          if (platform === 'mobile') {
            Toast.success('设置成功', 1)
          } else {
            const { message } = require('antd')
            message.success('设置成功')
          }
          onClose()
        })
        .catch(e => {
          if (platform === 'mobile') {
            Toast.fail(e.message, 1.5)
          } else {
            const { message } = require('antd')
            message.error(e.message)
          }
        })
    } else {
      // 保存投注区域设置（已通过 useStorage 自动保存）
      if (platform === 'mobile') {
        Toast.success('设置成功', 1)
      } else {
        const { message } = require('antd')
        message.success('设置成功')
      }
      onClose()
    }
  }

  // 处理切换 tab
  const handleTabChange = tabIndex => {
    dispatch(setBetSettingsActiveTab(tabIndex))
  }

  if (!visible) return null

  // 移动端样式
  if (platform === 'mobile') {
    return (
      <StartFlex
        flexDirection="column"
        width="calc(100% - 20px)"
        maxWidth="480px"
        height="auto"
        bg="#fff"
        boxShadow="0 0 12px 0 #cfdff0"
        borderRadius="10px"
        padding="10px"
        style={{
          position: 'fixed',
          left: '50%',
          transform: 'translateX(-50%)',
          bottom: '110px',
          zIndex: 1000
        }}
      >
        <BetweenFlex height="24px">
          <StartFlex width="auto" style={{ gap: '16px' }}>
            <Text
              color={activeTab === 0 ? '#4080FF' : '#575e71'}
              fontSize="16px"
              fontWeight="600"
              onClick={() => handleTabChange(0)}
              style={{ cursor: 'pointer' }}
            >
              {t('编辑快捷金额')}
            </Text>
            {shouldShowBetAreaTab && (
              <Text
                color={activeTab === 1 ? '#4080FF' : '#575e71'}
                fontSize="16px"
                fontWeight="600"
                onClick={() => handleTabChange(1)}
                style={{ cursor: 'pointer' }}
              >
                {t('设置投注区域')}
              </Text>
            )}
          </StartFlex>
          <StartFlex width="auto" onClick={onClose}>
            <IconFont
              className="icon-close"
              color={'#666666'}
              style={{ fontSize: '14px' }}
            />
          </StartFlex>
        </BetweenFlex>

        {activeTab === 0 ? (
          <QuickAmountEditContent
            formList={formList}
            setFormList={setFormList}
            currentIndex={currentIndex}
            setCurrentIndex={setCurrentIndex}
            limit={limit}
            onSubmit={handleSubmit}
            loading={userLoading}
          />
        ) : (
          <>
            <BetAreaSetContent
              fusionGameData={fusionGameData}
              pageState={pageState}
              selectedChildTypes={selectedChildTypes}
            />
            <CenterFlex
              color="white"
              fontSize="14px"
              bg="#24b3a2"
              borderRadius="8px"
              width="100%"
              height="38px"
              mt="10px"
              onClick={onClose}
            >
              {t('保存')}
            </CenterFlex>
          </>
        )}
      </StartFlex>
    )
  }

  // 桌面端样式
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
      onClick={onClose}
    >
      <StartFlex
        flexDirection="column"
        width="480px"
        height="auto"
        bg="#fff"
        boxShadow="0 0 12px 0 #cfdff0"
        borderRadius="10px"
        padding="20px"
        onClick={e => e.stopPropagation()}
      >
        <BetweenFlex height="24px" mb="10px">
          <StartFlex width="auto" style={{ gap: '16px' }}>
            <Text
              color={activeTab === 0 ? '#4080FF' : '#575e71'}
              fontSize="16px"
              fontWeight="600"
              onClick={() => handleTabChange(0)}
              style={{ cursor: 'pointer' }}
            >
              {t('编辑快捷金额')}
            </Text>
            {shouldShowBetAreaTab && (
              <Text
                color={activeTab === 1 ? '#4080FF' : '#575e71'}
                fontSize="16px"
                fontWeight="600"
                onClick={() => handleTabChange(1)}
                style={{ cursor: 'pointer' }}
              >
                {t('设置投注区域')}
              </Text>
            )}
          </StartFlex>
          <StartFlex
            width="auto"
            onClick={onClose}
            style={{ cursor: 'pointer' }}
          >
            <IconFont
              className="icon-close"
              color={'#666666'}
              style={{ fontSize: '14px' }}
            />
          </StartFlex>
        </BetweenFlex>

        {activeTab === 0 ? (
          <QuickAmountEditContent
            formList={formList}
            setFormList={setFormList}
            currentIndex={currentIndex}
            setCurrentIndex={setCurrentIndex}
            limit={limit}
            onSubmit={handleSubmit}
            loading={userLoading}
          />
        ) : (
          <>
            <BetAreaSetContent
              fusionGameData={fusionGameData}
              pageState={pageState}
              selectedChildTypes={selectedChildTypes}
            />
            <CenterFlex
              color="white"
              fontSize="14px"
              bg="#24b3a2"
              borderRadius="8px"
              width="100%"
              height="38px"
              mt="10px"
              onClick={onClose}
              style={{ cursor: 'pointer' }}
            >
              {t('保存')}
            </CenterFlex>
          </>
        )}
      </StartFlex>
    </div>
  )
}

export default BetSettingsModal
