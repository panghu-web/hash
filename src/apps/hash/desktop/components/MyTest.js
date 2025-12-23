import React, { useEffect, useState, useRef } from 'react'
import styled from 'styled-components'
import BScroll from '@better-scroll/core'
import Scrollbar from '@better-scroll/scroll-bar'

BScroll.use(Scrollbar)

const Layout = styled.div`
  .scroll-wrapper {
    position: relative;
    display: flex;
    align-content: center;
    height: 100px;
    white-space: nowrap;
    overflow: hidden;

    .bscroll-horizontal-scrollbar {
      height: 12px !important;
    }
    .bscroll-indicator {
      height: 100% !important;
      border-radius: 6px !important;
      background-color: #db8090 !important;
    }
    .custom-horizontal-scrollbar {
      position: absolute;
      left: 50%;
      bottom: 10px;
      width: 100px;
      height: 7px;
      border-radius: 6px;
      transform: translateX(-50%) translateZ(0);
      background-color: rgb(200, 200, 200, 0.3);
    }

    .custom-horizontal-indicator {
      height: 100%;
      width: 20px;
      border-radius: 6px;
      background-color: #db8090;
    }

    .scroll-content {
      display: inline-block;
      align-self: center;

      .scroll-item {
        opacity: 0.6;
        color: white;
        box-sizing: border-box;
        height: 50px;
        width: 50px;
        line-height: 50px;
        border-radius: 50%;
        font-size: 18px;
        display: inline-block;
        text-align: center;
        padding: 0 10px;
        margin: 0 10px;

        &:nth-child(4n) {
          background-color: #06f;
        }

        &:nth-child(4n + 1) {
          background-color: #0f9d00;
        }

        &:nth-child(4n + 2) {
          background-color: #f00;
        }

        &:nth-child(4n + 3) {
          background-color: #ffea00;
        }
      }
    }
  }
`

const MyTest = () => {
  const [num, setNum] = useState(2)
  // const num = 4+5

  const [scroll, setScroll] = useState(null)
  const ref = useRef()
  // const horizontalRef = useRef()
  useEffect(() => {
    scroll && scroll.refresh()
    scroll && scroll.scrollTo(scroll.maxScrollX)
  }, [scroll, num])
  useEffect(() => {
    setScroll(
      new BScroll(ref.current, {
        scrollX: true,
        scrollY: false,
        click: true,
        probeType: 1,
        scrollbar: {
          fade: false,
          interactive: true,
          scrollbarTrackClickable: true,
          scrollbarTrackOffsetType: 'clickedPoint' // can use 'step'
          //   customElements: [horizontalRef.current]
        }
      })
    )
  }, [setScroll])

  useEffect(() => {
    console.log(scroll)
    if (scroll) {
      scroll.on('scrollEnd', () => {
        console.log('scrollEnd')
      })
      scroll.on('scrollStart', () => {
        console.log('scrollStart')
      })
      scroll.on('scroll', () => {
        console.log('scroll')
      })
    }
    return () => {
      scroll && scroll.destroy && scroll.destroy()
    }
  }, [scroll])
  return (
    <Layout>
      <div className="scroll-wrapper" ref={ref}>
        {/* <div className="custom-horizontal-scrollbar" ref={horizontalRef}>
                    <div className="custom-horizontal-indicator"></div>
                </div> */}
        <div className="scroll-content">
          {/* <div className="scroll-item" v-for="index in num" :key="index">{{index}}</div> */}
          {Array.from(Array(num), (v, k) => k).map((item, i) => (
            <div className="scroll-item" key={i}>
              {i}
            </div>
          ))}
        </div>
      </div>
      <div
        onClick={() => {
          // console.log(scroll,)
          scroll.scrollTo(scroll.maxScrollX)
        }}
      >
        最后
      </div>
      <div
        onClick={() => {
          // console.log(scroll,)
          scroll.scrollTo(0)
        }}
      >
        最前
      </div>

      <div
        onClick={() => {
          // console.log(scroll,)
          setNum(num + 1)
          // setNum(num + 1)
          // // setTimeout(()=>{
          //     scroll.refresh()
          //     scroll.scrollTo(scroll.maxScrollX)
          // // },50)
        }}
      >
        添加
      </div>
    </Layout>
  )
}
export default MyTest

// export default {
//     data () {
//       return {
//         num: 12
//       }
//     },
//     mounted() {
//       this.init()
//     },
//     beforeDestroy() {
//       this.scroll.destroy()
//     },
//     methods: {
//       init() {

//       }
//     }
//   }
