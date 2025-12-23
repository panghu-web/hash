import React, { Fragment , useMemo} from 'react'
import { Flex, Text, StartFlex, CenterFlex, BetweenFlex } from 'components/El'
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
      height="40px"
      borderRadius={active?"8px":'0'}
      bg={active ? 'active' : '#f6f9fe'}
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
      <Text color={active ? '#fff' : '#575e71'} ml='5px'>{tab?.title}</Text>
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
          height: 'auto',
          maxHeight: '480px',
          overflowY: 'auto',
          width: '100%',
          padding: '10px'
        }}
      >
        <BlockLotteryTpl
          groupData={allGroupData}
          span={4}
          isCollectEdit={true}
          handleToggleCollect={handleToggleCollect}
          collectLotteryList={collectLotteryList}
        />
      </div>
      <CenterFlex height="40px">
        <CenterFlex
          width="152px"
          bg="#e1f1ff"
          color="active"
          fontSize="14px"
          borderRadius="8px"
          style={{ cursor: 'pointer' }}
          onClick={resetCollectLottery}
        >
          重置
        </CenterFlex>
        <CenterFlex
          width="152px"
          bg="active"
          color="#fff"
          fontSize="14px"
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
        maxWidth: '700px',
        background: '#fff'
      }}
    />
  ) : null
}
//常用彩票
const CommonlyUsedLottery = ({ blockLotteryState }) => {
  const { commonlyUsedGroupData, setVisible } = blockLotteryState
  return (
    <Fragment>
      <BetweenFlex height="40px">
        <Text fontSize="16px" fontWeight="600" color="#575e71">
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
          <Text color='active' fontSize='14px' ml='5px'>设置常用彩票</Text>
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
      <CenterFlex height="auto" mt="10px" borderRadius='8px' style={{overflow:'hidden'}}>
        <Tabs
          tabs={tabData}
          activeKey={blockLotteryTab}
          onChange={setblockLotteryTab}
          visibleCount={tabData.length}
          renderTab={p => <TabItem {...p} />}
        />
      </CenterFlex>
      <Flex
        height="auto"
        flexDirection="column"
        mt="10px"
        pb='10px'
      >
        <Component blockLotteryState={blockLotteryState} />
      </Flex>
    </Fragment>
  )
}