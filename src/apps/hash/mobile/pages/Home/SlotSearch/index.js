import React from 'react'
import styled from 'styled-components'
import {
  CenterFlex,
  Img,
  Text,
  StartFlex,
  BetweenFlex,
  Grid,
  Flex
} from 'components/El'
import IconFont from 'components/IconFont2'
import { fetchThirdGames } from 'slices/games'
import useFetchList from 'hooks/useFetchList'
import NoData from 'components/NoData'
import useSlotState from 'hooks/useSlotState'
import { navigate } from '@reach/router'
import GameItem from 'components/GameItem'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 50px 0 10px;
  overflow: auto;
  background-color: #fff;
`
const Input = styled.input`
  height: 28px;
  flex: 1;
  line-height: 28px;
  font-size: 12px;
  padding: 0 30px;
  border: 1px solid #e7ebf9;
  background-color: #f6f9fe;
  box-sizing: border-box;
  border-radius: 8px;
  color: rgba(0, 0, 0, 0.65);
  ::placeholder {
    color: #aab7cf;
    font-size: 10px;
  }
  :focus {
    border: 1px solid #5180f6;
  }
`

const Search = ({ slotState }) => {
  const { list: hotRecommendList } = useFetchList({
    action: fetchThirdGames,
    cacheMapKey: 'Slot',
    initialFilters: {
      page: 1,
      limit: 299,
      is_hall: false,
      h5_enable: true,
      type: 'slot',
      platform: 'PG',
      recommend: true
    }
  })

  const {
    searchData,
    searchText,
    searchLoading,
    searchRecord,
    handleSearch,
    clearSearchRecord
  } = slotState

  return (
    <Flex height="auto" flexDirection="column" padding="0 10px">
      {searchRecord?.length > 0 && (
        <>
          <BetweenFlex height="40px">
            <StartFlex
              height="14px"
              pl="4px"
              fontSize="14px"
              color="#575E71"
              fontWeight="bold"
              borderLeft="3px solid #4080ff"
              width="auto"
            >
              历史搜索
            </StartFlex>
            <StartFlex width="auto" onClick={clearSearchRecord}>
              <IconFont
                className={'icon-a-1'}
                style={{
                  fontSize: '14px',
                  color: '#aab7cf'
                }}
              />
              <Text fontSize="12px" color="#aab7cf" ml="4px">
                清空
              </Text>
            </StartFlex>
          </BetweenFlex>
          <StartFlex height="auto" flexWrap="wrap">
            {searchRecord?.map((s, i) => {
              return (
                <CenterFlex
                  key={i}
                  width="auto"
                  height="36px"
                  borderRadius="6px"
                  border="1px solid  #e7ebf9"
                  bg="#f6f9fe"
                  color="#575E71"
                  fontSize="12px"
                  padding="0 10px"
                  style={{ cursor: 'pointer' }}
                  mr="10px"
                  onClick={() => {
                    handleSearch(s)
                  }}
                >
                  {s}
                </CenterFlex>
              )
            })}
          </StartFlex>
        </>
      )}
      {searchData?.length > 0 && (
        <>
          <BetweenFlex height="40px">
            <Text fontSize="12px" color="#575E71">
              共搜索到
              <Text fontSize="12px" color="active" fontWeight="bold">
                &nbsp;{searchData?.length}&nbsp;
              </Text>
              条关于“
              <Text fontSize="12px" color="active" fontWeight="bold">
                &nbsp;{searchText.current}&nbsp;
              </Text>
              ”的结果。
            </Text>
          </BetweenFlex>
          <Grid gridTemplateColumns="repeat(2, 1fr)" gridGap="10px">
            {searchData?.map((s, i) => (
              <GameItem item={s} key={s.id} />
            ))}
          </Grid>
        </>
      )}
      {Boolean(searchText.current) && !searchData?.length && !searchLoading && (
        <NoData text="未搜索到相关数据，请重新输入" />
      )}

      {hotRecommendList?.length > 0 && (
        <>
          <BetweenFlex height="40px">
            <StartFlex
              height="14px"
              pl="4px"
              fontSize="14px"
              color="#575E71"
              fontWeight="bold"
              borderLeft="3px solid #4080ff"
            >
              热门搜索
            </StartFlex>
          </BetweenFlex>
          <Grid gridTemplateColumns="repeat(2, 1fr)" gridGap="10px">
            {hotRecommendList?.map((s, i) => (
              <GameItem item={s} key={s.id} />
            ))}
          </Grid>
        </>
      )}
    </Flex>
  )
}

export default () => {
  const slotState = useSlotState()
  const {
    setPageTab,
    inputText,
    setInputText,
    handleSearch
    // pageTab,
    // searchText,
    // setSearchData
  } = slotState
  return (
    <Layout>
      <BetweenFlex
        padding="0 10px"
        height="50px"
        maxWidth="500px"
        bg="#fff"
        style={{ position: 'fixed', top: 0, zIndex: 2 }}
      >
        <StartFlex
          width="auto"
          onClick={() => {
            navigate(-1)
          }}
        >
          <IconFont
            className={'icon-left'}
            style={{
              fontSize: '14px',
              color: '#333'
            }}
          />
        </StartFlex>
        <StartFlex
          height="28px"
          flex="1"
          margin="0 10px"
          style={{
            position: 'relative'
          }}
        >
          <Input
            value={inputText}
            onChange={e => {
              setInputText(e.target.value)
            }}
            placeholder="输入游戏名"
            autoFocus
            onFocus={() => {
              //   if ('search' !== pageTab) {
              //     searchText.current = ''
              //     setSearchData([])
              //   }
              setPageTab('search')
            }}
            onBlur={() => {
              inputText && handleSearch(inputText)
            }}
          />
          <Img
            src={require('assets/agent/search.png')}
            width="14px"
            height="auto"
            style={{
              position: 'absolute',
              left: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 0
            }}
          />
          {Boolean(inputText) && (
            <Img
              src={require('assets/agent/clear.png')}
              width="14px"
              height="auto"
              onClick={() => {
                setInputText('')
              }}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)'
              }}
            />
          )}
        </StartFlex>
        <Text
          fontSize="14px"
          color={'#5180f6'}
          onClick={() => {
            handleSearch(inputText)
          }}
        >
          搜索
        </Text>
      </BetweenFlex>
      <Search slotState={slotState} />
    </Layout>
  )
}
