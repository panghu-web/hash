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
  color: #333;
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

// const BankCardItem = ({ item }) => {
//   const { t } = useTranslation()
//   return (
//     <StartFlex width="auto" height="auto">
//       <CurrencyIcon type={item.name} width="20px" mr="6px" />
//       <Text color="#575e71" fontSize="14px">
//         {t(item.open_bank)}<Text color="#909fbb" fontSize="14px">({item.account || ''})</Text>
//       </Text>
//     </StartFlex>
//   )
// }

const Textfield = (props) => {
  const { t } = useTranslation()
  const { real_name = '' } = useSelector(state => state.user)
  return (
    <>
      <BetweenFlex height="40px" maxWidth="500px">
        <Text fontSize="14px" color="#575e71">
          {t('存款姓名')}
        </Text>
        {!Boolean(real_name) && (
          <Text fontSize="14px" color="#ff3636">
            {t('请谨慎填写，填写后无法更改')}
          </Text>
        )}
      </BetweenFlex>
      <CenterFlex style={{ position: 'relative' }} maxWidth="500px">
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
