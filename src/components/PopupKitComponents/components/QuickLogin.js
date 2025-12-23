import React from 'react'
import useService from 'hooks/useService'
import { ColumnFlex, CenterFlex, Text } from 'components/El'
import Icon from 'components/IconFont2'
import { useSelector } from 'react-redux'

const QuickLogin = ({ t }) => {
  const { handleOpenServiceModel } = useService()
  const { bot_username } = useSelector(state => state.hash)

  return (
    <ColumnFlex
      style={{
        gap: '10px'
      }}
    >
      <CenterFlex
        fontSize="12px"
        color={'#c5cee0'}
        style={{
          gap: '5px'
        }}
      >
        <CenterFlex width="20%" height="2px" bg="#c5cee0" />
        {t('快捷登录')}
        <CenterFlex width="20%" height="2px" bg="#c5cee0" />
      </CenterFlex>
      <CenterFlex
        width="auto"
        height="auto"
        padding="4px 6px"
        style={{
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: '#4080FF',
          borderRadius: '8px'
        }}
        onClick={() =>
          window._open(`tg://resolve?domain=${bot_username}`, '_blank')
        }
      >
        <Icon
          className="icon-telegram"
          fontSize="20px"
          color="active"
          style={{
            cursor: 'pointer'
          }}
        />
      </CenterFlex>
      <CenterFlex>
        <Text color="#909fbb" fontSize="14px">
          如需帮助,请
        </Text>
        <Text
          color="active"
          fontSize="14px"
          style={{
            cursor: 'pointer'
          }}
          onClick={() => handleOpenServiceModel()}
        >
          联系客服
        </Text>
      </CenterFlex>
    </ColumnFlex>
  )
}

export default QuickLogin
