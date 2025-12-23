import React, { useEffect, useState } from 'react'
import MessageModel, { MessageModelBottom } from 'components/MessageModel'
import {
  Flex,
  StartFlex,
  BetweenFlex,
  Grid,
  Text,
  CenterFlex
} from 'components/El'
import { hasMobile } from 'utils'
import { getGameThemeCategory } from 'slices/games'
import { useDispatch } from 'react-redux'
import { Toast } from 'antd-mobile'

const isMobile = hasMobile()
const ALL = '全部'

const GameStyleModalComponent = ({ hideClick, extra }) => {
  const { resultState, slotState } = extra
  const { setPageTab } = slotState
  const { filters, setFilterValues } = resultState
  const [gtheme, setTheme] = useState(filters?.theme_category_ork || [ALL])
  const [feature, setFeature] = useState(filters?.feature_ork || [ALL])
  const [winLine, setWinLine] = useState(filters?.winning_line_ork || [ALL])
  const [styleData, setStyleData] = useState(
    JSON.parse(window.localStorage.getItem('STYLE_THEME_CATEOYR')) || {
      THEME_CATEGORY: [ALL],
      FEATURE_LIST: [ALL],
      SLOT_WIN_LIST: [ALL]
    }
  )
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(getGameThemeCategory())
      .then(res => {
        const { theme_category = [], feature = [], winning_line = [] } =
          res?.data || {}
        const styleOptions = {
          THEME_CATEGORY: [ALL, ...theme_category],
          FEATURE_LIST: [ALL, ...feature],
          SLOT_WIN_LIST: [ALL, ...winning_line]
        }
        window.localStorage.setItem(
          'STYLE_THEME_CATEOYR',
          JSON.stringify(styleOptions)
        )
        setStyleData(styleOptions)
      })
      .catch(error => {
        Toast.fail(error?.message, 3)
      })
  }, [dispatch])
  const handleSure = () => {
    setFilterValues({
      page: 1,
      theme_category_ork: gtheme?.includes(ALL) ? null : gtheme,
      feature_ork: feature?.includes(ALL) ? null : feature,
      winning_line_ork: winLine?.includes(ALL) ? null : winLine
    })
    setPageTab('gameStyle')
    hideClick()
  }

  const handlePick = ({ setFn, item, active }) => {
    !active
      ? setFn(o =>
          item === ALL ? [item] : [...o, item]?.filter(k => k !== ALL)
        )
      : setFn(o => {
          const newArr = o.filter(k => item === ALL || k !== item)
          return newArr.length ? newArr : [ALL]
        })
  }

  return (
    <Flex
      bg={'#fff'}
      flexDirection="column"
      padding="0 0 20px"
      style={{
        width: '100vw',
        maxWidth: '500px',
        height: 'auto',
        maxHeight: '70vh',
        borderRadius: '8px 8px 0 0 ',
        overflow: 'auto',
        position: 'relative'
      }}
    >
      <div style={{ width: '100%' }}>
        <BetweenFlex
          height="42px"
          bg="#fff"
          padding="0 10px"
          style={{
            position: 'sticky',
            top: 0
          }}
        >
          <Text
            color={'#AAB7CF'}
            fontSize="14px"
            onClick={hideClick}
            style={{
              cursor: 'pointer'
            }}
          >
            取消
          </Text>
          <Text color={'#575E71'} fontSize="16px" fontWeight="600">
            筛选
          </Text>
          <Text
            color={'active'}
            fontSize="14px"
            fontWeight="600"
            onClick={handleSure}
            style={{
              cursor: 'pointer'
            }}
          >
            确认
          </Text>
        </BetweenFlex>
        <StartFlex
          height="40px"
          color="#575E71"
          fontSize="14px"
          fontWeight="600"
          padding="0 10px"
        >
          主题
        </StartFlex>
        <Grid
          gridTemplateColumns={`repeat(3, 1fr)`}
          gridGap="8px"
          padding="0 10px"
          style={{
            width: '100%'
          }}
        >
          {styleData.THEME_CATEGORY.map((s, i) => {
            const active = gtheme.includes(s)
            return (
              <CenterFlex
                key={i}
                bg={active ? 'active' : 'transparent'}
                color={active ? '#fff' : '#6476A0'}
                border={`1px solid ${active ? '#4080ff' : '#E7EBF9'}`}
                height={`30px`}
                borderRadius="6px"
                style={{
                  cursor: 'pointer'
                }}
                onClick={() => {
                  handlePick({
                    setFn: setTheme,
                    item: s,
                    active
                  })
                }}
              >
                {s}
              </CenterFlex>
            )
          })}
        </Grid>
        <StartFlex
          height="40px"
          color="#575E71"
          fontSize="14px"
          fontWeight="600"
          padding="0 10px"
        >
          特色
        </StartFlex>
        <Grid
          gridTemplateColumns={`repeat(3, 1fr)`}
          gridGap="8px"
          padding="0 10px"
          style={{
            width: '100%'
          }}
        >
          {styleData.FEATURE_LIST.map((s, i) => {
            const active = feature.includes(s)
            return (
              <CenterFlex
                key={i}
                bg={active ? 'active' : 'transparent'}
                color={active ? '#fff' : '#6476A0'}
                border={`1px solid ${active ? '#4080ff' : '#E7EBF9'}`}
                height={`30px`}
                borderRadius="6px"
                style={{
                  cursor: 'pointer'
                }}
                onClick={() => {
                  handlePick({
                    setFn: setFeature,
                    item: s,
                    active
                  })
                }}
              >
                {s}
              </CenterFlex>
            )
          })}
        </Grid>
        <StartFlex
          height="40px"
          color="#575E71"
          fontSize="14px"
          fontWeight="600"
          padding="0 10px"
        >
          中奖线
        </StartFlex>
        <Grid
          gridTemplateColumns={`repeat(3, 1fr)`}
          gridGap="8px"
          padding="0 10px"
          style={{
            width: '100%'
          }}
        >
          {styleData.SLOT_WIN_LIST?.map((s, i) => {
            const active = winLine.includes(s)
            return (
              <CenterFlex
                key={i}
                bg={active ? 'active' : 'transparent'}
                color={active ? '#fff' : '#6476A0'}
                border={`1px solid ${active ? '#4080ff' : '#E7EBF9'}`}
                height={`30px`}
                borderRadius="6px"
                style={{
                  cursor: 'pointer'
                }}
                onClick={() => {
                  handlePick({
                    setFn: setWinLine,
                    item: s,
                    active
                  })
                }}
              >
                {s}
              </CenterFlex>
            )
          })}
        </Grid>
      </div>
    </Flex>
  )
}
const GameStyleModal = ({ visible, extra, handleToggle }) => {
  const Modal = isMobile ? MessageModelBottom : MessageModel
  return visible ? (
    <Modal
      mask={visible}
      model={visible}
      Contents={GameStyleModalComponent}
      extra={{
        ...extra,
        showTitle: false,
        showCloseIcon: false
      }}
      buttonShow={false}
      hideMaskClick={handleToggle}
      hideClick={handleToggle}
      style={{ width: '100%', maxWidth: '500px', background: '#fff' }}
    />
  ) : null
}

export default GameStyleModal
