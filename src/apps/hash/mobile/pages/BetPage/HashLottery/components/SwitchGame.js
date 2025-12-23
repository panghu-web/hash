import React, { useState, useRef, useMemo } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { useClickAway } from 'ahooks'
import {
  CenterFlex,
  Flex,
  Text,
  BetweenFlex,
  StartFlex,
  Grid
} from 'components/El'
import IconFont from 'components/IconFont'
import ScrollCategory from 'components/ScrollCategory'
import { RE_NAME_LIST } from 'enum'

const GroupPanelLayout = styled.div`
  box-sizing: border-box;
  display: grid;
  grid-template-rows: ${p => (p.isExpand ? '1fr' : '0fr')};
  grid-auto-rows: max-content;
  transition: 0.2s;
  position: absolute;
  width: 100%;
  max-width: 500px;
  top: 40px;
  left: 50%;
  transform: translateX(-50%);
  box-shadow: 0 6px 8px 0 #c7d4e9;
  border-radius: 0 0 8px 8px;
  z-index: 1;
`
const GroupPanelContent = styled.div`
  overflow: hidden;
`
const SwitchGameLayout = styled.div`
  width: 100%;
  position: relative;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 40px;
  padding: 0 15px;
  border-bottom: solid 1px #e7ebf9;
`

const SwitchGamePanel = props => {
  const { t } = useTranslation()
  const { publicState, lotteryGroupCollectState } = props
  const {
    group = {},
    setGroup,
    footprints,
    game,
    setGame,
    data
    // setFootprintsList
  } = publicState
  const { groupMap, ruleMap } = useSelector(state => state.lottery)
  const _groupMap = groupMap[data?.group_rule]
  const _ruleMap = ruleMap[data?.group_rule]
  const groups = useMemo(
    () =>
      _groupMap
        ? Object.values(_groupMap)
            .filter(
              g =>
                g.team.length > 0 &&
                g.team.filter(s => s.rule.length > 0).length > 0
            )
            .sort((a, b) => a.sort - b.sort)
        : [],
    [_groupMap]
  )
  const teams = group?.team?.filter(s => s.rule.length > 0) || []

  // const _setFootprintsList = _rule => {
  //   setFootprintsList(f => {
  //     const _l = [
  //       _rule,
  //       ...f.filter(sf => _rule.full_name !== sf.full_name)
  //     ]?.slice(0, 4)
  //     window.localStorage.setItem('FOOT_PRINTS_LIST', JSON.stringify(_l))
  //     return _l
  //   })
  // }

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
        <StartFlex
          width="auto"
          style={{ cursor: 'pointer' }}
          mr="5px"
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
        </StartFlex>
        <ScrollCategory
          key={`list_${data?.group_rule}`}
          data={groups}
          valueKey={'name'}
          current={group}
          handleChange={s => {
            if (isCollect) {
              setIsEdit(false)
            }
            setGroup(s)
            const _teams = s.team?.filter(_o => _o.rule?.length)
            if (_teams.length) {
              const _team = _teams[0]
              const _rule = _ruleMap[_team?.rule?.[0]?.full_name]
              if (_rule) {
                setGame(_rule)
                // _setFootprints(_rule, _team)
                // _setFootprintsList(_rule)
              }
            }
          }}
        />
      </SwitchGameLayout>
      <Flex
        padding="10px"
        flexDirection="column"
        mt="10px"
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
              onClick={e => {
                e.stopPropagation()
                setIsEdit(false)
              }}
            >
              完成
            </Text>
          ) : isCollect ? (
            <Text
              fontSize="12px"
              color="active"
              onClick={e => {
                e.stopPropagation()
                setIsEdit(true)
              }}
            >
              取消常用玩法
            </Text>
          ) : (
            <Text
              fontSize="12px"
              color="active"
              onClick={e => {
                e.stopPropagation()
                setIsEdit(true)
              }}
            >
              添加常用玩法
            </Text>
          )}
        </CenterFlex>
        <Flex
          flexDirection="column"
          maxHeight="36vh"
          style={{ overflow: 'auto' }}
        >
          <Grid
            gridTemplateColumns={`repeat(${
              ['六合彩'].includes(data?.group_rule) ? 1 : 1
            }, 1fr)`}
            // gridGap="10px"
            // padding="10px"
          >
            {teamsList?.map((team, index) => {
              return (
                <Flex height="auto" key={index} flexDirection="column" mb="8px">
                  <Text color="#575e71" fontSize="14px" lineHeight="20px">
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
                          mr="10px"
                          mt="8px"
                          borderRadius="6px"
                          color={active ? '#fff' : '#575e71'}
                          border={
                            active ? '1px solid #4080ff' : '1px solid #c5cee0'
                          }
                          bg={active ? '#4080ff' : 'transparent'}
                          style={{
                            position: 'relative',
                            cursor: 'pointer'
                          }}
                          onClick={e => {
                            if (isEdit && isCollect) {
                              //删除玩法
                              e.stopPropagation()
                              const _rule = _ruleMap[s.full_name]
                              deleteFootprints(_rule, team)
                            } else if (isEdit && !isCollect) {
                              //添加玩法
                              e.stopPropagation()
                              const _rule = _ruleMap[s.full_name]
                              addFootprints(_rule, team)
                            } else {
                              //选择玩法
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
      </Flex>
    </>
  )
}

export default props => {
  const { publicState, lotteryGroupCollectState } = props
  const [visible, setVisible] = useState(false)
  const { game, setGame, setGroup, footprints, data } = publicState
  const refGameList = useRef(null)
  const refDropdown = useRef(null)
  const refDropdown1 = useRef(null)
  useClickAway(() => {
    setVisible(false)
  }, [refGameList, refDropdown, refDropdown1])
  const { ruleMap } = useSelector(state => state.lottery)
  const _ruleMap = ruleMap[data?.group_rule]
  const { footprintsMap, setIsEdit } = lotteryGroupCollectState
  const footprintsList = useMemo(() => Object.values(footprintsMap), [
    footprintsMap
  ])
  return (
    <Flex
      flexDirection="column"
      style={{
        position: 'relative'
      }}
    >
      <BetweenFlex
        height="40px"
        bg="#e1f1ff"
        borderBottom="1px solid #e7ebf9"
        padding="0 10px"
      >
        <Text
          color="#6476A0"
          fontSize="14px"
          mr="10px"
          // ref={refDropdown1}
          onClick={e => {
            setVisible(!visible)
            setGroup(footprints)
            setIsEdit(false)
          }}
        >
          常用玩法
        </Text>
        {/* <Text
          color="active"
          fontSize="14px"
          fontWeight="bold"
          onClick={() => {
            setVisible(!visible)
          }}
        >
          {game?.full_name}
        </Text> */}
        <ScrollCategory
          key={`footprints_${data?.group_rule}`}
          data={footprintsList}
          valueKey={'full_name'}
          current={game}
          handleChange={r => {
            setGame(_ruleMap[r.full_name])
          }}
        />

        <CenterFlex
          width="auto"
          // ref={refDropdown}
          onClick={() => {
            setVisible(!visible)
          }}
        >
          <IconFont
            className="icon-chevron_top_double_fill"
            style={{ fontSize: '16px', color: '#6476A0' }}
          />
        </CenterFlex>
      </BetweenFlex>
      <GroupPanelLayout isExpand={visible} ref={refGameList}>
        <GroupPanelContent>
          <Flex
            bg="#fff"
            borderRadius="0 0 8px 8px"
            boxShadow="0 6px 8px 0 #c7d4e9"
            flexDirection="column"
            onClick={() => {
              setVisible(false)
            }}
          >
            <SwitchGamePanel
              publicState={publicState}
              lotteryGroupCollectState={lotteryGroupCollectState}
            />
          </Flex>
        </GroupPanelContent>
      </GroupPanelLayout>
    </Flex>
  )
}
