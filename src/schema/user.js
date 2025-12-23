import * as Yup from 'yup'
import { validatePhone, validateUsername } from 'utils/validators'
import { amountRange } from 'schema/deposit'
import { SECURITY_QUESTIONS_MAPS } from 'enum'
import areaCode from 'data/areaCode.json'

// function hasLowAndHigh(value) {
//   if (!value) return false
//   const hasLow = /[0-4]/.test(value)
//   const hasHigh = /[5-9]/.test(value)
//   return hasLow && hasHigh
// }

// function isSequential(value) {
//   if (!value) return false
//   // 升序
//   let asc = true
//   // 降序
//   let desc = true
//   for (let i = 1; i < value.length; i++) {
//     if (parseInt(value[i]) !== parseInt(value[i - 1]) + 1) asc = false
//     if (parseInt(value[i]) !== parseInt(value[i - 1]) - 1) desc = false
//   }
//   return asc || desc
// }

// function isSymmetrical(value) {
//   if (!value) return false
//   return (
//     value ===
//     value
//       .split('')
//       .reverse()
//       .join('')
//   )
// }

// 获取问题的校验规则
const getQuestionValidationSchema = q => {
  const question = SECURITY_QUESTIONS_MAPS[q]

  if (!question) {
    return Yup.string()
  }

  if (question.type === 'number') {
    return Yup.string()
      .min(question.minLength, `至少需要 ${question.minLength} 位数字`)
      .required('密保答案不能为空')
  } else if (question.type === 'text') {
    return Yup.string()
      .min(question.minLength, `至少需要 ${question.minLength} 个字符`)
      .required('密保答案不能为空')
  }
  return Yup.string()
}

export const genSecurityCodeSchema = (
  security_question_field = 'security_question'
) =>
  Yup.lazy((value, context) =>
    getQuestionValidationSchema(context.parent?.[security_question_field])
  )

const security_question = Yup.string().required('密保问题不能为空')
const security_reminder = Yup.string().required('密保提示不能为空')
export const security_code = Yup.string().required('密保答案不能为空')

export const username = Yup.string()
  .min(6, '请输入6-16位字母或数字组合')
  .max(16, '请输入6-16位字母或数字组合')
  .required('请输入6-16位字母或数字组合')

export const name = Yup.string()
  // .matches(/^[\u4E00-\u9FA5\uF900-\uFA2D]+$/, '无效的姓名')
  .min(2, '最少输入两个2个字符')
  .max(20, '最多只能输入20个字符')
  .required('姓名不能为空')
  .trim()

export const address = Yup.string()
  .required('TRC20地址不能为空')
  .matches(/^T[A-Za-z1-9]{33}$/, 'TRC20地址格式不正确')
  .test('valid-trc20', 'TRC20地址格式不正确', function(value) {
    if (!value) return false

    // 检查是否以T开头且长度为34
    if (!value.startsWith('T') || value.length !== 34) {
      return false
    }

    // 检查是否只包含Base58字符（1-9, A-H, J-N, P-Z, a-k, m-z）
    const base58Regex = /^[123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz]+$/
    if (!base58Regex.test(value)) {
      return false
    }

    // 排除容易混淆的字符
    const invalidChars = /[0OIl]/
    if (invalidChars.test(value)) {
      return false
    }

    return true
  })

// 通用TRON地址校验（包括TRX和TRC20）
export const tronAddress = Yup.string()
  .required('TRON地址不能为空')
  .matches(/^T[A-Za-z1-9]{33}$/, 'TRON地址格式不正确')
  .test('valid-tron', 'TRON地址格式不正确', function(value) {
    if (!value) return false

    // 检查是否以T开头且长度为34
    if (!value.startsWith('T') || value.length !== 34) {
      return false
    }

    // 检查是否只包含Base58字符
    const base58Regex = /^[123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz]+$/
    if (!base58Regex.test(value)) {
      return false
    }

    // 排除容易混淆的字符
    const invalidChars = /[0OIl]/
    if (invalidChars.test(value)) {
      return false
    }

    return true
  })
export const bankcard = Yup.string()
  .required('银行卡不能为空')
  .matches(/^\d{16,19}$/, '请输入有效的银行卡号')

/**
 * API校验会员名是否有效
 */
Yup.addMethod(Yup.string, 'validateUsername', message =>
  Yup.string().test({
    name: 'username',
    message: message || '无效的会员名',
    test: async value => username.isValidSync(value) && validateUsername(value)
  })
)

/**
 * API校验会员名是否存在，登录的时候使用
 */
Yup.addMethod(Yup.string, 'checkUserExists', message =>
  Yup.string().test({
    name: 'username',
    message: message || '会员不存在',
    test: async value => {
      if (username.isValidSync(value)) {
        const v = await validateUsername(value)
        return !v
      }
    }
  })
)

/**
 * 根据区号获取手机号校验规则
 * @param {string} countryCode - 区号，例如 '+86'
 * @returns {object} Yup校验对象
 */
const getPhoneValidationByCountryCode = countryCode => {
  // 查找对应的区号数据
  const areaInfo = areaCode.find(item => item.dial_code === countryCode)

  if (!areaInfo || !areaInfo.phone_regex) {
    // 如果没有找到对应的区号或正则，返回基础校验
    return Yup.string()
      .min(6, '请输入正确的手机号码')
      .max(15, '请输入正确的手机号码')
      .matches(/^\d+$/, '手机号码只能包含数字')
      .required('请输入正确的手机号码')
  }

  // 使用对应区号的正则进行校验
  const regex = new RegExp(areaInfo.phone_regex)
  const errorMessage = `请输入正确的${areaInfo.name_zh ||
    areaInfo.name}手机号码`

  return Yup.string()
    .matches(regex, errorMessage)
    .required(errorMessage)
}

/**
 * 根据表单中的country_code字段动态校验手机号
 * 使用方式: phoneWithCountryCode('country_code')
 */
export const phoneWithCountryCode = (countryCodeField = 'country_code') =>
  Yup.lazy((value, context) => {
    if (value && value.includes('***')) {
      return Yup.string() // 返回非验证
    }
    const countryCode = context.parent?.[countryCodeField] || '+86' // 默认中国
    return getPhoneValidationByCountryCode(countryCode).test(
      'phone-format',
      '',
      function(value) {
        const validation = getPhoneValidationByCountryCode(countryCode)
        try {
          validation.validateSync(value)
          return true
        } catch (error) {
          return this.createError({ message: error.message })
        }
      }
    )
  })

export const phone = Yup.string()
  // .matches(/^[1][3,4,5,6,7,8,9][0-9]{9}$/i, '请输入正确的手机号码')
  .required('请输入正确的手机号码')

export const phone2 = Yup.string()
  .matches(/^[1][3,4,5,6,7,8,9][0-9,*]{9}$/i, '请输入正确的手机号码')
  .required('请输入正确的手机号码')
export const v999Phone = Yup.string()
  .matches(/^[1][3,4,5,6,7,8,9][0-9]{9}$/i, '不是合法手机号码')
  .required('手机号码不能为空')
/**
 * 校验手机号码是否被占用,登录使用
 */

Yup.addMethod(Yup.string, 'checkPhoneExists', message =>
  Yup.string().test({
    name: 'phone',
    message: message || '请输入正确的手机号码',
    test: async value => {
      if (phone.isValidSync(value)) {
        const v = await validatePhone(value)
        return !v
      }
    }
  })
)

/**
 * 校验手机号码是否被占用
 */

Yup.addMethod(Yup.string, 'validatePhone', message =>
  Yup.string().test({
    name: 'phone',
    message: message || '请输入正确的手机号码',
    test: async value => phone.isValidSync(value)
  })
)

Yup.addMethod(Yup.string, 'validateUserPhone', message =>
  Yup.string().test({
    name: 'username',
    message: message || '请输入正确的手机号码',
    test: async value => phone.isValidSync(value) && validatePhone(value)
  })
)
export const password = Yup.string()
  .min(6, '请输入符合规范的密码')
  .max(16, '请输入符合规范的密码')
  .required('请输入密码')

export const setPassword = Yup.string()
  .min(8, '请输入8-16位字母和数字组合')
  .max(16, '请输入8-16位字母和数字组合')
  .required('请输入8-16位字母和数字组合')

  .test('must-include-letter-and-number', '必须包含字母和数字', value => {
    if (!value) return false
    const hasLetter = /[a-zA-Z]/.test(value)
    const hasNumber = /[0-9]/.test(value)
    return hasLetter && hasNumber
  })

export const whPassword = Yup.string()
  .min(6, '资金密码不能小于6位')
  .required('资金密码为必填项')
  .matches(/^\d+$/i, '资金密码只能输入6位数字')
//设置资金密码
export const setWhPassword = Yup.string()
  .length(6, '资金密码必须为6位数字')
  .required('资金密码为必填项')

export const code = Yup.string()
  .max(6, '验证码不合法')
  .matches(/^\d+$/i, '验证码不合法')
  .required('验证码不能为空')
export const captcha = Yup.string()
  .max(6, '验证码不合法')
  .matches(/^\d+$/i, '验证码不合法')
  .required('验证码不能为空')
export const qq = Yup.string().required('请输入QQ')
export const email = Yup.string()
  .matches(
    /^[a-zA-Z0-9_-_*]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/i,
    '请输入正确的邮箱'
  )
  .required('请输入邮箱')
export const emailOrPhone = Yup.string()
  .matches(
    /^([a-zA-Z0-9_-_*]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+)|([1][3,4,5,6,7,8,9][0-9]{9})$/i,
    '请输入正确的手机号或邮箱'
  )
  .required('请输入手机号或邮箱')
export const wechat = Yup.string().required('请填写微信')
export const alipay = Yup.string().required('请输入支付宝账号')
export const money = Yup.number().required('金额不能为空')
export const vercode = Yup.number().required('验证码不能为空')
// .matches(/^\d+$/i, '验证码不合法')
export const real_name = Yup.string()
  .required('姓名不能为空')
  .min(2, '最少输入两个2个字符')
  .max(20, '最多只能输入20个字符')
  .matches(/^[\u4e00-\u9fa5a-zA-Z·]+$/i, '姓名只能中文、英文和间隔符(·)')
export const account = Yup.string().required('钱包地址不能为空')
export const birthday = Yup.string().required('请填写生日')
export const emailCode = Yup.string()
  .max(6, '邮箱验证码不能小于6位')
  .matches(/^\d+$/i, '邮箱验证码不合法')
  .required('邮箱验证码不能为空')
export const phoneCode = Yup.string()
  .max(6, '手机验证码不能小于6位')
  .matches(/^\d+$/i, '手机验证码不合法')
  .required('手机验证码不能为空')
export const googleCode = enabled_google =>
  enabled_google
    ? Yup.string().required('谷歌验证码不能为空')
    : Yup.string().notRequired()

export const CountryCodeSchema = Yup.string().required('请选择区号')
// 校验资金密码和邮箱验证码
export const checkWpEmailCodeSchema = Yup.object().shape({
  wp_password: whPassword,
  email_code: emailCode
})
// 校验资金密码和手机验证码
export const checkWpPhoneCodeSchema = Yup.object().shape({
  wp_password: whPassword,
  phone_code: phoneCode
})
// 校验资金密码和谷歌验证码
export const checkWpGoogleCodeSchema = Yup.object().shape({
  wp_password: whPassword,
  google_code: Yup.string().required('谷歌验证码不能为空')
})

/**
 * 校验表单
 */
export const validateFormSchema = fieldMap => {
  const validateMaps = {
    email,
    phone,
    wp_password: whPassword,
    wp_password2: setWhPassword,
    email_code: emailCode,
    phone_code: phoneCode,
    google_code: Yup.string().required('谷歌验证码不能为空'),
    security_question,
    security_code,
    real_name,
    province: Yup.string().required('请选择省份'),
    city: Yup.string().required('请选择城市'),
    account: Yup.string().required('账户不能为空'),
    open_bank: Yup.string().required('请选择开户行'),
    sub_bank: Yup.string().required('请选择支行')
  }
  return Yup.object().shape(
    Object.fromEntries(
      Object.keys(fieldMap)
        .filter(key => key in validateMaps)
        .map(key => [key, validateMaps[key]])
    )
  )
}
export const PhoneRegisterSchema = Yup.object().shape({
  phone: phoneWithCountryCode('country_code'),
  phone_code: code,
  password: setPassword,
  // 并且还要加上 setPassword 的验证
  password1: Yup.string()
    .required('请输入确认密码')
    .oneOf([Yup.ref('password')], '两次输入的密码不一致')
})
export const AccountRegisterSchema = Yup.object().shape({
  username,
  password,
  phone
})

export const UserInfoSchema = Yup.object().shape({
  qq,
  email,
  wechat
})
export const ProfileSchema = Yup.object().shape({
  email,
  qq,
  wechat
})
export const PasswordSchema = Yup.object().shape({
  old_password: password,
  new_password: setPassword,
  new_password1: setPassword
})
export const FoundPasswordSchema = Yup.object().shape({
  old_pass: whPassword,
  pass1: setPassword,
  pass2: setPassword
})

//绑定资金密码
export const WhSchema = Yup.object().shape({
  pass1: whPassword,
  pass2: whPassword
})
export const VerCodeSchema = Yup.object().shape({
  password,
  vercode: code
})
export const EmailConfirmSchema = Yup.object().shape({
  email
})
//绑定支付宝账号
export const AlipayConfirmSchema = Yup.object().shape({
  account: emailOrPhone,
  pass1: whPassword,
  name
})
export const NameConfirmSchema = Yup.object().shape({
  real_name
})

export const UsernameConfirmSchema = Yup.object().shape({
  username
})

export const LoginSchema = Yup.object().shape({
  username: Yup.string().required('请输入用户名'),
  password
})
// 验证登录
export const ConfirmLoginSchema = fields => {
  const Maps = {
    email,
    phone: phoneWithCountryCode('country_code'),
    email_code: code,
    phone_code: code,
    country_code: CountryCodeSchema
  }
  return Yup.object().shape(
    fields.reduce((acc, i) => ({ ...acc, [i]: Maps[i] }), {})
  )
}
//保存个人资料 8vn移动端
export const MyInfoSchema = Yup.object().shape({
  wechat,
  qq,
  birthday
})

/**
 * 找回密码 邮箱+ 验证码
 */
export const EmailAndCodeSchema = two_factor_auth =>
  Yup.object().shape({
    email,
    code,
    google_code: googleCode(two_factor_auth?.enabled_google)
  })

/**
 * 找回密码 手机+ 验证码
 */
export const PhoneAndCodeSchema = Yup.object().shape({
  phone,
  code
})

// 借记卡19位，信用卡是16位
export const card = Yup.string()
  .matches(/^\d+$/, '不是合法的卡号')
  .min(16, '卡号长度错误')
  .max(19, '卡号长度错误')
  .trim()
  .required('银行卡号不能为空')
/**
 * 找回密码 银行卡+ 用户名
 */
export const BankAndNameSchema = Yup.object().shape({
  card,
  name
})
export const FoundPasswordByAccount = Yup.object().shape({
  account: card,
  real_name: name,
  password,
  confirm_password: password
})

export const FoundPasswordByCode = Yup.object().shape({
  token: code,
  password,
  confirm_password: password
})
/***
 * 重置密码
 */
export const ResetPasswordSchema = Yup.object().shape({
  pass1: password,
  pass2: password
})

/***
 * 重置提现资金密码
 */
export const ResetWithdrawPasswordSchema = Yup.object().shape({
  username_or_phone_or_email_or_account: phone,
  token: code,
  password,
  confirm_password: password
})

/**
 * 单独绑定微信号
 */
export const WechatRedPackets = Yup.object().shape({
  wechat
})

/**
 * 不需要输入登录密码 绑定手机
 */
export const BindPhoneSchema = Yup.object().shape({
  phone: phone2,
  vercode: code
})

//PC找回密码第一步
export const username_or_phone_or_email_or_account = Yup.string().required(
  '查询信息不能为空'
)
export const ResetPasswordFirstSchema = Yup.object().shape({
  username_or_phone_or_email_or_account
})

export const transferResetSchema = Yup.object().shape({
  new_password: setPassword,
  old_password: password
})

export const resetPwsPureSchema = Yup.object().shape({
  new_password: setPassword
  // old_password: password
})

export const emailConfirmedResetSchema = Yup.object().shape({
  new_password: setPassword,
  old_password: password
})

export const transferResetUsernameSchema = Yup.object().shape({
  username,
  new_password: setPassword
})

export const EmailCodeResetSchema = Yup.object().shape({
  code,
  new_password: setPassword
})

export const bindAddressSchema = Yup.object().shape({
  wp_password: whPassword,
  address: address,
  security_question,
  security_code
})

export const addressSchema = Yup.object().shape({
  address
})

export const verifySecuritySchema = Yup.object().shape({
  wp_password: whPassword,
  address: address,
  security_question,
  security_code
})

export const updatePawSchema = Yup.object().shape({
  new_password: setPassword,
  new_password2: setPassword
})

export const bindCardSchema = enabled_google => {
  return Yup.object().shape({
    wp_password: whPassword,
    account,
    google_code: googleCode(enabled_google)
  })
}

export const bindAlipayCardSchema = () => {
  return Yup.object().shape({
    account: alipay,
    real_name: real_name,
    wp_password: password,
    security_question,
    security_code
  })
}

// 绑定银行卡
export const bindBankCardSchema = Yup.object().shape({
  real_name,
  province: Yup.string().required('请选择省份'),
  city: Yup.string().required('请选择城市'),
  account: bankcard,
  open_bank: Yup.string().required('请输入开户行'),
  sub_bank: Yup.string().required('请输入支行'),
  wp_password: whPassword
})

export const bindKPlusCardSchema = enabled_google => {
  return Yup.object().shape({
    real_name: real_name,
    wp_password: password,
    google_code: googleCode(enabled_google)
  })
}

export const setWpPassSchema = Yup.object().shape({
  // password: password,
  wp_password: setWhPassword,
  wp_password2: setWhPassword
})

export const updateWpPassSchema = Yup.object().shape({
  wp_password: whPassword,
  new_wp_password: setWhPassword,
  new_wp_password2: setWhPassword
})

export const resetWpSchema = Yup.object().shape({
  new_wp_password: setWhPassword,
  new_wp_password2: setWhPassword,
  security_question,
  security_code
})

//彩票占成存入
export const lottStatPeriodsSaveSchema = ({ min, max, enabled_google }) => {
  return Yup.object().shape({
    amount: amountRange(min),
    wp_password: whPassword,
    google_code: googleCode(enabled_google)
  })
}
//彩票占成续存
export const lottRenewalSchema = ({ enabled_google }) => {
  return Yup.object().shape({
    wp_password: whPassword,
    google_code: googleCode(enabled_google),
    renewal_status: Yup.number()
  })
}

//开户
export const openAccountSchema = Yup.object().shape({
  username,
  password,
  lott_odds: Yup.string().required('请选择彩票赔率')
})

//初始绑定密保
export const genInitialBindSchema = fields => {
  const Maps = {
    wp_password: whPassword,
    security_question,
    security_reminder,
    security_code: genSecurityCodeSchema('security_question'),
    email,
    phone,
    code,
    country_code: CountryCodeSchema
  }
  return Yup.object().shape(
    fields.reduce((acc, i) => ({ ...acc, [i]: Maps[i] }), {})
  )
}
//强制修改
export const genForceUpdateSchema = fields => {
  const Maps = {
    username,
    password,
    security_question,
    security_reminder,
    security_code,
    new_password: setPassword,
    new_password1: setPassword,
    new_password2: setPassword,
    security_question2: security_question,
    security_reminder2: security_reminder,
    security_code2: genSecurityCodeSchema('security_question2')
  }
  return Yup.object().shape(
    fields.reduce((acc, i) => ({ ...acc, [i]: Maps[i] }), {})
  )
}

//密保修改密保,第一步
export const changeSecurityStep1Schema = Yup.object().shape({
  security_question,
  security_code,
  wp_password: whPassword
})
//密保修改密保,第一步
export const changeSecurityGoogleStep1Schema = Yup.object().shape({
  wp_password: whPassword,
  google_code: googleCode(true)
})
//密保修改密保,第二步
export const changeSecurityStep2Schema = Yup.object().shape({
  security_question,
  security_reminder,
  security_code: genSecurityCodeSchema('security_question')
})

//密保找回密码
export const SecurityResetPwdStep2Schema = Yup.object().shape({
  security_question,
  security_code,
  username,
  new_password: setPassword,
  new_password2: setPassword,
  wp_password: whPassword
})

// 密保找回校验map

export const getSecurityResetPwdSchema = fields => {
  const Maps = {
    username,
    new_password: setPassword,
    new_password2: setPassword,
    email_code: code,
    phone_code: code,
    phone,
    email,
    country_code: CountryCodeSchema,
    google_code: googleCode(true)
  }
  return Yup.object().shape(
    fields.reduce((acc, i) => ({ ...acc, [i]: Maps[i] }), {})
  )
}

// 绑定邮箱
export const bindEmailSchema = Yup.object().shape({
  email,
  wp_password: whPassword,
  email_code: code
})
export const bindPhoneSchema = Yup.object().shape({
  phone,
  phone_code: code
})
export const setWpPasswordSchema = Yup.object().shape({
  wp_password: whPassword,
  wp_password2: whPassword
})
export const getUpdateEmailSchema = fields => {
  const Maps = {
    old_email: email,
    email,
    email_code: code,
    phone,
    phone_code: code,
    google_code: googleCode(true),
    google_code_new: googleCode(true)
  }
  return Yup.object().shape(
    fields.reduce((acc, i) => ({ ...acc, [i]: Maps[i] }), {})
  )
}
export const getUpdatePhoneSchema = fields => {
  const Maps = {
    old_phone: phone,
    phone_code: code,
    phone
  }
  return Yup.object().shape(
    fields.reduce((acc, i) => ({ ...acc, [i]: Maps[i] }), {})
  )
}
// 修改资金密码
export const getUpdateWpPassSchema = fields => {
  const Maps = {
    wp_password: whPassword,
    new_wp_password: setWhPassword,
    new_wp_password2: setWhPassword,
    email,
    email_code: code,
    phone,
    phone_code: code,
    google_code: googleCode(true)
  }
  return Yup.object().shape(
    fields.reduce((acc, i) => ({ ...acc, [i]: Maps[i] }), {})
  )
}

// 修改密码
export const getUpdatePassSchema = fields => {
  const Maps = {
    password,
    new_password: setPassword,
    new_password2: setPassword,
    google_code: googleCode(true),
    email,
    email_code: code,
    phone,
    phone_code: code
  }
  return Yup.object().shape(
    fields.reduce((acc, i) => ({ ...acc, [i]: Maps[i] }), {})
  )
}

// 修改密保
export const getUpdateSecuritySchema = fields => {
  const Maps = {
    wp_password: whPassword,
    security_question,
    security_reminder,
    security_code,
    email,
    email_code: code,
    phone,
    phone_code: code,
    google_code: googleCode(true)
  }
  return Yup.object().shape(
    fields.reduce((acc, i) => ({ ...acc, [i]: Maps[i] }), {})
  )
}

// 绑定谷歌验证码
export const getBindGoogleSchema = fields => {
  const Maps = {
    wp_password: whPassword,
    email,
    email_code: code,
    phone,
    phone_code: code,
    google_code: googleCode(true),
    google_code_new: googleCode(true)
  }
  return Yup.object().shape(
    fields.reduce((acc, i) => ({ ...acc, [i]: Maps[i] }), {})
  )
}

// 选择时间
export const selectTimeSchema = Yup.object().shape({
  ttl: Yup.number().required('请选择开启时间')
})
