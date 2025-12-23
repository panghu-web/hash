import { useState, useMemo } from 'react'
import { Toast } from 'antd-mobile'
import { setLocalCache } from 'utils'

const limitToTotal = (array, limit) => {
  const result = []
  let count = 0 // 用于跟踪已收集的条目数

  for (const item of array) {
    const remaining = limit - count // 剩余需要的条目数
    if (remaining <= 0) {
      break // 如果已达到限制，退出循环
    }

    // 获取当前子数组的条目，最多保留 `remaining` 条
    const trimmedRules = item?.rule?.slice(0, remaining)

    // 将修剪后的条目添加到结果中
    result.push({ ...item, rule: trimmedRules })

    // 更新已收集的条目数
    count += trimmedRules.length
  }

  return result
}

export default ({ publicState }) => {
  const {
    group,
    FOOT_PRINTS_KEY,
    footprints,
    setFootprints,
    setGroup
  } = publicState
  const isCollect = useMemo(
    () => group?.name === '常用玩法' || group?.name === '足迹',
    [group]
  )
  const [isEdit, setIsEdit] = useState(false)

  const footprintsMap = useMemo(() => {
    if (!footprints?.team?.length) return {}
    return footprints?.team?.reduce(
      (pre, cur) => ({
        ...pre,
        ...cur?.rule.reduce((p, c) => ({ ...p, [c.full_name]: c }), {})
      }),
      {}
    )
  }, [footprints])

  const checkEdidModeCollected = s =>
    !isCollect && isEdit && Boolean(footprintsMap[s.full_name])

  const addFootprints = (_rule, team) => {
    if (Boolean(footprintsMap[_rule.full_name])) {
      deleteFootprints(_rule, team)
      return
    }
    if (Object.keys(footprintsMap)?.length >= 10) {
      Toast.fail('最多只能添加10个常用玩法,', 1)
      return
    }
    setFootprints(f => {
      const _index = f.team?.findIndex(o => o.name === team?.name)
      const _team =
        _index > -1
          ? f.team?.map((o, k) => ({
              ...o,
              rule:
                k === _index
                  ? [
                      _rule,
                      ...o.rule?.filter(c => c.full_name !== _rule.full_name)
                    ]
                  : o.rule
            }))
          : [{ name: team?.name, rule: [_rule] }, ...f.team]

      const _f = {
        ...f,
        team: limitToTotal(_team, 10)
      }
      setLocalCache(FOOT_PRINTS_KEY, _f)
      return _f
    })
  }
  const deleteFootprints = (_rule, team) => {
    setFootprints(f => {
      const _f = {
        ...f,
        team: f.team
          .map(s => ({
            ...s,
            rule:
              s.name === team.name
                ? s.rule?.filter(o => o.full_name !== _rule.full_name)
                : s.rule
          }))
          ?.filter(s => s.rule?.length > 0)
      }
      setLocalCache(FOOT_PRINTS_KEY, _f)
      isCollect && setGroup(_f)
      return _f
    })
  }

  return {
    isCollect,
    isEdit,
    setIsEdit,
    addFootprints,
    deleteFootprints,
    checkEdidModeCollected,
    footprintsMap
  }
}
