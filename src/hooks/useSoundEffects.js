import { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import { Howl } from 'howler'

const MAP = {
  bet: require('assets/audio/bet_success.mp3'),
  click: require('assets/audio/click.mp3'),
  ld: require('assets/audio/lottery_draw.mp3'),
  cd: require('assets/audio/count_down.mp3')
}

export default () => {
  const preAudio = useRef({})
  const { f_voice } = useSelector(state => state.user)
  const playSound = (type = 'click', num) => {
    preAudio.current.pause && preAudio.current.pause()
    const sound = new Howl({
      src: [MAP[type]]
    })
    const volume = Number(((num || f_voice) / 100).toFixed(3))
    sound.volume(volume)
    sound.play()
    preAudio.current = sound
  }

  const musicRef = useRef(null)

  useEffect(() => {
    musicRef.current?.volume &&
      musicRef.current.volume(Number((f_voice / 100).toFixed(3)))
  }, [f_voice])

  const playMusic = () => {
    if (musicRef.current) return
    if (musicRef.current?.pause) return
    const sound = new Howl({
      src: [MAP.cd],
      loop: true
    })
    const volume = Number((f_voice / 100).toFixed(3))
    sound.volume(volume)
    sound.play()
    musicRef.current = sound
  }

  const stopMusic = () => {
    musicRef.current?.pause && musicRef.current.pause()
    musicRef.current = null
    preAudio.current?.pause && preAudio.current.pause()
    preAudio.current = {}
  }

  useEffect(() => {
    return () => {
      stopMusic()
    }
  }, [])

  return {
    playSound,
    playMusic,
    stopMusic
  }
}
