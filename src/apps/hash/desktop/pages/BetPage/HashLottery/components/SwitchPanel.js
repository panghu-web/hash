import React from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { setShowModal } from 'slices/ui'
import { CenterFlex, BetweenFlex, Text, AroundFlex } from 'components/El'
import { GameBlockLayout } from './GameLayoutCom'
import IconFont from 'components/IconFont'
import MySelect from 'components/MySelect'
import { navigate } from '@reach/router'

export default props => {
  const { t } = useTranslation()
  const { publicState, Block, setGameTab } = props
  const { setPageTab, pageTab, data } = publicState
  const dispatch = useDispatch()
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  return (
    <>
      <GameBlockLayout>
        <AroundFlex minHeight="90px" height="auto">
          <CenterFlex width="auto">
            {!['/hashLotteryChart'].includes(window.location.pathname) ? (
              <Text
                color="#6476a0"
                fontSize="36px"
                fontWeight="480"
                lineHeight="90px"
              >
                {t(data?.alias || data?.name || data?.game_name)}
              </Text>
            ) : (
              <MySelect
                options={Object.keys(lotteryGamesMap).map(s => ({
                  label:
                    lotteryGamesMap?.[s]?.alias ||
                    lotteryGamesMap?.[s]?.name ||
                    lotteryGamesMap?.[s]?.game_name ||
                    s,
                  value: s
                }))}
                value={data?.game_name}
                onChange={r => {
                  setGameTab && setGameTab(r.value)
                  navigate(`/hashLotteryChart?tab=${r.value}`)
                }}
                style={{ width: 'auto', cursor: 'pointer' }}
                renderContent={(cur, props) => {
                  return (
                    <AroundFlex
                      height="40px"
                      minWidth="200px"
                      borderRadius="8px"
                      border="1px solid #e7ebf9"
                      bg="#fff"
                    >
                      <Text color="#6476a0" fontSize="20px">
                        {cur?.label}
                      </Text>
                      <IconFont
                        className={'icon-xl'}
                        color="#6476a0"
                        style={{ fontSize: '8px' }}
                      />
                    </AroundFlex>
                  )
                }}
                optionsWrapStyle={{
                  top: '42px',
                  left: 0,
                  background: '#fff',
                  width: '200px',
                  cursor: 'pointer'
                }}
                activeOptionBg="#e1f1ff"
                activeOptionHeight="40px"
                renderOption={(s, cur, props) => {
                  const active = s.value === cur.value
                  return (
                    <BetweenFlex height="40px">
                      <Text color={'#6476a0'} fontSize="18px">
                        {s.label}
                      </Text>
                      {active && (
                        <IconFont
                          className={'icon-xz1'}
                          color="#24B3A2"
                          style={{ fontSize: '16px' }}
                        />
                      )}
                    </BetweenFlex>
                  )
                }}
              />
            )}
          </CenterFlex>
          {Block}
          {!['/hashLotteryChart'].includes(window.location.pathname) && (
            <CenterFlex width="auto">
              {[
                {
                  label: '彩票注单',
                  // value: 'record',
                  icon: 'icon-a-Frame11869',
                  handleClick: () => {
                    navigate(`/user/betRecord?game_name=${data?.game_name}`)
                  }
                },
                {
                  label: '开奖走势',
                  // value: 'chart',
                  icon: 'icon-a-Frame11875',
                  handleClick: () => {
                    window._open(
                      `${window.location.origin}/hashLotteryChart${window.location.search}`
                    )
                  }
                },
                {
                  label: '开奖来源',
                  icon: 'icon-a-Frame118741',
                  handleClick: () => {
                    dispatch(setShowModal({ type: 'GameLotterySourceModal' }))
                  }
                }
              ].map((s, i) => {
                const active = pageTab === s.value
                return (
                  <CenterFlex
                    flexDirection="column"
                    key={i}
                    width="60px"
                    onClick={() => {
                      s.handleClick && s.handleClick()
                      s.value && setPageTab(s.value)
                    }}
                    style={{
                      cursor: 'pointer'
                    }}
                  >
                    <IconFont
                      className={s.icon}
                      color={active ? 'active' : '#6476a0'}
                      style={{ fontSize: '40px' }}
                    />
                    <Text
                      color={active ? 'active' : '#6476a0'}
                      fontSize="12px"
                      mt="6px"
                    >
                      {s.label}
                    </Text>
                  </CenterFlex>
                )
              })}
            </CenterFlex>
          )}
        </AroundFlex>
      </GameBlockLayout>
    </>
  )
}
