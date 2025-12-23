import React, { useState, useRef, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Toast } from 'antd-mobile'
import FormField from 'components/FormField'
import {
  CenterFlex,
  BetweenFlex,
  Text,
  StartFlex,
  Img,
  Button
} from 'components/El'
import { createAccount } from 'slices/agent'
import MessageModel from 'components/MessageModel'
import { useClickAway } from 'ahooks'
import withForm from 'hoc/withForm'
import { Form } from 'formik'
import { openAccountSchema } from 'schema/user'
import { ListLoading } from 'components/Loading'
import { createRateArray, geneRateArray } from 'utils'
import { setShowModal, setVisible } from 'slices/ui'
import { useSelector, useDispatch } from 'react-redux'
import { copyTextToClipboard } from 'utils'
import { DAY_SALARY_RATE } from 'enum'
import DropdownSelect from 'components/DropdownSelect'
import Decimal from 'decimal.js'
import { Tooltip } from 'antd'
import IconFont from 'components/IconFont'

const OpenAccountSuccessModalContent = ({ hideClick, extra }) => {
  const { values } = extra || {}
  const { username, password, lott_odds, hash_odds } = values || {}
  return (
    <StartFlex flexDirection="column" height="auto" padding="20px 20px 10px">
      <StartFlex height="30px" color="#575e71">
        用户名：{username}
      </StartFlex>
      <StartFlex height="30px" color="#575e71">
        密码：{password}
      </StartFlex>
      <StartFlex height="30px" color="#575e71">
        游戏赔率：{lott_odds}
      </StartFlex>
      <StartFlex height="30px" color="#575e71">
        哈希游戏赔率：{hash_odds}
      </StartFlex>
      <StartFlex height="30px" color="#575e71">
        {window.location.origin}
      </StartFlex>
      <BetweenFlex mt="10px" height="40px">
        <CenterFlex
          width="48%"
          color="active"
          bg="#e1f1ff"
          borderRadius="8px"
          onClick={() => {
            copyTextToClipboard(
              `用户名：${username}\n\t 密码：${password}\n\t 游戏赔率：${lott_odds}\n\t 哈希游戏赔率：${hash_odds}\n\t 域名：${window.location.origin}`
            )
            Toast.success('复制成功', 1.5)
          }}
        >
          复制信息
        </CenterFlex>
        <CenterFlex
          width="48%"
          color="#fff"
          bg="active"
          borderRadius="8px"
          onClick={() => hideClick()}
        >
          确定
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}
const OpenAccountSuccessModal = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const show = visible && type === 'OpenAccountSuccessModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t(`开户成功`)}
      buttonShow={false}
      extra={extra}
      Contents={OpenAccountSuccessModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        height: 'auto',
        width: '90%'
      }}
    />
  ) : null
}

const FormUi = ({
  handleSubmit,
  values,
  setFieldValue,
  errors,
  touched,
  odds = [],
  isMin = true,
  hashOdds = [],
  isHashMin = true,
  ...props
}) => {
  const { t } = useTranslation()
  const [isInit, setIsInit] = useState(true)
  const {
    loading,
    agent_commission_fee_confs,
    hash_agent_commission_fee_confs,
    real_rate,
    cfc_id,
    rate,
    hash_cfc_id
  } = useSelector(state => state.agent)

  // 三方默认
  // const default_rates = [
  //   undefined,
  //   ...createRateArray(0.001, 0.01, 0.001).map(Number)
  // ]

  // // 三方体育
  // const sport_rates = [
  //   undefined,
  //   ...createRateArray(0.001, 0.007, 0.001).map(Number)
  // ]

  // 增加未设置
  // const oddRefDropdown = useRef(null)
  // const [oddVisible, setOddVisible] = useState(false)
  // useClickAway(() => {
  //   setOddVisible(false)
  // }, [oddRefDropdown])

  const cfcIdRefDropdown = useRef(null)
  const [cfcIdVisible, setCfcIdVisible] = useState(false)
  useClickAway(() => {
    setCfcIdVisible(false)
  }, [cfcIdRefDropdown])

  const hashCfcIdRefDropdown = useRef(null)
  const [hashCfcIdVisible, setHashCfcIdVisible] = useState(false)
  useClickAway(() => {
    setHashCfcIdVisible(false)
  }, [hashCfcIdRefDropdown])
  const _agent_commission_fee_confs = useMemo(
    () => [
      {
        id: undefined
      },
      ...agent_commission_fee_confs
    ],
    [agent_commission_fee_confs]
  )
  const cfcIdItem = useMemo(
    () => _agent_commission_fee_confs?.find(s => s.id === values?.cfc_id),
    [_agent_commission_fee_confs, values.cfc_id]
  )
  const _hash_agent_commission_fee_confs = useMemo(
    () => [
      {
        id: undefined
      },
      ...hash_agent_commission_fee_confs
    ],
    [hash_agent_commission_fee_confs]
  )
  const hashCfcIdItem =
    useMemo(
      () =>
        _hash_agent_commission_fee_confs?.find(
          s => s.id === values.hash_cfc_id
        ),
      [_hash_agent_commission_fee_confs, values.hash_cfc_id]
    ) || {}
  const {
    lott_rate,
    slot_rate,
    live_rate,
    sport_rate,
    // poker_rate,
    // lottery_rate,
    // fish_rate,
    esport_rate,
    lott_odds,
    hash_odds
  } = values

  const isTopLevel = ['merchant'].includes(rate.user_type)
  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      {loading && <ListLoading />}
      <StartFlex padding="10px" height="auto">
        <StartFlex
          flexDirection="column"
          borderRadius="8px"
          padding="20px 10px"
          boxShadow="0 0 12px 0 #cfdff0"
          bg="#fff"
        >
          <StartFlex color="#575e71" marginBottom="5px">
            用户名
          </StartFlex>
          <FormField
            padding="0 0 5px"
            label={t('账户')}
            placeholder={t('请输入用户名')}
            name="username"
            type="text"
            errors={errors}
            touched={touched}
            icon="username"
          />
          <StartFlex color="#575e71" marginBottom="5px">
            密码
          </StartFlex>

          <FormField
            padding="0 0 5px"
            label={t('密码')}
            placeholder={t('请输入密码')}
            name="password"
            type="password"
            errors={errors}
            touched={touched}
            icon="password"
            initPasswordVisible={true}
            tipText={isInit ? '默认密码：' : ''}
            style={{
              padding: isInit ? '0 30px 0 100px' : '0 30px'
            }}
            onChange={e => {
              setFieldValue('password2', e.target.value)
              setFieldValue('password', e.target.value)
            }}
            onFocus={() => {
              setIsInit(false)
            }}
          />

          {Boolean(real_rate) && (
            <>
              <StartFlex color="#575e71" marginBottom="5px">
                哈希实时工资比例
              </StartFlex>
              <DropdownSelect
                options={[
                  undefined,
                  ...createRateArray(
                    0.001,
                    isTopLevel
                      ? new Decimal(real_rate)
                          .minus(new Decimal(0.001))
                          .toNumber()
                      : real_rate,
                    0.001
                  ).map(Number)
                ]}
                selectedValue={values.rate}
                setSelectedValue={e => {
                  setFieldValue('rate', e)
                }}
                name="哈希实时工资比例"
                labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
              />
            </>
          )}

          {Boolean(hash_cfc_id) && (
            <>
              <StartFlex color="#575e71" marginBottom="5px">
                哈希日结工资比例
                <Tooltip
                  title={
                    <>
                      团队有在七天内进行过充值，且当日在任一币种的投注额超过1000为有效人数
                    </>
                  }
                >
                  <IconFont
                    className="icon-wwc"
                    color="active"
                    style={{ fontSize: '12px', marginLeft: '5px' }}
                  />
                </Tooltip>
              </StartFlex>
              <div
                ref={hashCfcIdRefDropdown}
                style={{
                  width: '100%',
                  marginBottom: '5px',
                  position: 'relative'
                }}
              >
                <BetweenFlex
                  height="34px"
                  borderRadius="8px"
                  border="1px solid #e7ebf9"
                  bg="#f6f9fe"
                  padding="10px"
                  onClick={() => {
                    setHashCfcIdVisible(!hashCfcIdVisible)
                  }}
                >
                  <StartFlex width="auto">
                    {Boolean(hashCfcIdItem?.id) ? (
                      <Text color="#575e71" fontSize="12px" fontWeight="500">
                        哈希日结工资比例：最低
                        {DAY_SALARY_RATE[hashCfcIdItem?.rate]?.person}人{' '}
                        {hashCfcIdItem?.amount / 10000}万有效投注-
                        {(hashCfcIdItem?.rate * 100)?.toFixed(2)}%
                      </Text>
                    ) : (
                      <Text color="#575e71" fontSize="12px" fontWeight="500">
                        哈希日结工资比例：未设置
                      </Text>
                    )}
                  </StartFlex>
                  <Img
                    src={require('assets/agent/sjx.png')}
                    width="10px"
                    height="auto"
                    style={{
                      transform: `rotate(${
                        hashCfcIdVisible ? '180deg' : '0deg'
                      })`
                    }}
                  />
                </BetweenFlex>
                {hashCfcIdVisible && (
                  <div
                    style={{
                      // borderRadius: '6px',
                      background: '#f6f9fe',
                      border: '1px solid #e7ebf9',
                      height: 'auto',
                      width: '100%',
                      boxSizing: 'border-box',
                      position: 'absolute',
                      top: '45px',
                      left: '0',
                      zIndex: 1,
                      padding: '10px',
                      maxHeight: '200px',
                      overflowY: 'auto'
                    }}
                  >
                    {_hash_agent_commission_fee_confs.map((s, i) => {
                      const active = hashCfcIdItem?.id === s.id
                      return (
                        <BetweenFlex
                          key={i}
                          height="34px"
                          bg={active ? 'active' : 'transparent'}
                          padding="0 10px"
                          borderRadius="8px"
                          onClick={() => {
                            setHashCfcIdVisible(false)
                            console.log(s)

                            setFieldValue('hash_cfc_id', s.id)
                          }}
                        >
                          <StartFlex width="auto">
                            <Text
                              color={active ? '#fff' : '#575e71'}
                              fontSize="12px"
                            >
                              {s.id === undefined
                                ? '未设置'
                                : `哈希日结工资比例：最低 ${
                                    DAY_SALARY_RATE[s?.rate]?.person
                                  }人${s?.amount / 10000}万有效投注-${(
                                    s?.rate * 100
                                  )?.toFixed(2)}%`}
                            </Text>
                          </StartFlex>
                        </BetweenFlex>
                      )
                    })}
                  </div>
                )}
              </div>
            </>
          )}

          {Boolean(rate.lott_real_rate) && (
            <>
              <StartFlex color="#575e71" marginBottom="5px">
                彩票实时工资比例
              </StartFlex>
              <DropdownSelect
                options={[
                  undefined,
                  ...createRateArray(
                    0.001,
                    isTopLevel
                      ? new Decimal(rate.lott_real_rate)
                          .minus(new Decimal(0.001))
                          .toNumber()
                      : rate.lott_real_rate,
                    0.001
                  ).map(Number)
                ]}
                selectedValue={lott_rate}
                setSelectedValue={e => {
                  setFieldValue('lott_rate', e)
                }}
                name="彩票实时工资比例"
                labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
              />
            </>
          )}

          {Boolean(cfc_id) && (
            <>
              <StartFlex color="#575e71" marginBottom="5px">
                彩票日结工资比例
                <Tooltip
                  title={
                    <>
                      团队有在七天内进行过充值，且当日在任一币种的投注额超过1000为有效人数
                    </>
                  }
                >
                  <IconFont
                    className="icon-wwc"
                    color="active"
                    style={{ fontSize: '12px', marginLeft: '5px' }}
                  />
                </Tooltip>
              </StartFlex>
              <div
                ref={cfcIdRefDropdown}
                style={{
                  width: '100%',
                  position: 'relative',
                  marginBottom: '5px'
                }}
              >
                <BetweenFlex
                  height="40px"
                  borderRadius="8px"
                  border="1px solid #e7ebf9"
                  bg="#f6f9fe"
                  padding="10px"
                  onClick={() => {
                    setCfcIdVisible(!cfcIdVisible)
                  }}
                >
                  <StartFlex width="auto">
                    {Boolean(cfcIdItem?.id) ? (
                      <Text color="#575e71" fontSize="12px" fontWeight="500">
                        彩票日结工资比例：最低
                        {DAY_SALARY_RATE[cfcIdItem?.rate]?.person}人{' '}
                        {cfcIdItem?.amount / 10000}万有效投注-
                        {(cfcIdItem?.rate * 100)?.toFixed(2)}%
                      </Text>
                    ) : (
                      <Text color="#575e71" fontSize="12px" fontWeight="500">
                        彩票日结工资比例：未设置
                      </Text>
                    )}
                  </StartFlex>
                  <Img
                    src={require('assets/agent/sjx.png')}
                    width="10px"
                    height="auto"
                    style={{
                      transform: `rotate(${cfcIdVisible ? '180deg' : '0deg'})`
                    }}
                  />
                </BetweenFlex>
                {cfcIdVisible && (
                  <div
                    style={{
                      // borderRadius: '6px',
                      background: '#f6f9fe',
                      border: '1px solid #e7ebf9',
                      height: 'auto',
                      width: '100%',
                      boxSizing: 'border-box',
                      position: 'absolute',
                      top: '45px',
                      left: '0',
                      zIndex: 1,
                      padding: '10px',
                      maxHeight: '200px',
                      overflowY: 'auto'
                    }}
                  >
                    {_agent_commission_fee_confs.map((s, i) => {
                      const active = cfcIdItem?.id === s.id
                      return (
                        <BetweenFlex
                          key={i}
                          height="40px"
                          bg={active ? 'active' : 'transparent'}
                          padding="0 10px"
                          borderRadius="8px"
                          onClick={() => {
                            setCfcIdVisible(false)
                            setFieldValue('cfc_id', s.id)
                          }}
                        >
                          <StartFlex width="auto">
                            <Text
                              color={active ? '#fff' : '#575e71'}
                              fontSize="12px"
                            >
                              {s.id === undefined
                                ? '未设置'
                                : `彩票日结工资比例：最低 ${
                                    DAY_SALARY_RATE[s?.rate]?.person
                                  }人${s?.amount / 10000}万有效投注-${(
                                    s?.rate * 100
                                  )?.toFixed(2)}%`}
                            </Text>
                          </StartFlex>
                        </BetweenFlex>
                      )
                    })}
                  </div>
                )}
              </div>
            </>
          )}

          {Boolean(rate.slot_rate) && (
            <>
              <StartFlex color="#575e71" marginBottom="5px">
                电子日结工资比例
              </StartFlex>

              <DropdownSelect
                options={[
                  undefined,
                  ...createRateArray(0.001, rate.slot_rate, 0.001).map(Number)
                ]}
                selectedValue={slot_rate}
                setSelectedValue={e => {
                  setFieldValue('slot_rate', e)
                }}
                name="电子日结工资比例"
                labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
              />
            </>
          )}

          {Boolean(rate.live_rate) && (
            <>
              <StartFlex color="#575e71" marginBottom="5px">
                百家乐日结工资比例
              </StartFlex>
              <DropdownSelect
                options={[
                  undefined,
                  ...createRateArray(0.001, rate.live_rate, 0.001).map(Number)
                ]}
                selectedValue={live_rate}
                setSelectedValue={e => {
                  setFieldValue('live_rate', e)
                }}
                name="百家乐日结工资比例"
                labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
              />
            </>
          )}
          {Boolean(rate.sport_rate) && (
            <>
              <StartFlex color="#575e71" marginBottom="5px">
                体育日结工资比例
              </StartFlex>
              <DropdownSelect
                options={[
                  undefined,
                  ...createRateArray(0.001, rate.sport_rate, 0.001).map(Number)
                ]}
                selectedValue={sport_rate}
                setSelectedValue={e => {
                  setFieldValue('sport_rate', e)
                }}
                name="体育日结工资比例"
                labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
              />
            </>
          )}
          {Boolean(rate.esport_rate) && (
            <>
              <StartFlex color="#575e71" marginBottom="5px">
                竞技日结工资比例
              </StartFlex>
              <DropdownSelect
                options={[
                  undefined,
                  ...createRateArray(0.001, rate.esport_rate, 0.001).map(Number)
                ]}
                selectedValue={esport_rate}
                setSelectedValue={e => {
                  setFieldValue('esport_rate', e)
                }}
                name="竞技日结工资比例"
                labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
              />
            </>
          )}
          <StartFlex color="#575e71" marginBottom="5px">
            彩票赔率
          </StartFlex>
          <DropdownSelect
            options={odds}
            selectedValue={lott_odds}
            setSelectedValue={e => {
              setFieldValue('lott_odds', e)
            }}
            name="彩票赔率"
            labelFormatter={rate => rate}
          />
          <StartFlex color="#575e71" marginBottom="5px">
            哈希赔率
          </StartFlex>
          <DropdownSelect
            options={hashOdds}
            selectedValue={hash_odds}
            setSelectedValue={e => {
              setFieldValue('hash_odds', e)
            }}
            name="哈希赔率"
            labelFormatter={rate => rate}
          />
          {/* <DropdownSelect
          options={default_rates}
          selectedValue={esport_rate}
          setSelectedValue={e => {
            setFieldValue('esport_rate', e)
          }}
          name="竞技日结工资比例"
          labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
        />

        <DropdownSelect
          options={sport_rates}
          selectedValue={sport_rate}
          setSelectedValue={e => {
            setFieldValue('sport_rate', e)
          }}
          name="体育日结工资比例"
          labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
        />
        <DropdownSelect
          options={default_rates}
          selectedValue={fish_rate}
          setSelectedValue={e => {
            setFieldValue('fish_rate', e)
          }}
          name="捕鱼日结工资比例"
          labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
        />
        <DropdownSelect
          options={default_rates}
          selectedValue={poker_rate}
          setSelectedValue={e => {
            setFieldValue('poker_rate', e)
          }}
          name="棋牌日结工资比例"
          labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
        />

        <DropdownSelect
          options={default_rates}
          selectedValue={lottery_rate}
          setSelectedValue={e => {
            setFieldValue('lottery_rate', e)
          }}
          name="娱乐彩票工资比例"
          labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
        /> */}

          <StartFlex
            marginTop="10px"
            flexDirection={'column'}
            alignItems={'flex-start'}
            style={{ gap: '5px' }}
          >
            <Text color="active" fontSize="12px">
              温馨提示：
            </Text>
            <Text color="#575e71" fontSize="12px">
              1.在开户中心创建的账号将会成为您的下级
            </Text>
            <Text color="#575e71" fontSize="12px">
              2.工资比例只允许上调，不得下调，请谨慎设置。
            </Text>
          </StartFlex>
          <CenterFlex bg="active" height="40px" borderRadius="10px" mt="15px">
            <Button
              color="white"
              width="100%"
              height="100%"
              fontSize="14px"
              fontWeight="bold"
              type="submit"
            >
              {t('立即开户')}
            </Button>
          </CenterFlex>
        </StartFlex>
      </StartFlex>
    </Form>
  )
}
const minOdds = 1900
export default () => {
  const { lott_odds, hash_odds } = useSelector(state => state.agent)
  const odds = useMemo(() => geneRateArray(minOdds, lott_odds)?.reverse(), [
    lott_odds
  ])
  const isMin = minOdds >= lott_odds
  const hashOdds = useMemo(() => geneRateArray(minOdds, hash_odds)?.reverse(), [
    hash_odds
  ])
  const isHashMin = minOdds >= hash_odds
  const Component = useMemo(
    () =>
      withForm({
        initialValues: {
          username: '',
          password: 'v88888',
          password2: 'v88888',
          lott_odds,
          hash_odds
        },
        validationSchema: openAccountSchema,
        action: createAccount,
        onSuccess: ({ props, values, formState }) => {
          props.dispatch(
            setShowModal({
              type: 'OpenAccountSuccessModal',
              extra: { values }
            })
          )
          formState.resetForm()
        },
        onError: ({ error }) => {
          error && Toast.fail(error.message, 2)
        }
      })(FormUi),
    [lott_odds, hash_odds]
  )
  return (
    <>
      <Component
        odds={odds}
        isMin={isMin}
        hashOdds={hashOdds}
        isHashMin={isHashMin}
      />
      <OpenAccountSuccessModal />
    </>
  )
}
