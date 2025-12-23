import React from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import MessageModel from 'components/MessageModel'
import { setVisible } from 'slices/ui'
import { CenterFlex, Flex, Text } from 'components/El'

const Contents = ({ hideClick, introduceOptions }) => {
  const { t } = useTranslation()
  return (
    <Flex
      flexDirection="column"
      padding="10px"
      maxHeight="82vh"
      style={{ overflowY: 'auto', gap: '10px' }}
    >
      {introduceOptions.map((item, index) => {
        return (
          <Flex height="auto" key={index} style={{ gap: '10px' }}>
            {item.title && (
              <CenterFlex
                width="auto"
                minWidth="60px"
                height="22px"
                borderRadius="4px"
                bg="#e1f1ff"
                color="active"
                fontSize="12px"
              >
                {t(item.title)}
              </CenterFlex>
            )}
            <Flex flexDirection="column" flex="1" height="auto">
              {item.describes.map((s, i) => {
                return (
                  <Text
                    key={i}
                    fontSize="12px"
                    color="#575e71"
                    lineHeight="20px"
                  >
                    {t(s.desc)}
                  </Text>
                )
              })}
            </Flex>
          </Flex>
        )
      })}
    </Flex>
  )
}

export default ({ introduceOptions }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const show = visible && type === 'GameIntroduceModal'
  return (
    <MessageModel
      mask={show}
      model={show}
      Contents={Contents}
      title={t('玩法介绍')}
      buttonShow={false}
      extra={extra}
      introduceOptions={introduceOptions}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        width: '86%',
        height: 'auto',
        background: '#fff'
      }}
    />
  )
}
