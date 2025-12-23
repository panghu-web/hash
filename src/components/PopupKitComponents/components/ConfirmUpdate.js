// 用户修改完后 24小时禁止提款预提示
import React from 'react'
import { Button, ColumnFlex, StartFlex, Text } from 'components/El'
import { useTranslation } from 'react-i18next'
// import { Checkbox } from 'components/Form/Checkbox'

const ConfirmUpdate = ({ name, afterSuccess, hideClick }) => {
  const { t } = useTranslation()
  // const [isChecked, setIsChecked] = useState(false)
  return (
    <ColumnFlex
      style={{
        gap: '15px'
      }}
    >
      <Text fontSize="20px" color="#575e71">
        {t('您确认要')}
        {name}
        {t('吗')}?
      </Text>
      <StartFlex style={{ gap: '10px' }}>
        {/* <Checkbox
          checked={isChecked}
          onChange={() => setIsChecked(!isChecked)}
        /> */}
        <Text fontSize="14px" color="#575e71">
          {t('为了保障您的资金安全')},{name}
          {t('后')},
          <Text fontSize="14px" color="#ff3636">
            {t('24小时')}
          </Text>
          {t('内禁止提款')}
        </Text>
      </StartFlex>
      <StartFlex style={{ gap: '10px' }}>
        <Button bg="#e1f1ff" onClick={hideClick} color="active">
          {t('取消')}
        </Button>
        <Button
          // bg={isChecked ? 'active' : '#c5cee0'}
          bg="active"
          onClick={() => {
            afterSuccess()
          }}
          color={'#fff'}
        >
          {t('确认')}
        </Button>
      </StartFlex>
    </ColumnFlex>
  )
}

export default ConfirmUpdate
