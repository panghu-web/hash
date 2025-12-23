import React from 'react'
import { StartFlex } from 'components/El'
// import { useTranslation } from 'react-i18next'
// import { useLocation } from '@reach/router'
// import { parse } from 'query-string'
import Balance from './Balance'
// import Transfer from './Transfer'
// import Commission from './Commission'

// const tabData = {
//   transfer: { label: '转账兑换', value: 'transfer' },
//   balance: { label: '余额兑换', value: 'balance' },
//   commission: { label: '佣金兑换', value: 'commission' }
// }
// const map = {
//   balance: Balance,
//   transfer: Transfer,
//   commission: Commission
// }

// const Tab = ({ tab, setTab }) => {
//   const { t } = useTranslation()
//   return (
//     <StartFlex
//       flexDirection="column"
//       bg="#fff"
//       height="auto"
//       padding="5px 0 0"
//       maxWidth="500px"
//       style={{ position: 'fixed', top: '72px', zIndex: 1 }}
//     >
//       <BetweenFlex height="auto" padding="0 10px 5px">
//         <BetweenFlex
//           borderRadius="6px"
//           bg="#f6f9fe"
//           style={{ overflow: 'hidden' }}
//         >
//           {Object.keys(tabData).map((s, i) => {
//             const active = s === tab
//             return (
//               <CenterFlex
//                 key={i}
//                 width="50%"
//                 height="28px"
//                 bg={active ? 'active' : 'transparent'}
//                 color={active ? 'white' : '#575e71'}
//                 fontSize="12px"
//                 onClick={() => {
//                   setTab(s)
//                 }}
//               >
//                 {t(tabData[s]?.label)}
//               </CenterFlex>
//             )
//           })}
//         </BetweenFlex>
//       </BetweenFlex>
//     </StartFlex>
//   )
// }

export default () => {
  // const location = useLocation()
  // const { subTab = 'balance' } = parse(location.search)
  // const [tab, setTab] = useState(tabData[subTab]?.value || 'balance')
  // const Com = map[tab]
  return (
    <StartFlex flexDirection="column" padding="10px" height="auto">
      {/* <Tab tab={tab} setTab={setTab} /> */}
      <Balance />
    </StartFlex>
  )
}
