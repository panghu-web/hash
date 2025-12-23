import { useSelector } from 'react-redux'

// 判断当前打码量是否 >= 提现打码量
export const useFlowDataCondition = () => {
  const { flowData } = useSelector(state => state.withdrawal)
  const isFlowDataCondition = flowData?.flow <= flowData?.current_flow
  return { isFlowDataCondition, flowData }
}
