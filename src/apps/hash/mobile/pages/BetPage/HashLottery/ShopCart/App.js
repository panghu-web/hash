import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import {
  BetweenFlex,
  Flex,
  StartFlex,
  Text,
  CenterFlex,
  Img
} from 'components/El'
import { GameBlockLayout } from '../components/GameLayoutCom'
import GameBlock from '../components/GameBlock'
import IconFont from 'components/IconFont'
import CurrencyIcon from 'components/CurrencyIcon'
import { setShowModal } from 'slices/ui'
import { Toast } from 'antd-mobile'
import { FadingCircle } from 'styled-spinkit'

const BetAreaLayout = styled.div`
  width: 100%;
  max-width: 500px;
  height: auto;
  position: fixed;
  bottom: 0;
  z-index: 4;
`

export default ({ publicState, shopCartState }) => {
  const { t } = useTranslation()
  const {
    shopCartData,
    betsNumsTotal,
    deleteItem,
    clear,
    betAmountTotal,
    handleSubmit,
    loading,
    handleSetChaseNumberCodeList
  } = shopCartState
  const dispatch = useDispatch()
  return (
    <>
      <StartFlex
        padding="0 10px"
        flexDirection="column"
        height="auto"
        mt="10px"
      >
        <GameBlockLayout style={{ padding: 0 }}>
          <GameBlock publicState={publicState} />
        </GameBlockLayout>
        {shopCartData.map((item, index) => {
          return (
            <GameBlockLayout key={index} style={{ padding: '10px' }}>
              <BetweenFlex height="auto" alignItems="flex-start">
                <StartFlex width="50%" alignItems="flex-start">
                  <StartFlex
                    flexDirection="column"
                    height="auto"
                    width="50px"
                    bg="#E1F1FF"
                    borderRadius="4px"
                  >
                    <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                      彩种
                    </Text>
                    <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                      总金额
                    </Text>
                    <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                      玩法
                    </Text>
                    <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                      操作
                    </Text>
                  </StartFlex>
                  <Flex
                    flexDirection="column"
                    height="auto"
                    width="auto"
                    borderRadius="6px"
                    ml="6px"
                  >
                    <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                      {publicState?.data?.game_name}
                    </Text>
                    <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                      {item?.bet_amount}
                    </Text>
                    <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                      {item?.full_name}
                    </Text>
                    <StartFlex height="auto" minHeight="20px">
                      <IconFont
                        className="icon-xxx"
                        style={{ fontSize: '12px' }}
                        color={'#324558'}
                        mr="5px"
                        onClick={() => {
                          dispatch(
                            setShowModal({
                              type: 'Message',
                              extra: {
                                title: `投注内容`,
                                Custom: (
                                  <CenterFlex height="auto">
                                    <Flex
                                      style={{
                                        height: '150px',
                                        padding: '10px',
                                        fontSize: '12px',
                                        color: '#6476A0',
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
                      />
                      <IconFont
                        className="icon-a-1"
                        style={{ fontSize: '14px' }}
                        color="#324558"
                        mr="5px"
                        onClick={() => {
                          deleteItem(index)
                        }}
                      />
                      <Text
                        lineHeight="20px"
                        color="#324558"
                        fontSize="12px"
                        fontWeight="bold"
                        style={{
                          fontFamily: 'PingFang SC'
                        }}
                        onClick={() => {
                          handleSetChaseNumberCodeList([item], index)
                          publicState.setPageTab('chaseNumber')
                        }}
                      >
                        追
                      </Text>
                    </StartFlex>
                  </Flex>
                </StartFlex>
                <StartFlex width="50%" alignItems="flex-start">
                  <StartFlex
                    flexDirection="column"
                    height="auto"
                    width="34%"
                    bg="#E1F1FF"
                    borderRadius="4px"
                  >
                    <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                      下注模式
                    </Text>
                    <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                      投注内容
                    </Text>
                  </StartFlex>
                  <Flex
                    flexDirection="column"
                    height="auto"
                    width="66%"
                    borderRadius="6px"
                    pl="6px"
                  >
                    <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                      {item?.multiple}倍，{item?.bets_nums}注
                    </Text>
                    <StartFlex height="auto">
                      <Text
                        lineHeight="20px"
                        color="#6476A0"
                        fontSize="11px"
                        style={{
                          // whiteSpace: 'nowrap' /* 禁止换行 */,
                          overflow: 'hidden' /* 隐藏溢出内容 */,
                          textOverflow: 'ellipsis' /* 显示省略号 */
                        }}
                      >
                        {item?.bet_content}
                      </Text>
                    </StartFlex>
                  </Flex>
                </StartFlex>
              </BetweenFlex>
            </GameBlockLayout>
          )
        })}
        <GameBlockLayout style={{ padding: '10px' }}>
          <CenterFlex
            height="36px"
            borderRadius="8px"
            bg="#e1f1ff"
            onClick={clear}
          >
            <Img
              src={require('assets/icons/clearActive.png')}
              width="14px"
              height="auto"
            />
            <Text color="active" fontSize="14px" ml="8px">
              {t('清空采购篮')}
            </Text>
          </CenterFlex>
        </GameBlockLayout>
      </StartFlex>
      <BetAreaLayout>
        <StartFlex flexDirection="column" height="auto" bg="#fff">
          <BetweenFlex height="60px" borderTop="1px solid #e7ebf9">
            <StartFlex flex="1">
              <StartFlex width="auto" ml="8px">
                <Text
                  lineHeight="20px"
                  color="#909fbb"
                  fontSize="11px"
                  mr="4px"
                >
                  {t('总投注数')}
                </Text>
                <Text
                  lineHeight="20px"
                  color="active"
                  fontSize="11px"
                  mr="4px"
                  fontWeight="bold"
                >
                  {betsNumsTotal}
                </Text>
                <Text lineHeight="20px" color="#909fbb" fontSize="11px">
                  {t('注')}
                </Text>
              </StartFlex>
              <StartFlex width="auto" ml="10px">
                <Text
                  lineHeight="20px"
                  color="#909fbb"
                  fontSize="11px"
                  mr="4px"
                >
                  {t('共')}
                </Text>
                <Text
                  lineHeight="20px"
                  color="active"
                  fontSize="11px"
                  mr="4px"
                  fontWeight="bold"
                >
                  {betAmountTotal}
                </Text>
                <CurrencyIcon height="12px" width="auto" />
              </StartFlex>
            </StartFlex>
            <CenterFlex
              width="70px"
              color="active"
              bg={'#E1F1FF'}
              fontSize="14px"
              onClick={() => {
                if (!shopCartData.length) {
                  Toast.fail('请先添加号码', 2)
                  return
                }
                handleSetChaseNumberCodeList(shopCartData, -1)
                publicState.setPageTab('chaseNumber')
              }}
            >
              {t('追号投注')}
            </CenterFlex>
            <CenterFlex
              width="70px"
              color="#fff"
              bg={!loading && shopCartData.length > 0 ? 'active' : '#c5cee0'}
              fontSize="14px"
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
          </BetweenFlex>
        </StartFlex>
      </BetAreaLayout>
    </>
  )
}
