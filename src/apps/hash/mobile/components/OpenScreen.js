import React, { useState, useImperativeHandle } from 'react'
import styled from 'styled-components'
import { Img as ImgTag } from 'components/El'
import CenterFlex, { BetweenFlex } from './Flex'
import Slider from 'react-slick'
import { Checkbox } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import Icon from './IconFont'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import Bot from './Bot'
import Envelope from './Envelope'
import { detectionActivity } from 'utils'
import { TENANT_ID } from 'constants.js'

const STATIC_IMAGES = {
  left: require('../assets/img/open_screen/left.png'),
  right: require('../assets/img/open_screen/right.png')
}

const IMAGES = {
  v6: {
    ag: require('../assets/img/open_screen/zh/ag.jpg'),
    tz: require('../assets/img/open_screen/zh/tz.jpg'),
    zjgz: require('../assets/img/open_screen/zh/zjgz.jpg'),
    dtsm: require('../assets/img/open_screen/zh/dtsm.jpg'),
    gzq: require('../assets/img/open_screen/zh/gzq.v6.jpg'),
    gfpd: require('../assets/img/open_screen/zh/gfpd.jpg'),
    b1: require('../assets/img/open_screen/zh/b1.jpg'),
    b2: require('../assets/img/open_screen/zh/b2.jpg'),
    b3: require('../assets/img/open_screen/zh/b3.jpg'),
    b4: require('../assets/img/open_screen/zh/b4.v6.jpg'),
    b5: require('../assets/img/open_screen/zh/b5.jpg'),
    b6: require('../assets/img/open_screen/zh/b6.jpg'),
    b7: require('../assets/img/open_screen/zh/b7.jpg'),
    b8: require('../assets/img/open_screen/zh/b8.jpg'),
    b9: require('../assets/img/open_screen/zh/b9.jpg'),
    hot_activity: require('../assets/img/open_screen/zh/hot_activity.jpg'),
    weitiao_activity: require('../assets/img/open_screen/zh/weitiao_activity.jpg'),
    ssfs: require('../assets/img/open_screen/zh/ssfs.jpg')
  },
  m8: {
    ag: require('../assets/img/open_screen/zh/ag.jpg'),
    tz: require('../assets/img/open_screen/zh/tz.jpg'),
    zjgz: require('../assets/img/open_screen/zh/zjgz.jpg'),
    dtsm: require('../assets/img/open_screen/zh/dtsm.jpg'),
    gfpd: require('../assets/img/open_screen/zh/gfpd.jpg'),
    b1: require('../assets/img/open_screen/zh/b1.jpg'),
    b2: require('../assets/img/open_screen/zh/b2.jpg'),
    b3: require('../assets/img/open_screen/zh/b3.jpg'),
    b4: require('../assets/img/open_screen/zh/b4.m8.jpg'),
    b5: require('../assets/img/open_screen/zh/b5.jpg'),
    b6: require('../assets/img/open_screen/zh/b6.jpg'),
    b7: require('../assets/img/open_screen/zh/b7.jpg'),
    b8: require('../assets/img/open_screen/zh/b8.jpg'),
    b9: require('../assets/img/open_screen/zh/b9.jpg'),
    hot_activity: require('../assets/img/open_screen/zh/hot_activity.jpg'),
    weitiao_activity: require('../assets/img/open_screen/zh/weitiao_activity.jpg'),
    ssfs: require('../assets/img/open_screen/zh/ssfs.jpg')
  }
}

const Layout = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  max-width: 500px;
  top: 0;
  z-index: 6;
  background: rgba(0, 0, 0, 0.5);
  display: ${props => (props.mask ? 'block' : 'none')};
`
const Box = styled(BetweenFlex)`
  width: 100%;
  height: auto;
  flex-direction: column;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;

  .slick-dots {
    bottom: 10px;
  }
`
const Control = styled(ImgTag)`
  width: 24px;
  height: 75px;
`
const Content = styled.div`
  width: 80%;
  max-width: 320px;
  max-height: 450px;
  font-size: 0;
`
const Img = styled(ImgTag)`
  width: 100%;
  display: block;
  border-radius: 8px;
  overflow: hidden;
`

const SlickDotsCustom = styled.div``
const SlickDotsCustomView = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 10px;
`
const SlickDotsCustomVItem = styled.div`
  width: 10px;
  height: 4px;
  margin: 0 4px;
  border-radius: 2px;
  :hover {
    background-color: ${props => props.theme.colors.active};
  }
  ${props =>
    props.active
      ? `
  background-color: ${props.theme.colors.active};
  `
      : `
  background-color: white;
  `}
`
const Time = styled(CenterFlex)`
  height: 36px;
  color: white;
  .ant-checkbox + span {
    padding-left: 0;
  }
  .am-checkbox {
    width: 17px !important;
    height: 17px !important;
  }
  .am-checkbox-inner {
    top: -4px !important;
    border: 1px solid #fff !important;
  }
`
const Hour = () => {
  const [status, setStatus] = useState(false)
  const { t } = useTranslation()
  return (
    <Time>
      <Checkbox
        onChange={() => {
          setStatus(!status)
          if (!status) {
            window.localStorage.setItem('OpenScreenTime', Date.now())
          } else {
            window.localStorage.setItem('OpenScreenTime', null)
          }
        }}
      >
        <span style={{ color: 'white', marginLeft: '5px' }}>
          {t('24小时内不在弹出')}
        </span>
      </Checkbox>
    </Time>
  )
}

const dataMaps = {
  weitiao_activity: {
    img: 'weitiao_activity',
    tab: 'weitiao_activity',
    sort: 0.07,
    handleClick: () => {}
  },
  ag: {
    img: 'ag',
    tab: 'ag',
    sort: 0.08,
    handleClick: () => {}
  },
  通知: {
    img: 'tz',
    tab: '通知',
    sort: 0.1,
    handleClick: () => {}
  },
  中奖规则: {
    img: 'zjgz',
    tab: '中奖规则',
    sort: 0.09,
    handleClick: () => {}
  },
  单挑说明: {
    img: 'dtsm',
    tab: '单挑说明',
    sort: 0.1,
    handleClick: () => {}
  },
  投注手续费全免: {
    img: 'b9',
    tab: '投注手续费全免',
    sort: 1
  },
  观战区: {
    img: 'gzq',
    tab: '观战区',
    sort: 0.1,
    link: 'spectatorGroup'
  },
  ssfs: {
    img: 'ssfs',
    tab: 'ssfs',
    sort: 0.1,
    handleClick: () => {}
  },
  // 官方频道: {
  //   img: 'gfpd',
  //   tab: '官方频道',
  //   sort: 0.2,
  //   link: 'officialChannel'
  // },
  绑定机器人送10U: {
    img: 'b5',
    tab: '绑定机器人送10U',
    sort: 1
  },
  新玩家3次包赢: {
    img: 'b1',
    tab: '新玩家3次包赢',
    sort: 3
  },
  // 连赢奖励: {
  //   img: 'b2',
  //   tab: '连赢奖励',
  //   sort: 4
  // },
  // 满勤签到: {
  //   img: 'b3',
  //   tab: '满勤签到',
  //   sort: 5
  // },
  '千万奖池,验资送U': {
    img: 'b4',
    tab: '千万奖池,验资送U',
    sort: 2
  },
  尽享全网最高返水: {
    img: 'b6',
    tab: '尽享全网最高返水',
    sort: 4
  },
  全民代理: {
    img: 'b7',
    tab: '全民代理',
    sort: 1.5
  },
  领取手续费: {
    img: 'b8',
    tab: '领取手续费',
    sort: 0.5
  }
}

const addStaticDiscountData = (data = []) => {
  const staticDiscountDataArr = [
    {
      name: 'weitiao_activity'
    },

    {
      name: 'ag'
    },
    {
      name: '通知'
    },
    {
      name: '中奖规则'
    },
    {
      name: '单挑说明'
    },
    ...(['v6'].includes(TENANT_ID)
      ? [
          {
            name: '观战区'
          }
        ]
      : []),
    {
      name: 'ssfs'
    },
    {
      name: '官方频道'
    }
  ]
  return data.concat(staticDiscountDataArr)
}

const OpenScreen = ({ visible, ...props }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const settings = {
    dots: true,
    infinite: true,
    arrows: false,
    speed: 300,
    autoplay: true,
    slidesToShow: 1,
    autoplaySpeed: 5000,
    initialSlide: currentIndex,
    appendDots: list => {
      return (
        <SlickDotsCustom>
          <SlickDotsCustomView>
            {list.map((item, index) => (
              <SlickDotsCustomVItem
                active={item.props.className}
                {...item}
                key={index}
                onClick={() => slider.slickGoTo(index)}
              />
            ))}
          </SlickDotsCustomView>
        </SlickDotsCustom>
      )
    },
    beforeChange: (oldIndex, newIndex) => {
      setCurrentIndex(newIndex)
    }
  }
  const [slider, setSlider] = useState(null)
  const discount = useSelector(state => state.discount)
  const hash = useSelector(state => state.hash)
  const data = addStaticDiscountData(discount.data)
    .filter(s => dataMaps[s.name])
    .map(o => dataMaps[o.name])
    .sort((a, b) => a.sort - b.sort)
  return (
    <Layout mask={visible ? 1 : 0} onClick={() => props.handleClose()}>
      <Box onClick={e => e.stopPropagation()}>
        <BetweenFlex width="100%" height="auto" mb="10px">
          <Control
            src={STATIC_IMAGES.left}
            onClick={() => {
              slider.slickPrev()
            }}
          />
          <Content>
            <Slider {...settings} ref={slider => setSlider(slider)}>
              {data.map((s, i) => (
                <CenterFlex
                  padding="0 5px"
                  key={i}
                  onClick={() => {
                    if (s.handleClick) {
                      s.handleClick()
                    } else if (s.link) {
                      window._open(hash[s.link])
                    } else {
                      navigate(`/discount?tab=${s.tab}`)
                    }
                  }}
                >
                  <Img src={IMAGES[TENANT_ID]?.[s?.img]} />
                </CenterFlex>
              ))}
            </Slider>
          </Content>
          <Control
            src={STATIC_IMAGES.right}
            onClick={() => {
              slider.slickNext()
            }}
          />
        </BetweenFlex>
        <Hour />
        <Icon
          onClick={() => props.handleClose()}
          className="icon-guanbi"
          color="white"
          style={{ fontSize: '24px' }}
        />
      </Box>
    </Layout>
  )
}
export default ({ refOpenScreen }) => {
  const OpenScreenTime = JSON.parse(localStorage.getItem('OpenScreenTime'))
  const OpenScreenTimeSeeion = sessionStorage.getItem('OpenScreenTimeSeeion')
  const [visible, setVisible] = useState(
    (!OpenScreenTime || Date.now() - OpenScreenTime > 24 * 60 * 60 * 1000) &&
      !OpenScreenTimeSeeion
  )

  const [show, setShow] = useState(false) // 新增

  const { listLoading } = useSelector(state => state.discount)

  useImperativeHandle(refOpenScreen, () => ({
    setVisible
  }))

  // 只有 show 为 true 时才显示弹窗
  return visible && !listLoading && show ? (
    <OpenScreen
      visible={visible}
      handleClose={() => {
        sessionStorage.setItem('OpenScreenTimeSeeion', true)
        setVisible(false)
      }}
      onFirstImgLoad={() => setShow(true)} // 传递回调
    />
  ) : visible && !listLoading && !show ? (
    // 预加载第一张图片
    <img
      src={require('../assets/img/open_screen/zh/' +
        Object.values(dataMaps)[0].img +
        '.jpg')}
      style={{ display: 'none' }}
      onLoad={() => setShow(true)}
      alt=""
    />
  ) : detectionActivity('绑定机器人送10U') ? (
    <>
      <Envelope />
      <Bot />
    </>
  ) : (
    <>
      <Envelope />
    </>
  )
}
