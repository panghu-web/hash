import React, { Fragment } from 'react'
import { Flex, Text, StartFlex } from 'components/El'
import IconFont from 'components/IconFont2'
import LotteryGameTpl from './LotteryGameTpl'

export default ({
  groupData = [],
  span = 6,
  isCollectEdit = false,
  collectLotteryList = [],
  handleToggleCollect,
  itemHeight = '40px',
  handleClick = () => {}
}) => {
  return (
    <Fragment>
      {groupData.map((group, index) => {
        return (
          <Flex
            key={index}
            alignItems="flex-start"
            flexDirection="column"
            padding="5px 0"
            height="auto"
          >
            <StartFlex
              width="auto"
              height="auto"
            >
              <IconFont
                className={group?.icon}
                style={{
                  fontSize: '22px',
                  color: group?.iconColor
                }}
              />
              <Text color="#575e71" fontSize="16px" fontWeight="600" ml='5px'>
                {group?.label}
              </Text>
            </StartFlex>
            <Flex height="auto" mt='2px'>
              <LotteryGameTpl
                data={group?.list}
                span={span}
                isCollectEdit={isCollectEdit}
                collectLotteryList={collectLotteryList}
                itemHeight={itemHeight}
                handleToggleCollect={handleToggleCollect}
                handleClick={handleClick}
              />
            </Flex>
          </Flex>
        )
      })}
    </Fragment>
  )
}
