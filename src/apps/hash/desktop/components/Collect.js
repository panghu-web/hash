import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import Flex from 'components/Flex'
import Text from 'components/Text'
import { useDispatch, useSelector } from 'react-redux'
import {
  setCollectState,
  fetchsetCollectList,
  AddCollections
} from 'slices/games'
import Toast from './Toast'
const IMAGES = {
  img: require('../assets/img/tanhao.png')
}

const CollectLayout = styled.div`
  width: 92%;
  height: 70px;
  background: rgba(25, 49, 113, 0.6);
  //backdrop-filter: saturate(180%) blur(20px);
  position: fixed;
  border-radius: 4px;
  z-index: 5;
  bottom: 30px;
  left: 4%;
  opacity: 1;
  animation: show 0.3s linear;
  @keyframes show {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`
const Progress = styled.div`
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: #c6f27f;
  animation: move 4s linear;
  @keyframes move {
    from {
      width: 0;
    }
    to {
      width: 100%;
    }
  }
`
const Btn = styled(Flex)`
  align-items: center;
  justify-content: center;
  padding: 3px 5px;
  border-radius: 4px;
  margin: 0 4px;
  font-size: 12px;
  background: ${p => (p.active ? `#eec967` : `#9eafdd`)};
`
const Collect = () => {
  const dispatch = useDispatch()
  const { isAuthenticated } = useSelector(state => state.user)
  const [visible, setVisible] = useState(false)
  const { collectState, collectList } = useSelector(state => state.games)
  const { opened, platform, params, game } = collectState
  const gameObj =
    platform === 'BBNFish'
      ? {
          platform,
          game: game || '0',
          game_id: params?.game_id || '0'
        }
      : {
          platform,
          game: '0',
          game_id: '0'
        }
  const listener = () => {
    if (document.visibilityState === 'visible') {
      //状态判断：显示（切换到当前页面）
      // 切换到页面执行事件
      const isExist = collectList.find(s => {
        if (
          s.platform === gameObj.platform &&
          s.game === gameObj.game &&
          s.game_id === gameObj.game_id
        ) {
          return true
        }
        return false
      })
      if (visible && isExist === undefined) {
        dispatch(
          setCollectState({
            opened: true,
            platform,
            params,
            game
          })
        )
      }
    } else if (document.visibilityState === 'hidden') {
      //状态判断：隐藏（离开当前页面）
      // 离开页面执行事件
      dispatch(
        setCollectState({
          opened: false,
          platform,
          params,
          game
        })
      )
      setVisible(platform ? true : false)
    }
  }
  useEffect(() => {
    window.addEventListener('visibilitychange', listener)
    return () => {
      window.removeEventListener('visibilitychange', listener)
    }
  })
  useEffect(() => {
    isAuthenticated && dispatch(fetchsetCollectList()).catch(console.warn)
  }, [dispatch, isAuthenticated])
  return opened ? (
    <CollectLayout>
      <Progress
        onAnimationEnd={() => {
          dispatch(setCollectState({ opened: false }))
          setVisible(false)
        }}
      />
      <Flex justifyContent="center" alignItems="center" mt="20px">
        <Flex alignItems="center">
          <img src={IMAGES.img} alt="" width="24px" />
          <Text color="#9eafdd" ml="4px">
            是否将{platform}游戏加入常玩游戏列表？
          </Text>
          <Btn
            active
            onClick={() => {
              dispatch(AddCollections(gameObj))
                .then(() => {
                  Toast.success('添加成功')
                })
                .catch(console.warn)
                .finally(() => {
                  dispatch(setCollectState({ opened: false }))
                  setVisible(false)
                })
            }}
          >
            是
          </Btn>
          <Btn
            onClick={() => {
              dispatch(setCollectState({ opened: false }))
              setVisible(false)
            }}
          >
            否
          </Btn>
        </Flex>
      </Flex>
    </CollectLayout>
  ) : null
}

export default Collect
