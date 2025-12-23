import React, { Fragment, useMemo } from 'react'
import { Flex, CenterFlex, Text, BetweenFlex, StartFlex } from 'components/El'
import Empty from 'components/Empty'
import IconFont from 'components/IconFont2'
import NoData from 'components/NoData'
import { useTranslation } from 'react-i18next'
import MessageModel from 'components/MessageModel'
import useBlockLottery from 'hooks/useBlockLottery'
import BlockLotteryTpl from '../components/BlockLotteryTpl'
import Tabs from 'components/Tabs'

const TabItem = ({ tab, active }) => {
  return (
    <CenterFlex
      width="60px"
      height="auto"
      borderRadius="8px"
      margin="0 4px"
      padding="4px 0"
      boxShadow="0 0 12px 0 #cfdff0"
      bg={active ? 'active' : '#fff'}
      flexDirection="column"
      style={{
        position: 'relative'
      }}
    >
      <IconFont
        className={tab.icon}
        color={active ? '#fff' : tab.iconColor}
        style={{
          fontSize: '20px'
        }}
      />
      <Text color={active ? '#fff' : '#575e71'}>{tab?.title}</Text>
    </CenterFlex>
  )
}

//全部彩票
const HotLottery = ({ blockLotteryState }) => {
  const { allGroupData } = blockLotteryState
  return (
    <Fragment>
      <BlockLotteryTpl groupData={allGroupData} />
    </Fragment>
  )
}

const FilterLottery = ({ blockLotteryState }) => {
  const { allGroupData, blockLotteryTab } = blockLotteryState
  const groupData = useMemo(
    () => allGroupData.filter(s => s.value === blockLotteryTab),
    [allGroupData, blockLotteryTab]
  )
  return (
    <Fragment>
      {groupData?.length ? (
        <BlockLotteryTpl groupData={groupData} />
      ) : (
        <Empty />
      )}
    </Fragment>
  )
}

const CommonlyUsedLotterySettingModalContent = ({
  blockLotteryState,
  hideClick
}) => {
  const {
    allGroupData,
    collectLotteryList,
    handleToggleCollect,
    resetCollectLottery
  } = blockLotteryState
  return (
    <Flex height="auto" flexDirection="column">
      <div
        style={{
          height: 'calc(100vh - 110px)',
          overflowY: 'auto',
          width: '100%',
          maxHeight: 'calc(100vh - 110px)',
          padding: '10px',
          boxSizing: 'border-box'
        }}
      >
        <BlockLotteryTpl
          groupData={allGroupData}
          span={3}
          isCollectEdit={true}
          handleToggleCollect={handleToggleCollect}
          collectLotteryList={collectLotteryList}
        />
      </div>
      <CenterFlex height="36px" margin="10px 0 ">
        <CenterFlex
          width="30%"
          bg="#e1f1ff"
          color="active"
          fontSize="12px"
          borderRadius="8px"
          style={{ cursor: 'pointer' }}
          onClick={resetCollectLottery}
        >
          重置
        </CenterFlex>
        <CenterFlex
          width="30%"
          bg="active"
          color="#fff"
          fontSize="12px"
          borderRadius="8px"
          ml="15px"
          style={{ cursor: 'pointer' }}
          onClick={hideClick}
        >
          确定（{collectLotteryList?.length}）
        </CenterFlex>
      </CenterFlex>
    </Flex>
  )
}
const CommonlyUsedLotterySettingModal = ({ blockLotteryState }) => {
  const { t } = useTranslation()
  const { visible, setVisible } = blockLotteryState
  return visible ? (
    <MessageModel
      mask={visible}
      model={visible}
      title={t(`请选择我的彩票（最多20个）`)}
      buttonShow={false}
      Contents={CommonlyUsedLotterySettingModalContent}
      blockLotteryState={blockLotteryState}
      hideMaskClick={() => {
        setVisible(false)
      }}
      hideClick={() => {
        setVisible(false)
      }}
      style={{
        width: '100%',
        background: '#fff',
        height: '100vh',
        zIndex: 999,
        borderRadius: 0,
        overflow: 'auto'
      }}
    />
  ) : null
}
//常用彩票
const CommonlyUsedLottery = ({ blockLotteryState }) => {
  const { commonlyUsedGroupData, setVisible } = blockLotteryState
  return (
    <Fragment>
      <BetweenFlex height="40px" borderBottom="1px solid #e7ebf9">
        <Text fontSize="14px" fontWeight="600" color="active">
          常用彩票
        </Text>
        <StartFlex
          width="auto"
          style={{
            cursor: 'pointer'
          }}
          onClick={() => {
            setVisible(true)
          }}
        >
          <IconFont
            className={'icon-yxsz'}
            style={{
              fontSize: '14px',
              color: '#5180f6'
            }}
          />
        </StartFlex>
      </BetweenFlex>
      {commonlyUsedGroupData?.length > 0 ? (
        <BlockLotteryTpl groupData={commonlyUsedGroupData} />
      ) : (
        <NoData
          extra={
            <CenterFlex
              width="70px"
              height="34px"
              bg="active"
              color="#fff"
              fontSize="14px"
              borderRadius="6px"
              mt="15px"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                setVisible(true)
              }}
            >
              去设置
            </CenterFlex>
          }
        />
      )}
      <CommonlyUsedLotterySettingModal blockLotteryState={blockLotteryState} />
    </Fragment>
  )
}

const MAP = {
  HotLottery,
  CommonlyUsedLottery
}

export default () => {
  const blockLotteryState = useBlockLottery()
  const {
    blockLotteryTab,
    setblockLotteryTab,
    allGroupData
  } = blockLotteryState
  const tabData = useMemo(
    () => [
      {
        label: '全部',
        value: 'HotLottery',
        iconColor: '#5180f6',
        icon: 'icon-quanbu',
        title: '全部',
        key: 'HotLottery'
      },
      {
        label: '常用',
        value: 'CommonlyUsedLottery',
        iconColor: '#26ebd8',
        icon: 'icon-changyong',
        title: '常用',
        key: 'CommonlyUsedLottery'
      },
      ...allGroupData?.map(s => ({
        ...s,
        title: s.label,
        key: s.value
      }))
    ],
    [allGroupData]
  )
  const Component = MAP[blockLotteryState?.blockLotteryTab] || FilterLottery
  return (
    <Fragment>
      <CenterFlex height="auto">
        <Tabs
          tabs={tabData}
          activeKey={blockLotteryTab}
          onChange={setblockLotteryTab}
          renderTab={p => <TabItem {...p} />}
        />
      </CenterFlex>
      <Flex
        height="auto"
        flexDirection="column"
        padding="0 10px"
        mt="10px"
        boxShadow="0 0 12px 0 #cfdff0"
        bg="#fff"
        borderRadius="8px"
      >
        <Component blockLotteryState={blockLotteryState} />
      </Flex>
    </Fragment>
  )
}
