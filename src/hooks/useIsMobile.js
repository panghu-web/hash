import { useState, useEffect } from 'react';

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(() => {
    return window.matchMedia(`(max-width: ${breakpoint}px)`).matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${breakpoint}px)`);

    const handleChange = (e) => {
      setIsMobile(e.matches);
    };

    // 监听变化
    mediaQuery.addEventListener
      ? mediaQuery.addEventListener('change', handleChange)
      : mediaQuery.addListener(handleChange); // 兼容旧浏览器

    // 初始化状态
    setIsMobile(mediaQuery.matches);

    return () => {
      mediaQuery.removeEventListener
        ? mediaQuery.removeEventListener('change', handleChange)
        : mediaQuery.removeListener(handleChange);
    };
  }, [breakpoint]);

  return isMobile;
}

export default useIsMobile;
