import React from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Field, ErrorMessage } from 'formik'
import { StartFlex, BetweenFlex, Text, CenterFlex } from 'components/El'
import withField from 'hoc/withField'
import { formatName } from 'utils'

const Amount = styled(Field)`
  border: 1px solid #e7ebf9;
  background: #f6f9fe;
  height: 40px;
  width: 100%;
  border-radius: 8px;
  padding: 0 10px;
  box-sizing: border-box;
  font-size: 12px;
  color: #575e71;
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
`
const NameText = styled(StartFlex)`
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  font-size: 12px;
  color: #999;
  text-indent: 15px;
  border-radius: 8px;
  border: 1px solid #e7ebf9;
  background-color: #f6f9fe;
`

const ErrorText = styled.div`
  color: red;
  position: absolute;
  bottom: -15px;
  left: 0;
  font-size: 12px;
`

const AmountField = withField(Amount)

const Textfield = (props) => {
  const { t } = useTranslation()
  // const dispatch = useDispatch()
  const { real_name = '' } = useSelector(state => state.user)
  // const { bindBankCards = [] } = useSelector((state) => state.cards)
  return (
    <>
      <BetweenFlex height="40px">
        <Text fontSize="14px" color="#575e71">
          {t('存款姓名')}
        </Text>
        {!(Boolean(real_name)) && (
          <Text fontSize="14px" color="#ff3636">
            {t('请谨慎填写，填写后无法更改')}
          </Text>
        )}
      </BetweenFlex>
      <CenterFlex style={{ position: 'relative' }}>
        <Field
          name="real_name"
          component={AmountField}
          placeholder="请输入存款姓名"
          type="text"
          disabled={Boolean(real_name)}
        />
        <ErrorMessage component={ErrorText} name={'real_name'} />
        {Boolean(real_name) && (
          <NameText>{formatName(real_name)}</NameText>
        )}
      </CenterFlex>
    </>
  )
}

export default Textfield
