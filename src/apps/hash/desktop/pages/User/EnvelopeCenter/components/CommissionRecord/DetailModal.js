import React, { useState, useEffect, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { navigate } from '@reach/router'
import { Modal, List, Button, Icon } from 'antd-mobile'
import { Flex, CenterFlex, BetweenFlex, Text } from 'components/El'
import styled from 'styled-components'
import { CURRENCY_UNIT } from 'enum'
import Skeleton from 'components/Custom/Skeleton'
import CurrencyIcon from 'components/CurrencyIcon'
import { fetchEnvelopeLogDetail } from 'slices/envelope'
import { formatDateTime, numberFiexd } from 'utils'
import {
  STATUSENUMS,
  SOURCEENUMS,
  METHODENUMS,
  MODEENUMS
} from '../EnvelopeForm/EnumData'

const ContentsLayout = styled(Modal)`
  max-width: 500px;
  left: 50% !important;
  top: 50% !important;
  transform: translate(-50%, -50%) !important;
  .am-modal-content {
    border-radius: 10px;
  }
`
const Layout = styled.div`
  width: 100%;
  max-height: 80vh;
  overflow-x: hidden;
  overflow-y: auto;
  .am-list-header {
    border: 0;
    padding: 10px 15px;
    background-color: #f6f9fe;
  }
  .am-list-item {
    height: 40px;
    padding-right: 15px;
    background: none !important;
    :active {
      background: none !important;
    }
    :hover {
      background: none !important;
    }
    img {
      width: 12px;
      height: 12px;
    }
  }
  .am-list-line {
    padding-right: 0 !important;
  }
  .am-list-content {
    color: #909fbb !important;
    font-size: 12px !important;
  }
  .am-list-extra {
    /* color: #575e71 !important; */
    font-size: 12px !important;
  }
  .am-list-arrow,
  .am-list-arrow-horizontal {
    color: red !important;
  }
`

const DetailModal = ({
  visible,
  title = '详情',
  rowNo,
  redDetailData,
  onSimple,
  onClose
}) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState(redDetailData || {})

  const getDetail = async () => {
    if (redDetailData) {
      // 如果传入的详情数据已经有，就不再请求详情接口
      setLoading(false)
      return
    }
    try {
      const res = await dispatch(fetchEnvelopeLogDetail(rowNo))
      if (res.code === '0') {
        setData({ ...res.data.detail, cascade: res.data.cascade })
      }
      setLoading(false)
    } catch (error) {
      setLoading(false)
    }
  }

  useEffect(() => {
    getDetail()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const baseColumns = useMemo(() => {
    const columns = []
    if (data?.log_type === 0) {
      columns.push({
        label: '用户ID',
        value: (
          <Text fontSize="12px" color="#4080ff">
            {data?.user_id}
          </Text>
        )
      })
    } else {
      columns.push({
        label: '发送人ID',
        value: (
          <Text fontSize="12px" color="#4080ff">
            {data?.extra?.red_packet_user_id || ''}
          </Text>
        )
      })
    }
    columns.push({
      label: '红包金额',
      value: (
        <CenterFlex style={{ justifyContent: 'flex-end' }}>
          <Text fontSize="13px" color="#ff3636">
            {data?.amount}&nbsp;
          </Text>
          <CurrencyIcon type={data?.currency} width="12px" />
          <Text fontSize="11px" color="#909fbb">
            {CURRENCY_UNIT[data?.currency]}
          </Text>
        </CenterFlex>
      )
    })
    columns.push({
      label: '红包状态',
      value: STATUSENUMS[data?.status]
    })
    if (data?.bind_succeeded) {
      columns.push({
        label: '绑定状态',
        value: (
          <BetweenFlex>
            <Text fontSize="12px" color="#909fbb">
              绑定成功
            </Text>
            <CenterFlex
              width="34px"
              height="22px"
              border="0.5px solid #4080ff"
              borderRadius="3px"
              fontSize="12px"
              color="#4080ff"
              onClick={() => navigate('/user/promote?tabIndex=0')}
            >
              查看
            </CenterFlex>
          </BetweenFlex>
        )
      })
    }
    // columns.push({
    //   label: '注册方式',
    //   value: SOURCEENUMS[1]
    // })
    columns.push({
      label: '领取方式',
      value: METHODENUMS[data?.recv_method]
    })

    columns.push({
      label: '领取时间',
      value: data?.recv_time ? (
        formatDateTime(data?.created)
      ) : (
        <Text fontSize="12px" color="#ff3636">
          {[3, 4].includes(data?.status) ? t('超时未领取') : t('未领取')}
        </Text>
      ),
      color: '#4080ff'
    })

    columns.push({
      label: '领取来源',
      value: SOURCEENUMS[data?.recv_source] || '超时未领取'
    })
    return columns
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data])

  const amountMemo = useMemo(() => {
    if (data?.mode === 0) {
      // 拼手气红包
      return data?.amount || 0
    } else {
      // 固定金额红包
      return data?.amount * data?.nums || 0
    }
  }, [data.amount, data.mode, data.nums])

  return (
    <ContentsLayout
      popup
      visible={visible}
      onClose={onClose}
      animationType="slide-up"
    >
      <CenterFlex
        onClick={onClose}
        flexDirection="column"
        height="40px"
        bg="#f6f9fe"
        style={{ position: 'relative' }}
      >
        <Text color="#575e71" fontSize="12px">
          {t(title)}
        </Text>
        <Icon
          type={'cross'}
          color="#324558"
          style={{ position: 'absolute', right: 15, top: 10 }}
        />
      </CenterFlex>
      {loading ? (
        <Skeleton />
      ) : (
        <Layout>
          <Flex
            flexDirection="column"
            style={{ padding: '0 15px', margin: '10px 0' }}
          >
            <BetweenFlex
              bg="#f6f9fe"
              height="auto"
              style={{ padding: '10px 0', borderRadius: 8 }}
            >
              <CenterFlex flexDirection="column">
                <CenterFlex>
                  <Text color="#575e71" fontSize="12px">
                    {t('红包总额')}&nbsp;
                  </Text>
                  <CurrencyIcon type={data?.currency} width="12px" />
                </CenterFlex>
                <Text color="#4080ff" fontSize="14px">
                  {amountMemo}
                </Text>
              </CenterFlex>
              <CenterFlex flexDirection="column">
                <Text color="#575e71" fontSize="12px">
                  {t('红包个数')}
                </Text>
                <Text color="#4080ff" fontSize="14px">
                  {data?.nums || 0}
                </Text>
              </CenterFlex>
              <CenterFlex flexDirection="column">
                <CenterFlex>
                  <Text color="#575e71" fontSize="12px">
                    {t('未领取')}&nbsp;
                  </Text>
                  <CurrencyIcon type={data?.currency} width="12px" />
                </CenterFlex>
                <Text color="#4080ff" fontSize="14px">
                  {numberFiexd(data?.back_amount) || 0}
                </Text>
              </CenterFlex>
              <CenterFlex flexDirection="column">
                <Text color="#575e71" fontSize="12px">
                  {t('未领取个数')}
                </Text>
                <Text color="#4080ff" fontSize="14px">
                  {data?.nums - data?.recv_nums || 0}
                </Text>
              </CenterFlex>
              <CenterFlex flexDirection="column">
                <Text color="#575e71" fontSize="12px">
                  {t('红包类型')}
                </Text>
                <Text color="#4080ff" fontSize="14px">
                  {t(MODEENUMS[data?.mode])}
                </Text>
              </CenterFlex>
            </BetweenFlex>
          </Flex>

          <List className="popup-list">
            {baseColumns.map((item, index) => (
              <List.Item
                key={index.toString()}
                extra={item.value}
                style={{ fontSize: 12 }}
              >
                {item.label}
              </List.Item>
            ))}
            {data?.log_type === 1 && (
              <List.Item style={{ margin: '10px 0' }}>
                <CenterFlex
                  height="38px"
                  bg="#4080ff"
                  color="#fff"
                  fontSize="14px"
                  borderRadius="8px"
                  onClick={() => navigate('/')}
                >
                  去游戏
                </CenterFlex>
              </List.Item>
            )}
          </List>

          <Flex
            flexDirection="column"
            style={{ padding: '0 15px', margin: '10px 0' }}
          >
            <BetweenFlex
              bg="#f6f9fe"
              height="auto"
              style={{ padding: '10px 0', marginBottom: 10, borderRadius: 8 }}
            >
              <CenterFlex flexDirection="column">
                <CenterFlex>
                  <Text color="#575e71" fontSize="12px">
                    {t('已领取金额')}&nbsp;
                  </Text>
                  <CurrencyIcon type={data?.currency} width="12px" />
                </CenterFlex>
                <Text color="#4080ff" fontSize="14px">
                  {data?.recv_amount}
                </Text>
              </CenterFlex>
              <CenterFlex flexDirection="column">
                <Text color="#575e71" fontSize="12px">
                  {t('已领取个数')}
                </Text>
                <Text color="#4080ff" fontSize="14px">
                  {data?.recv_nums || 0}
                </Text>
              </CenterFlex>
            </BetweenFlex>
            {data?.cascade && data?.cascade.length > 0 && (
              <BetweenFlex
                height="40px"
                bg={'#d6e4ff'}
                style={{
                  borderTopLeftRadius: 8,
                  borderTopRightRadius: 8
                }}
              >
                <CenterFlex>
                  <Text color="#575e71">{t('玩家')}</Text>
                </CenterFlex>
                <CenterFlex>
                  <Text color="#575e71">{t('领取金额')}</Text>
                </CenterFlex>
                <CenterFlex>
                  <Text color="#575e71">{t('详情')}</Text>
                </CenterFlex>
              </BetweenFlex>
            )}

            {data?.cascade &&
              data?.cascade.map(item => (
                <BetweenFlex height="40px" key={item.id.toString()}>
                  <CenterFlex>
                    <Text color="#575e71">{item.user_id}</Text>
                  </CenterFlex>
                  <CenterFlex>
                    <Text color="#575e71">{item.amount}</Text>
                  </CenterFlex>
                  <CenterFlex>
                    <Button
                      onClick={() => onSimple(item)}
                      style={{
                        width: 48,
                        height: 24,
                        lineHeight: '24px',
                        color: '#4080ff',
                        fontSize: 12,
                        border: '1px solid #4080ff'
                      }}
                    >
                      {t('查看')}
                    </Button>
                  </CenterFlex>
                </BetweenFlex>
              ))}
          </Flex>

          <CenterFlex height="auto" px="15px" pb="15px">
            <CenterFlex
              height="38px"
              bg="#4080ff"
              color="#fff"
              fontSize="14px"
              borderRadius="8px"
              onClick={() => navigate('/')}
            >
              去游戏
            </CenterFlex>
          </CenterFlex>
        </Layout>
      )}
    </ContentsLayout>
  )
}

export default DetailModal
