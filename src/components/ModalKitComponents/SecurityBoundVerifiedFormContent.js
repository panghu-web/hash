import React, { useMemo } from 'react'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import {
  Flex,
  ColumnFlex,
  StartFlex,
  BetweenFlex,
  Text,
} from 'components/El'
import FormField, { SplitInputField } from 'components/FormField'
import { EmailFormUi, PhoneFormUi, RenderTabs } from 'components/PopupKitComponents/components/FormUi'
import { SecurityField } from 'components/Security'

const LabelText = styled(Text)`
  flex: 1;
  margin-bottom: 4px;
  font-size: 14px;
  color: #6476a0;
`

export default (props) => {
    const { t } = useTranslation()
    const { wp_confirmed, email_confirmed, phone_confirmed, two_factor_auth, securityBoundVerifiedList = [], securityUnboundVerifiedList = [] } = useSelector((state) => state.user)
    const { values, currentTab, errors, touched, showWpPassword = true, showRenderTabs = true, renderTabs, setFieldValue, onTabChange } = props
    const enabled_google = two_factor_auth?.enabled_google || false
    const verifiedList = useMemo(() => {
      if (!email_confirmed && !phone_confirmed && !enabled_google) {
        return securityUnboundVerifiedList
      }
      return securityBoundVerifiedList
    }, [email_confirmed, enabled_google, phone_confirmed, securityBoundVerifiedList, securityUnboundVerifiedList])
    return(
        <>
        {/* 资金密码 */}
        {showWpPassword && (
            <Flex flexDirection="column">
              <BetweenFlex height="auto">
                  <LabelText>{t('资金密码')}</LabelText>
                  <Text
                      color="#5180f6"
                      onClick={() => navigate('/user/reset_wp')}
                  >
                  {t('忘记密码？')}
                  </Text>
              </BetweenFlex>
              <SplitInputField name="wp_password" />
          </Flex>
        )}
        
        {!wp_confirmed && (
          <Flex flexDirection="column">
            <LabelText>{t('确认资金密码')}</LabelText>
            <SplitInputField name="wp_password2" />
          </Flex>
        )}
        
        {renderTabs  && showRenderTabs && renderTabs()}
        {!renderTabs && showRenderTabs  && (
            <RenderTabs
                tabList={verifiedList}
                currentTab={currentTab}
                customStyle={{ margin: '5px 0' }}
                onTabChange={onTabChange}
            />
        )}
        

        {['email'].includes(currentTab) && showRenderTabs && (
          <EmailFormUi
            t={t}
            values={values}
            errors={errors}
            touched={touched}
            setFieldValue={setFieldValue}
            disabled={email_confirmed}
            isLogin={email_confirmed}
          />
        )}
        {['phone'].includes(currentTab) && showRenderTabs && (
          <PhoneFormUi
            t={t}
            values={values}
            errors={errors}
            touched={touched}
            setFieldValue={setFieldValue}
            disabled={phone_confirmed}
            isLogin={phone_confirmed}
          />
        )}
        {['google'].includes(currentTab) && showRenderTabs && (
          <ColumnFlex height="auto">
            <StartFlex height="auto" margin="5px 0">
              <LabelText>{t('谷歌验证码')}</LabelText>
            </StartFlex>
            <FormField
              label={t('谷歌验证码')}
              placeholder={t('请输入谷歌验证码')}
              name="google_code"
              type="text"
              errors={errors}
              touched={touched}
              icon="username"
              suffix="copy"
              onPaste={text => setFieldValue('google_code', text)}
            />
          </ColumnFlex>
        )}
        {['security'].includes(currentTab) && showRenderTabs && (
          <SecurityField
            values={values}
            errors={errors}
            touched={touched}
            setFieldValue={setFieldValue}
          />
        )}
        </>
    )
}
