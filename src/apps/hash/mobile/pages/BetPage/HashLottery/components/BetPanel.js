import React, { useRef } from 'react'
import styled from 'styled-components'
import { Badge, Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import {
  CenterFlex,
  BetweenFlex,
  Img,
  Text,
  StartFlex,
  // Flex,
  AroundFlex
} from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'
import { CURRENCY_All_UNIT, CURRENCY_SOLO_AMOUNT_MAX } from 'enum'
import useSoundEffects from 'hooks/useSoundEffects'
import { setShowModal, setVisible } from 'slices/ui'
// import MessageModel from 'components/MessageModel'
import { FadingCircle } from 'styled-spinkit'
import IconFont from 'components/IconFont2'
import MySelect from 'components/MySelect'
import BetDetailsList from 'components/HashLottery/BetDetailsList'
import { QuickAmount } from './QuickAmount'

const Layout = styled.div`
  width: 100%;
  max-width: 500px;
  height: auto;
  position: fixed;
  bottom: 0;
  z-index: 4;
  /* border-radius: 8px 8px 0 0; */
  border-top: 1px solid #e7ebf9;
  background-color: #f6f9fe;
`

const Input = styled.input`
  width: 100%;
  border-radius: 8px;
  font-size: 12px;
  color: ${p => p.theme.colors.active};
  box-sizing: border-box;
  text-align: center;
  border: 1px solid #e7ebf9;
  height: 30px;
  background-color: #f6f9fe;
  /* :focus {
    border: 1px solid ${p => p.theme.colors.active};
  } */
  ::placeholder {
    color: #aab7cf;
    font-size: 11px;
  }
`

// const Box = styled.div`
//   width: 100%;
//   height: auto;
//   box-sizing: border-box;
//   position: relative;
//   display: grid;
//   grid-template-columns: repeat(4, 1fr);
//   grid-auto-rows: max-content;
//   grid-gap: 8px;
//   margin-top: 10px;
// `

// const BetSetting = ({ privateState, hideClick }) => {
//   const { t } = useTranslation()
//   const {
//     // amountUnitList,
//     amountUnit,
//     setAmountUnit,
//     multiple,
//     setMultiple,
//     multipleList
//   } = privateState
//   const { playSound } = useSoundEffects()
//   return (
//     <StartFlex flexDirection="column" height="auto" padding="10px">
//       <Flex height="auto">
//         <Text color="#575E71" fontSize="12px" lineHeight="30px">
//           {t('金额')}
//         </Text>
//         <Flex flexDirection="column" flex="1" ml="10px">
//           <Input
//             value={amountUnit}
//             type={'number'}
//             placeholder="自定义"
//             onKeyDown={event => {
//               const invalidChars = ['-', '+', 'e', 'E']
//               if (
//                 invalidChars.includes(event.key) ||
//                 (amountUnit === '' && event.key === '.')
//               ) {
//                 event.preventDefault()
//               }
//             }}
//             onChange={event => {
//               const inputValue = event.target.value
//               setAmountUnit(inputValue)
//             }}
//             onBlur={e => {
//               if (amountUnit === '' || amountUnit === '0') setAmountUnit(1)
//             }}
//           />
//           {/* <Box>
//             {amountUnitList.map((s, i) => {
//               const active = s.value === amountUnit
//               return (
//                 <CenterFlex
//                   height="30px"
//                   key={i}
//                   borderRadius="6px"
//                   fontSize="12px"
//                   bg={active ? 'active' : '#E7EBF9'}
//                   color={active ? '#fff' : '#575E71'}
//                   onClick={() => {
//                     playSound('click')
//                     setAmountUnit(s.value)
//                   }}
//                 >
//                   {s.label}
//                 </CenterFlex>
//               )
//             })}
//           </Box> */}
//         </Flex>
//       </Flex>
//       <Flex height="auto" mt="10px">
//         <Text color="#575e71" fontSize="12px" lineHeight="30px">
//           {t('倍数')}
//         </Text>
//         <Flex flexDirection="column" flex="1" ml="10px">
//           <Input
//             value={multiple}
//             type={'number'}
//             placeholder="自定义"
//             onKeyDown={event => {
//               const invalidChars = ['-', '+', 'e', 'E', '.']
//               if (
//                 invalidChars.includes(event.key) ||
//                 (multiple === '' && event.key === '0')
//               ) {
//                 event.preventDefault()
//               }
//             }}
//             onChange={event => {
//               if (event.target.value < 1) {
//                 event.target.value = ''
//               }
//               if (event.target.value?.includes('.')) {
//                 event.target.value = Math.ceil(event.target.value)
//               }
//               const inputValue = event.target.value
//               setMultiple(inputValue)
//             }}
//             onBlur={e => {
//               if (!multiple) setMultiple(1)
//             }}
//           />
//           <Box>
//             {multipleList.map((s, i) => {
//               const active = String(s) === String(multiple)
//               return (
//                 <CenterFlex
//                   key={i}
//                   height="30px"
//                   borderRadius="6px"
//                   fontSize="12px"
//                   bg={active ? 'active' : '#E7EBF9'}
//                   color={active ? '#fff' : '#575E71'}
//                   onClick={() => {
//                     playSound('click')
//                     setMultiple(s)
//                   }}
//                 >
//                   x{s}
//                 </CenterFlex>
//               )
//             })}
//           </Box>
//         </Flex>
//       </Flex>
//       <CenterFlex
//         height="38px"
//         mt="10px"
//         borderRadius="8px"
//         bg="active"
//         color="#fff"
//         fontSize="12px"
//         onClick={hideClick}
//       >
//         确定
//       </CenterFlex>
//     </StartFlex>
//   )
// }

// const BetSettingModal = ({ privateState }) => {
//   const { t } = useTranslation()
//   const dispatch = useDispatch()
//   const { visible, type } = useSelector(state => state.ui)
//   const show = visible && type === 'BetSettingModal'
//   return show ? (
//     <MessageModel
//       mask={show}
//       model={show}
//       title={t('设置金额与倍数')}
//       buttonShow={false}
//       privateState={privateState}
//       Contents={BetSetting}
//       hideMaskClick={() => {
//         dispatch(setVisible(false))
//       }}
//       hideClick={() => {
//         dispatch(setVisible(false))
//       }}
//       style={{
//         height: 'auto',
//         width: '86%',
//         background: '#fff'
//       }}
//     />
//   ) : null
// }

const BetQuickSetting = ({ privateState, handleToggleBetSetting }) => {
  const { multiple, multipleList, setMultiple } = privateState
  const { playSound } = useSoundEffects()
  return (
    <BetweenFlex height="auto" padding="5px 8px">
      <BetweenFlex flex="1">
        {multipleList.map((s, i) => {
          const active = String(s) === String(multiple)
          return (
            <CenterFlex
              key={i}
              height="30px"
              borderRadius="6px"
              width="42px"
              fontSize="12px"
              fontWeight="bold"
              bg={active ? 'active' : '#E7EBF9'}
              color={active ? '#fff' : '#6476A0'}
              onClick={() => {
                playSound('click')
                setMultiple(s)
                handleToggleBetSetting()
              }}
            >
              x{s}
            </CenterFlex>
          )
        })}
      </BetweenFlex>
      <CenterFlex width="auto" ml="10px">
        <Input
          value={multiple}
          type={'number'}
          placeholder="自定义"
          style={{
            width: '50px'
          }}
          onKeyDown={event => {
            const invalidChars = ['-', '+', 'e', 'E', '.']
            if (
              invalidChars.includes(event.key) ||
              (multiple === '' && event.key === '0')
            ) {
              event.preventDefault()
            }
          }}
          onChange={event => {
            if (event.target.value < 1) {
              event.target.value = ''
            }
            if (event.target.value?.includes('.')) {
              event.target.value = Math.ceil(event.target.value)
            }
            const inputValue = event.target.value
            setMultiple(inputValue)
          }}
          onBlur={e => {
            if (!multiple) setMultiple(1)
          }}
        />
      </CenterFlex>
    </BetweenFlex>
  )
}

export default props => {
  const { t } = useTranslation()
  const quickRef = useRef(null)
  const { openQuickAmount, closeQuickAmount } = quickRef.current || {}
  const { privateState, publicState, shopCartState, formatBlockData } = props
  const { setPageTab } = publicState
  const {
    paramBet,
    completeAddOrder,
    handleInitState,
    multiple,
    setMultiple,
    amountUnit,
    smallQuickAmount,
    setSmallQuickAmount,
    setAmountUnit,
    isSolo,
    betAmountTotal,
    betTotal,
    singleBetBonus,
    loading,
    amountUnitList,
    betDetailsList
  } = privateState
  const { game, data, formatShowOdds } = publicState
  const { currency } = useSelector(state => state.wallet)
  const { shopCartData, addItem, handleMixBet } = shopCartState
  const { playSound } = useSoundEffects()
  const solo_amount = game[CURRENCY_SOLO_AMOUNT_MAX[currency]] || 0
  const dispatch = useDispatch()
  const { visible, type } = useSelector(state => state.ui)
  const showBetQuickSetting = visible && type === 'BetSettingModal'

  const handleToggleBetSetting = () => {
    closeQuickAmount()

    if (showBetQuickSetting) {
      dispatch(setVisible(false))
    } else {
      dispatch(
        setShowModal({
          type: 'BetSettingModal'
        })
      )
    }
  }
  return (
    <Layout>
      {isSolo && (
        <CenterFlex bg="#fff" color="#ff3636" fontSize="12px" height="20px">
          *{t('当前为单挑模式，最高中奖派彩为')}
          {solo_amount}
          {CURRENCY_All_UNIT[currency]}！
        </CenterFlex>
      )}
      {showBetQuickSetting && (
        <BetQuickSetting
          privateState={privateState}
          handleToggleBetSetting={handleToggleBetSetting}
        />
      )}
      {/* 快捷金额 */}
      <QuickAmount
        closeMagnificationModal={() => dispatch(setVisible(false))}
        ref={quickRef}
        publicState={publicState}
        privateState={privateState}
      />

      <BetweenFlex
        justifyContent="space-around"
        height="auto"
        padding="5px 8px"
      >
        <Img
          src={require('assets/icons/clear.png')}
          width="14px"
          height="auto"
          onClick={handleInitState}
        />
        <MySelect
          options={amountUnitList}
          value={smallQuickAmount}
          onChange={r => {
            setSmallQuickAmount(r.value)
            setAmountUnit(r.value)
          }}
          style={{ width: 'auto' }}
          renderContent={(cur, props) => {
            return (
              <AroundFlex
                height="28px"
                minWidth="56px"
                width="auto"
                borderRadius="8px"
                border="1px solid #e7ebf9"
                bg="#fff"
              >
                <Text color="#575e71" fontSize="12px">
                  {cur?.label || amountUnit}
                </Text>
                <IconFont
                  className={'icon-xl'}
                  color="#575e71"
                  style={{ fontSize: '6px' }}
                />
              </AroundFlex>
            )
          }}
          optionsWrapStyle={{
            bottom: '30px',
            left: 0,
            background: '#fff',
            width: '60px',
            padding: 0
          }}
          activeOptionBg="#e1f1ff"
          activeOptionHeight="28px"
          renderOption={(s, cur, props) => {
            const active = s.value === cur.value
            return (
              <BetweenFlex height="28px">
                <Text color={'#575e71'} fontSize="12px">
                  {s.label}
                </Text>
                {active && (
                  <IconFont
                    className={'icon-xz1'}
                    color="#24B3A2"
                    style={{ fontSize: '12px' }}
                  />
                )}
              </BetweenFlex>
            )
          }}
        />
        <CenterFlex width="auto" onClick={handleToggleBetSetting}>
          <Text color="#575e71" fontSize="12px">
            {t('倍数')}
          </Text>
          <BetweenFlex
            width="auto"
            bg="#fff"
            height="30px"
            border="1px solid #E7EBF9"
            borderRadius="8px"
            ml="4px"
          >
            <Img
              src={require('assets/icons/jian.svg')}
              height="100%"
              width="auto"
              onClick={e => {
                playSound('click')
                setMultiple(v => (Number(v) === 1 ? 1 : v - 1))
                e.stopPropagation()
              }}
            />
            <CenterFlex minWidth="40px" width="auto" padding="0 2px">
              <Text color="#575e71" fontSize="12px">
                {multiple}
              </Text>
            </CenterFlex>
            <Img
              src={require('assets/icons/jia.svg')}
              height="100%"
              width="auto"
              onClick={e => {
                playSound('click')
                setMultiple(v => Number(v) + 1)
                e.stopPropagation()
              }}
            />
          </BetweenFlex>
        </CenterFlex>
        <CenterFlex width="auto" /*onClick={handleToggleBetSetting}*/>
          {/* <Text color="#575e71" fontSize="12px">
            {t('金额')}
          </Text> */}
          <BetweenFlex
            width="auto"
            bg="#fff"
            height="30px"
            border="1px solid #E7EBF9"
            borderRadius="8px"
            // ml="4px"
          >
            {/* <Img
              src={require('assets/icons/jian.svg')}
              height="100%"
              width="auto"
              onClick={e => {
                playSound('click')
                setAmountUnit(v =>
                  Number(
                    (Number(v) === 1
                      ? 1
                      : v - 1 <= 0
                      ? Number(v)
                      : v - 1
                    )?.toFixed(3)
                  )
                )
                e.stopPropagation()
              }}
            /> */}
            {/* <CenterFlex minWidth="30px" width="auto" padding="0 2px">
              <Text color="#575e71" fontSize="12px">
                {amountUnit}
              </Text>
            </CenterFlex> */}
            {/* <Img
              src={require('assets/icons/jia.svg')}
              height="100%"
              width="auto"
              onClick={e => {
                playSound('click')
                setAmountUnit(v => Number((Number(v) + 1)?.toFixed(3)))
                e.stopPropagation()
              }}
            /> */}
            <Input
              value={amountUnit}
              type={'number'}
              placeholder="输入投注金额"
              style={{
                width: '80px',
                borderRadius: '8px 0 0 8px'
              }}
              onClick={() => {
                dispatch(setVisible(false))
                openQuickAmount()
              }}
              onKeyDown={event => {
                const invalidChars = ['-', '+', 'e', 'E']
                if (
                  invalidChars.includes(event.key) ||
                  (amountUnit === '' && event.key === '.')
                ) {
                  event.preventDefault()
                }
              }}
              onChange={event => {
                const inputValue = event.target.value
                setAmountUnit(inputValue)
              }}
              onBlur={e => {
                if (amountUnit === '0') setAmountUnit(1)
              }}
            />
          </BetweenFlex>
        </CenterFlex>
      </BetweenFlex>
      <BetweenFlex height="60px" bg="#fff" borderTop="1px solid #e7ebf9">
        <CenterFlex
          flexDirection="column"
          flex="1"
          padding="0 0 0 8px"
          alignItems="flex-start"
        >
          <StartFlex width="auto" height="16px">
            <Text color="#909fbb" fontSize="11px" lineHeight="20px">
              {t('已选')}
            </Text>
            <Text
              color="active"
              fontSize="11px"
              lineHeight="20px"
              mr="3px"
              ml="3px"
            >
              {betTotal}
            </Text>
            <Text color="#909fbb" fontSize="11px" lineHeight="20px">
              {t('注')}
            </Text>
            <Text lineHeight="20px" color="#909fbb" fontSize="11px" ml="3px">
              {t('共')}
            </Text>
            <Text
              lineHeight="20px"
              color="active"
              fontSize="11px"
              mr="3px"
              ml="3px"
            >
              {betAmountTotal}
            </Text>
            <CurrencyIcon height="12px" width="auto" />
          </StartFlex>
          <StartFlex width="auto" height="16px">
            <Text lineHeight="20px" color="#909fbb" fontSize="11px">
              {t('单注可中')}
            </Text>
          </StartFlex>
          <StartFlex width="auto" height="16px">
            <Text lineHeight="20px" color="active" fontSize="11px" mr="3px">
              {singleBetBonus.format}
            </Text>
            <CurrencyIcon height="12px" width="auto" />
          </StartFlex>
        </CenterFlex>
        <CenterFlex
          width="60px"
          height="60px"
          flexDirection="column"
          bg={shopCartData.length > 0 ? '#24B3A2' : '#c5cee0'}
          onClick={() => {
            shopCartData.length > 0 && setPageTab('shopCart')
          }}
        >
          <Badge text={shopCartData.length} style={{ right: -22, top: -12 }}>
            <CenterFlex width="auto" height="auto">
              <IconFont
                className="icon-cgl"
                color="#fff"
                style={{ fontSize: '22px' }}
              />
            </CenterFlex>
          </Badge>
          <Text fontSize="12px" color="#fff" mt="4px">
            {t('采购篮')}
          </Text>
        </CenterFlex>
        <CenterFlex
          width="60px"
          bg={'#E1F1FF'}
          flexDirection="column"
          onClick={() => {
            if (betTotal === 0) {
              Toast.fail('请选择投注号码', 1)
              return
            }
            if (!amountUnit) {
              Toast.fail('请输入投注金额', 1)
              return
            }
            if (!completeAddOrder) {
              Toast.fail(
                `注单金额不能小于最低投注额 ${
                  data[`limitStart${CURRENCY_All_UNIT[currency]}`]
                }${CURRENCY_All_UNIT[currency]}`,
                2
              )
              return
            }
            playSound('click')
            addItem(paramBet)
            Toast.success('添加选号成功', 2)
            handleInitState && handleInitState()
          }}
        >
          <CenterFlex width="auto" height="auto">
            <IconFont
              className="icon-zj"
              color="active"
              style={{ fontSize: '22px' }}
            />
          </CenterFlex>
          <Text fontSize="12px" color="active" mt="4px">
            {t('添加选号')}
          </Text>
        </CenterFlex>
        <CenterFlex
          width="66px"
          color="#fff"
          fontSize="12px"
          bg={
            !loading &&
            ((betTotal > 0 && Boolean(amountUnit)) || shopCartData.length > 0)
              ? 'active'
              : '#c5cee0'
          }
          onClick={() => {
            if ((betTotal === 0 || !amountUnit) && shopCartData.length === 0) {
              Toast.fail('请选择投注号码和金额', 1)
              return
            }
            if (
              betTotal > 0 &&
              Boolean(amountUnit) &&
              ['六合彩'].includes(data.group_rule)
            ) {
              dispatch(
                setShowModal({
                  type: 'Message',
                  extra: {
                    maxWidth: '96%',
                    showTitle: false,
                    showCloseIcon: false,
                    contentStyle: { padding: 0 },
                    layoutStyle: { width: '96%' },
                    modalName: 'MarkSixLotteryBetList',
                    Custom: (
                      <BetDetailsList
                        period={formatBlockData.nextPeriods}
                        paramBet={paramBet}
                        currency={currency}
                        data={data}
                        game={game}
                        formatShowOdds={formatShowOdds}
                        betDetailsList={betDetailsList}
                      />
                    ),
                    onConfirm: a => {
                      // handleSubmit()
                      handleMixBet(
                        betTotal > 0 && Boolean(amountUnit)
                          ? paramBet
                          : undefined,
                        handleInitState
                      )
                    },
                    onCancel: a => {}
                  }
                })
              )
              return
            }
            // handleSubmit()
            handleMixBet(
              betTotal > 0 && Boolean(amountUnit) ? paramBet : undefined,
              handleInitState
            )
          }}
        >
          {loading ? (
            <>
              <CenterFlex width="18px" height="18px">
                <FadingCircle size={16} color={'white'} />
              </CenterFlex>
              <Text fontSize="12px" color="white" ml="2px">
                {t('投注中')}
              </Text>
            </>
          ) : (
            <Text fontSize="12px" color={'white'}>
              {t('立即投注')}
            </Text>
          )}
        </CenterFlex>
      </BetweenFlex>
      {/* <BetSettingModal privateState={privateState} /> */}
    </Layout>
  )
}
