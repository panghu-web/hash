/**
 *
 * 游戏转账弹出窗口
 */
import React, { useCallback, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import styled from 'styled-components'
import { Link, navigate } from '@reach/router'
import { ErrorMessage, Form } from 'formik'
import Toast from '../Toast'
import { AroundFlex, BetweenFlex } from '../Flex'
import { InputItem, ErrorText } from '../Input'
import Button from '../Button'
import Loading, { PrimaryLoading } from '../Loading'
import { GameTransferAmountField } from '../form/GameTransfer'
import { CommonSpan } from '../Text'
import { hideGameTransfer } from 'slices/gameTransfer'
import { setGameTransferMask } from 'slices/ui'
import { myWallet } from 'slices/wallet'
import { withGameTransfer } from 'hoc/withGameTransfer'
import { GameTransferSchema } from 'schema/gameTransfer'
import { urlencode } from 'utils'
import GameTrans from '../model/GameTrans'
import { flashBackAll } from 'slices/gameTransfer'
import { setCollectState } from 'slices/games'

const img = {
  check: require('../../assets/img/user/check.png')
}
const TransparentBg = styled.div`
  width: 100%;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0);
  position: fixed;
  bottom: 0;
  z-index: ${props => props.theme.zIndex[2]};
`
const Layout = styled.div`
  width: 100%;
  height: 325px;
  background: #fff;
  //backdrop-filter: saturate(180%) blur(20px);
  position: fixed;
  z-index: ${props => props.theme.zIndex[3]};
  bottom: 0;
  display: ${props => (props.flag ? 'block' : 'none')};
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
`
const TopLayout = styled(BetweenFlex)`
  height: 40px;
  line-height: 40px;
  font-size: 14px;
  padding-left: 10px;
  color: ${props => props.theme.colors.blacks[10]};
  margin-bottom: 10px;
`
const ContentLayout = styled.div`
  width: 85%;
  margin: auto;
`
const King = styled(AroundFlex)`
  width: 25%;
  margin-right: 10px;
`
const Check = styled.div`
  width: 16px;
  height: 16px;
  border: 1px solid ${p => p.theme.colors.silver};
  background-image: url(${props => (props.check ? img.check : '')});
  background-color: ${props => (props.check ? '#edcc5e' : '')};
  background-position: center center;
  background-repeat: no-repeat;
`
const Other = styled.div``
const Top = () => {
  const [check, setCheck] = useState(false)
  const [active, setActive] = useState(false)
  return (
    <div>
      <TopLayout>
        <CommonSpan active>财务互转</CommonSpan>
        <King>
          <Check
            check={check}
            onClick={() => {
              setActive(true)
            }}
          />
          <Other>
            <CommonSpan>不再提示</CommonSpan>
          </Other>
        </King>
      </TopLayout>
      <GameTrans
        mask={active}
        hideMaskClick={() => {
          setActive(false)
          setCheck(false)
        }}
        handConfirm={() => {
          setActive(false)
          setCheck(true)
        }}
      />
    </div>
  )
}

//转出input
const DstInputContent = ({ amount }) => {
  const dispatch = useDispatch()
  return (
    <BetweenFlex height="40px" mt="10px">
      <InputItem label={'转出'} value={`中心钱包（￥${amount}）`} readOnly />
      <Button
        width="33%"
        ml="10px"
        variant="border"
        type="button"
        style={{ border: '1px solid rgba(163, 124, 60, 0.996078431372549)' }}
      >
        <Link
          style={{
            whiteSpace: 'nowrap',
            color: 'rgba(163, 124, 60, 0.996078431372549)'
          }}
          to="/user/deposit"
          onClick={() => {
            dispatch(hideGameTransfer())
            dispatch(setGameTransferMask())
          }}
        >
          先去存款
        </Link>
      </Button>
    </BetweenFlex>
  )
}

//转入input
const SrcInputContent = ({ dst = '', amount, loading }) => {
  const { data } = useSelector(state => state.wallet)
  const dispatch = useDispatch()
  const transferAll = () => {
    dispatch(flashBackAll())
      .then(() => {
        Toast.success('转入成功')
      })
      .catch(error => {
        Toast.offline(String(error))
      })
  }
  return (
    <BetweenFlex height="40px" mt="10px">
      <InputItem
        label={'转入'}
        value={`${(data[dst] && data[dst].name) ||
          '未开启此平台'}(￥${amount})`}
        readOnly
      />
      <Button
        variant="border"
        width="33%"
        ml="10px"
        type="submit"
        style={{
          color: 'rgba(163, 124, 60, 0.996078431372549)',
          border: '1px solid rgba(163, 124, 60, 0.996078431372549)'
        }}
        disabled={loading}
        onClick={() => transferAll()}
      >
        {loading ? '转入中...' : '一键归中'}
      </Button>
    </BetweenFlex>
  )
}

//确定转账按钮
const TransferBtn = ({ isSubmitting, loading }) => {
  return (
    <BetweenFlex height="40px" mt="10px">
      <Button variant="primary" type="submit" disabled={isSubmitting}>
        {loading ? '正在转账中...' : '确认转账'}
      </Button>
    </BetweenFlex>
  )
}

//进入游戏按钮
const GoGameBtn = ({ platform, game, gameParams = {} }) => {
  const dispatch = useDispatch()
  return (
    <Button
      style={{
        color: '#fff',
        backgroundColor: '#998d6f'
      }}
      mt="10px"
      ml="10px"
      onMouseDown={e => {
        e.preventDefault()
      }}
      onClick={() => {
        dispatch(
          setCollectState({
            opened: false,
            platform,
            game,
            params: gameParams
          })
        )
        // window._open(
        //   `/launch/${platform}/${game}?${urlencode(gameParams)}`,
        //   '_blank'
        // )
        navigate(`/launch/${platform}/${game}?${urlencode(gameParams)}`)
      }}
      variant="secondary"
      type="button"
    >
      直接游戏
    </Button>
  )
}

const LaunchGameHall = GoGameBtn

//根据平台获取平台余额
const GetPlatformAmount = platform => {
  const allData = myWallet(useSelector(state => state.wallet))
  let p = {}
  allData.map((s, i) => {
    if (s.platform === platform) {
      p = allData[i]
    }
    return null
  })
  return p && p.balance
}

const Content = ({
  dst,
  amount,
  platform,
  game,
  values = {},
  handleSubmit,
  setFieldValue,
  loading,
  isSubmitting,
  gameParams,
  flashIn,
  setFieldError,
  p2p,
  ...props
}) => {
  const wallet = useSelector(state => state.wallet)
  return (
    <ContentLayout>
      <Form onSubmit={handleSubmit}>
        <AroundFlex flexDirection="column">
          <DstInputContent amount={wallet.balance} />
          <SrcInputContent
            dst={dst}
            amount={GetPlatformAmount(dst)}
            loading={loading}
          />
          <ErrorMessage name={'dst'} component={ErrorText} />
          <GameTransferAmountField
            setFieldValue={setFieldValue}
            setFieldError={setFieldError}
            values={values}
            loading={loading}
            p2p={p2p}
          />
          <ErrorMessage name={'amount'} component={ErrorText} />
          <BetweenFlex>
            <TransferBtn isSubmitting={isSubmitting} loading={loading} />
            <LaunchGameHall
              platform={platform}
              game={game}
              gameParams={gameParams}
            />
          </BetweenFlex>
        </AroundFlex>
      </Form>
    </ContentLayout>
  )
}

const GameTransfer = ({ visible, loading, gameLoading, ...props }) => {
  const { hideGameTransfer } = props

  const handleTransparentBgClick = useCallback(
    e => {
      if (e.currentTarget !== e.target) return
      hideGameTransfer()
    },
    [hideGameTransfer]
  )

  return (
    <>
      {visible && (
        <TransparentBg onClick={handleTransparentBgClick}>
          <Layout flag={visible}>
            {/* 游戏启动loading */}
            {gameLoading && <Loading loading={gameLoading} />}
            {/* 转账loading */}
            {loading && <PrimaryLoading />}
            <Top />
            <Content {...props} loading={loading} />
          </Layout>
        </TransparentBg>
      )}
    </>
  )
}

export default withGameTransfer({
  validationSchema: GameTransferSchema,
  onSuccess: () => {
    Toast.success('转账成功')
  },
  onError: ({ error }) => {
    Toast.offline(String(error))
  }
})(GameTransfer)
