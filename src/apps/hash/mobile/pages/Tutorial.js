import React, { useState } from 'react'
import styled from 'styled-components'
import { StartFlex } from '../components/Flex'
import { CommonSpan } from '../components/Text'
import FillImg from '../components/Img'
import { Header } from '../components/Header'
import { Tabs } from 'antd-mobile'

const IMAGES = {
  im1: require('../assets/img/tutorial/im1.png'),
  im2: require('../assets/img/tutorial/im2.png'),
  im3: require('../assets/img/tutorial/im3.png'),
  im4: require('../assets/img/tutorial/im4.png'),
  im5: require('../assets/img/tutorial/im5.png'),
  im6: require('../assets/img/tutorial/im6.png'),
  im7: require('../assets/img/tutorial/im7.png'),
  tronlink1: require('../assets/img/tutorial/tronlink1.png'),
  tronlink2: require('../assets/img/tutorial/tronlink2.png'),
  tronlink3: require('../assets/img/tutorial/tronlink3.png'),
  bitpie1: require('../assets/img/tutorial/bitpie1.png'),
  bitpie2: require('../assets/img/tutorial/bitpie2.png'),
  bitpie3: require('../assets/img/tutorial/bitpie3.png'),
  bitpie4: require('../assets/img/tutorial/bitpie4.png'),
  tokenpocket1: require('../assets/img/tutorial/tokenpocket1.png'),
  tokenpocket2: require('../assets/img/tutorial/tokenpocket2.png'),
  tokenpocket3: require('../assets/img/tutorial/tokenpocket3.png'),
  tokenpocket4: require('../assets/img/tutorial/tokenpocket4.png'),
  tokenpocket5: require('../assets/img/tutorial/tokenpocket5.png'),
  okx1: require('../assets/img/tutorial/okx1.png'),
  okx2: require('../assets/img/tutorial/okx2.png'),
  okx3: require('../assets/img/tutorial/okx3.png'),
  okx4: require('../assets/img/tutorial/okx4.png'),
  okx5: require('../assets/img/tutorial/okx5.png'),
  okx6: require('../assets/img/tutorial/okx6.png')
}
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 0 60px;
  overflow: hidden;
  background: #eceff7;
  .am-tabs,
  .am-tabs-top,
  .am-tabs-default-bar-content,
  am-tabs-default-bar,
  .am-tabs-default-bar-animated,
  .am-tabs-default-bar-top {
    border-bottom: 1px solid transparent;
  }
  .am-tabs-tab-bar-wrap {
    position: fixed;
    z-index: 1;
    width: 100%;
    outline: none !important;
    height: 40px !important;
    border-bottom: 1px solid transparent;
  }
  .am-tabs-default-bar-tab {
    height: 40px !important;
    font-size: 14px !important;
    line-height: 40px !important;
    border-bottom: 1px solid transparent;
  }
  .am-tabs-default-bar-underline {
    border: none !important;
  }
`
const Block = styled.div`
  padding: 45px 10px 0;
  box-sizing: border-box;
  background: #fff;
`
const ImToken = () => {
  return (
    <div>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          1、打开imToken钱包，创建钱包账号，主界面中点击左上角进入“{' '}
          <CommonSpan color="active" fontSize="12px">
            选择钱包
          </CommonSpan>{' '}
          ”（有TRX钱包可直接查看步骤5）；
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.im1} />
      </StartFlex>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          2、点击“{' '}
          <CommonSpan color="active" fontSize="12px">
            选择钱包
          </CommonSpan>{' '}
          ”弹窗中的“
          <CommonSpan color="active" fontSize="12px">
            管理
          </CommonSpan>{' '}
          ”；
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.im2} />
      </StartFlex>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          3、点击“{' '}
          <CommonSpan color="active" fontSize="12px">
            管理
          </CommonSpan>
          ”弹窗中的“
          <CommonSpan color="active" fontSize="12px">
            添加钱包
          </CommonSpan>{' '}
          ”；
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.im3} />
      </StartFlex>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          4、选择“{' '}
          <CommonSpan color="active" fontSize="12px">
            添加钱包
          </CommonSpan>
          ”界面中的“
          <CommonSpan color="active" fontSize="12px">
            TRX
          </CommonSpan>{' '}
          ”，创建TRX钱包；
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.im4} />
      </StartFlex>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          5、在“{' '}
          <CommonSpan color="active" fontSize="12px">
            选择钱包
          </CommonSpan>
          ”界面中的“
          <CommonSpan color="active" fontSize="12px">
            TRX
          </CommonSpan>{' '}
          ”钱包；
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.im5} />
      </StartFlex>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          6、在“{' '}
          <CommonSpan color="active" fontSize="12px">
            选择钱包
          </CommonSpan>
          ”界面中进入“
          <CommonSpan color="active" fontSize="12px">
            浏览
          </CommonSpan>{' '}
          ”；
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.im6} />
      </StartFlex>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          7、在“{' '}
          <CommonSpan color="active" fontSize="12px">
            地址栏
          </CommonSpan>
          ”中输入网址“
          <CommonSpan color="active" fontSize="12px">
            https://xxxxxx.com
          </CommonSpan>{' '}
          ”。
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.im7} />
      </StartFlex>
    </div>
  )
}
const Tronlink = () => {
  return (
    <div>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          1、打开Tron Link pro，创建好钱包账号，点击“发现”；
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.tronlink1} />
      </StartFlex>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          2、在“
          <CommonSpan color="active" fontSize="12px">
            地址栏
          </CommonSpan>
          ”输入“
          <CommonSpan color="active" fontSize="12px">
            https://xxxxxx.com
          </CommonSpan>
          ”；
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.tronlink2} />
      </StartFlex>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          3、点击“
          <CommonSpan color="active" fontSize="12px">
            立即进入
          </CommonSpan>
          ”即可；
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.tronlink3} />
      </StartFlex>
    </div>
  )
}
const Bitpie = () => {
  return (
    <div>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          1、打开Bitpie钱包，创建钱包账号，主界面中点击左上角进入“
          <CommonSpan color="active" fontSize="12px">
            选择钱包体系
          </CommonSpan>
          ”；
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.bitpie1} />
      </StartFlex>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          2、选择“
          <CommonSpan color="active" fontSize="12px">
            TRC-20
          </CommonSpan>
          ”钱包体系；
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.bitpie2} />
      </StartFlex>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          3、进入“
          <CommonSpan color="active" fontSize="12px">
            发现
          </CommonSpan>
          ”；
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.bitpie3} />
      </StartFlex>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          4、在“
          <CommonSpan color="active" fontSize="12px">
            地址栏
          </CommonSpan>
          ”中输入网址“
          <CommonSpan color="active" fontSize="12px">
            https://xxxxxx.com
          </CommonSpan>
          ”。
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.bitpie4} />
      </StartFlex>
    </div>
  )
}
const Tokenpocket = () => {
  return (
    <div>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          1、打开钱包，创建钱包账号，主界面中点击左上角进入“
          <CommonSpan color="active" fontSize="12px">
            钱包列表
          </CommonSpan>
          ”；
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.tokenpocket1} />
      </StartFlex>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          2、点击“
          <CommonSpan color="active" fontSize="12px">
            波场钱包
          </CommonSpan>
          ”，并创建“
          <CommonSpan color="active" fontSize="12px">
            钱包
          </CommonSpan>
          ”；
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.tokenpocket2} />
      </StartFlex>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          3、第二步“
          <CommonSpan color="active" fontSize="12px">
            波场钱包
          </CommonSpan>
          ”后，在“
          <CommonSpan color="active" fontSize="12px">
            钱包列表
          </CommonSpan>
          ”中选择“
          <CommonSpan color="active" fontSize="12px">
            波场钱包
          </CommonSpan>
          ”；
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.tokenpocket3} />
      </StartFlex>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          4、进入“
          <CommonSpan color="active" fontSize="12px">
            发现
          </CommonSpan>
          ”；
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.tokenpocket4} />
      </StartFlex>
      <StartFlex mt="10px">
        <CommonSpan color="#333" fontSize="12px">
          5、在“
          <CommonSpan color="active" fontSize="12px">
            地址栏
          </CommonSpan>
          ”中输入网址“
          <CommonSpan color="active" fontSize="12px">
            https://xxxxxx.com
          </CommonSpan>
          ”。
        </CommonSpan>
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.tokenpocket5} />
      </StartFlex>
    </div>
  )
}
const Okx = () => {
  return (
    <div>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.okx1} />
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.okx2} />
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.okx3} />
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.okx4} />
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.okx5} />
      </StartFlex>
      <StartFlex mt="10px">
        <FillImg src={IMAGES.okx6} />
      </StartFlex>
    </div>
  )
}
const tabList = [
  { tab: 'imToken', classify: 'imToken', index: 0 },
  { tab: 'tronlink', classify: 'tronlink', index: 1 },
  { tab: 'bitpie', classify: 'bitpie', index: 2 },
  // { tab: 'tokenpocket', classify: 'tokenpocket', index: 3 },
  // { tab: 'okx', classify: 'okx', index: 4 }
  { tab: 'ownbit', classify: 'ownbit', index: 3 },
  { tab: 'trust', classify: 'trust', index: 4 }
]
const Button = styled.span`
  width: ${p => p.w || '166px'};
  height: ${p => p.h || '40px'};
  border-radius: ${p => p.borderRadius || '8px'};
  text-align: center;
  font-size: 12px;
  line-height: ${p => p.h || '40px'};
  background-color: ${p => p.bgc || '#e5eeff'};
  color: ${p => p.color || p.theme.colors.active};
  margin: 0 5px;
  ${p =>
    p.primary &&
    `
        background-color:${p.bgc || p.theme.colors.active} ;
        color: ${p.color || p.theme.colors.white};
        `}
`
const Content = ({ type }) => {
  const [currentIndex, setCurrentIndex] = useState(
    tabList.findIndex((s, i) => s.tab === type)
  )
  return (
    <Tabs
      tabs={tabList}
      initialPage={currentIndex}
      tabBarActiveTextColor={'transparent'}
      tabBarInactiveTextColor={'transparent'}
      onChange={s => {
        setCurrentIndex(s.index)
        document.getElementById('scroll_area').scrollTo(0, 0)
      }}
      renderTab={s => {
        return <Button primary={s.index === currentIndex}>{s.tab}</Button>
      }}
    >
      <Block key={0}>
        <ImToken />
      </Block>
      <Block key={1}>
        <Tronlink />
      </Block>
      <Block key={2}>
        <Bitpie />
      </Block>
      <Block key={3}>
        <Tokenpocket />
      </Block>
      <Block key={4}>
        <Okx />
      </Block>
    </Tabs>
  )
}

const Tutorial = props => {
  return (
    <Layout id={'scroll_area'}>
      <Header title="教程" />
      <Content type={props.location.state?.type || 'imToken'} />
    </Layout>
  )
}

export default Tutorial
