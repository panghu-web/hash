import React from 'react'
// import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { navigate } from '@reach/router'
import { Modal } from 'antd-mobile'
import CurrencyIcon from 'components/CurrencyIcon'
import { CenterFlex, BetweenFlex, Text } from 'components/El'
import styled from 'styled-components'

const cells = {
  1: '100%',
  2: '48%',
  3: '31%',
  4: '23%',
  5: '18%'
}

const ContentsLayout = styled(Modal)`
  .am-modal-content {
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
  }
`
const Layout = styled.div`
  width: 100%;
  max-height: 80vh;
`
const List = styled(BetweenFlex)`
  flex-wrap: wrap;
  height: auto;
  padding: 15px;
`

const Item = styled(BetweenFlex)`
  position: relative;
  width: ${props => cells[props.span]};
  height: 38px;
  padding: 0 10px;
  margin-bottom: 10px;
  border-radius: 8px;
  border-width: 1px;
  border-style: solid;
  border-color: ${props => props.bcolor};
  background-color: ${props => props.bgcolor};
  overflow: hidden;
  &.active {
    &:before {
      content: '';
      position: absolute;
      right: 0;
      bottom: 0;
      width: 0;
      height: 0;
      border-bottom: 20px solid #4080ff;
      border-left: 20px solid transparent;
    }
    &:after {
      content: '';
      position: absolute;
      right: 1px;
      bottom: 6px;
      width: 8px;
      height: 4px;
      border: 1px solid #fff;
      border-top: none;
      border-right: none;
      transform: rotate(-55deg);
      background-color: transparent;
      z-index: 2;
    }
  }
`

const Texts = styled(Text)`
  font-size: 14px;
  color: ${props => props.color};
  font-weight: ${props => props.weight};
  margin-left: 6px;
`

const AlipaySelectModal = ({
  visible,
  title = '取消',
  options = [],
  selected,
  onClose,
  onSelected
}) => {
  const { t } = useTranslation()
  //   const dispatch = useDispatch()
  return (
    <ContentsLayout
      popup
      visible={visible}
      onClose={onClose}
      animationType="slide-up"
    >
      <BetweenFlex
        height="40px"
        bg="#f6f9fe"
        px="15px"
        style={{ position: 'relative' }}
      >
        <Text color="#aab7cf" fontSize="12px" onClick={onClose}>
          {t(title)}
        </Text>
        <Text
          color="active"
          fontSize="12px"
          onClick={() => {
            navigate('/user/accountForm', { state: { accountName: 'alipay' } })
            onClose && onClose()
          }}
        >
          {t('管理支付宝账号')}
        </Text>
      </BetweenFlex>
      <Layout>
        <List>
          {options.map((s, i) => {
            const active = s.id === selected
            return (
              <Item
                key={i}
                span={1}
                className={active ? 'active' : ''}
                bgcolor={active ? '#e1f1ff' : '#f6f9fe'}
                bcolor={active ? '#4080ff' : '#e7ebf9'}
                onClick={() => {
                  onSelected({ ...s, items: options, confirmed: true })
                  onClose && onClose()
                }}
              >
                <CenterFlex height="22px">
                  <CurrencyIcon type={s.name} width="16px" />
                  <Texts color={active ? 'active' : '#575e71'}>
                    {t(s.alias)}
                  </Texts>
                </CenterFlex>
                <CenterFlex height="22px" borderLeft="1px solid #ccc">
                  <Texts color={active ? 'active' : '#575e71'}>
                    {t(s.account)}
                  </Texts>
                </CenterFlex>
              </Item>
            )
          })}
        </List>

        <CenterFlex height="auto" px="15px" pb="15px">
          <CenterFlex
            height="38px"
            bg="#e1f1ff"
            color="active"
            fontSize="14px"
            borderRadius="8px"
            onClick={() => {
              navigate('/user/accountForm', {
                state: { accountName: 'alipay' }
              })
              onClose && onClose()
            }}
          >
            +{t('添加支付宝账户')}
          </CenterFlex>
        </CenterFlex>
      </Layout>
    </ContentsLayout>
  )
}

export default AlipaySelectModal
