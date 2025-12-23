import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import FillImg from '../../components/Img'
import { Header } from '../../components/Header'
import * as queryString from 'query-string'
import CenterFlex, { StartFlex } from '../../components/Flex'
import { useTranslation } from 'react-i18next'
import { walltData } from 'data/home'

const importAll = r => {
  const images = {}
  r.keys().forEach((item, index) => {
    images[item.replace('./', '')] = r(item)
  })
  return images
}

const IMAGES = {
  sfvpn: importAll(
    require.context(
      '../../assets/img/help/wallet/sfvpn',
      false,
      /\.(png|jpe?g|svg)$/
    )
  ),
  tokenpocket: importAll(
    require.context(
      '../../assets/img/help/wallet/tokenpocket',
      false,
      /\.(png|jpe?g|svg)$/
    )
  ),
  bitpie: importAll(
    require.context(
      '../../assets/img/help/wallet/bitpie',
      false,
      /\.(png|jpe?g|svg)$/
    )
  ),
  im: importAll(
    require.context(
      '../../assets/img/help/wallet/im',
      false,
      /\.(png|jpe?g|svg)$/
    )
  ),
  tronlink: importAll(
    require.context(
      '../../assets/img/help/wallet/tronlink',
      false,
      /\.(png|jpe?g|svg)$/
    )
  ),
  ownbit: importAll(
    require.context(
      '../../assets/img/help/wallet/ownbit',
      false,
      /\.(png|jpe?g|svg)$/
    )
  ),
  trust: importAll(
    require.context(
      '../../assets/img/help/wallet/trust',
      false,
      /\.(png|jpe?g|svg)$/
    )
  ),
  okx: importAll(
    require.context(
      '../../assets/img/help/wallet/okx',
      false,
      /\.(png|jpe?g|svg)$/
    )
  )
}

const TUTORIAL_TEXT = {
  sfvpn: [''],
  tokenpocket: [
    `进入TokenPocket钱包官网（<a href='https://www.tokenpocket.pro/'>https://www.tokenpocket.pro/</a>），下载TP钱包`,
    `打开“Token Pocket 钱包”`,
    `点击“我没有钱包”`,
    `点击”波场”`,
    `接收并输入验证码，点击”继续”`,
    `填写相关信息，勾选“我已仔细阅读并同意《用户协议》”，然后点击“创建钱包”`,
    `点击“我知道了”`,
    `勾选“三个安全点选项”，勾选“我知道了”`,
    `记录好“备份助记词”（此页面与大多数钱包一样，被禁止使用截图功能），请另用手机拍下此页面、手抄到纸张上等方法记录下助记词，然后点击“备份完成，进行验证”`,
    `按顺序点击“备份助记词”，然后点击“确认”。`,
    `钱包创建成功，然后点击“我知道了”。`,
    `再次点击“我知道了”。`,
    `点击“关闭图标”，关闭钱包列表弹窗`,
    `点击“+”`,
    `点击“+”，添加USDT，然后点击右上角“取消”，回到资产页面`,
    `添加USDT成功`,
    `进入平台，点击进入任一游戏`,
    `点击“一键复制”投注地址`,
    `回到TokenPocket钱包，点击“TRX”或“USDT”，此处以“TRX”为例`,
    `点击底部“转账”按钮`,
    `点击底部“直接转张”按钮`,
    `“输入或粘贴”刚刚复制的投注地址，输入“转账数量”，点击“确认”`,
    `确定交易信息无误后，点击“确认支付”`,
    `输入“钱包密码”，点击“确认”`,
    `看到此提示代表投注成功，等待开奖即可`
  ],
  bitpie: [
    `进入比特派钱包官网（<a href='https://bitpie.com/'>https://bitpie.com/</a>），下载比特派钱包`,
    `打开比特派钱包`,
    `点击“创建钱包”`,
    `点击“已了解，开始备份”`,
    `点击“我知道了”`,
    `点击“我知道了”`,
    `记录好助记词，点击“我已抄好，去验证”`,
    `按顺序点击助记词，然后点击“确认”`,
    `设置“密码”`,
    `选择“USDT-TRC20”，然后点击“确认”`,
    `选择“USDT-TRC20”`,
    `按提示点击“下一步”，最后点击“我知道了”`,
    `进入平台，点击进入任一游戏`,
    `点击“一键复制”投注地址`,
    `回到比特派钱包选择“USDT-TRX20”或“TRX”，此处以TRX为例`,
    `点击“转账”`,
    `在“收款地址”输入或粘贴投注地址，输入“转账数量”，然后点击“下一步”`,
    `点击“我知道了”`,
    `确认支付信息无误后，点击“确认”`,
    `输入“密码”`,
    `投注成功，等待开奖即可`
  ],
  im: [
    `进入imToken钱包官网（<a href='https://token.im/'>https://token.im/</a>），下载imToken钱包`,
    `打开imToken钱包官`,
    `点击“创建身份”`,
    `点击“我知道了”`,
    `输入“身份名称”，创建“密码”，勾选“服务条款”，最后点击“创建身份”`,
    `添加币种“TRX”`,
    `点击“立即回复”`,
    `点击“我知道了”`,
    `按顺序抄写“助记词”并备份，然后点击“已确认备份”`,
    `按顺序点击“助记词”，然后点击“下一步”`,
    `钱包创建成功，点击“开始使用”`,
    `点击左上角“菜单”`,
    `点击“TRX”`,
    `进入平台，点击进入任一游戏`,
    `点击“一键复制”投注地址`,
    `选择“TRX”或“USDT”，此处以TRX为例`,
    `点击“转账”`,
    `将投注地址粘贴到“收款地址”，输入“金额”，然后点击“下一步”`,
    `确认支付详情无误后，点击“下一步”`,
    `输入钱包密码，点击“确认”`,
    `投注完成，等待开奖结果即可`
  ],
  tronlink: [
    `进入TronLink钱包官网（<a href='https://www.tronlink.org/'>https://www.tronlink.org/</a>），下载TronLink钱包`,
    `打开TronLink钱包`,
    `点击“创建钱包”`,
    `输入“钱包名称”，输入并确认“钱包密码”，然后点击“创建钱包”`,
    `钱包创建成功，点击“备份钱包”`,
    `点击“开始备份”`,
    `点击“显示助记词”`,
    `按顺序记录好“助记词”，然后点击“我已备份”`,
    `按页面提示点击相应序号的“助记词”，然后点击“下一步”`,
    `创建完成`,
    `进入平台，点击进入任一游戏`,
    `点击“一键复制”投注地址`,
    `点击“TRX”或“USDT”，此处以TRX为例`,
    `点击“转账”，此处以TRX为例`,
    `输入或粘贴投注地址，点击“下一步”`,
    `输入转账数量，点击“下一步”`,
    `确认订单无误后，点击“确认”`,
    `输入密码，点击“完成”`,
    `投注成功`
  ],
  ownbit: [
    `进入Ownbit钱包官网（<a href='https://ownbit.io/zh/'>https://ownbit.io/zh/</a>），下载Ownbit钱包`,
    `打开Ownbit钱包`,
    `点击“创建钱包”`,
    `选择“个人钱包”，然后点击“下一步”`,
    `选择“个人钱包”`,
    `点击“下一步”`,
    `输入钱包ID，点击“下一步”`,
    `创建钱包密码，点击“同意并创建”`,
    `首先，先添加“TRX”，然后在添加“USDT(TRC20)”`,
    `创建成功，点击“备份钱包”`,
    `点击“明文助记词”`,
    `输入钱包密码，点击“确认”`,
    `记录并备份好助记词，点击“已按顺序记下助记词”`,
    `按顺序输入助记词，点击“验证助记词”`,
    `验证成功并跳转到首页`,
    `点击“菜单”`,
    `按住右边双横线按钮，分别将“USDT”“TRX”的排序移动到前两位，以便后续使用`,
    `移动后排序如下`,
    `进入平台，点击进入任一游戏`,
    `点击“一键复制”投注地址`,
    `回到钱包，点击“TRX”或“USDT”，此处以TRX为例`,
    `点击“发送”`,
    `输入或粘贴“投注地址”，点击“下一步”`,
    `输入“金额”，点击“下一步”`,
    `点击“确认发送”`,
    `输入钱包密码，点击“确认”`,
    `转账成功，等待哈希开奖结果即可`
  ],
  trust: [
    `进入Trust Wallet钱包官网（<a href='https://trustwallet.com/zh_CN/'>https://trustwallet.com/zh_CN/</a>），下载TP钱包`,
    `打开Trust Wallet钱包`,
    `点击“创建新钱包”`,
    `勾选“阅读条款及政策”，并点击“继续”`,
    `输入“密码”`,
    `再次输入“密码”`,
    `勾选“三个提示选项”，并点击“继续”`,
    `按顺序记下或复制好您的“助记词”，并保存在安全的地方，然后点击“继续”`,
    `按顺序点击“助记词”，然后点击“继续”`,
    `钱包创建成功，点击“OK”`,
    `点击右上角“菜单”`,
    `找到“Tron TRX”并添加`,
    `添加成功`,
    `进入平台，点击进入任一游戏`,
    `点击“一键复制”投注地址`,
    `点击“Tron”`,
    `点击“发送”`,
    `“输入或粘贴”投注地址，输入“转账数量”，并点击“下一步”`,
    `确认转账信息，并点击“确认”`,
    `返回到此页面，即代表转账成功，耐心等待开奖结果即可`
  ],
  okx: [
    `进入欧易官网（<a href='https://www.okx.com/'>https://www.okx.com/</a>），下载欧易APP`,
    `打开”欧易APP”`,
    `点击“创建钱包”`,
    `填写手机或邮箱注册欧易账号（以手机号注册为例），然后点击注册。如果您已有欧易账号，请直接登录`,
    `接收并输入验证码，点击”继续”`,
    `设置登录密码，点击“下一步”`,
    `进入到此页面，代表注册成功`,
    `点击“WEB3钱包”`,
    `点击“创建钱包”，如果您已有欧易WEB3钱包，请直接导入已有钱包`,
    `设置“钱包密码”，点击“下一步”`,
    `点击“好的，我已知晓”`,
    `为了您的资金安全，请备份钱包“助记词”，点击开始备份`,
    `点击“箭头按钮”`,
    `点击“开始”`,
    `输入“钱包密码”，点击“确定”`,
    `点击查看“助记词”（此页面与大多数钱包一样，被禁止使用截图功能），请另用手机拍下此页面、手抄到纸张上等方法记录下助记词，然后点击“我已妥善保管”`,
    `按提示点击“助记词”，然后点击“下一步”即可`,
    `18、点击“币种管理”`,
    `找到“TRX”后，点击右边的的“添加”按钮，将TRX添加到代币列表`,
    `进入平台随意进入任意游戏，点击“一键复制”投注地址`,
    `回到欧易WEB3钱包，点击“USDT”或“TRX”（此处以TRX为例）`,
    `点击“发送”按钮`,
    `在“接收地址”长按粘贴游戏投注地址，输入“交易数量”，点击“下一步”`,
    `确认订单信息无误后，点击“确定”`,
    `输入钱包密码，点击“确定”`,
    `转账成功并自动返回页面，等待哈希结果`,
    `点击刚才的发送订单`,
    `点击”查看详情”`,
    `点击”打包区块”`,
    `红框内便是您的“区块哈希”`
  ]
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 122px 10px 144px 10px;
  overflow: hidden;
  background: #fff;
`

const WalletTutorial = props => {
  const { t } = useTranslation()
  const { type } = queryString.parse(window.location.search)

  const list = [
    ...walltData,
    {
      alias: '顺丰VPN',
      download: 'https://usu92.com/',
      img: 'sfvpn',
      type: 'sfvpn',
      isVpn: true,
      url: 'https://usu92.com//'
    }
  ]
  const [tab, setTab] = useState(list.find(s => s.type === type) || list[0])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [tab])
  return (
    <Layout>
      <Header title={t('钱包教程')} />
      <StartFlex
        flexWrap="wrap"
        bg="#fff"
        style={{
          alignItems: 'flex-start',
          position: 'fixed',
          top: '44px',
          left: '0',
          padding: '0 10px',
          height: '68px',
          width: '100%'
        }}
      >
        {list.map((s, i) => {
          const active = s.type === tab.type
          return (
            <CenterFlex
              key={i}
              height="34px"
              width="25%"
              fontSize="12px"
              color={active ? 'white' : '#333'}
              bg={active ? 'active' : 'transparent'}
              borderRadius="8px"
              style={{
                boxShadow: active ? '3px 5px 4px rgb(64 128 255 / 35%)' : 'none'
              }}
              onClick={() => {
                setTab(s)
              }}
            >
              {t(s.alias)}
            </CenterFlex>
          )
        })}
      </StartFlex>
      <CenterFlex color="#333" fontSize="16px" fontWeight="bold" height="40px">
        {t(tab.alias)}
        {tab.isVpn ? t('使用教程') : t('钱包使用教程')}
      </CenterFlex>
      {TUTORIAL_TEXT[tab.img].map((text, i) => {
        return (
          <div key={`${tab.img}-${i}`}>
            {text && (
              <div>
                <span
                  dangerouslySetInnerHTML={{ __html: `${i + 1}、${t(text)}` }}
                />
              </div>
            )}
            <FillImg
              src={IMAGES[tab.img][`${i + 1}.jpg`]}
              style={{ width: '100%' }}
              mt="10px"
            />
          </div>
        )
      })}
      <CenterFlex
        color="#fff"
        fontSize="14px"
        height="50px"
        width="90%"
        bg="active"
        style={{
          position: 'fixed',
          bottom: '20px',
          left: '5%',
          borderRadius: '8px',
          zIndex: 4,
          boxShadow: 'rgb(64 128 255 / 35%) 5px 7px 3px'
        }}
        onClick={() => {
          window._open(tab.download, '_blank')
        }}
      >
        {t('直达下载')}
        {t(tab.alias)}
      </CenterFlex>
    </Layout>
  )
}

export default WalletTutorial
