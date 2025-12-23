// 数字动画函数
/**
 * @param {number} duration 动画时长
 * @param {number} from 起始值
 * @param {number} to 目标值
 * @param {function} onProgress 每帧回调，接收当前值
 * @param {boolean} allowDecrease 是否允许从大到小动画，默认 true
 */
const animation = ({
  duration,
  from,
  to,
  onProgress,
  allowDecrease = true
}) => {
  // 如果起始值等于目标值，直接调用回调
  if (from === to) {
    onProgress && onProgress(to)
    return
  }

  // 如果目标值为0且不允许递减，直接归零
  if (to === 0 && !allowDecrease) {
    onProgress && onProgress(0)
    return
  }

  // 如果 from > to 且不允许递减，直接设置为目标值
  if (!allowDecrease && from > to) {
    onProgress && onProgress(to)
    return
  }

  const startTime = performance.now()
  const delta = to - from

  function _run(now) {
    if (!now) now = performance.now()
    const elapsed = now - startTime
    const progress = Math.min(elapsed / duration, 1)
    const value = from + delta * progress

    onProgress && onProgress(value)

    if (progress < 1) {
      requestAnimationFrame(_run)
    }
  }

  requestAnimationFrame(_run)
}

export { animation }
