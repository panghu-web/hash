import React from 'react'
import styled from 'styled-components'
import { CenterFlex, Text } from 'components/El'
import IconFont from 'components/IconFont2'
import { CHAIN_ICON_MAP, CHAIN_COLOR_MAP } from 'enum'
import useEnterGame from 'hooks/useEnterGame'

const Layout = styled.div`
  width: 100%;
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(${p => p.span}, 1fr);
  grid-auto-rows: max-content;
  gap: 15px;
`

const ItemView = styled(CenterFlex)`
  position: relative;
  cursor: pointer;
  transition: all 0.3s;
  :hover {
    transform: scale(1.05);
  }
  ${p =>
    p.isCollect &&
    `
      overflow: hidden;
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
      `}
`
export const LotteryGameItem = ({
  item,
  itemHeight = '40px',
  isCollectEdit = false,
  collectLotteryList = [],
  handleToggleCollect = () => {},
  handleClick = () => {}
}) => {
  const name = item?.alias || item?.name || item?.game_name
  const { enterGame } = useEnterGame()
  const isCollect = collectLotteryList.includes(item.game_name) && isCollectEdit
  return (
    <ItemView
      height={itemHeight}
      borderRadius="8px"
      border={isCollect ? '1px solid #4080ff' : '1px solid #e7ebf9'}
      bg={isCollect ? '#e1f1ff' : '#f6f9fe'}
      isCollect={isCollect}
      onClick={() => {
        if (isCollectEdit) {
          handleToggleCollect(item)
        } else {
          enterGame(item)
          handleClick && handleClick()
        }
      }}
    >
      {Boolean(item?.chain) && (
        <IconFont
          className={CHAIN_ICON_MAP[item?.chainIcon || item?.chain]}
          style={{
            fontSize: '22px',
            color: CHAIN_COLOR_MAP[item?.chainIcon || item?.chain],
            marginRight: '6px'
          }}
        />
      )}
      <Text color={'#575e71'} fontSize="14px">
        {name}
      </Text>
    </ItemView>
  )
}

export default ({
  span = 6,
  itemHeight = '40px',
  isCollectEdit = false,
  data = [],
  collectLotteryList = [],
  handleToggleCollect = () => {},
  handleClick = () => {}
}) => {
  return (
    <Layout span={span}>
      {data?.map((item, index) => (
        <LotteryGameItem
          item={item}
          key={index}
          itemHeight={itemHeight}
          isCollectEdit={isCollectEdit}
          collectLotteryList={collectLotteryList}
          handleToggleCollect={handleToggleCollect}
          handleClick={handleClick}
        />
      ))}
    </Layout>
  )
}
