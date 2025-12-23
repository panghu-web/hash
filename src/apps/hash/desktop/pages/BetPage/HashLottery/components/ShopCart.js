import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import {
  BetweenFlex,
  StartFlex,
  Text,
  CenterFlex,
  Flex,
  Img
} from 'components/El'
import { GameBlockLayout } from './GameLayoutCom'
import { CURRENCY_BALANCE, CURRENCY_UNIT } from 'enum'
import IconFont from 'components/IconFont'
import { Toast } from 'antd-mobile'
import { setShowModal } from 'slices/ui'
import ChaseNumberCodeModal from './ChaseNumberCodeModal'
import { FadingCircle } from 'styled-spinkit'

const columns = [
  { label: '下注区域', width: '21%', field: 'full_name' },
  { label: '投注号码', width: '21%', field: 'bet_content' },
  { label: '单注金额', width: '12%', field: 'amount_unit' },
  { label: '倍数', width: '10%', field: 'multiple' },
  { label: '注数', width: '10%', field: 'bets_nums' },
  { label: '总金额', width: '14%', field: 'bet_amount' },
  { label: '操作', width: '12%', field: 'actions' }
]

export default props => {
  const { t } = useTranslation()
  const { shopCartState, publicState } = props || {}
  const {
    shopCartData,
    deleteItem,
    clear,
    betAmountTotal,
    betsNumsTotal,
    handleSubmit,
    loading,
    handleSetChaseNumberCodeList
  } = shopCartState
  const { currency } = useSelector(state => state.wallet)
  const { account } = useSelector(state => state.user)
  const balance = account?.[CURRENCY_BALANCE?.[currency]] || '0.00'
  const dispatch = useDispatch()
  return (
    <BetweenFlex height="auto" alignItems="flex-start">
      <GameBlockLayout width="880px" style={{ padding: 0 }}>
        <StartFlex
          flexDirection="column"
          height="auto"
          minHeight="195px"
          padding="0 0 10px"
          style={{
            maxHeight: '195px',
            overflow: 'auto',
            position: 'relative',
            scrollbarWidth: 'none',
            '-ms-overflow-style': 'none'
          }}
        >
          <CenterFlex
            style={{
              minHeight: '40px',
              position: 'sticky',
              top: 0
            }}
            height="40px"
            color="#575e71"
            fontSize="16px"
            bg="#fff"
            borderBottom="solid 1px #e7ebf9"
          >
            采购篮
          </CenterFlex>
          <BetweenFlex
            style={{
              minHeight: '40px',

              position: 'sticky',
              top: 40
            }}
            bg="#fff"
            height="40px"
            borderBottom="1px dashed #e7ebf9"
          >
            {columns.map((s, i) => {
              return (
                <CenterFlex
                  key={i}
                  width={s.width}
                  fontSize="16px"
                  color="#575e71"
                >
                  {s.label}
                </CenterFlex>
              )
            })}
          </BetweenFlex>
          {!shopCartData.length ? (
            <CenterFlex height="100px" color="#575e71" fontSize="16px">
              暂无数据
            </CenterFlex>
          ) : (
            shopCartData.map((item, index) => {
              return (
                <BetweenFlex
                  key={index}
                  minHeight="30px"
                  height="auto"
                  padding="5px 0"
                  style={{ fontSize: '16px', cursor: 'pointer' }}
                  onClick={() => {
                    dispatch(
                      setShowModal({
                        type: 'Message',
                        extra: {
                          title: `投注内容`,
                          maxWidth: '500px',
                          Custom: (
                            <CenterFlex height="auto">
                              <Flex
                                style={{
                                  height: '250px',
                                  padding: '10px',
                                  fontSize: '14px',
                                  color: '#333',
                                  wordBreak: 'break-all',
                                  border: '1px solid #6476A0',
                                  overflowX: 'hidden',
                                  overflowY: 'auto'
                                }}
                              >
                                {item?.bet_content}
                              </Flex>
                            </CenterFlex>
                          )
                        }
                      })
                    )
                  }}
                >
                  {columns.map((s, i) => {
                    const { width, field } = s
                    return (
                      <CenterFlex key={i} width={width}>
                        {field === 'actions' ? (
                          <>
                            <IconFont className="icon-xxx" color="#6476a0" />
                            <Text
                              color="#6476a0"
                              fontSize="16px"
                              lineHeight="20px"
                              textAlign="center"
                              margin="0 2px"
                              style={{ cursor: 'pointer' }}
                              onClick={e => {
                                e.stopPropagation()
                                handleSetChaseNumberCodeList([item], index)
                                dispatch(
                                  setShowModal({
                                    type: 'ChaseNumberCodeModal',
                                    extra: {
                                      title: '追号',
                                      maxWidth: '660px'
                                    }
                                  })
                                )
                              }}
                            >
                              追
                            </Text>
                            <IconFont
                              className="icon-a-1"
                              color="#6476a0"
                              style={{ fontSize: '19px', cursor: 'pointer' }}
                              onClick={e => {
                                e.stopPropagation()
                                deleteItem(index)
                              }}
                            />
                          </>
                        ) : (
                          <Text
                            color="#6476a0"
                            fontSize="16px"
                            lineHeight="20px"
                            textAlign="center"
                            style={{
                              //  wordBreak: 'break-all',
                              whiteSpace: 'nowrap' /* 禁止换行 */,
                              overflow: 'hidden' /* 隐藏溢出内容 */,
                              textOverflow: 'ellipsis' /* 显示省略号 */
                            }}
                          >
                            {item[field]}
                          </Text>
                        )}
                      </CenterFlex>
                    )
                  })}
                </BetweenFlex>
              )
            })
          )}
        </StartFlex>
      </GameBlockLayout>
      <GameBlockLayout width="310px" style={{ padding: 0 }}>
        <StartFlex padding="30px 15px" flexDirection="column" height="auto">
          <StartFlex height="30px">
            <Text lineHeight="16px" color="#575e71" fontSize="16px" mr="4px">
              {t('当前余额')}
            </Text>
            <Text lineHeight="16px" color="active" fontSize="16px" mr="4px">
              {balance}
            </Text>
            <Text color="#575e71" fontSize="16px">
              {CURRENCY_UNIT[currency]}
            </Text>
          </StartFlex>
          <StartFlex height="30px">
            <Text lineHeight="16px" color="#575e71" fontSize="16px" mr="4px">
              {t('总投注数')}
            </Text>
            <Text lineHeight="16px" color="active" fontSize="16px" mr="4px">
              {betsNumsTotal}
            </Text>
            <Text lineHeight="16px" color="#575e71" fontSize="16px" mr="4px">
              {t('注')}
              &nbsp;
              {t('共')}
            </Text>
            <Text lineHeight="16px" color="active" fontSize="16px" mr="4px">
              {betAmountTotal}
            </Text>
            <Text color="#575e71" fontSize="16px">
              {CURRENCY_UNIT[currency]}
            </Text>
          </StartFlex>
          <BetweenFlex height="30px" mt="5px">
            <CenterFlex
              width="48%"
              borderRadius="8px"
              color="active"
              fontSize="14px"
              bg="#e1f1ff"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                if (!shopCartData.length) {
                  Toast.fail('请先添加号码', 2)
                  return
                }
                handleSetChaseNumberCodeList(shopCartData, -1)
                dispatch(
                  setShowModal({
                    type: 'ChaseNumberCodeModal',
                    extra: {
                      title: '追号',
                      maxWidth: '660px'
                    }
                  })
                )
              }}
            >
              追号投注
            </CenterFlex>
            <CenterFlex
              width="48%"
              borderRadius="8px"
              bg="#e1f1ff"
              style={{ cursor: 'pointer' }}
              onClick={clear}
            >
              <Img
                src={require('assets/icons/clearActive.png')}
                width="12px"
                height="auto"
              />
              <Text color="active" fontSize="14px" ml="4px">
                {t('清空采购篮')}
              </Text>
            </CenterFlex>
          </BetweenFlex>
          <CenterFlex
            mt="10px"
            height="30px"
            color="#fff"
            bg={!loading && shopCartData.length > 0 ? 'active' : '#c5cee0'}
            fontSize="14px"
            borderRadius="6px"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              !loading && shopCartData.length > 0 && handleSubmit()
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
              <Text fontSize="14px" color={'white'}>
                {t('立即投注')}
              </Text>
            )}
          </CenterFlex>
        </StartFlex>
      </GameBlockLayout>
      <ChaseNumberCodeModal
        publicState={publicState}
        shopCartState={shopCartState}
      />
    </BetweenFlex>
  )
}
