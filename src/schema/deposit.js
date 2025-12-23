import * as Yup from 'yup'
import { real_name } from './user'

const field = Yup.string().required('不能为空')
export const channel_id = Yup.number().required('存款渠道不能为空')
export const job_id = Yup.number()
export const amount = Yup.number()
  .typeError('无效的金额')
  .required('金额不能为空')
//.integer('存款金额必须是整数')

export const amountRange = (min, max) => {
  return max
    ? amount.min(min, `金额不能小于${min}`).max(max, `金额不能超过${max}`)
    : amount.min(min, `金额不能小于${min}`)
}
const defaultAmountField = amount

export const DepositSchema = ({ amount = defaultAmountField }) => {
  return Yup.object().shape({
    channel_id,
    job_id,
    amount
  })
}

export const DepositSchemareal = ({ amount = defaultAmountField }) => {
  return Yup.object().shape({
    channel_id,
    job_id,
    amount,
    real_name
  })
}

export const completeFieldsSchema = ({ fields, meta }) =>
  meta && fields?.length && !meta.completed
    ? Yup.object().shape(
        fields.reduce((acc, i) => ({ ...acc, [i.field]: field }), {})
      )
    : null
