import React, { useState } from 'react'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import { useDispatch, useSelector } from 'react-redux'
import { setVisible, setShowModal } from 'slices/ui'
import { Toast } from 'antd-mobile'
import QRCode from 'qrcode.react'
import { copyTextToClipboard, genGetImageByKeyAndLang } from 'utils'
import withServer from 'hoc/withServer'
import { MessageModelBottom } from '../model/MessageModel'
import CenterFlex, {
  AroundFlex,
  BetweenFlex,
  StartFlex,
  ColumnFlex
} from '../Flex'
import { CommonSpan } from '../Text'
import FillImg from '../Img'
import Icon from '../IconFont'
import { walltData, exchangeWalltData } from 'data/home'
import { useTranslation } from 'react-i18next'
import CONFIG from 'config'

const ZH_IMAGES = {
  wznn: require('../../assets/img/home/games_cover/wznn.jpg'),
  wznnInner: require('../../assets/img/home/games_cover/wznnInner.jpg'),
  dan: require('../../assets/img/home/games_cover/dan.jpg'),
  danInner: require('../../assets/img/home/games_cover/danInner.jpg'),
  shuang: require('../../assets/img/home/games_cover/shuang.jpg'),
  shuangInner: require('../../assets/img/home/games_cover/shuangInner.jpg'),
  xyds: require('../../assets/img/home/games_cover/xyds.jpg'),
  xydsInner: require('../../assets/img/home/games_cover/xydsInner.jpg'),
  xyhx: require('../../assets/img/home/games_cover/xyhx.jpg'),
  xyhxInner: require('../../assets/img/home/games_cover/xyhxInner.jpg'),
  xyzx: require('../../assets/img/home/games_cover/xyzx.jpg'),
  xyzxInner: require('../../assets/img/home/games_cover/xyzxInner.jpg'),
  niuniu: require('../../assets/img/home/games_cover/niuniu.jpg'),
  niuniuInner: require('../../assets/img/home/games_cover/niuniuInner.jpg'),
  rank: require('../../assets/img/home/rank.png'),
  r1: require('../../assets/img/home/r1.png'),
  r2: require('../../assets/img/home/r2.png'),
  r3: require('../../assets/img/home/r3.png'),
  im: require('../../assets/img/home/im.png'),
  metamask: require('../../assets/img/home/metamask.png'),
  okx: require('../../assets/img/home/okx.png'),
  bitpie: require('../../assets/img/home/bitpie.png'),
  tronlink: require('../../assets/img/home/tronlink.png'),
  tokenpocket: require('../../assets/img/home/tokenpocket.png'),
  huobi: require('../../assets/img/home/huobi.png'),
  bian: require('../../assets/img/home/bian.png'),
  zmkm: require('../../assets/img/home/zmkm.jpg'),
  zb: require('../../assets/img/home/zb.png'),
  ownbit: require('../../assets/img/home/ownbit.png'),
  trust: require('../../assets/img/home/trust.png'),
  cjwt: require('../../assets/img/home/title/cjwt.png'),
  cylc: require('../../assets/img/home/title/cylc.png'),
  jexz: require('../../assets/img/home/title/jexz.png'),
  why: require('../../assets/img/home/title/why.png'),
  zjgz: require('../../assets/img/home/title/zjgz.png'),
  zjsl: require('../../assets/img/home/title/zjsl.png'),
  stepBg1: require('../../assets/img/home/step/stepBg1.png'),
  stepBg2: require('../../assets/img/home/step/stepBg2.png'),
  s1ActiveImg: require('../../assets/img/home/step/s1ActiveImg.png'),
  s2ActiveImg: require('../../assets/img/home/step/s2ActiveImg.png'),
  s3ActiveImg: require('../../assets/img/home/step/s3ActiveImg.png'),
  s4ActiveImg: require('../../assets/img/home/step/s4ActiveImg.png'),
  s5ActiveImg: require('../../assets/img/home/step/s5ActiveImg.png'),
  s1Img: require('../../assets/img/home/step/s1Img.png'),
  s2Img: require('../../assets/img/home/step/s2Img.png'),
  s3Img: require('../../assets/img/home/step/s3Img.png'),
  s4Img: require('../../assets/img/home/step/s4Img.png'),
  a1ActiveImg: require('../../assets/img/home/about/a1ActiveImg.png'),
  a2ActiveImg: require('../../assets/img/home/about/a2ActiveImg.png'),
  a3ActiveImg: require('../../assets/img/home/about/a3ActiveImg.png'),
  a4ActiveImg: require('../../assets/img/home/about/a4ActiveImg.png'),
  a1Img: require('../../assets/img/home/about/a1Img.png'),
  a2Img: require('../../assets/img/home/about/a2Img.png'),
  a3Img: require('../../assets/img/home/about/a3Img.png'),
  a4Img: require('../../assets/img/home/about/a4Img.png'),
  qz: require('../../assets/img/home/about/qz.png'),
  email: require('../../assets/img/home/about/email.png'),
  tg: require('../../assets/img/home/about/tg.png'),
  kf: require('../../assets/img/home/about/kf.jpg'),
  cs: require('../../assets/img/home/about/cs.png'),
  no: require('../../assets/img/home/no.png'),
  saoma: require('../../assets/img/home/saoma.png'),
  yellow_no: require('../../assets/img/home/yellow_no.png'),
  tips1: require('../../assets/img/home/tips1.png'),
  tips2: require('../../assets/img/home/zh/tips2.png'),
  tips3: require('../../assets/img/home/zh/tips3.png'),
  tips4: require('../../assets/img/home/tips4.png'),
  // saomaLogo: require('../../assets/img/home/saoma_logo.png')
  jexz_l: require('../../assets/img/introduce/jexz_l.png'),
  kjjg_l: require('../../assets/img/introduce/kjjg_l.png'),
  tzjl_l: require('../../assets/img/introduce/tzjl_l.png'),
  zjgz_l: require('../../assets/img/introduce/zjgz_l.png'),
  zjsl_l: require('../../assets/img/introduce/zjsl_l.png'),
  real: require('../../assets/img/home/new/zh/real.png'),
  real_inner: require('../../assets/img/home/new/zh/real_inner.png'),
  copy: require('../../assets/img/help/copy.svg')
}

const EN_IMAGES = {
  tips2: require('../../assets/img/home/en/tips2.png'),
  tips3: require('../../assets/img/home/en/tips3.png'),
  real: require('../../assets/img/home/new/en/real.png'),
  real_inner: require('../../assets/img/home/new/en/real_inner.png')
}

const IMAGES = {
  zh: ZH_IMAGES,
  hk: ZH_IMAGES,
  en: EN_IMAGES
}

const getImageByKeyAndLang = genGetImageByKeyAndLang(IMAGES, ZH_IMAGES)

export const Title = ({ name, img, ...props }) => {
  const { lang } = useSelector(state => state.user)
  return (
    <CenterFlex style={{ position: 'relative' }} {...props}>
      <FillImg
        src={getImageByKeyAndLang(img, lang)}
        style={{ height: '26px' }}
      />
      <CommonSpan
        fontSize="16px"
        fontWeight="bold"
        color="#333"
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '0',
          transform: 'translateX(-50%)'
        }}
      >
        {name}
      </CommonSpan>
    </CenterFlex>
  )
}

export const TitleLeft = ({ name, img, rightText = '', ...props }) => {
  const { lang } = useSelector(state => state.user)
  return (
    <StartFlex style={{ position: 'relative' }} {...props}>
      <FillImg src={getImageByKeyAndLang(img, lang)} height="26px" />
      <CommonSpan
        fontSize="16px"
        fontWeight="bold"
        color="#333"
        style={{
          position: 'absolute',
          left: '0',
          bottom: '0'
        }}
      >
        {name}
      </CommonSpan>
      {rightText && (
        <CommonSpan
          fontSize="12px"
          color="active"
          lineHeight="26px"
          style={{
            position: 'absolute',
            right: '0',
            top: '0'
          }}
        >
          {rightText}
        </CommonSpan>
      )}
    </StartFlex>
  )
}

const GameItemView = styled.div`
  position: relative;
  width: ${p => p.w || '100%'};
  margin-top: ${p => p.mt || '10px'};
  border-radius: 8px;
  overflow: hidden;
  font-size: 0;
`
const GameItemContent = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
`
// const Address = styled(CommonSpan)`
//   height: 20px;
//   line-height: 20px;
//   font-size: 12px;
//   width: 100%;
//   position: absolute;
//   bottom: 0;
//   left: 0;
//   padding-left: 20px;
//   background-color: ${p => p.bgc};
// `
const Introduce = styled(CenterFlex)`
  width: 82px;
  height: 20px;
  position: absolute;
  top: 3px;
  right: 3px;
  background-color: ${p => p.bgc};
  border-radius: 6px;
  overflow: hidden;
`

const GameCover = props => {
  const { img, name, odds, scope1, scope2, colors, width } = props
  const { t } = useTranslation()
  const { lang } = useSelector(state => state.user)

  return (
    <>
      <GameItemView w={width}>
        <FillImg src={getImageByKeyAndLang(img, lang)} />
        <GameItemContent>
          <StartFlex height="25px" mt="10px">
            <CommonSpan
              color={colors[0]}
              fontSize="18px"
              fontWeight="bold"
              ml="15px"
            >
              {name}
            </CommonSpan>
          </StartFlex>
          <StartFlex height="12px" mt="5px">
            <CommonSpan color={colors[2]} fontSize="12px" ml="15px">
              {t('转账限额：')}
            </CommonSpan>
          </StartFlex>
          <StartFlex height="12px">
            <CommonSpan color={colors[2]} fontSize="12px" ml="15px">
              {scope1}
            </CommonSpan>
          </StartFlex>
          <StartFlex height="12px">
            <CommonSpan color={colors[2]} fontSize="12px" ml="15px">
              {scope2}
            </CommonSpan>
          </StartFlex>
          <Introduce bgc={colors[3]}>
            <CommonSpan color="white" fontSize="12px">
              {t('赔率')} {odds}
            </CommonSpan>
          </Introduce>
        </GameItemContent>
      </GameItemView>
    </>
  )
}

export const QRTransformer = ({ url }) => (
  <QRCode
    value={url}
    size={130}
    // imageSettings={{
    //   src: getImageByKeyAndLang('saomaLogo', lang),
    //   width: 21,
    //   height: 21,
    //   excavate: true
    // }}
  />
)
//参与游戏地址二维码及封面模板
export const JoinGameCover = ({ tab }) => {
  const { t } = useTranslation()
  const { hashGameMap } = useSelector(state => state.hash)
  const data = hashGameMap[tab]
  return (
    <>
      <GameCover {...data} />
      <TipText />
      {/* <CenterFlex mt="10px">
        <CommonSpan fontSize="14px" color="#333" fontWeight="bold">
          向下方地址按规定金额转账后即成功参与抽奖
        </CommonSpan>
      </CenterFlex> */}
      <CenterFlex mt="5px">
        <CommonSpan fontSize="12px" color="#333">
          {t('平台官方下注地址')}
        </CommonSpan>
        <CommonSpan fontSize="12px" color="#D9001B" fontWeight="bold">
          TRC20
        </CommonSpan>
      </CenterFlex>

      <CenterFlex>
        <div
          style={{
            background: '#fff',
            border: '1px solid #f1f1f1',
            padding: '6px',
            margin: '10px auto 0'
          }}
        >
          <QRTransformer url={data.address} />
        </div>
      </CenterFlex>

      <CenterFlex
        height="60px"
        flexDirection="column"
        mt="10px"
        onClick={() => {
          copyTextToClipboard(data.address)
          Toast.success(t('复制成功'), 1)
        }}
      >
        <CenterFlex
          height="30px"
          style={{
            border: `1px solid ${data.colors[4]}`,
            borderRadius: '8px 8px 0 0',
            background: data.colors[5]
          }}
        >
          <CommonSpan color="#333" fontSize="12px">
            {data.address}
          </CommonSpan>
        </CenterFlex>
        <CenterFlex
          height="30px"
          style={{ background: data.colors[4], borderRadius: '0 0 8px 8px' }}
        >
          <CommonSpan color="white" fontSize="12px">
            {t('点击复制')}
          </CommonSpan>
        </CenterFlex>
      </CenterFlex>
      {/* <CenterFlex mt="10px">
        <CommonSpan fontSize="12px" color="#333">
          {t('必须使用')}
          <CommonSpan fontSize="12px" color="active">
            【{t('去中心化钱包')}】
          </CommonSpan>
          转账
        </CommonSpan>
      </CenterFlex>
      <CenterFlex mt="5px">
        <CommonSpan fontSize="12px" color="#333">
          {t('请转账波场')}
        </CommonSpan>
        <CommonSpan fontSize="12px" color="#D9001B" fontWeight="bold">
          TRC20-USDT/TRX
        </CommonSpan>
      </CenterFlex> */}
    </>
  )
}

// 为什么选择我们？
export const About = () => {
  const [step, setStep] = useState(1)
  const { t } = useTranslation()
  const { lang } = useSelector(state => state.user)
  const stepData = [
    { name: t('公开透明'), img1: 'a1Img', img2: 'a1ActiveImg', step: 1 },
    { name: t('安全可靠'), img1: 'a2Img', img2: 'a2ActiveImg', step: 2 },
    { name: t('易中奖'), img1: 'a3Img', img2: 'a3ActiveImg', step: 3 },
    { name: t('专属客服'), img1: 'a4Img', img2: 'a4ActiveImg', step: 4 }
  ]

  const AboutView = styled.div`
    border-radius: 8px;
    overflow: hidden;
    box-sizing: border-box;
    background-color: #ebf1fb;
    padding: 10px;
    margin-top: 15px;
    height: 293px;
  `
  const Aone = () => {
    const { lang } = useSelector(state => state.user)
    return (
      <StartFlex flexDirection="column">
        <CenterFlex height="40px" mt="20px">
          <CommonSpan color="active" fontSize="18px" fontWeight="bold">
            {t('公开透明')}
          </CommonSpan>
        </CenterFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="20px">
          <FillImg
            src={getImageByKeyAndLang('qz', lang)}
            style={{ width: '11px', height: '14px' }}
          />
          <CommonSpan color="#333" fontSize="14px" ml="10px">
            {t('我们捍卫每个人享有公平的权力')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="20px">
          <FillImg
            src={getImageByKeyAndLang('qz', lang)}
            style={{ width: '11px', height: '14px' }}
          />
          <CommonSpan color="#333" fontSize="14px" ml="10px">
            {t(
              '区块哈希值依托于去中心化的区块链网络随机生成，任何人随时随地都可以在区块链上查询'
            )}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="20px">
          <FillImg
            src={getImageByKeyAndLang('qz', lang)}
            style={{ width: '11px', height: '14px' }}
          />
          <CommonSpan color="#333" fontSize="14px" ml="10px">
            {t('真正做到平台不可操控数据，所有记录透明有迹可查')}
          </CommonSpan>
        </StartFlex>
      </StartFlex>
    )
  }
  const Atwo = () => {
    const { lang } = useSelector(state => state.user)
    return (
      <StartFlex flexDirection="column">
        <CenterFlex height="40px" mt="10px">
          <CommonSpan color="active" fontSize="18px" fontWeight="bold">
            {t('安全可靠')}
          </CommonSpan>
        </CenterFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <FillImg
            src={getImageByKeyAndLang('qz', lang)}
            style={{ width: '11px', height: '14px' }}
          />
          <CommonSpan color="#333" fontSize="14px" ml="10px">
            {t('我们致力保障客户信息财产安全')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <FillImg
            src={getImageByKeyAndLang('qz', lang)}
            style={{ width: '11px', height: '14px' }}
          />
          <CommonSpan color="#333" fontSize="14px" ml="10px">
            {t('无需实名注册')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <FillImg
            src={getImageByKeyAndLang('qz', lang)}
            style={{ width: '11px', height: '14px' }}
          />
          <CommonSpan color="#333" fontSize="14px" ml="10px">
            {t('无需绑定任何个人信息')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <FillImg
            src={getImageByKeyAndLang('qz', lang)}
            style={{ width: '11px', height: '14px' }}
          />
          <CommonSpan color="#333" fontSize="14px" ml="10px">
            {t('无冻卡风险')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <FillImg
            src={getImageByKeyAndLang('qz', lang)}
            style={{ width: '11px', height: '14px' }}
          />
          <CommonSpan color="#333" fontSize="14px" ml="10px">
            {t('无需充值存款')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <FillImg
            src={getImageByKeyAndLang('qz', lang)}
            style={{ width: '11px', height: '14px' }}
          />
          <CommonSpan color="#333" fontSize="14px" ml="10px">
            {t('无需提款申请审核')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <FillImg
            src={getImageByKeyAndLang('qz', lang)}
            style={{ width: '11px', height: '14px' }}
          />
          <CommonSpan color="#333" fontSize="14px" ml="10px">
            {t('无打款流水限制')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <FillImg
            src={getImageByKeyAndLang('qz', lang)}
            style={{ width: '11px', height: '14px' }}
          />
          <CommonSpan color="#333" fontSize="14px" ml="10px">
            {t('平台资金池随时可查，无需担心平台资金断裂')}
          </CommonSpan>
        </StartFlex>
      </StartFlex>
    )
  }
  const Athree = () => {
    const { lang } = useSelector(state => state.user)
    return (
      <StartFlex flexDirection="column">
        <CenterFlex height="40px" mt="20px">
          <CommonSpan color="active" fontSize="18px" fontWeight="bold">
            {t('易中奖')}
          </CommonSpan>
        </CenterFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="20px">
          <FillImg
            src={getImageByKeyAndLang('qz', lang)}
            style={{ width: '11px', height: '14px' }}
          />
          <CommonSpan color="#333" fontSize="14px" ml="10px">
            {t('我们追求极简流程／快速派彩')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="20px">
          <FillImg
            src={getImageByKeyAndLang('qz', lang)}
            style={{ width: '11px', height: '14px' }}
          />
          <CommonSpan color="#333" fontSize="14px" ml="10px">
            {t('只需一个【去中心化】数字钱包，即刻参与抽奖')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="20px">
          <FillImg
            src={getImageByKeyAndLang('qz', lang)}
            style={{ width: '11px', height: '14px' }}
          />
          <CommonSpan color="#333" fontSize="14px" ml="10px">
            {t('无任何玩法、策略、设备限制，随时随地，随心所欲')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="20px">
          <FillImg
            src={getImageByKeyAndLang('qz', lang)}
            style={{ width: '11px', height: '14px' }}
          />
          <CommonSpan color="#333" fontSize="14px" ml="10px">
            {t('中奖后10秒内自动到账，游戏不间断，体验酣畅淋漓')}
          </CommonSpan>
        </StartFlex>
      </StartFlex>
    )
  }
  const TgBar = ({ title, name }) => {
    const { telegram_kf } = useSelector(state => state.hash.kf)
    const { lang } = useSelector(state => state.user)
    return (
      <CenterFlex flexDirection="column">
        <FillImg
          src={getImageByKeyAndLang('tg', lang)}
          style={{ width: '50px', height: '50px', borderRadius: '50%' }}
        />
        <CommonSpan color="#333" fontSize="12px" mt="5px">
          {t('纸飞机客服')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" mt="5px">
          {telegram_kf.replace('https://t.me/', '@')}
        </CommonSpan>
      </CenterFlex>
    )
  }
  const TgServerBar = withServer(TgBar)
  // const Server = ({ title, name }) => {
  //   return (
  //     <CenterFlex flexDirection="column">
  //       <FillImg src={getImageByKeyAndLang('cs', lang)} style={{ width: '80px', height: '80px' }} />
  //       <CommonSpan color="active" fontSize="12px" mt="10px">
  //         {t('联系客服')}
  //       </CommonSpan>
  //     </CenterFlex>
  //   )
  // }
  const Server2 = ({ title, name }) => {
    const { lang } = useSelector(state => state.user)
    return (
      <CenterFlex flexDirection="column">
        <FillImg
          src={getImageByKeyAndLang('kf', lang)}
          style={{ width: '50px', height: '50px', borderRadius: '50%' }}
        />
        <CommonSpan color="#333" fontSize="12px" mt="5px">
          {t('7x24小时')}
        </CommonSpan>
        <CommonSpan color="active" fontSize="12px" mt="5px">
          {t('在线客服')}
        </CommonSpan>
      </CenterFlex>
    )
  }
  const ServerBar2 = withServer(Server2)
  const Afour = () => {
    return (
      <StartFlex flexDirection="column">
        <CenterFlex height="40px" mt="20px">
          <CommonSpan color="active" fontSize="18px" fontWeight="bold">
            {t('专属客服')}
          </CommonSpan>
        </CenterFlex>
        <CenterFlex mt="20px" height="20px">
          <CommonSpan color="#333" fontSize="14px">
            {t('一对一讲解，高效回复')}
          </CommonSpan>
        </CenterFlex>
        <CenterFlex mt="10px" height="20px">
          <CommonSpan color="#333" fontSize="14px">
            {t('多种联系方式，供您自由选择')}
          </CommonSpan>
        </CenterFlex>
        <CenterFlex flex="1" mt="20px">
          {/* <ServerBar /> */}
          <CenterFlex flexDirection="column">
            <TgServerBar k="telegram_kf" />
          </CenterFlex>
          <CenterFlex flexDirection="column">
            <ServerBar2 />
          </CenterFlex>
        </CenterFlex>
      </StartFlex>
    )
  }

  return (
    <>
      <Title img="why" name={t('为什么选择我们')} mt="10px" />
      <BetweenFlex mt="15px">
        {stepData.map((s, i) => {
          const active = s.step === step
          return (
            <CenterFlex
              key={i}
              flexDirection="column"
              onClick={() => {
                setStep(s.step)
              }}
            >
              <CenterFlex
                style={{
                  width: '56px',
                  height: '56px',
                  position: 'relative'
                }}
              >
                <FillImg
                  src={getImageByKeyAndLang(
                    active ? 'stepBg2' : 'stepBg1',
                    lang
                  )}
                  style={{ width: '100%', height: '100%' }}
                />
                <FillImg
                  src={getImageByKeyAndLang(active ? s.img2 : s.img2, lang)}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '22px',
                    height: '22px',
                    transform: ' translate(-50%,-50%)'
                  }}
                />
              </CenterFlex>
              <CommonSpan
                fontSize="12px"
                mt="5px"
                color={active ? 'active' : '#333'}
              >
                {s.name}
              </CommonSpan>
            </CenterFlex>
          )
        })}
      </BetweenFlex>
      <AboutView>
        {/* <Afour/> */}
        {step === 1 && <Aone />}
        {step === 2 && <Atwo />}
        {step === 3 && <Athree />}
        {step === 4 && <Afour />}
      </AboutView>
    </>
  )
}

const WalltModelView = styled.div`
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  padding: 0 10px;
`
const Button = styled.span`
  width: ${p => p.w || '166px'};
  height: ${p => p.h || '40px'};
  display: inline-block;
  border-radius: ${p => p.borderRadius || '20px'};
  text-align: center;
  font-size: 12px;
  line-height: ${p => p.h || '40px'};
  background-color: ${p => p.bgc || '#e5eeff'};
  color: ${p => p.color || p.theme.colors.active};
  margin: ${p => `${p.mt || 0} ${p.mr || 0} ${p.mb || 0} ${p.ml || 0}`};
  ${p =>
    p.primary &&
    `
      background-color:${p.bgc || p.theme.colors.active} ;
      color: ${p.color || p.theme.colors.white};
    `}
`
export const WalltModelContents = ({ hideClick, setVisible2, ...props }) => {
  const { t } = useTranslation()
  return (
    <WalltModelView>
      <CommonSpan mt="10px" color="#EC808D" fontSize="12px">
        {t('无法获取您的数字货币钱包地址！')}
      </CommonSpan>
      <CommonSpan mt="5px" color="#555555" fontSize="12px">
        {t(
          '请先确认您已下载并进入Mass官方支持的其中 一个钱包并按照以下步骤操作：'
        )}
      </CommonSpan>
      <CommonSpan mt="5px" color="active" fontSize="12px">
        1、{t('打开钱包')}
      </CommonSpan>
      <CommonSpan mt="5px" color="active" fontSize="12px">
        2、{t('把钱包列表切换到波场链（TRON）；')}
      </CommonSpan>
      <CommonSpan mt="5px" color="active" fontSize="12px">
        3、{t('在Dapp中搜索“xxxxxx.com”，即可链接。')}
      </CommonSpan>
      <CenterFlex style={{ margin: '20px 0' }}>
        <Button
          onClick={() => {
            hideClick && hideClick()
          }}
        >
          {t('稍后再试')}
        </Button>
        <Button
          primary
          ml="10px"
          onClick={() => {
            hideClick && hideClick()
            setVisible2 && setVisible2(true)
          }}
        >
          {t('查看支持的钱包')}
        </Button>
      </CenterFlex>
    </WalltModelView>
  )
}
const DownloadLink = styled(CommonSpan)`
  text-decoration: underline;
  flex: 1;
  text-align: center;
`

const WalltModelContents2 = () => {
  const { t } = useTranslation()
  const { lang } = useSelector(state => state.user)

  return (
    <WalltModelView>
      <CommonSpan mt="10px" color="#555555" fontSize="12px" textAlign="center">
        {t(
          '手机中有以下任一钱包即可跟随教程进入游戏，如尚未下载任何钱包，可点选任一钱包官网先进入下载并注册您的数字货币钱包。'
        )}
      </CommonSpan>
      {/* <CommonSpan mt="5px" color="#EC808D" fontSize="12px">
        {t('注：若无法打开，请在“我的-推荐VPN”下载VPN打开。')}
      </CommonSpan> */}
      <CenterFlex height="40px">
        <CommonSpan
          textAlign="center"
          color="#333"
          fontSize="14px"
          style={{ flex: '1' }}
        >
          {t('钱包')}
        </CommonSpan>
        <CommonSpan
          textAlign="center"
          color="#333"
          fontSize="14px"
          style={{ flex: '1' }}
        >
          {t('官网')}
        </CommonSpan>
        <CommonSpan
          textAlign="center"
          color="#333"
          fontSize="14px"
          style={{ flex: '1' }}
        >
          {t('直达')}
        </CommonSpan>
      </CenterFlex>
      {walltData.map((s, i) => (
        <BetweenFlex key={i} height="40px">
          <StartFlex width="30%">
            <FillImg
              src={getImageByKeyAndLang(s.img, lang)}
              style={{ width: '30px', height: '30px' }}
            />
            <CommonSpan fontSize="12px" color="#333" ml="5px">
              {t(s.name)}
            </CommonSpan>
          </StartFlex>
          <DownloadLink
            color="active"
            fontSize="12px"
            onClick={() => {
              window._open(s.url, '_blank')
            }}
          >
            {s.showSite}
          </DownloadLink>
          <Button
            w="96px"
            h="30px"
            borderRadius="15px"
            onClick={() => {
              // navigate(`/tutorial`, { state: { type: s.type } })
              window._open(s.download, '_blank')
            }}
          >
            {t('直达下载')}
          </Button>
        </BetweenFlex>
      ))}
      <CenterFlex
        flexDirection="column"
        style={{
          padding: '0 10px 10px',
          margin: '10px 0'
        }}
      >
        <TipText />
      </CenterFlex>
    </WalltModelView>
  )
}

const StepView = styled.div`
  border-radius: 8px;
  overflow: hidden;
  box-sizing: border-box;
  background-color: #ebf1fb;
  padding: 10px;
  margin-top: 15px;
`
const Sone = () => {
  const { t } = useTranslation()
  const { lang } = useSelector(state => state.user)
  return (
    <StepView>
      <CenterFlex>
        <CommonSpan fontSize="14px" fontWeight="bold" color="#333">
          {t('数字币【去中心化】钱包下载地址')}
        </CommonSpan>
      </CenterFlex>
      <BetweenFlex
        height="40px"
        mt="10px"
        style={{ background: '#4080ff', borderRadius: '8px 8px 0 0' }}
      >
        <CommonSpan
          fontSize="12px"
          color="white"
          width="35%"
          textAlign="center"
        >
          {t('平台')}
        </CommonSpan>
        <CommonSpan
          fontSize="12px"
          color="white"
          width="33%"
          textAlign="center"
        >
          {t('网址')}
        </CommonSpan>
        <CommonSpan
          fontSize="12px"
          color="white"
          width="32%"
          textAlign="center"
        >
          {t('直达')}
        </CommonSpan>
      </BetweenFlex>
      {walltData.map((s, i) => (
        <BetweenFlex
          height="40px"
          style={{
            background: i % 2 === 0 ? '#d6ddec' : '#f3f7ff',
            borderRadius: i >= walltData.length - 1 ? '0 0 8px 8px' : '0'
          }}
          key={i}
        >
          <StartFlex width="36%">
            <FillImg
              src={getImageByKeyAndLang(s.img, lang)}
              width="24px"
              height="24px"
              ml="10px"
              style={{ borderRadius: '3px' }}
            />
            <CommonSpan fontSize="12px" color="#333" ml="5px">
              {t(s.name)}
            </CommonSpan>
          </StartFlex>
          <CommonSpan
            fontSize="12px"
            color="active"
            width="32%"
            textAlign="center"
            style={{ textDecoration: 'underline' }}
            onClick={() => {
              window._open(s.url, '_blank')
            }}
          >
            {s.showSite}
          </CommonSpan>
          <CommonSpan
            fontSize="12px"
            color="active"
            width="32%"
            textAlign="center"
            // style={{ textDecoration: 'underline' }}
            onClick={() => {
              // navigate(`/tutorial`, { state: { type: s.type } })
              window._open(s.download, '_blank')
            }}
          >
            {t('直达下载')}
          </CommonSpan>
        </BetweenFlex>
      ))}
      <TipText />
    </StepView>
  )
}
const STwo = () => {
  const { t } = useTranslation()
  const { lang } = useSelector(state => state.user)
  return (
    <StepView>
      <CenterFlex>
        <CommonSpan fontSize="14px" fontWeight="bold" color="#333">
          {t('购买虚拟币')}
        </CommonSpan>
      </CenterFlex>
      <BetweenFlex
        height="40px"
        mt="10px"
        style={{ background: '#4080ff', borderRadius: '8px 8px 0 0' }}
      >
        <CommonSpan
          fontSize="12px"
          color="white"
          width="34%"
          textAlign="center"
        >
          {t('平台')}
        </CommonSpan>
        <CommonSpan
          fontSize="12px"
          color="white"
          width="33%"
          textAlign="center"
        >
          {t('网址')}
        </CommonSpan>
        <CommonSpan
          fontSize="12px"
          color="white"
          width="33%"
          textAlign="center"
        >
          {t('教程')}
        </CommonSpan>
      </BetweenFlex>
      {exchangeWalltData.map((s, i) => (
        <BetweenFlex
          height="40px"
          style={{
            background: i % 2 === 0 ? '#d6ddec' : '#f3f7ff',
            borderRadius:
              i >= exchangeWalltData.length - 1 ? '0 0 8px 8px' : '0'
          }}
          key={i}
        >
          <StartFlex width="34%">
            <FillImg
              src={getImageByKeyAndLang(s.img, lang)}
              width="24px"
              height="24px"
              ml="20px"
              style={{ borderRadius: '3px' }}
            />
            <CommonSpan fontSize="12px" color="#333" ml="5px">
              {t(s.name)}
            </CommonSpan>
          </StartFlex>
          <CommonSpan
            fontSize="12px"
            color="active"
            width="33%"
            textAlign="center"
            style={{ textDecoration: 'underline' }}
            onClick={() => {
              window._open(s.url, '_blank')
            }}
          >
            {s.showSite}
          </CommonSpan>
          <CommonSpan
            fontSize="12px"
            color="active"
            width="33%"
            textAlign="center"
            onClick={() => {
              window._open(s.tutorialLink, '_blank')
            }}
          >
            {t('查看教程')}
          </CommonSpan>
        </BetweenFlex>
      ))}
    </StepView>
  )
}
export const STwoBuy = () => {
  const { t } = useTranslation()
  const { lang } = useSelector(state => state.user)
  return (
    <CenterFlex flexDirection="column" padding="10px">
      <StartFlex flexDirection="column" style={{ alignItems: 'flex-start' }}>
        <CommonSpan fontSize="12px" color="#333">
          {t(
            `在任意交易所中购买USDT和TRX，然后将其转入${CONFIG.site_name}哈希支持的数字货币钱包，即可参与游戏。`
          )}
        </CommonSpan>
        <CommonSpan fontSize="12px" color="#EC808D" mt="1">
          {t('注：若无法打开，请在“我的-推荐VPN”下载VPN打开。')}
        </CommonSpan>
      </StartFlex>
      <BetweenFlex
        height="40px"
        mt="10px"
        bg="active"
        borderRadius="8px 8px 0 0"
      >
        <CommonSpan
          fontSize="14px"
          color="white"
          width="34%"
          textAlign="center"
        >
          {t('推荐交易所')}
        </CommonSpan>
        <CommonSpan
          fontSize="14px"
          color="white"
          width="33%"
          textAlign="center"
        >
          {t('官网')}
        </CommonSpan>
        <CommonSpan
          fontSize="14px"
          color="white"
          width="33%"
          textAlign="center"
        >
          {t('去购买')}
        </CommonSpan>
      </BetweenFlex>
      {exchangeWalltData.map((s, i) => (
        <BetweenFlex
          height="40px"
          style={{
            background: i % 2 === 0 ? '#d6ddec' : '#f3f7ff',
            borderRadius:
              i >= exchangeWalltData.length - 1 ? '0 0 8px 8px' : '0'
          }}
          key={i}
        >
          <StartFlex width="34%">
            <FillImg
              src={getImageByKeyAndLang(s.img, lang)}
              width="24px"
              height="24px"
              ml="20px"
              style={{ borderRadius: '3px' }}
            />
            <CommonSpan fontSize="12px" color="#333" ml="5px">
              {t(s.name)}
            </CommonSpan>
          </StartFlex>
          <CommonSpan
            fontSize="12px"
            color="active"
            width="33%"
            textAlign="center"
            style={{ textDecoration: 'underline' }}
            onClick={() => {
              window._open(s.url, '_blank')
            }}
          >
            {s.showSite}
          </CommonSpan>
          <CommonSpan
            fontSize="12px"
            color="active"
            width="33%"
            textAlign="center"
            onClick={() => {
              window._open(s.tutorialLink, '_blank')
            }}
          >
            {t('点击进入')}
          </CommonSpan>
        </BetweenFlex>
      ))}
    </CenterFlex>
  )
}

const SFour = () => {
  const { t } = useTranslation()
  return (
    <StepView>
      <CenterFlex>
        <CommonSpan fontSize="16px" color="#333" fontWeight="bold">
          {t('结果查询教程')}
        </CommonSpan>
      </CenterFlex>
      <CenterFlex
        bg="active"
        color="white"
        fontSize="12px"
        borderRadius="6px"
        height="40px"
        mt="10px"
        onClick={() => {
          navigate('/winning_inquiry_tutorial?type=tronscan')
        }}
      >
        tronscan.io {t('查询教程')}
      </CenterFlex>
      <CenterFlex
        bg="active"
        color="white"
        fontSize="12px"
        borderRadius="6px"
        height="40px"
        mt="10px"
        onClick={() => {
          navigate('/winning_inquiry_tutorial?type=tokenview')
        }}
      >
        tokenview.com {t('查询教程')}
      </CenterFlex>
      <CenterFlex
        bg="active"
        color="white"
        fontSize="12px"
        borderRadius="6px"
        height="40px"
        mt="10px"
        onClick={() => {
          navigate('/winning_inquiry_tutorial?type=wallet')
        }}
      >
        {t('钱包查询教程')}
      </CenterFlex>
      <CenterFlex
        bg="active"
        color="white"
        fontSize="12px"
        borderRadius="6px"
        height="40px"
        mt="10px"
        onClick={() => {
          navigate('/winning_inquiry_tutorial?type=platform')
        }}
      >
        {t('平台查询教程')}
      </CenterFlex>
      <BetweenFlex height="40px">
        <CommonSpan
          color="active"
          fontSize="12px"
          onClick={() => {
            window._open('https://tronscan.io/#/', '_blank')
          }}
        >
          {t('进入')} tronscan.io {t('查询')}
        </CommonSpan>
        <CommonSpan
          color="active"
          fontSize="12px"
          onClick={() => {
            window._open('https://tokenview.io', '_blank')
          }}
        >
          {t('进入')} tokenview.io {t('查询')}
        </CommonSpan>
      </BetweenFlex>
    </StepView>
  )
}

const RelatedDownloadsItem = ({ name, url }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex
      style={{
        width: '70%',
        height: '40px',
        background: '#ebf1fb',
        borderRadius: '8px',
        margin: '5px auto'
      }}
      onClick={() => {
        window._open(url, '_blank')
      }}
    >
      <CommonSpan color="active" fontSize="12px" fontWeight="bold">
        {t(name)}：{t('点击下载')}
      </CommonSpan>
    </CenterFlex>
  )
}
export const RelatedDownloads = () => {
  const { t } = useTranslation()
  return (
    <>
      <CenterFlex>
        <CommonSpan color="#333" fontSize="14px" fontWeight="bold">
          {t('VPN软件推荐')}
        </CommonSpan>
      </CenterFlex>
      <RelatedDownloadsItem name={'顺丰VPN'} url={'https://usu92.com/'} />
      <CenterFlex>
        <CommonSpan color="#333" fontSize="14px" fontWeight="bold">
          {t('官方推荐钱包下载')}
        </CommonSpan>
      </CenterFlex>
      <RelatedDownloadsItem
        name={'tronlink钱包'}
        url={'https://www.tronlink.org/'}
      />
      <RelatedDownloadsItem
        name={'imToken钱包'}
        url={'https://token.im/download'}
      />
      <RelatedDownloadsItem
        name={'tokenpocket钱包'}
        url={'https://tokenpocket.pro/'}
      />
      <CenterFlex>
        <CommonSpan color="#333" fontSize="14px" fontWeight="bold">
          {t('其它下载')}
        </CommonSpan>
      </CenterFlex>
      <RelatedDownloadsItem name={'Telegram'} url={'https://telegram.org/'} />
    </>
  )
}
//参与流程
export const JoinProcess = () => {
  const [visible, setVisible] = useState(false)
  const [step, setStep] = useState(1)
  const { t } = useTranslation()
  const { lang } = useSelector(state => state.user)
  const stepData = [
    { name: t('注册钱包'), img1: 's1Img', img2: 's1ActiveImg', step: 1 },
    { name: t('购买虚拟币'), img1: 's2Img', img2: 's2ActiveImg', step: 2 },
    { name: t('参与游戏'), img1: 's3Img', img2: 's3ActiveImg', step: 3 },
    { name: t('中奖查询'), img1: 's4Img', img2: 's4ActiveImg', step: 4 },
    { name: t('中奖回款'), img1: 's5Img', img2: 's5ActiveImg', step: 5 }
  ]
  return (
    <>
      <Title img="cylc" name={t('参与流程')} mt="10px" />
      <CenterFlex mt="10px" onClick={() => setVisible(true)}>
        <CommonSpan fontSize="12px" color="#EC808D">
          {t('若无法打开以下网站，可以使用官方VPN')}
        </CommonSpan>
        <CommonSpan fontSize="12px" color="active">
          {t('【相关软件下载】')}
        </CommonSpan>
      </CenterFlex>
      <BetweenFlex mt="15px">
        {stepData.map((s, i) => {
          const active = s.step === step
          return (
            <CenterFlex
              key={i}
              flexDirection="column"
              onClick={() => {
                setStep(s.step)
              }}
            >
              <CenterFlex
                style={{
                  width: '56px',
                  height: '56px',
                  position: 'relative'
                }}
              >
                <FillImg
                  src={getImageByKeyAndLang(
                    active ? 'stepBg2' : 'stepBg1',
                    lang
                  )}
                  style={{ width: '100%', height: '100%' }}
                />
                <FillImg
                  src={getImageByKeyAndLang(active ? s.img2 : s.img2, lang)}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '10px',
                    height: '16px',
                    transform: ' translate(-50%,-50%)'
                  }}
                />
              </CenterFlex>
              <CommonSpan
                fontSize="12px"
                mt="5px"
                color={active ? 'active' : '#333'}
              >
                {s.name}
              </CommonSpan>
            </CenterFlex>
          )
        })}
      </BetweenFlex>
      {step === 1 && <Sone />}
      {step === 2 && <STwo />}

      {step === 4 && <SFour />}

      <MessageModelBottom
        mask={visible}
        model={visible}
        title={t('相关下载')}
        buttonShow={false}
        Contents={RelatedDownloads}
        hideMaskClick={() => setVisible(false)}
        hideClick={() => setVisible(false)}
        style={{
          width: '100%',
          height: 'auto',
          background: '#fff'
        }}
      />
    </>
  )
}

//去中心化钱包
export const Wallt = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  return (
    <CenterFlex
      mt="10px"
      onClick={() => {
        dispatch(
          setShowModal({
            type: 'WalltModelContents2'
          })
        )
      }}
    >
      <CommonSpan color="silver" fontSize="12px">
        {t('必须使用')}
      </CommonSpan>
      <CommonSpan color="active" fontSize="12px">
        {t('【去中心化钱包】')}
      </CommonSpan>
      <CommonSpan color="silver" fontSize="12px">
        {t('转账，')}
      </CommonSpan>
      <CommonSpan color="active" fontSize="12px">
        {t('点击查看')}
      </CommonSpan>
      <CommonSpan color="silver" fontSize="12px">
        {t('官方推荐钱包')}
      </CommonSpan>
    </CenterFlex>
  )
}

const BetAddressLayout = styled(CenterFlex)`
  height: 237px;
  background: #4080ff;
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 4;
  border-radius: 16px 16px 0 0;
  flex-direction: column;
  padding: 0 10px;
`
const BetAddressView = styled(CenterFlex)`
  height: 40px;
  background: #fff;
  border-radius: 20px;
  margin: 5px auto;
`

const ToastCopyView = styled(CenterFlex)`
  width: 90%;
  height: 120px;
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 2;
  transform: translate(-50%, -50%);
  overflow: hidden;
`
const ToastCopyContent = styled(CenterFlex)`
  width: 100%;
  height: 100%;
  position: absolute;
  top: 120px;
  bottom: 0;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.8);
  animation: toast 3s;
  @keyframes toast {
    0% {
      top: 120px;
    }
    10% {
      top: 0;
    }
    90% {
      top: 0;
    }
    100% {
      top: 120px;
    }
  }
`

export const ToastCopy = ({ name, scope1, scope2, setShow }) => {
  const { t } = useTranslation()
  return (
    <ToastCopyView>
      <ToastCopyContent
        flexDirection="column"
        onAnimationEnd={() => {
          setShow(false)
        }}
      >
        <CommonSpan lineHeight="20px" color="white" fontSize="14px">
          {t('投注地址复制成功！')}
        </CommonSpan>
        <CommonSpan lineHeight="20px" color="white" fontSize="14px">
          {t('您投注的游戏为：【')}
          <CommonSpan
            lineHeight="20px"
            color="#FAFF00"
            fontSize="14px"
            fontWeight="bold"
          >
            {t(name)}
          </CommonSpan>
          {t('】，投注限额为：')}
        </CommonSpan>
        <CommonSpan lineHeight="20px" color="white" fontSize="14px">
          {scope1}
        </CommonSpan>
        <CommonSpan lineHeight="20px" color="white" fontSize="14px">
          {scope2}
        </CommonSpan>
      </ToastCopyContent>
    </ToastCopyView>
  )
}

//投注地址
const BetAddressExpand = ({ data, show, setShow, setType }) => {
  const { name, address } = data
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { lang } = useSelector(state => state.user)
  return (
    <BetAddressLayout style={{ height: 'auto' }}>
      <FillImg
        src={getImageByKeyAndLang('real_inner', lang)}
        width="100%"
        height="auto"
      />
      <CommonSpan color="#FAFF00" fontSize="18px" fontWeight="bold" mb="5px">
        {t('买【')}
        {t(name)}
        {t('】投注地址')}
      </CommonSpan>
      <BetAddressView
        onClick={() => {
          dispatch(
            setShowModal({
              type: 'BetQrcode'
            })
          )
        }}
      >
        <CommonSpan color="active" fontSize="12px" fontWeight="bold" mr="10px">
          {address}
        </CommonSpan>
        <FillImg
          src={getImageByKeyAndLang('saoma', lang)}
          style={{ width: '22px', height: '22px' }}
        />
      </BetAddressView>
      <CenterFlex height="40px">
        <CenterFlex
          width="126px"
          border="1px solid #fff"
          borderRadius="20px"
          mr="10px"
          bg="rgba(255,255,255,0.2)"
          onClick={() => {
            navigate('/exchange')
          }}
        >
          <FillImg
            src={require('../../assets/img/exchange/c1.png')}
            width="20px"
            height="20px"
          />
          <CommonSpan color="white" fontSize="14px" ml="5px">
            {t('货币互换')}
          </CommonSpan>
        </CenterFlex>
        <BetAddressView
          style={{ width: '126px', margin: '0' }}
          onClick={() => {
            copyTextToClipboard(address)
            // Toast.success(t('复制成功'), 1.5)
            setShow(true)
          }}
        >
          <Icon
            className="icon-copy"
            style={{ fontSize: '16px', color: '#4080ff' }}
          />
          <CommonSpan color="active" fontSize="12px" ml="10px">
            {t('一键复制')}
          </CommonSpan>
        </BetAddressView>
      </CenterFlex>
      <TipText yellow />
      <CenterFlex height="auto" padding="10px 0 10px">
        <FillImg
          src={require('assets/bet/toTop.png')}
          style={{ width: '16px', height: '16px' }}
          onClick={() => {
            setType('BetAddressFold')
          }}
        />
      </CenterFlex>
    </BetAddressLayout>
  )
}
const BetAddressFold = ({ data, show, setShow, setType }) => {
  const { name, address } = data
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { lang } = useSelector(state => state.user)
  return (
    <BetAddressLayout style={{ height: 'auto' }}>
      <BetweenFlex height="30px" mt="5px">
        <CommonSpan color="#FAFF00" fontSize="16px" fontWeight="bold">
          {t('买【')}
          {t(name)}
          {t('】投注地址')}
        </CommonSpan>
        <StartFlex
          width="auto"
          onClick={() => {
            navigate('/exchange')
          }}
        >
          <FillImg
            src={require('../../assets/img/exchange/c1.png')}
            width="16px"
            height="16px"
          />
          <CommonSpan color="white" fontSize="14px" ml="5px">
            {t('货币互换')}
          </CommonSpan>
        </StartFlex>
      </BetweenFlex>
      <BetweenFlex height="30px">
        <BetweenFlex
          borderRadius="15px 0 0 15px"
          bg="#fff"
          padding="0 10px"
          onClick={() => {
            dispatch(
              setShowModal({
                type: 'BetQrcode'
              })
            )
          }}
        >
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {address}
          </CommonSpan>
          <FillImg
            src={getImageByKeyAndLang('saoma', lang)}
            style={{ width: '18px', height: '18px' }}
          />
        </BetweenFlex>
        <CenterFlex
          width="80px"
          borderRadius="0 15px 15px 0"
          bg="#e1f1ff"
          onClick={() => {
            copyTextToClipboard(address)
            setShow(true)
          }}
        >
          <Icon
            className="icon-copy"
            style={{ fontSize: '14px', color: '#4080ff' }}
          />
          <CommonSpan color="active" fontSize="12px" ml="5px">
            {t('复制')}
          </CommonSpan>
        </CenterFlex>
      </BetweenFlex>
      <CenterFlex height="auto" padding="5px 0 10px">
        <FillImg
          src={require('assets/bet/toBottom.png')}
          style={{ width: '16px', height: '16px' }}
          onClick={() => {
            setType('BetAddressExpand')
          }}
        />
      </CenterFlex>
    </BetAddressLayout>
  )
}
const BetAddressMap = {
  BetAddressFold,
  BetAddressExpand
}
export const BetAddress = ({ data }) => {
  const [type, setType] = useState('BetAddressFold')
  const [show, setShow] = useState(false)
  const Component = BetAddressMap[type]
  return (
    <>
      <Component data={data} setType={setType} show={show} setShow={setShow} />
      <PopupKit show={show} setShow={setShow} data={data} />
    </>
  )
}

//常见问题
export const CommonProblem = () => {
  const { t } = useTranslation()
  const CommonProblemView = styled.div`
    border-radius: 8px;
    overflow: hidden;
    box-sizing: border-box;
    background-color: #ebf1fb;
    padding: 10px;
    margin-top: 15px;
  `
  return (
    <>
      <Title img="cjwt" name={t('常见问题')} mt="10px" />
      <CommonProblemView>
        <StartFlex mt="10px">
          <CommonSpan
            color="#EC808D"
            fontSize="12px"
            fontWeight="bold"
            lineHeight="20px"
          >
            Q1：{t('什么是区块哈希值（Block Hash）？')}
          </CommonSpan>
        </StartFlex>
        <StartFlex>
          <CommonSpan color="#333" fontSize="12px" lineHeight="20px">
            {t(
              '区块哈希值是一段数据的DNA，每个区块哈希值都是唯一的、随机的且不可破解的。'
            )}
          </CommonSpan>
        </StartFlex>
      </CommonProblemView>
      <CommonProblemView>
        <StartFlex mt="10px">
          <CommonSpan
            color="#EC808D"
            fontSize="12px"
            fontWeight="bold"
            lineHeight="20px"
          >
            Q2：{t('什么是区块链？')}
          </CommonSpan>
        </StartFlex>
        <StartFlex>
          <CommonSpan color="#333" fontSize="12px" lineHeight="20px">
            {t(
              '区块链从本质上讲，它是一个共享数据库，存储于其中的数据或信息。具有不可伪造、全程留痕、可以追溯、公开透明、集体维护等特征。'
            )}
          </CommonSpan>
        </StartFlex>
      </CommonProblemView>
      <CommonProblemView>
        <StartFlex mt="10px">
          <CommonSpan
            color="#EC808D"
            fontSize="12px"
            fontWeight="bold"
            lineHeight="20px"
          >
            Q3：{t('什么是去中心化钱包？为什么去中心化钱包？')}
          </CommonSpan>
        </StartFlex>
        <StartFlex>
          <CommonSpan color="#333" fontSize="12px" lineHeight="20px">
            {t(
              '相对于私钥掌握在第三方服务商手中的中心化钱包（交易所），去中心化钱包的私钥则由用户自己保存，资产存储在区块链上，用户是真正的数字货币的持有者，钱包只是帮助用户管理链上资产和读取区块链数据的一个工具，所以也就无法控制、窃取、转移你的资产。'
            )}
          </CommonSpan>
        </StartFlex>
      </CommonProblemView>
      <CommonProblemView>
        <StartFlex mt="10px">
          <CommonSpan
            color="#EC808D"
            fontSize="12px"
            fontWeight="bold"
            lineHeight="20px"
          >
            Q4：{t('为什么我会连续中奖或不中奖？')}
          </CommonSpan>
        </StartFlex>
        <StartFlex>
          <CommonSpan color="#333" fontSize="12px" lineHeight="20px">
            {t(
              '同时随机事件会遵大数定律（在试验不变的条件下，重复试验多次，随机事件的频率近似于它的概率大数定律定义），在转账频次不断增加的情况下，中奖与不中奖的概率会趋于一个稳定值。所以请您继续转账，随着转账频次增加则中奖总概率会提升。'
            )}
          </CommonSpan>
        </StartFlex>
      </CommonProblemView>
      <CommonProblemView>
        <StartFlex mt="10px">
          <CommonSpan
            color="#EC808D"
            fontSize="12px"
            fontWeight="bold"
            lineHeight="20px"
          >
            Q5：{t('为什么会延迟到帐？')}
          </CommonSpan>
        </StartFlex>
        <StartFlex>
          <CommonSpan color="#333" fontSize="12px" lineHeight="20px">
            {t(
              '由于区块链技术为了保证资金的安全性，会进行多次核算，比对，确认。所以计算速度较慢，但是贵在安全。'
            )}
          </CommonSpan>
        </StartFlex>
      </CommonProblemView>
      <CommonProblemView>
        <StartFlex mt="10px">
          <CommonSpan
            color="#EC808D"
            fontSize="12px"
            fontWeight="bold"
            lineHeight="20px"
          >
            Q6：{t('我该选哪一个USDT的类型选项？')}
          </CommonSpan>
        </StartFlex>
        <StartFlex>
          <CommonSpan color="#333" fontSize="12px" lineHeight="20px">
            {t(
              `本平台是基于波场TRC20技术。 所${CONFIG.site_name}哈希的转账地址是属于USDT-TRC20，您应该选择USDT-TRC20；如果您选择了其他类型，${CONFIG.site_name}哈希则无法收到您的USDT，这会造成您和${CONFIG.site_name}哈希双方的损失。`
            )}
          </CommonSpan>
        </StartFlex>
      </CommonProblemView>
    </>
  )
}

const Exchange = () => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { lang } = useSelector(state => state.user)
  return (
    <CenterFlex flexDirection="column">
      <CommonSpan color="#D9001B" fontSize="16px" fontWeight="bold">
        {t('禁止使用以下交易所进行投注：')}
      </CommonSpan>
      <AroundFlex mt="20px">
        {exchangeWalltData.map((s, i) => (
          <CenterFlex key={i} flexDirection="column">
            <FillImg
              src={getImageByKeyAndLang(s.img, lang)}
              style={{ width: '44px', height: '44px' }}
            />
            <CommonSpan color="#333" fontSize="14px" mt="10px">
              {s.name}
            </CommonSpan>
          </CenterFlex>
        ))}
      </AroundFlex>
      <FillImg
        src={getImageByKeyAndLang('tips1', lang)}
        style={{ margin: '20px 0', height: '16px', width: 'auto' }}
        onClick={() => {
          dispatch(
            setShowModal({
              type: 'WalltModelContents2'
            })
          )
        }}
      />
    </CenterFlex>
  )
}
export const TipText = ({ yellow }) => {
  const dispatch = useDispatch()
  const { lang } = useSelector(state => state.user)
  return (
    <CenterFlex flexDirection="column" mt="10px" height="40px">
      <FillImg
        src={
          yellow
            ? getImageByKeyAndLang('tips3', lang)
            : getImageByKeyAndLang('tips1', lang)
        }
        height="16px"
        width="auto"
        onClick={() => {
          dispatch(
            setShowModal({
              type: 'WalltModelContents2'
            })
          )
        }}
      />
      <FillImg
        src={
          yellow
            ? getImageByKeyAndLang('tips4', lang)
            : getImageByKeyAndLang('tips2', lang)
        }
        height="16px"
        width="auto"
        mt="10px"
        onClick={() => {
          dispatch(
            setShowModal({
              type: 'Exchange'
            })
          )
        }}
      />
    </CenterFlex>
  )
}

//官方推荐去中心化钱包弹窗和中心话钱包
export const WalltModel = () => {
  const { visible, type } = useSelector(state => state.ui)
  const { t } = useTranslation()
  const dispatch = useDispatch()
  return (
    <>
      <MessageModelBottom
        mask={visible && type === 'WalltModelContents2'}
        model={visible && type === 'WalltModelContents2'}
        title={t('官方推荐【去中心化】钱包')}
        buttonShow={false}
        Contents={WalltModelContents2}
        hideMaskClick={() => {
          dispatch(setVisible(false))
        }}
        hideClick={() => {
          dispatch(setVisible(false))
        }}
        style={{
          width: '100%',
          height: 'auto',
          background: '#fff'
        }}
      />
      <MessageModelBottom
        mask={visible && type === 'Exchange'}
        model={visible && type === 'Exchange'}
        title=" "
        buttonShow={false}
        Contents={Exchange}
        hideMaskClick={() => {
          dispatch(setVisible(false))
        }}
        hideClick={() => {
          dispatch(setVisible(false))
        }}
        style={{
          width: '100%',
          height: 'auto',
          background: '#fff'
        }}
      />
    </>
  )
}

export const BetQrcode = ({ address, name, ...props }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { lang } = useSelector(state => state.user)
  return (
    <div style={{ padding: '10px', position: 'relative' }}>
      <BetweenFlex padding="0 10px">
        <CenterFlex>
          <CommonSpan color="active" fontSize="16px" fontWeight="bolder">
            {t('买')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="16px" fontWeight="bolder">
            【{t(name)}】
          </CommonSpan>
          <CommonSpan color="active" fontSize="16px" fontWeight="bolder">
            {t('投注地址二维码')}
          </CommonSpan>
        </CenterFlex>
        <div style={{ position: 'absolute', right: '16px', top: '8px' }}>
          <Icon
            className="icon-guanbi"
            color="#333"
            style={{ fontSize: '22px' }}
            onClick={() => props.hideMaskClick && props.hideMaskClick()}
          />
        </div>
      </BetweenFlex>
      <CenterFlex mt="10px" mb="10px">
        <FillImg src={getImageByKeyAndLang('real', lang)} />
      </CenterFlex>
      <CenterFlex>
        <QRTransformer url={address} />
      </CenterFlex>
      <CenterFlex mt="10px">
        <ColumnFlex>
          <div
            style={{
              width: '90%',
              border: '1px solid #c6c6c6',
              borderRadius: '12px',
              height: '30px',
              padding: '0px 6px'
            }}
          >
            <BetweenFlex>
              <CommonSpan fontSize="12px">{address}</CommonSpan>
              <StartFlex
                style={{ justifyContent: 'flex-end' }}
                onClick={() => {
                  copyTextToClipboard(address)
                  Toast.success(t('复制成功'), 1.5)
                }}
              >
                <img
                  src={getImageByKeyAndLang('copy', lang)}
                  style={{
                    width: '14px',
                    height: '14px',
                    filter:
                      'invert(43%) sepia(55%) saturate(3117%) hue-rotate(206deg) brightness(101%) contrast(101%)'
                  }}
                  alt="copy"
                />
                <CommonSpan fontSize="12px" color="active">
                  {t('复制')}
                </CommonSpan>
              </StartFlex>
            </BetweenFlex>
          </div>
        </ColumnFlex>
      </CenterFlex>
      <CenterFlex
        fontSize="12px"
        color="#70B603"
        height="20px"
        mt="10px"
        onClick={() => {
          dispatch(
            setShowModal({
              type: 'WalltModelContents2'
            })
          )
        }}
      >
        {t('本站游戏仅支持所有【去中心化钱包】转账')}
      </CenterFlex>
      <CenterFlex
        fontSize="12px"
        color="#EC808D"
        height="20px"
        onClick={() => {
          dispatch(
            setShowModal({
              type: 'Exchange'
            })
          )
        }}
      >
        {t('禁止使用【交易所】转账。')}
      </CenterFlex>
    </div>
  )
}

export const PopupKit = ({ show, setShow, data }) => {
  const { name, game_name, address } = data
  const { visible, type } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  return (
    <>
      {show && (
        <ToastCopy name={name} address={address} setShow={setShow} {...data} />
      )}
      <MessageModelBottom
        mask={visible && type === 'BetQrcode'}
        model={visible && type === 'BetQrcode'}
        buttonShow={false}
        Contents={BetQrcode}
        address={address}
        name={game_name}
        headStyle={{
          display: 'none'
        }}
        hideMaskClick={() => {
          dispatch(setVisible(false))
        }}
        hideClick={() => {
          dispatch(setVisible(false))
        }}
        style={{
          width: '100%',
          height: 'auto',
          background: '#fff'
        }}
      />
      <WalltModel />
    </>
  )
}
