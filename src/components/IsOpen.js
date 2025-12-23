import { useEffect } from 'react'

const IsOpen = () => {
  useEffect(() => {
    console.log(document.getElementById('isopen'))
  }, [])
  return null
}

export default IsOpen
