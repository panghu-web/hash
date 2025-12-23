import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSelector, useDispatch } from 'react-redux'
import { setVisible } from 'slices/ui'
import MessageModel from 'components/MessageModel'
import { CenterFlex, BetweenFlex, StartFlex, Flex, Text } from 'components/El'

const modalMap = {
  ColdHotSetModal: {
    title: '冷热',
    Desc: (
      <>
        <StartFlex height="auto">
          <Text lineHeight="20px" fontSize="14px" color="#575e71">
            冷热30、50、100期：此号码30、50、100期出现的次数。
          </Text>
        </StartFlex>
        <StartFlex height="auto">
          <Text lineHeight="20px" fontSize="14px" color="#575e71">
            红色球为最数值，绿色球为最小数值。
          </Text>
        </StartFlex>
      </>
    ),
    tabData: [
      {
        label: '冷热',
        type: 'ColdHot',
        Component: ({ coldHotOmissionState, hideClick }) => {
          const { t } = useTranslation()
          const { limitList, limitTab, setLimitTab } = coldHotOmissionState
          return (
            <Flex flexDirection="column" height="auto">
              <CenterFlex height="30px" mt="8px">
                {limitList.map((s, i) => {
                  const active = s === limitTab
                  return (
                    <CenterFlex
                      width="25%"
                      key={i}
                      margin="0 10px"
                      borderRadius="8px"
                      bg={active ? 'active' : '#c5cee0'}
                      color={'#fff'}
                      fontSize={active ? '14px' : '12px'}
                      onClick={() => setLimitTab(s)}
                    >
                      {s}
                      {t('期')}
                    </CenterFlex>
                  )
                })}
              </CenterFlex>
            </Flex>
          )
        }
      },
      {
        label: '关闭',
        type: 'CloseColdHot',
        Component: ({ hideClick }) => {
          return <Flex flexDirection="column" height="auto"></Flex>
        }
      }
    ]
  },
  OmissionSetModal: {
    title: '遗留',
    Desc: (
      <>
        <StartFlex height="auto">
          <Text lineHeight="20px" fontSize="14px" color="#575e71">
            当前遗漏：当前此号码连续没有出现次数。
          </Text>
        </StartFlex>
        <StartFlex height="auto">
          <Text lineHeight="20px" fontSize="14px" color="#575e71">
            最大遗漏：此号码100期内最大一次连续没有出现的次数。
          </Text>
        </StartFlex>
      </>
    ),
    tabData: [
      {
        label: '遗漏',
        type: 'Omission',
        Component: ({ coldHotOmissionState, hideClick }) => {
          const { t } = useTranslation()
          const {
            omissionTypeList,
            omissionType,
            setOmissionType
          } = coldHotOmissionState
          return (
            <Flex flexDirection="column" height="auto">
              <CenterFlex height="30px" mt="8px">
                {omissionTypeList.map((s, i) => {
                  const active = s.o_type === omissionType
                  return (
                    <CenterFlex
                      width="25%"
                      key={i}
                      margin="0 8px"
                      borderRadius="8px"
                      bg={active ? 'active' : '#c5cee0'}
                      color={'#fff'}
                      fontSize={active ? '14px' : '12px'}
                      onClick={() => setOmissionType(s.o_type)}
                    >
                      {t(s.label)}
                    </CenterFlex>
                  )
                })}
              </CenterFlex>
            </Flex>
          )
        }
      },
      {
        label: '关闭',
        type: 'CloseOmission',
        Component: ({ hideClick }) => {
          return <Flex flexDirection="column" height="auto"></Flex>
        }
      }
    ]
  }
}

const Contents = ({ publicState, hideClick, tabData, type, Desc = null }) => {
  const { t } = useTranslation()
  const { coldHotOmissionState } = publicState
  const {
    coldHotOption,
    omissionOption,
    handleSaveColdHotOption,
    handleSaveOmissionOption
  } = coldHotOmissionState
  const optionMap = {
    ColdHotSetModal: coldHotOption,
    OmissionSetModal: omissionOption
  }
  const option = optionMap[type]
  const saveMap = {
    ColdHotSetModal: handleSaveColdHotOption,
    OmissionSetModal: handleSaveOmissionOption
  }
  const handleSaveOption = saveMap[type]

  const [tab, setTab] = useState(option.type)
  const tabItem = tabData.find(s => s.type === tab)
  const Com = tabItem.Component || null
  return (
    <StartFlex flexDirection="column" padding="15px">
      {/* {Desc} */}
      <BetweenFlex height="30px" mt="10px">
        {tabData.map((s, i) => {
          const active = s.type === tab
          return (
            <CenterFlex
              width="48%"
              key={i}
              borderRadius="8px"
              bg={active ? 'active' : '#c5cee0'}
              color={'#fff'}
              fontSize={active ? '14px' : '12px'}
              onClick={() => setTab(s.type)}
            >
              {t(s.label)}
            </CenterFlex>
          )
        })}
      </BetweenFlex>
      <Com coldHotOmissionState={coldHotOmissionState} hideClick={hideClick} />
      <BetweenFlex mt="8px" height="30px">
        <CenterFlex
          width="48%"
          borderRadius="8px"
          bg={'active'}
          color={'#fff'}
          fontSize={'14px'}
          onClick={() => {
            handleSaveOption(tab)
            hideClick()
          }}
        >
          {t('保存')}
        </CenterFlex>
        <CenterFlex
          width="48%"
          borderRadius="8px"
          bg={'#e1f1ff'}
          color={'active'}
          fontSize={'14px'}
          onClick={hideClick}
        >
          {t('取消')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

export default ({ publicState }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type } = useSelector(state => state.ui)
  const show = visible && Object.keys(modalMap).includes(type)
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t(modalMap[type]?.title)}
      buttonShow={false}
      publicState={publicState}
      Contents={Contents}
      Desc={modalMap[type]?.Desc || null}
      tabData={modalMap[type]?.tabData || []}
      type={type}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        height: 'auto',
        width: '86%',
        maxWidth: '500px',
        background: '#fff'
      }}
    />
  ) : null
}
