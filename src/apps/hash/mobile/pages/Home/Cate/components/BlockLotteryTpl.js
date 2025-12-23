import React, { Fragment } from 'react'
import { Flex, Text, StartFlex } from 'components/El'
import IconFont from 'components/IconFont2'
import LotteryGameTpl from './LotteryGameTpl'

export default ({
  groupData = [],
  span = 3,
  isCollectEdit = false,
  collectLotteryList = [],
  handleToggleCollect,
  itemHeight = '36px'
}) => {
  return (
    <Fragment>
      {groupData.map((group, index) => {
        return (
          <Flex
            key={index}
            flexDirection="column"
            padding="5px 0"
            height="auto"
          >
            <StartFlex width="auto" height="auto">
              <IconFont
                className={group?.icon}
                style={{
                  fontSize: '22px',
                  color: group?.iconColor
                }}
              />
              <Text color="#575e71" fontSize="12px" fontWeight="bold" ml="4px">
                {group?.label}
              </Text>
            </StartFlex>
            <Flex height="auto" mt="5px">
              <LotteryGameTpl
                data={group?.list}
                span={span}
                isCollectEdit={isCollectEdit}
                collectLotteryList={collectLotteryList}
                itemHeight={itemHeight}
                handleToggleCollect={handleToggleCollect}
              />
            </Flex>
          </Flex>
        )
      })}
    </Fragment>
  )
}
