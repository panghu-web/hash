import React, { useState, useMemo } from 'react'
import styled from 'styled-components'
import Countdown from 'react-countdown'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import {
  Flex,
  BetweenFlex,
  StartFlex,
  CenterFlex,
  Text,
  Button
} from 'components/El'
import Icon2 from 'components/IconFont2'
import BankIcon from 'components/BankIcon'
import { CURRENCY_UNIT } from 'enum'
import { copyTextToClipboard, formatDateTime, getLocalCache, removeLocalCache } from 'utils'
import useWithdrawalStatus from 'hooks/useWithdrawalStatus'
import Service from 'components/Service'

const Box = styled(CenterFlex)`
  flex-direction: column;
  height: auto;
`

const Item = styled(Flex)`
  position: relative;
  width: 60%;
  height: auto;
  padding: 10px 0;
  &::before {
    content: '';
    position: absolute;
    left: 9px;
    top: 20px;
    width: 1px;
    height: 55px;
    background-color: ${(p) => p.active  ? '#24b3a2' : '#909fbb'};
    z-index: 0;

  }
  :last-child::before {
    content: '';
    display: none;
  }
`
const IconBox = styled(CenterFlex)`
  position: relative;
  width: 18px;
  height: 18px;
  margin-right: 10px;
  border-radius: 50%;
  background-color: #fff;
  z-index: 1;
`


export default (props) => {
    const { t } = useTranslation()
    const { onFastWithdrawal, onCancelWithdrawal} = useWithdrawalStatus()
    const { resultData: data = {} } = useSelector(state => state.withdrawal)
    const countdownTime = new Date(data?.created).getTime() + 60 * 1000
    const fastCountdownTime = getLocalCache(data?.order_no)
    const [visible, setVisible] = useState(countdownTime > Date.now())
    const [visibleFast, setVisibleFast] = useState(false)
    const expectedTime = useMemo(() => {
        if (['deny', 'cancel'].includes(data.status)) {
            return formatDateTime(new Date(data.time_reversed))
        } else if (data.status === 'settled') {
            return formatDateTime(new Date(data.time_succeeded))
        } else {
            if (data.currency === 3) {
                return formatDateTime(new Date(data.created).getTime() + 12 * 60 * 60 * 1000)
            }
            return formatDateTime(new Date(data.created).getTime() + 2 * 60 * 60 * 1000)
        }
        
    }, [data])
    const account = useMemo(() => {
        if (['bank'].includes(data.channel_name)) {
            return `${data?.account?.open_bank || ''}(${data?.account?.account || ''})`
        }
        return data?.account?.account || data?.address || ''
    }, [data])
    const amount = useMemo(() => {
        return data?.extra?.requested_amount || data?.amount || '0.00'
    }, [data])
    const accountName = useMemo(() => {
        if (['bank'].includes(data.channel_name)) {
            return data?.account?.open_bank || ''
        }
        return ''
    }, [data])
    const statusList = useMemo(() => {
        if (['pending', 'waiting_claim'].includes(data?.status)) {
            return ['提现申请', '取消提现','成功']
        }
        if (['deny'].includes(data?.status)) {
            return ['提现申请', '已处理','失败']
        }
        if (['cancel'].includes(data?.status)) {
            return ['提现申请', '已取消','成功']
        }
        if (['settled'].includes(data?.status)) {
            return ['提现申请', '已处理','成功']
        }
        return ['提现申请', '处理中','成功']
    }, [data])
    return ( 
        <StartFlex
            bg="#fff"
            style={{
                boxShadow: '0 0 10px 1px #eaf0ff',
                gap: '10px'
            }}
            borderRadius="8px"
            padding="10px"
            flexDirection="column"
            mt="10px"
        >
            <StartFlex flexDirection="column" height="auto">
                <Text color="#575e71" fontSize="14px">{t(data?.currency === 3 ? '提现数量' : '提现金额')}</Text>
                <Text color="#5180f6" fontSize="24px" fontWeight="600" lineHeight="30px">{amount} {CURRENCY_UNIT[data.currency]}</Text>
                <StartFlex height="auto">
                    <Box flexDirection="column" height="auto">
                        <Item active={true}>
                            <IconBox><Icon2 className="icon-cg" style={{ fontSize: 18, color: '#24b3a2' }}/></IconBox>
                            <Flex flexDirection="column" height="auto">
                                <Text color="#575e71" fontSize="14px">{t(statusList[0])}</Text>
                                <Text color="#909fbb" fontSize="12px">{formatDateTime(data.created)}</Text>
                            </Flex>  
                        </Item>
                        <Item active={['deny', 'settled'].includes(data?.status)}>
                            <IconBox><Icon2 className="icon-cg" style={{ fontSize: 18, color: ['pending', 'waiting_claim', 'waiting_scheduled', 'deny', 'cancel', 'settled'].includes(data?.status) ? '#24b3a2' : '#909fbb' }} /></IconBox>
                            <Flex flexDirection="column" height="auto">
                                <Text color="#575e71" fontSize="14px">{t(statusList[1])}</Text>
                                <StartFlex width="auto" height="18px">
                                    {['pending', 'waiting_claim'].includes(data?.status) && (
                                        <Countdown
                                            daysInHours={true}
                                            date={countdownTime}
                                            renderer={time => {
                                                const { seconds } = time
                                                return (<Text color="#909fbb" fontSize="12px">{seconds}秒</Text>)
                                            }}
                                            onComplete={() => { setVisible(false) }}
                                        />
                                    )}
                                    {visible && ['pending', 'waiting_claim'].includes(data?.status) && (
                                        <Button                                     
                                            width="auto"
                                            height="auto"
                                            ml="5px"
                                            color="active"
                                            fontSize="12px"
                                            onClick={() => onCancelWithdrawal(data)}
                                        >{t('取消')}</Button>
                                    )}
                                    {['deny', 'settled', 'cancel'].includes(data?.status) && (
                                        <Text color="#909fbb" fontSize="12px">{expectedTime}</Text>
                                    )}
                                    
                                </StartFlex>
                            </Flex>  
                        </Item>
                        <Item>
                            <IconBox><Icon2 className="icon-cg" style={{ fontSize: 18, color: ['settled'].includes(data?.status) ? '#24b3a2' : '#909fbb'}}/></IconBox>
                            <Flex flexDirection="column" width="auto" height="auto">
                                <StartFlex width="auto" height="auto">
                                    <Text color="#575e71" fontSize="14px">{t(statusList[2])}</Text>
                                    {(data.remind_count === 0 || (data.remind_count > 0 && visibleFast)) && ['pending', 'waiting_claim'].includes(data?.status) && (
                                        <Button
                                            width="auto"
                                            height="auto"
                                            ml="5px"
                                            color="#24b3a2"
                                            fontSize="12px"
                                            onClick={() => onFastWithdrawal(data)}
                                        >{t('加速提款')}</Button>
                                        )}
                                        {(data.remind_count > 0 && !visibleFast) && ['pending', 'waiting_claim'].includes(data?.status) && (
                                            <>
                                              <Text color="#909fbb" fontSize="10px" ml="8px">{t('正在加速...')}</Text>
                                              <Countdown
                                                    daysInHours={true}
                                                    date={fastCountdownTime}
                                                    renderer={time => {
                                                        const { minutes, seconds } = time
                                                        return (<Text color="#909fbb" fontSize="12px" style={{display: 'none'}}>{minutes}:{seconds}秒</Text>)
                                                    }}
                                                    onComplete={() => {
                                                         if (fastCountdownTime) {
                                                            setVisibleFast(true)
                                                        }
                                                        removeLocalCache(data?.order_no)
                                                    }}
                                                />
                                            </>
                                            
                                        )}
                                </StartFlex>
                                <Text color={['settled'].includes(data.status) ? "#575e71": "#909fbb"} fontSize="12px">{['pending', 'waiting_claim'].includes(data?.status) ? t('预计') : ''} {expectedTime}</Text>
                            </Flex>
                            
                        </Item>
                    </Box>
                </StartFlex>
                {data?.description && data?.status === 'deny' &&  (
                    <Flex
                        flexDirection="column"
                        height="auto"
                        padding="10px 12px"
                        bg="#f6f9fe"
                    >
                        <Text color="#7e7e7e" fontSize="14px">{t('失败原因：')}</Text>
                        <Text color="#7e7e7e" fontSize="14px">{t(data?.description)}</Text>
                    </Flex>
                )}
                <BetweenFlex height="auto" padding="10px 0">
                    <Text color="#575e71" fontSize="14px">{t('提现账户')}</Text>
                    <StartFlex width="auto" height="auto">
                        {accountName && <BankIcon name={accountName} width="20px" height="20px" />}
                        <Text color="#575e71" fontSize="14px">{account}</Text>
                    </StartFlex>
                </BetweenFlex>
                <BetweenFlex height="auto" padding="10px 0">
                    <Text color="#575e71" fontSize="14px">{t(data?.currency === 3 ? '提现数量' : '提现金额')}</Text>
                    <Text color="#575e71" fontSize="14px">{amount} {CURRENCY_UNIT[data.currency]}</Text>
                </BetweenFlex>
                {data?.extra?.fee_amount > 0 && (
                    <BetweenFlex height="auto" padding="10px 0">
                        <Text color="#575e71" fontSize="14px">{t('手续费')}</Text>
                        <Text color="#575e71" fontSize="14px">{data.extra.fee_amount}{CURRENCY_UNIT[data.currency]} ({data.extra.fee_rate_percent}%)</Text>
                    </BetweenFlex>
                )}
                <BetweenFlex height="auto" padding="10px 0">
                    <Text color="#575e71" fontSize="14px">{t('到账数量')}</Text>
                    <Text color="#575e71" fontSize="14px">{data.amount} {CURRENCY_UNIT[data.currency]}</Text>
                </BetweenFlex>
                <BetweenFlex
                    height="auto"
                    padding="10px 0"
                    onClick={() => {
                        copyTextToClipboard(data.order_id)
                        Toast.success(t('复制成功'))
                    }}
                >
                    <Text color="#575e71" fontSize="14px">{t('订单编号')}</Text>
                    <Text color="#575e71" fontSize="14px">
                        {data.order_no}
                        <Icon2 className="icon-copy" style={{ color: '#5180f6', fontSize: 14, marginLeft: 10 }}/>
                    </Text>
                    
                </BetweenFlex> 
                <Service />
            </StartFlex>
        </StartFlex>
       
    )
}
