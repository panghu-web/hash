import React, { useMemo } from 'react'
import {
  Flex,
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Button,
  Text
} from 'components/El'
import styled from 'styled-components'
// import { useDispatch } from 'react-redux'
import { Field, Form, ErrorMessage } from 'formik'
import { FadingCircle } from 'styled-spinkit'
// import { useSelector } from 'react-redux'
// import { navigate } from '@reach/router'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import withField from 'hoc/withField'
import withData from 'hoc/withData'
import { ListLoading } from 'components/Loading'
import { withEnvelopeLinkSchema } from 'schema/cashier'
import { fetchEnvelopesConf } from 'slices/envelope'
import withHashWithEnvelope from 'hoc/withHashWithEnvelope'

const Amount = styled(Field)`
  border: 1px solid #e7ebf9;
  background: #f6f9fe;
  height: 40px;
  width: 100%;
  border-radius: 8px;
  padding: 0 10px;
  box-sizing: border-box;
  font-size: 12px;
  color: #333;
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
`

export const ErrorText = styled.div`
  color: #ff3636;
  position: absolute;
  bottom: -14px;
  left: 0;
  font-size: 12px;
`

export const TextField = withField(Amount)

const WithEnvelopeForm = props => {
  const { loading, values, handleSubmit, validateForm } = props
  const { t } = useTranslation()
  // const dispatch = useDispatch()
  const active = Boolean(values.group) && Boolean(values.link)
  return (
    <Form onSubmit={handleSubmit}>
      <BetweenFlex mt="13px">
        <StartFlex
          pl="6px"
          borderLeft="3px solid #4080ff"
          height="14px"
          fontSize="14px"
          color="#575e71"
          fontWeight="600"
        >
          {t('基础配置')}
        </StartFlex>
      </BetweenFlex>

      <StartFlex
        bg="#fff"
        style={{
          boxShadow: '0 0 10px 1px #eaf0ff'
        }}
        borderRadius="8px"
        padding="16px 16px 10px 16px"
        flexDirection="column"
        mt="10px"
      >
        <Flex color="#333" fontSize="12px" mb="10px">
          {t('红包群链接')}
        </Flex>
        <CenterFlex style={{ position: 'relative' }}>
          <Field
            name="group"
            component={TextField}
            placeholder={'请输入红包群链接'}
            type="text"
          />
          <ErrorMessage component={ErrorText} name={'group'} />
        </CenterFlex>
        <Flex color="#333" fontSize="12px" mb="10px" mt="15px">
          {t('跳转域名')}
        </Flex>
        <CenterFlex style={{ position: 'relative' }}>
          <Field
            name="link"
            component={TextField}
            placeholder={'请输入跳转域名'}
            type="text"
          />
          <ErrorMessage component={ErrorText} name={'link'} />
        </CenterFlex>
        <CenterFlex mt="15px">
          <Button
            color="white"
            fontSize="14px"
            fontWeight="bold"
            type="button"
            onClick={() => {
              if (loading) return
              validateForm().then(e => {
                const errorsText = Object.values(e).join(',')
                if (errorsText) {
                  Toast.fail(errorsText, 2)
                } else {
                  handleSubmit()
                }
              })
            }}
          >
            <CenterFlex
              bg={active ? 'active' : '#c5cee0'}
              height="40px"
              borderRadius="8px"
            >
              {loading ? (
                <>
                  <CenterFlex width="18px" height="18px">
                    <FadingCircle size={16} color={'white'} />
                  </CenterFlex>
                  <Text fontSize="14px" color="white" ml="5px">
                    {t('保存中')}...
                  </Text>
                </>
              ) : (
                <Text fontSize="14px" color={active ? 'white' : '#909fbb'}>
                  {t('保存')}
                </Text>
              )}
            </CenterFlex>
          </Button>
        </CenterFlex>
      </StartFlex>
    </Form>
  )
}

const WithEnvelopeCom = props => {
  const { data } = props
  const Com = withHashWithEnvelope({
    initialValues: {
      group: data?.group || '',
      link: data?.link || ''
    },
    next: 'saveEnvelopesConf',
    validationSchema: () => withEnvelopeLinkSchema(),
    onSuccess: () => {
      Toast.success('提交成功', 2)
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(WithEnvelopeForm)
  return useMemo(() => {
    return <Com {...props} />
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

export default withData({
  action: fetchEnvelopesConf,
  Loading: ListLoading
})(WithEnvelopeCom)
