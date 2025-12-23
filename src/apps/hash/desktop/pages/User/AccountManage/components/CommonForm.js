import React from 'react'
// import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Flex, StartFlex, Text } from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'

export const AccountTypeField = ({label = '', value = '', type = ''}) => {
    const { t } = useTranslation()
    return (
        <Flex flexDirection="column" height="auto" mb="10px">
            {label && <Text color="#6476a0" fontSize="14px" mb="5px">{t(label)}</Text>}
            <StartFlex
                height="40px"
                borderRadius="8px"
                bg="#f6f9fe"
                border="1px solid #e7ebf9"
                padding="0 10px"
            >
                <CurrencyIcon type={type} width="16px" height="16px" />
                <Text color="#909fbb" fontSize="14px" ml="5px">{t(value)}</Text>
            </StartFlex>
        </Flex>
    )
}