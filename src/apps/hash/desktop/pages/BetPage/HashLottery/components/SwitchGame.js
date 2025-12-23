import React, { useEffect, useState, useRef, useMemo } from 'react'
import styled from 'styled-components'
import BScroll from '@better-scroll/core'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import IconFont from 'components/IconFont2'
import { CenterFlex, Text, Flex, StartFlex, Grid } from 'components/El'
import { RE_NAME_LIST } from 'enum'

const SwitchGameLayout = styled.div`
  width: 100%;
  position: relative;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 40px;
  border-radius: 8px 8px 0 0;
  box-shadow: 0 0 12px 0 #cfdff0;
  padding: 0 15px;
  border-bottom: solid 1px #e7ebf9;
`
const ScrollWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  flex: 1;
  height: auto;
  overflow: hidden;
  box-sizing: border-box;
  white-space: nowrap;
  flex-wrap: nowrap;
  height: 40px;
`
const ScrollContent = styled.div`
  display: flex;
  box-sizing: border-box;
  height: 40px;
`
const ScrollItem = styled.div`
  flex: 0 0 auto;
  border-radius: 12px;
  margin: 0 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  cursor: pointer;
`
const ArrowView = styled(CenterFlex)`
  width: 20px;
`

const SwitchGame = props => {
  const { t } = useTranslation()
  const { publicState, lotteryGroupCollectState } = props
  const { group, setGroup, footprints, game, setGame, data } = publicState
  const { groupMap, ruleMap } = useSelector(state => state.lottery)
  const _groupMap = groupMap[data?.group_rule]
  const _ruleMap = ruleMap[data?.group_rule]
  const groups = useMemo(
    () =>
      Object.values(_groupMap)
        .filter(
          g =>
            g.team.length > 0 &&
            g.team.filter(s => s.rule.length > 0).length > 0
        )
        .sort((a, b) => a.sort - b.sort),
    [_groupMap]
  )
  const teams = group.team.filter(s => s.rule.length > 0)
  const ref = useRef()
  const [scroll, setScroll] = useState(null)
  const [arrowState, setArrowState] = useState({
    left: false,
    right: true
  })
  useEffect(() => {
    if (!scroll && groups.length > 0) {
      const scroll = new BScroll(ref.current, {
        click: true,
        startX: (-groups.findIndex(s => s.name === group.name) - 1) * 70 + 400,
        scrollX: true,
        scrollY: true,
        probeType: 3,
        bounce: true // 禁用边界弹性效果
      })
      setScroll(scroll)
      setArrowState({
        left: Math.abs(scroll.x) > 0,
        right: Math.abs(scroll.x) < Math.abs(scroll.maxScrollX)
      })
      scroll.on('scrollEnd', () => {
        setArrowState({
          left: Math.abs(scroll.x) > 0,
          right: Math.abs(scroll.x) < Math.abs(scroll.maxScrollX)
        })
      })
    }
  }, [scroll, group.name, groups])

  useEffect(() => {
    return () => {
      scroll && scroll.destroy && scroll.destroy()
    }
  }, [scroll])
  const {
    isCollect,
    isEdit,
    setIsEdit,
    addFootprints,
    deleteFootprints,
    checkEdidModeCollected
  } = lotteryGroupCollectState

  const teamsList = useMemo(() => {
    return teams?.length === 0 && !isEdit
      ? [
          {
            name: game?.team_name,
            rule: [game]
          }
        ]
      : teams
  }, [teams, game, isEdit])
  return (
    <>
      <SwitchGameLayout>
        <ArrowView
          style={{ left: 0 }}
          onClick={() => {
            scroll && scroll.scrollBy && scroll.scrollBy(500)
          }}
        >
          <IconFont
            className="icon-zuohua"
            color={arrowState.left ? '#303030' : '#575e71'}
            style={{ fontSize: '14px', cursor: 'pointer' }}
          />
        </ArrowView>
        <CenterFlex
          width="88px"
          padding="0 10px"
          style={{ cursor: 'pointer' }}
          onClick={e => {
            e.stopPropagation()
            setGroup(footprints)
            setIsEdit(false)
          }}
        >
          <Text
            fontSize={isCollect ? '16px' : '14px'}
            fontWeight={isCollect ? 'bold' : 'normal'}
            color={isCollect ? 'active' : '#575e71'}
          >
            常用玩法
          </Text>
        </CenterFlex>
        <ScrollWrapper ref={ref}>
          <ScrollContent>
            {groups.map((s, i) => {
              const active = group.name === s.name
              return (
                <ScrollItem
                  key={i}
                  onClick={e => {
                    if (isCollect) {
                      setIsEdit(false)
                    }
                    e.stopPropagation()
                    setGroup(s)
                    const _teams = s.team?.filter(_o => _o.rule?.length)
                    if (_teams.length) {
                      const _team = _teams[0]
                      const _rule = _ruleMap[_team?.rule?.[0]?.full_name]
                      if (_rule) {
                        setGame(_rule)
                      }
                    }
                  }}
                >
                  <CenterFlex width="80px" padding="0 10px">
                    <Text
                      fontSize={active ? '16px' : '14px'}
                      fontWeight={active ? 'bold' : 'normal'}
                      color={active ? 'active' : '#575e71'}
                    >
                      {s.name}
                    </Text>
                  </CenterFlex>
                </ScrollItem>
              )
            })}
          </ScrollContent>
        </ScrollWrapper>
        <ArrowView
          style={{ right: 0 }}
          onClick={() => {
            scroll && scroll.scrollBy && scroll.scrollBy(-500)
          }}
        >
          <IconFont
            className="icon-youhua"
            color={arrowState.right ? '#303030' : '#575e71'}
            style={{ fontSize: '14px', cursor: 'pointer' }}
          />
        </ArrowView>
      </SwitchGameLayout>
      <Flex
        padding="12px 15px 15px"
        flexDirection="column"
        mt="5px"
        height="auto"
        style={{ position: 'relative' }}
      >
        <CenterFlex
          width="auto"
          height="auto"
          style={{
            cursor: 'pointer',
            position: 'absolute',
            right: '15px',
            top: 0
          }}
        >
          {isEdit ? (
            <Text
              fontSize="12px"
              color="active"
              onClick={() => setIsEdit(false)}
            >
              完成
            </Text>
          ) : isCollect ? (
            <Text
              fontSize="12px"
              color="active"
              onClick={() => {
                setIsEdit(true)
              }}
            >
              取消常用玩法
            </Text>
          ) : (
            <Text
              fontSize="12px"
              color="active"
              onClick={() => {
                setIsEdit(true)
              }}
            >
              添加常用玩法
            </Text>
          )}
        </CenterFlex>
        <Grid
          gridTemplateColumns={`repeat(${
            ['六合彩'].includes(data?.group_rule) ? 2 : 1
          }, 1fr)`}
          // gridGap="10px"
          // padding="10px"
        >
          {teamsList?.map((team, index) => {
            return (
              <Flex height="auto" key={index}>
                <Text
                  color="#575e71"
                  fontSize="14px"
                  lineHeight="20px"
                  mt="11px"
                >
                  {t(team.name)}
                </Text>
                <StartFlex height="auto" flexWrap="wrap" flex="1">
                  {team.rule.map((s, i) => {
                    const active = isEdit
                      ? checkEdidModeCollected(s)
                      : game.full_name === s.full_name
                    return (
                      <CenterFlex
                        key={i}
                        height="20px"
                        width="auto"
                        padding="0 10px"
                        fontSize="14px"
                        lineHeight="20px"
                        borderRadius="6px"
                        color={active ? '#fff' : '#575e71'}
                        border={
                          active ? '1px solid #4080ff' : '1px solid #c5cee0'
                        }
                        bg={active ? '#4080ff' : 'transparent'}
                        ml="10px"
                        mt="12px"
                        style={{
                          position: 'relative',
                          cursor: 'pointer'
                        }}
                        onClick={e => {
                          if (isEdit && isCollect) {
                            e.stopPropagation()
                            const _rule = _ruleMap[s.full_name]
                            deleteFootprints(_rule, team)
                          } else if (isEdit && !isCollect) {
                            e.stopPropagation()
                            const _rule = _ruleMap[s.full_name]
                            addFootprints(_rule, team)
                          } else {
                            const _rule = _ruleMap[s.full_name]
                            setGame(_rule)
                            setIsEdit(false)
                          }
                        }}
                      >
                        {isEdit && isCollect && (
                          <IconFont
                            className="icon-bbbb"
                            color={'#575e71'}
                            style={{
                              position: 'absolute',
                              right: '-8px',
                              top: '-12px',
                              fontSize: '10px'
                            }}
                            // onClick={e => {
                            //   e.stopPropagation()
                            //   const _rule = _ruleMap[s.full_name]
                            //   deleteFootprints(_rule, team)
                            // }}
                          />
                        )}
                        {isEdit && !isCollect && (
                          <IconFont
                            className={active ? 'icon-bbbb' : 'icon-zj'}
                            color={'#575e71'}
                            style={{
                              position: 'absolute',
                              right: '-8px',
                              top: '-12px',
                              fontSize: '10px'
                            }}
                            // onClick={e => {
                            //   e.stopPropagation()
                            //   const _rule = _ruleMap[s.full_name]
                            //   addFootprints(_rule, team)
                            // }}
                          />
                        )}
                        {['六合彩'].includes(data?.group_rule)
                          ? s.name
                          : RE_NAME_LIST.includes(s.full_name)
                          ? s.full_name?.slice(2)
                          : s.full_name}
                      </CenterFlex>
                    )
                  })}
                </StartFlex>
              </Flex>
            )
          })}
        </Grid>
      </Flex>
    </>
  )
}

export default SwitchGame
