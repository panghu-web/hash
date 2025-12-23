import React, { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { StartFlex, Text, Img } from 'components/El'
import { setShowModal } from 'slices/ui'
import styled from 'styled-components'

const PopoverContainer = styled.div`
  position: relative;
  display: inline-block;
`

const PopoverMenu = styled.div`
  position: absolute;
  top: calc(100% + 6px);
  right: 25px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  padding: 8px 0;
  z-index: 1000;
  min-width: 120px;
  display: ${props => (props.visible ? 'block' : 'none')};
`

export default ({ pageState }) => {
  const { game_id, limitTRX, limitUSDT, limitCNY, fixed_amount } = pageState
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false)
  const dispatch = useDispatch()
  const containerRef = useRef(null)

  // 点击外部关闭菜单
  useEffect(() => {
    const handleClickOutside = event => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setVisible(false)
      }
    }

    if (visible) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [visible])

  return (
    <PopoverContainer ref={containerRef}>
      <StartFlex
        width="74px"
        height="20px"
        borderRadius="4px"
        onClick={() => setVisible(!visible)}
        style={{ cursor: 'pointer' }}
      >
        <Img src={require('assets/icons/set.svg')} width="20px" height="auto" />
        <Text color="active" fontSize="12px" lineHeight="20px" ml="4px">
          {t('游戏设置')}
        </Text>
      </StartFlex>

      <PopoverMenu visible={visible}>
        <StartFlex
          width="auto"
          height="34px"
          padding="0 16px"
          borderBottom="1px solid #e7ebf9"
          onClick={() => {
            dispatch(
              setShowModal({
                type: 'GameSetModal',
                extra: {
                  game_id,
                  limitTRX,
                  limitUSDT,
                  limitCNY,
                  fixed_amount
                }
              })
            )
            setVisible(false)
          }}
          style={{ cursor: 'pointer' }}
        >
          <Img
            src={require('assets/icons/setting.svg')}
            width="14px"
            height="auto"
          />
          <Text color="#575e71" fontSize="14px" ml="5px">
            {t('按键设置')}
          </Text>
        </StartFlex>

        <StartFlex
          width="auto"
          height="34px"
          padding="0 16px"
          onClick={() => {
            dispatch(
              setShowModal({
                type: 'SoundSetModal'
              })
            )
            setVisible(false)
          }}
          style={{ cursor: 'pointer' }}
        >
          <Img
            src={require('assets/icons/vioce.svg')}
            width="14px"
            height="auto"
          />
          <Text color="#575e71" fontSize="14px" ml="5px">
            {t('声音设置')}
          </Text>
        </StartFlex>
      </PopoverMenu>
    </PopoverContainer>
  )
}
