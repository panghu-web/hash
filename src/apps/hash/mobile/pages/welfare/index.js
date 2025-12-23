import React, { useEffect, useState, useMemo } from 'react'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import * as queryString from 'query-string'
import { useTranslation } from 'react-i18next'
import withServer from 'hoc/withServer'
import { copyTextToClipboard, genGetImageByKeyAndLang } from 'utils'
import { joinJob, progressJob, setBetAddress } from 'slices/discount'
import { setVisible, setShowModal } from 'slices/ui'
import MessageModel from '../../components/model/MessageModel'
import CenterFlex, { BetweenFlex, StartFlex } from '../../components/Flex'
import { CommonSpan } from '../../components/Text'
import FillImg from '../../components/Img'
import { Header } from '../../components/Header'
import { PopupKit } from '../../components/home'
import CONFIG from 'config'
import useStartBehavior from 'hooks/useStartBehavior'

const STATIC_IMAGES = {
  saoma: require('../../assets/img/home/saoma.png')
}

const ZH_IMAGES = {
  1: require('../../assets/img/discount/zh/Activity1.jpg'),
  2: require('../../assets/img/discount/zh/Activity2.jpg'),
  3: require('../../assets/img/discount/zh/Activity3.jpg'),
  4: require('../../assets/img/discount/zh/Activity4.jpg'),
  5: require('../../assets/img/discount/zh/Activity5.jpg'),
  6: require('../../assets/img/discount/zh/Activity6.jpg'),
  7: require('../../assets/img/discount/zh/Activity7.jpg'),
  8: require('../../assets/img/discount/zh/Activity8.jpg'),
  9: require('../../assets/img/discount/zh/Activity9.jpg'),
  10: require('../../assets/img/discount/zh/Activity10.jpg'),
  11: require('../../assets/img/discount/zh/Activity11.jpg'),
  12: require('../../assets/img/discount/zh/Activity12.jpg'),
  13: require('../../assets/img/discount/zh/Activity13.jpg'),
  14: require('../../assets/img/discount/zh/Activity14.jpg'),
  15: require('../../assets/img/discount/zh/Activity15.jpg'),
  16: require('../../assets/img/discount/zh/Activity16.jpg'),
  17: require('../../assets/img/discount/zh/Activity17.jpg'),
  18: require('../../assets/img/discount/zh/Activity18.jpg'),
  19: require('../../assets/img/discount/zh/Activity19.jpg'),
  20: require('../../assets/img/discount/zh/Activity20.jpg'),
  35: require('../../assets/img/discount/zh/LuckyArrange5/bg_h5.jpg')
}
const ZH_IMAGES_COVER = {
  ...ZH_IMAGES,
  35: require('../../assets/img/discount/zh/LuckyArrange5/cover.jpg'),
  21: require('../../assets/img/discount/zh/Activity21.jpg'),
  22: require('../../assets/img/discount/zh/Activity22.jpg'),
  23: require('../../assets/img/discount/zh/Activity23.jpg')
}

const EN_IMAGES = {
  3: require('../../assets/img/discount/en/Activity3.jpg'),
  9: require('../../assets/img/discount/en/Activity9.jpg'),
  10: require('../../assets/img/discount/en/Activity10.jpg'),
  11: require('../../assets/img/discount/en/Activity11.jpg'),
  12: require('../../assets/img/discount/en/Activity12.jpg'),
  13: require('../../assets/img/discount/en/Activity13.jpg'),
  14: require('../../assets/img/discount/en/Activity14.jpg')
}

const IMAGES = {
  zh: ZH_IMAGES,
  hk: ZH_IMAGES,
  en: EN_IMAGES
}

const getImageByKeyAndLang = genGetImageByKeyAndLang(IMAGES, ZH_IMAGES)

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 45px 0 60px;
  overflow: hidden;
  background: #f3f6fe;
`
const static_discountMaps = {
  幸运排列5: {
    activity_index: 35,
    title: '幸运排列5',
    text: '幸运排列5',
    limit: false,
    component: 'LuckyArrange5',
    sort: -35
  },
  新用户首存: {
    activity_index: 21,
    title: '新手见面礼，万元彩金助您启航',
    text: '新手见面礼，万元彩金助您启航',
    limit: false,
    component: 'Activity21',
    sort: -21,
    isHot: false
  },
  每日充值赠送: {
    activity_index: 22,
    title: '每日充值赠送',
    text: '每日充值赠送',
    limit: false,
    component: 'Activity22',
    sort: -23,
    isHot: false
  },
  每日电子投注福利: {
    activity_index: 23,
    title: '每日电子投注福利',
    text: '每日电子投注福利',
    limit: false,
    component: 'Activity23',
    sort: -22,
    isHot: false
  },
  老用户回归一重礼: {
    activity_index: 17,
    title: '老用户回归一重礼',
    text: '老用户回归一重礼',
    limit: false,
    component: 'Activity17',
    sort: -5,
    jobName: 'old_user_return_bonus_1'
  },
  老用户回归二重礼: {
    activity_index: 18,
    title: '老用户回归二重礼',
    text: '老用户回归二重礼',
    limit: false,
    component: 'Activity18',
    sort: -4,
    jobName: 'old_user_return_bonus_2'
  },
  每周冲榜: {
    activity_index: 19,
    title: '每周冲榜',
    text: '每周冲榜',
    limit: false,
    component: 'Activity19',
    sort: -6,
    isHot: true
  },
  实时返水: {
    activity_index: 20,
    title: '限时狂欢！双重返水',
    text: '限时狂欢！双重返水',
    buttonText: '前往绑定',
    limit: false,
    component: 'Activity20',
    sort: -5
  },
  投注手续费全免: {
    activity_index: 16,
    title: '投注手续费全免',
    text: '投注手续费全免',
    limit: false,
    component: 'Activity16',
    sort: 0
  },
  绑定机器人送10U: {
    activity_index: 12,
    title: '绑定机器人送10U',
    text: '绑定Telegram机器人 便捷投注',
    buttonText: '前往绑定',
    limit: false,
    component: 'Activity12',
    sort: 0
  },
  新玩家3次包赢: {
    activity_index: 1,
    title: '新玩家3次包赢',
    text: '新玩家3次包赢，赢了归您，输了包赔!',
    limit: true,
    component: 'NewUser',
    isToday: true,
    sort: 1
  },
  投注就送TRX: {
    activity_index: 2,
    title: '投注就送TRX',
    text: '投注就送TRX',
    limit: false,
    component: 'BetSendTRX',
    sort: 5
  },
  连赢奖励: {
    activity_index: 3,
    title: '连赢奖励',
    text: '连赢奖励',
    limit: false,
    component: 'Streak',
    sort: 2
  },
  满勤签到: {
    activity_index: 4,
    title: '满勤签到',
    text: '每天签到，无限额赠送',
    limit: false,
    component: 'Full',
    isToday: true,
    sort: 3
  },
  打卡签到: {
    activity_index: 11,
    title: '打卡签到，满勤奖励',
    text: '打卡签到，满勤奖励',
    limit: false,
    component: 'Punch',
    isToday: true,
    sort: 3
  },
  打卡签到2: {
    activity_index: 11,
    title: '打卡签到，满勤奖励',
    text: '打卡签到，满勤奖励',
    limit: false,
    component: 'Punch2',
    isToday: true,
    sort: 3
  },
  周累计: {
    activity_index: 5,
    title: '周累计投注',
    text: '周累计投注',
    limit: false,
    component: 'Week',
    sort: 6
  },
  爆庄: {
    activity_index: 6,
    title: '爆庄奖励，每天8888U等您来捡',
    text: '爆庄连赢，每天8888U等您来捡',
    limit: false,
    component: 'Explosive',
    sort: 7
  },
  救济金奖励: {
    activity_index: 7,
    title: '救济金奖励',
    text: `救济金奖励，${CONFIG.site_name}哈希助您东山再起`,
    limit: false,
    component: 'Alms',
    sort: 4
  },
  投注把数: {
    activity_index: 8,
    title: '投注把数奖励',
    text: '投注把数奖励',
    limit: false,
    component: 'BetHands',
    sort: 8
  },
  '千万奖池,验资送U': {
    activity_index: 9,
    title: '千万奖池,验资送U',
    text: '千万奖池,验资送U',
    limit: false,
    component: 'Reserve',
    sort: 9
  },
  救援金奖励: {
    activity_index: 10,
    title: '救援金奖励',
    text: `救援金奖励，${CONFIG.site_name}哈希助您东山再起`,
    limit: false,
    component: 'Rescue',
    sort: 4
  },
  尽享全网最高返水: {
    activity_index: 13,
    title: '尽享全网最高返水',
    text: '每笔投注, 尽享全网最高返水',
    limit: false,
    component: 'Activity13',
    sort: 10
  },
  全民代理: {
    activity_index: 14,
    title: '全民代理',
    text: '全民代理, 尊享全网最高返佣1.5%',
    limit: false,
    component: 'Activity14',
    sort: 0.5
  },
  领取手续费: {
    activity_index: 15,
    title: '领取手续费',
    text: '领取手续费',
    limit: false,
    component: 'Activity15',
    sort: -1
  }
}
export const BetAddress = ({
  onError,
  submit = null,
  buttonText = '申领活动奖金',
  isSubmitButtonShow = true,
  ...props
}) => {
  const { t } = useTranslation()
  const { hashGameMap } = useSelector(state => state.hash)
  const listData = Object.values(hashGameMap)
  const { isAuthenticated } = useSelector(state => state.user)
  const { loading } = useSelector(state => state.discount)
  const [show, setShow] = useState(false)
  const [choose, setChoose] = useState({})
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(progressJob()).catch(console.err)
  }, [dispatch])
  const handleSubmit = () => {
    if (isAuthenticated) {
      if (!loading) {
        dispatch(joinJob(props.id))
          .then(res => {
            // console.log(res)
            Toast.success(t('申请优惠提交成功'), 2)
          })
          .catch(error => {
            onError
              ? onError(error.message)
              : dispatch(
                  setShowModal({
                    type: 'ErrorTips',
                    extra: {
                      errorText: error.message || '领取失败,请联系客服'
                    }
                  })
                )
          })
      }
    } else {
      // startLogin()
      dispatch(
        setShowModal({
          type: 'AddressApplication'
        })
      )
    }
  }

  return (
    <StartFlex flexDirection="column">
      {!(
        props.title === '连赢奖励' ||
        props.title === '救援金奖励' ||
        props.title === '打卡签到，满勤奖励' ||
        props.title === '绑定机器人送10U' ||
        props.title === '尽享全网最高返水' ||
        props.title === '领取手续费' ||
        props.title === '投注手续费全免'
      ) && (
        <StartFlex height="28px">
          <CommonSpan color="#333" fontSize="12px">
            {props.isToday ? t('领取方式：当天领取') : t('领取方式：隔日领取')}
          </CommonSpan>
        </StartFlex>
      )}
      <StartFlex height="28px">
        <CommonSpan color="active" fontSize="12px" fontWeight="bold">
          {t('投注地址：')}
        </CommonSpan>
      </StartFlex>
      {listData.map((s, i) => (
        <BetweenFlex
          key={i}
          border="1px solid rgba(236, 243, 255, 1)"
          borderRadius="8px"
          height="28px"
          mb="5px"
        >
          <CommonSpan color="#333" fontSize="12px" width="70px" ml="1">
            {t(s.name)}：
          </CommonSpan>
          <CommonSpan
            color="active"
            fontSize="12px"
            fontWeight="bold"
            style={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              // maxWidth: '65%',
              flex: '1'
            }}
          >
            {/* {s.address} */}
            {s.address?.substring?.(0, 10)}...
            {s.address?.substr?.(s.address?.length - 10)}
          </CommonSpan>
          <FillImg
            src={STATIC_IMAGES.saoma}
            style={{ width: '22px', height: '22px' }}
            ml="1"
            onClick={() => {
              setChoose(s)
              dispatch(
                setShowModal({
                  type: 'BetQrcode'
                })
              )
            }}
          />
          <CenterFlex
            ml="1"
            bg="#ecf3ff"
            fontSize="12px"
            color="active"
            borderRadius="0 8px 8px 0"
            width="39px"
            onClick={() => {
              setShow(false)
              setTimeout(() => {
                setChoose(s)
                copyTextToClipboard(s.address)
                setShow(true)
              }, 50)
            }}
          >
            {t('复制')}
          </CenterFlex>
        </BetweenFlex>
      ))}
      {isSubmitButtonShow && (
        <CenterFlex
          height="40px"
          bg="active"
          borderRadius="8px"
          color="white"
          fontSize="14px"
          onClick={submit || handleSubmit}
        >
          {loading ? t('请求中...') : t(buttonText)}
        </CenterFlex>
      )}
      <PopupKit show={show} setShow={setShow} data={choose} />
    </StartFlex>
  )
}
const DiscountCoverItem = ({ cover_img, end_at, text, handleClick, isHot }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex
      flexDirection="column"
      borderRadius="10px"
      mt="10px"
      bg={'white'}
      style={{
        overflow: 'hidden',
        position: 'relative',
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.2)'
      }}
      onClick={handleClick}
    >
      <FillImg src={cover_img} />
      {/* <StartFlex
        height="30px"
        color="#333"
        fontSize="14px"
        fontWeight="bold"
        padding="0 0 0 10px"
      >
        {t(text)}
      </StartFlex> */}
      {!!end_at && (
        <CenterFlex
          width="55px"
          height="24px"
          borderRadius="10px 0 10px 0"
          bg="#ec808d"
          color="white"
          fontSize="12px"
          style={{ position: 'absolute', top: 0, left: 0 }}
        >
          {t('限时')}
        </CenterFlex>
      )}
      {isHot && (
        <CenterFlex
          width="55px"
          height="24px"
          borderRadius="10px 0 10px 0"
          bg="#ec808d"
          color="white"
          fontSize="12px"
          style={{ position: 'absolute', top: 0, left: 0 }}
        >
          {t('HOT🔥')}
        </CenterFlex>
      )}
    </CenterFlex>
  )
}
const Server = withServer(CenterFlex)

// 普通活动 未登录状态 输入地址方式参加
const Address = styled.input`
  width: 100%;
  border: 1px solid rgba(242, 242, 242, 1);
  height: 40px;
  border-radius: 8px;
  padding: 0 10px;
  box-sizing: border-box;
  font-size: 12px;
  color: #333;
  ::placeholder {
    color: #999;
    font-size: 12px;
  }
`
const AddressApplication = ({ hideClick, current }) => {
  const { id, onError } = current
  const { loading, betAddress } = useSelector(state => state.discount)
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { startLogin } = useStartBehavior()
  const handleSubmit = (id, betAddress) => {
    dispatch(joinJob(id, betAddress))
      .then(res => {
        Toast.success(t('申请优惠提交成功'), 2)
        hideClick && hideClick()
      })
      .catch(error => {
        onError(error.message)
      })
  }
  return (
    <CenterFlex flexDirection="column" padding="0 10px">
      <Address
        placeholder={t('请填写您的钱包地址参与领取或者登录后再参与领取')}
        value={betAddress}
        onChange={e => {
          dispatch(setBetAddress(e.target.value))
        }}
      />
      <BetweenFlex
        height="40px"
        mt="10px"
        style={{ borderTop: '1px solid rgba(234, 241, 255, 1)' }}
      >
        <CenterFlex
          flex="1"
          style={{ borderRight: '1px solid rgba(234, 241, 255, 1)' }}
          onClick={() => {
            if (!loading) {
              if (betAddress) {
                handleSubmit(id, betAddress)
              } else {
                Toast.fail('钱包地址不能为空！', 1.5)
              }
            }
          }}
        >
          <CommonSpan fontSize="12px" color="active">
            {t('确定')}
          </CommonSpan>
        </CenterFlex>
        <CenterFlex
          flex="1"
          style={{ borderRight: '1px solid rgba(234, 241, 255, 1)' }}
          onClick={() => {
            hideClick && hideClick()
            startLogin()
          }}
        >
          <CommonSpan fontSize="12px" color="active">
            {t('前往登录')}
          </CommonSpan>
        </CenterFlex>
        <Server style={{ flex: '1' }}>
          <CommonSpan fontSize="12px" color="active">
            {t('联系客服')}
          </CommonSpan>
        </Server>
      </BetweenFlex>
    </CenterFlex>
  )
}
//默认活动
const addStaticDiscountData = (data = []) => {
  const staticDiscountDataArr = []
  return data.concat(staticDiscountDataArr)
}

export default () => {
  const { t } = useTranslation()
  const tab = queryString.parse(window.location.search).tab
  const { data, listLoading, job_progress } = useSelector(
    state => state.discount
  )
  const { lang } = useSelector(state => state.user)
  const discountMaps = useMemo(() => {
    return Object.keys(static_discountMaps).reduce((acc, key) => {
      const discount = static_discountMaps[key]
      acc[key] = {
        ...discount,
        img: getImageByKeyAndLang(discount.activity_index, lang),
        cover_img: ZH_IMAGES_COVER[discount.activity_index]
      }
      return acc
    }, {})
  }, [lang])
  const coverData = addStaticDiscountData(data)
    .map(s => ({ ...discountMaps[s.name], ...s }))
    .sort((a, b) => a.sort - b.sort)
  // const coverData = Object.values(discountMaps)
  const [current, setCurrent] = useState(coverData[0] || {})
  const { visible, type } = useSelector(state => state.ui)
  const { betAddress } = useSelector(state => state.discount)
  const user = useSelector(state => state.user)
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(setBetAddress(user.isAuthenticated ? user.address : ''))
  }, [dispatch, user])

  useEffect(() => {
    tab &&
      setTimeout(() => {
        const c = coverData.find(s => s.name === tab)
        c && setCurrent(c)
        navigate('/discount/detail', {
          replace: true,
          state: {
            current: { ...c, betAddress },
            progress: job_progress[c?.jobName]
          }
        })
      }, 50)
  }, [tab, coverData, betAddress, job_progress])

  // 获取活动总进度
  useEffect(() => {
    dispatch(progressJob()).catch(console.warn)
  }, [dispatch])

  return (
    <Layout>
      <Header
        title={t('福利')}
        bgc={'white'}
        textColor={'#333'}
        serverColor={'#4080FF'}
      />
      <StartFlex padding="10px" flexDirection="column">
        {listLoading ? (
          <StartFlex
            flexDirection="column"
            width={'100%'}
            height={'auto'}
            style={{
              gap: '10px'
            }}
          >
            {Array(6)
              .fill(0)
              .map((s, i) => (
                <CenterFlex
                  flexDirection="column"
                  borderRadius="10px"
                  bg={'white'}
                  key={i}
                  style={{
                    overflow: 'hidden',
                    position: 'relative',
                    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.2)'
                  }}
                >
                  {/* 👇骨架屏动画（可根据 loading 状态控制显示） */}

                  <CenterFlex
                    className="skeleton"
                    height="80px"
                    style={{
                      width: '100%',
                      marginBottom: '12px',
                      borderRadiusTop: '8px'
                    }}
                  />
                  <StartFlex marigin="10px 0">
                    <CenterFlex
                      className="skeleton"
                      height="20px"
                      width="40%"
                      style={{
                        marginBottom: '12px'
                      }}
                    />
                  </StartFlex>
                </CenterFlex>
              ))}
          </StartFlex>
        ) : (
          <>
            {coverData
              .filter(item => item.activity_index)
              .map((s, i) => (
                <DiscountCoverItem
                  key={i}
                  {...s}
                  handleClick={() => {
                    setCurrent(s)
                    navigate('/discount/detail', {
                      state: {
                        current: { ...s, betAddress },
                        progress: job_progress[s?.jobName]
                      }
                    })
                    // setModel(true)
                  }}
                />
              ))}
          </>
        )}
      </StartFlex>
      {visible && type === 'AddressApplication' && (
        <MessageModel
          progress={job_progress[current?.jobName]}
          mask={visible && type === 'AddressApplication'}
          model={visible && type === 'AddressApplication'}
          title={t('填写您的钱包地址申请活动奖金')}
          buttonShow={false}
          Contents={AddressApplication}
          hideMaskClick={() => {
            dispatch(setVisible(false))
          }}
          hideClick={() => {
            dispatch(setVisible(false))
          }}
          current={{
            ...current,
            onError: r => {
              dispatch(
                setShowModal({
                  type: 'ErrorTips',
                  extra: { errorText: r }
                })
              )
            },
            betAddress
          }}
          style={{
            height: 'auto',
            wdith: '94%',
            background: '#fff'
          }}
        />
      )}
    </Layout>
  )
}
