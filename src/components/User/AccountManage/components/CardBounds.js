import React, { useMemo, useState, useEffect } from 'react'
import styled from 'styled-components'
// import { navigate, useLocation } from '@reach/router'
import { useTranslation } from 'react-i18next'
import CurrencyIcon from 'components/CurrencyIcon'
import { Flex, CenterFlex, BetweenFlex, Text } from 'components/El'
import Icon from 'components/IconFont2'
import { useSelector, useDispatch } from 'react-redux'
import { resetCardDetails } from 'slices/user'
import CardBoundsMask from 'components/CardBoundsMask'

const ListItem = styled(BetweenFlex)`
  flex-direction: column;
  height: auto;
  margin-bottom: 15px;
  border-radius: 12px;
  background-image: ${({ bgc }) => bgc};
  position: relative;
  overflow: hidden;
  min-height: 120px;
  position: relative;
`

const CardHeader = styled(BetweenFlex)`
  width: 100%;
  padding: 20px 20px 0 20px;
  align-items: flex-start;
`

const CardContent = styled(Flex)`
  flex-direction: column;
  padding: 0 20px;
  flex: 1;
`

const ActionButtons = styled(Flex)`
  gap: 8px;
  position: absolute;
  right: 8px;
  top: 8px;
  width: auto;
  height: auto;
`

const ActionButton = styled(CenterFlex)`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`

const CurrencyTitle = styled(Flex)`
  align-items: center;
  gap: 8px;
`

const CurrencyIconWrapper = styled(CenterFlex)`
  width: 32px;
  height: 32px;
  padding: 6px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.9);
`

const AddressContainer = styled(Flex)`
  align-items: center;
  gap: 8px;
  margin-top: 15px;
  cursor: pointer;
  padding: 8px 0;
`

const Ellipsis = styled(Text)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`

const EyeIcon = styled(CenterFlex)`
  width: 24px;
  height: 24px;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`

// TRC20 组件
const TRC20ItemContent = ({
  item,
  onEditForm,
  onDelete,
  onWatch,
  onCopy,
  triggerUpdate
}) => {
  const { t } = useTranslation()
  const { address_detail } = useSelector(state => state.user)
  const [isShowDetail, setIsShowDetail] = useState(false)

  const bgc = 'linear-gradient(135deg, rgba(21, 221, 194, 1) 100%, #4ecdc4 0%)'

  return (
    <ListItem bgc={bgc}>
      <CardBoundsMask />
      <CardHeader>
        <CurrencyTitle>
          <CurrencyIconWrapper>
            <CurrencyIcon type="TRC20" width="20px" height="20px" />
          </CurrencyIconWrapper>
          <Text color="#fff" fontSize="18px" fontWeight="600">
            {t(item.alias || 'TRC20')}
          </Text>
        </CurrencyTitle>

        <ActionButtons>
          <ActionButton onClick={() => onCopy(item)}>
            <Icon
              className={'icon-copy'}
              color="#fff"
              style={{ fontSize: 14 }}
            />
          </ActionButton>
          <ActionButton onClick={() => onEditForm(item)}>
            <Icon
              className={'icon-yxsz'}
              color="#fff"
              style={{ fontSize: 14 }}
            />
          </ActionButton>
          <ActionButton onClick={() => onDelete(item)}>
            <Icon
              className={'icon-close'}
              color="#fff"
              style={{ fontSize: 14 }}
            />
          </ActionButton>
        </ActionButtons>
      </CardHeader>

      <CardContent>
        <AddressContainer>
          <Ellipsis
            color="rgba(255, 255, 255, 0.9)"
            fontSize="14px"
            fontWeight="400"
          >
            {isShowDetail ? address_detail : item?.account || ''}
          </Ellipsis>
          <EyeIcon
            onClick={() => {
              if (isShowDetail || address_detail) {
                setIsShowDetail(!isShowDetail)
              } else {
                onWatch(item, setIsShowDetail, triggerUpdate)
              }
            }}
          >
            <Icon
              className={isShowDetail ? 'icon-xs' : 'icon-yc'}
              color="#fff"
              style={{ fontSize: 12 }}
            />
          </EyeIcon>
        </AddressContainer>
      </CardContent>
    </ListItem>
  )
}

// Card 组件
const CardItemContent = ({
  item,
  onEditForm,
  onDelete,
  onWatch,
  onCopy,
  triggerUpdate
}) => {
  const { t } = useTranslation()
  const [isShowDetail, setIsShowDetail] = useState(false)
  const { card_details = {} } = useSelector(state => state.user)

  // 背景色策略配置
  const backgroundStrategies = {
    alipay: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    bopay: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    kkpay: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    gopay: 'linear-gradient(135deg, #ff6b6b 0%, rgba(206, 28, 13, 1) 100%)',
    topay: 'linear-gradient(135deg, #ff6b6b 0%, rgba(206, 28, 13, 1) 100%)',
    okpay: 'linear-gradient(135deg, #ff6b6b 0%, rgba(206, 28, 13, 1) 100%)',
    bank: 'linear-gradient(135deg, #ff6b6b 0%, rgba(206, 28, 13, 1) 100%)',
    default: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  }

  const bgc = useMemo(() => {
    return backgroundStrategies[item.name] || backgroundStrategies.default
  }, [backgroundStrategies, item.name])

  return (
    <ListItem bgc={bgc}>
      <CardBoundsMask />
      <CardHeader>
        <CurrencyTitle>
          <CurrencyIconWrapper>
            <CurrencyIcon type={item.name} width="20px" height="20px" />
          </CurrencyIconWrapper>
          <Text color="#fff" fontSize="18px" fontWeight="600">
            {t(item.alias || item.name)}
          </Text>
        </CurrencyTitle>

        <ActionButtons>
          <ActionButton onClick={() => onCopy(item)}>
            <Icon
              className={'icon-copy'}
              color="#fff"
              style={{ fontSize: 14 }}
            />
          </ActionButton>
          {!['kkpay', 'bopay'].includes(item.name) && (
            <>
              <ActionButton onClick={() => onEditForm(item)}>
                <Icon
                  className={'icon-yxsz'}
                  color="#fff"
                  style={{ fontSize: 14 }}
                />
              </ActionButton>
              <ActionButton onClick={() => onDelete(item)}>
                <Icon
                  className={'icon-close'}
                  color="#fff"
                  style={{ fontSize: 14 }}
                />
              </ActionButton>
            </>
          )}
        </ActionButtons>
      </CardHeader>

      <CardContent>
        <AddressContainer>
          <Ellipsis
            color="rgba(255, 255, 255, 0.9)"
            fontSize="14px"
            fontWeight="400"
          >
            {isShowDetail ? card_details[item.id] : item?.account || ''}
          </Ellipsis>
          <EyeIcon
            onClick={() => {
              if (isShowDetail || card_details[item.id]) {
                setIsShowDetail(!isShowDetail)
              } else {
                onWatch(item, setIsShowDetail)
              }
            }}
          >
            <Icon
              className={isShowDetail ? 'icon-xs' : 'icon-yc'}
              color="#fff"
              style={{ fontSize: 12 }}
            />
          </EyeIcon>
        </AddressContainer>
      </CardContent>
    </ListItem>
  )
}

const ListItemContent = ({
  item,
  onEditForm,
  onDelete,
  onWatch,
  onCopy,
  triggerUpdate
}) => {
  // 根据类型选择对应的组件
  if (item.name === 'TRC20') {
    return (
      <TRC20ItemContent
        item={item}
        onEditForm={onEditForm}
        onDelete={onDelete}
        onWatch={onWatch}
        onCopy={onCopy}
        triggerUpdate={triggerUpdate}
      />
    )
  }

  return (
    <CardItemContent
      item={item}
      onEditForm={onEditForm}
      onDelete={onDelete}
      onWatch={onWatch}
      onCopy={onCopy}
      triggerUpdate={triggerUpdate}
    />
  )
}

const CardBounds = ({
  item,
  onAddForm,
  onEditForm,
  onDelete,
  onWatch,
  onCopy,
  triggerUpdate
}) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const items = item?.items || []

  // Reset card details when component mounts
  useEffect(() => {
    dispatch(resetCardDetails())
  }, [dispatch])

  return (
    <Flex
      flexDirection="column"
      height="auto"
      mt="5px"
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        maxWidth: '360px'
      }}
    >
      <Flex height="auto" color="#575e71" fontSize="12px" pb="12px">
        {t('我的')}
        {t(item?.alias)}
        &nbsp;{items.length}/
        {!['TRC20', 'kkpay', 'bopay'].includes(item.name) ? 5 : 1}
      </Flex>

      {items.map((itemDeal, index) => (
        <ListItemContent
          item={{
            ...itemDeal,
            name: item.name,
            type: item.name
          }}
          onEditForm={onEditForm}
          onDelete={onDelete}
          onWatch={onWatch}
          onCopy={onCopy}
          triggerUpdate={triggerUpdate}
          key={index.toString()}
        />
      ))}

      {!['TRC20', 'kkpay', 'bopay'].includes(item.name) && items?.length < 5 && (
        <CenterFlex
          height="40px"
          bg="active"
          style={{
            cursor: 'pointer'
          }}
          color="#fff"
          fontSize="14px"
          borderRadius="8px"
          onClick={() => onAddForm && onAddForm()}
        >
          {t('+添加')}
          {
            {
              alipay: t('支付宝'),
              kkpay: t('kkpay'),
              bopay: t('bopay'),
              gopay: t('gopay'),
              topay: t('topay'),
              okpay: t('okpay'),
              bank: t('银行')
            }[item.name]
          }
        </CenterFlex>
      )}
    </Flex>
  )
}

export default CardBounds
