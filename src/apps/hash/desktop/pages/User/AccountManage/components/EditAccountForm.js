import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useLocation, navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { Flex, CenterFlex, Text } from 'components/El'
import Icon from 'components/IconFont2'
import CurrencyIcon from 'components/CurrencyIcon'
import { updateAccount } from 'slices/user'

const Container = styled(Flex)`
  flex-direction: column;
  padding: 20px;
  max-width: 360px;
  margin: 0 auto;
`

const Header = styled(Flex)`
  align-items: center;
  margin-bottom: 24px;
`

const BackButton = styled(CenterFlex)`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  cursor: pointer;
  margin-right: 12px;

  &:hover {
    background: rgba(0, 0, 0, 0.05);
  }
`

const Form = styled(Flex)`
  flex-direction: column;
  gap: 16px;
`

const FormGroup = styled(Flex)`
  flex-direction: column;
  gap: 8px;
`

const Label = styled(Text)`
  color: #575e71;
  font-size: 14px;
`

const Input = styled.input`
  width: 100%;
  height: 40px;
  padding: 0 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  color: #1f2937;
  background: #fff;

  &:focus {
    outline: none;
    border-color: #4f46e5;
  }

  &::placeholder {
    color: #9ca3af;
  }
`

const Button = styled(CenterFlex)`
  width: 100%;
  height: 40px;
  background: #4f46e5;
  color: #fff;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  margin-top: 8px;

  &:hover {
    background: #4338ca;
  }

  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
`

const EditAccountForm = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const location = useLocation()
  const { item } = location.state || {}

  const [formData, setFormData] = useState({
    account: '',
    alias: '',
    name: ''
  })

  useEffect(() => {
    if (item) {
      setFormData({
        account: item.account || '',
        alias: item.alias || '',
        name: item.name || ''
      })
    }
  }, [item])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await dispatch(updateAccount({
        ...formData,
        id: item.id
      })).unwrap()
      navigate('/user/account-manage')
    } catch (error) {
      console.error('Failed to update account:', error)
    }
  }

  if (!item) {
    return (
      <Container>
        <Text>No account data found</Text>
      </Container>
    )
  }

  return (
    <Container>
      <Header>
        <BackButton onClick={() => navigate('/user/account-manage')}>
          <Icon className="icon-back" style={{ fontSize: 20 }} />
        </BackButton>
        <Text fontSize="18px" fontWeight="600">
          {t('编辑账户')}
        </Text>
      </Header>

      <Form as="form" onSubmit={handleSubmit}>
        <FormGroup>
          <Label>{t('账户类型')}</Label>
          <Flex alignItems="center" gap="8px">
            <CurrencyIcon type={item.name} width="24px" height="24px" />
            <Text>{t(item.name)}</Text>
          </Flex>
        </FormGroup>

        <FormGroup>
          <Label>{t('账户别名')}</Label>
          <Input
            name="alias"
            value={formData.alias}
            onChange={handleInputChange}
            placeholder={t('请输入账户别名')}
          />
        </FormGroup>

        <FormGroup>
          <Label>{t('账户号码')}</Label>
          <Input
            name="account"
            value={formData.account}
            onChange={handleInputChange}
            placeholder={t('请输入账户号码')}
          />
        </FormGroup>

        <Button type="submit">
          {t('保存')}
        </Button>
      </Form>
    </Container>
  )
}

export default EditAccountForm 