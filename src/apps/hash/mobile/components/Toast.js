import React from 'react'
import ReactDOM from 'react-dom'
import styled from 'styled-components'

const ToastContent = styled.div`
    position: fixed;
    top: 25%;
    left: 10%;
    width: 80%;
    min-height: 60px;
    height: auto;
    z-index: 999;
    border-radius: 10px;
    overflow: hidden;
    box-sizing: border-box;
    
    ${p =>
      p.noticeType === 'toast_success' &&
      `
          background: rgba(20,151,117,.9);
          .progress{
            background: rgba(128,255,224,1);
          }
        `}
    ${p =>
      p.noticeType === 'toast_info' &&
      `
           background: rgba(20,151,117,.8);
           .progress{
               background: rgba(128,255,224,1);
          }
        `}
    ${p =>
      p.noticeType === 'toast_loading' &&
      `
        background: rgba(20,151,117,.8);
        .progress{
            background: rgba(128,255,224,1);
       }
        `}
    ${p =>
      p.noticeType === 'toast_error' &&
      `
        background: rgba(255,127,140 ,.9);
        .progress{
            background: rgba(255,209,215, 1);
         }
        `}
    .progress{
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 6px;
          border-radius: 3px;
          animation: move ${p => p.duration}s linear;
          @keyframes move {
            from {
              width: 0;
            }
            to {
              width: 100%;
            }
          }
      }
    .toast_close {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 12px;
      height: 12px;
      z-index: 1;
      cursor: pointer;
      background: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAQAAABuBnYAAAAAAmJLR0QA/4ePzL8AAABJSURBVAjXY/i/578pAxT81/t/mOG/xv/r/82g3NtgSYjQf00gCVP7X+f/TSA0YkDSCxIwRXCBesEazZGNYoAK/d+J0Ptf+/9+AFF7OXqYOebeAAAAAElFTkSuQmCC')
        no-repeat;
      background-size: 100%;
    }
    .toast_text {
      line-height: 20px;
      padding: 20px 30px 20px 50px;
      color: #fff;
      font-size:12px;
      -max-width: 80%;
      -height: 20px;
      -overflow: hidden;
      -text-overflow: ellipsis;
      -white-space: nowrap; 
    }  
    .toast_icon {
      position: absolute;
      left: 20px;
      top: 20px;
      width: 20px;
      height: 20px;
    }  
    .toast_success {
      background: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALsAAAC7CAMAAAAKTh9YAAADJmlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgNS42LWMwNjcgNzkuMTU3NzQ3LCAyMDE1LzAzLzMwLTIzOjQwOjQyICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdFJlZj0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlUmVmIyIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgQ0MgMjAxNSAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6OEUwRDIyQzcyNUUyMTFFQ0JBRTJBRkIzQjMyQThFOTIiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6OEUwRDIyQzgyNUUyMTFFQ0JBRTJBRkIzQjMyQThFOTIiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDo4RTBEMjJDNTI1RTIxMUVDQkFFMkFGQjNCMzJBOEU5MiIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDo4RTBEMjJDNjI1RTIxMUVDQkFFMkFGQjNCMzJBOEU5MiIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PmgX/tsAAAAZdEVYdFNvZnR3YXJlAEFkb2JlIEltYWdlUmVhZHlxyWU8AAAAgVBMVEVHcEyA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')
        no-repeat;
      background-size: 100%;
    }
    
    .toast_error {
      background: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAMAAACahl6sAAADJmlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgNS42LWMwNjcgNzkuMTU3NzQ3LCAyMDE1LzAzLzMwLTIzOjQwOjQyICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdFJlZj0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlUmVmIyIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgQ0MgMjAxNSAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QkUyMEM4OUMyNUUyMTFFQzgyMDNFODIzMkZGOTVDQkMiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QkUyMEM4OUQyNUUyMTFFQzgyMDNFODIzMkZGOTVDQkMiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCRTIwQzg5QTI1RTIxMUVDODIwM0U4MjMyRkY5NUNCQyIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCRTIwQzg5QjI1RTIxMUVDODIwM0U4MjMyRkY5NUNCQyIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PkGSyaAAAAAZdEVYdFNvZnR3YXJlAEFkb2JlIEltYWdlUmVhZHlxyWU8AAAA6lBMVEVHcEz/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////UVH/////wsL/X1//n5//Wlr/9fX/wMD/+vr/sbH/6+v/VFT/4+P/vLz/dXX/2tr/lZX/8PD/0tL/qan/b2//Z2f/zMz/goL/eXn/iYn/oqL/jY1JKzBkAAAAMnRSTlMAMvcF3+fU/trzAof8DDnuxBzJCboi40ATarIrWCa/ZHNS6hCeSxenrXpdf86NRm+YlGRWAZQAAAjMSURBVHja3Z3peqJKEIYLRBoBETfEfY8al+hUMskx28me2e7/ds6PTDIaiaOhq6HPdwH28wpV1V1UVwGQKZH2D7L1quKUHKVaL2b9bt4EuZQtlacF3TAMQ9M0zfM8T9M0wzAMw+2NakpaAoRuqWwNGjkjmcJgqR1Ndwu98aESW4Z8tX+0qOQ8FREZw61iGc0dTA+dbNwgfKd9NK/oKu6lpDuwmrN6fF6nanvqdvBzYvqgHIsHk84q4wLDUNIXtbofqUNLpOvNSgo5aGI53Xx0IKW5Z9s8OJCxVKMc1RvW73kqchOzM3qrGAFGraepyJCrOrolOLzkaz2DM8TLC5bJWY5Af9tfGEgl27UcMR4s71gaksptVQV43Gorh+SqtIk9mOn3GyhCao90j2wqAxUFyRsXyUzFHxnCOJCpuTYRh1PJoEgxzTqg4GjmGIoVy1T4B5W65WEEcg/5GkqiX2EYibQWT0fsNw2MSnZP4fZQ/HEKI5Q743RSyc9VjFRGO8HlMDuMmAOZdsgj2daImgORea3QHEoO46CkFdLiSy7GQykr/b/gQLTD7FecHMZIY/+zHMVYcWCm9cl40tUxXtJqn4oniQKLGQgzZp/h6KUwbmJ6aX+Oafw4EHFvkrQVSw7EyX4k+XJMORAL+3wYMtsGxlZWd48NVvjk1fJsGaizZehw0tw5nKQX4f+3q+t/AnV8Ed5MZrtuIMvJ8CDHJ18C9fUsvBMu7PgZpTRhsQZB1drJ0LMNHl/TKEHQqO1CMuVyIiQFYbkdPmzNkhh7ELR7f/VcRU5HKVoQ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')
        no-repeat;
      background-size: 100%;
    }
    
    .toast_info {
      background: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgBAMAAACBVGfHAAAALVBMVEUAAAD///////////////////////////////////////////////////////+hSKubAAAADnRSTlMA4CCAwKBAMJBg8NAQUNhWlbcAAAC+SURBVCjPYyASsLfse+1cgOBzyr0DgocXYHwmv4dtCkwZck8UoAJZDydA1C2H8NnexUAYR99BjNF6CtMbtwhM+QUACUUhIMH6BKz14QEgafcYSPDIgSxifMkAE2CYJwAk6gQQAozPgURfA0KAA0T6JSAE2ECm7lNACDC9BhLvGGACIA6GAFyLohBEC9xQqLeeQKwFA4i1EIfBAeNzuNMVhSBOx/AcpvcxAwgzCDEDGTMaGHhhEYWIShN4VBIGAPvRT5YzufhUAAAAAElFTkSuQmCC')
        no-repeat;
      background-size: 100%;
    }
    
    .toast_loading {
      animation: loading 1s steps(12, end) infinite;
      background: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAM1BMVEUAAAD///////////////////////////////////////////////////////////////+3leKCAAAAEHRSTlMAENCA8KAgsGDgQMCQUDBwhylaLQAAAL1JREFUOMu9U0kSwyAMK9jsS/T/1zZt2pgEZzq9RBeMZYRGDI/70bO5JptjrOAQVTonIJVK5bW2ma9A7VvpK8OdeQfbZectrDnyU+Oo0b68wGK0muDPdxpOciaizq5pkAgiIPAoew2rBVNYZoM2YHbZDNKz/2Ogam3ff5gMEL8wisfh2KKZiFiGWFkk1B7NSbhNQFy4M2+PghbODNsg7y8THM2njiy8gBgcaEUA9GgNJbxh6fJv+NxiFvYmPAFtCQZNK1qZIAAAAABJRU5ErkJggg==')
        no-repeat;
      background-size: 100%;
      @keyframes loading {
        0% {
          -webkit-transform: rotate3d(0, 0, 1, 0deg);
          transform: rotate3d(0, 0, 1, 0deg);
        }
      
        100% {
          -webkit-transform: rotate3d(0, 0, 1, 360deg);
          transform: rotate3d(0, 0, 1, 360deg);
        }
      }
    }
`

class Toast extends React.Component {
  constructor() {
    super()
    this.transitionTime = 200
    this.state = { notices: [] }
    this.removeNotice = this.removeNotice.bind(this)
  }

  getNoticeKey() {
    const { notices } = this.state
    return `notice-${new Date().getTime()}-${notices.length}`
  }

  addNotice(notice) {
    const { notices } = this.state
    notice.key = this.getNoticeKey()

    // notices.push(notice);//展示所有的提示
    notices[0] = notice //仅展示最后一个提示

    this.setState({ notices })
    if (notice.duration > 0) {
      setTimeout(() => {
        this.removeNotice(notice.key)
      }, notice.duration * 1000)
    }
    return () => {
      this.removeNotice(notice.key)
    }
  }

  removeNotice(key) {
    const { notices } = this.state
    this.setState({
      notices: notices.filter(notice => {
        if (notice.key === key) {
          if (notice.onClose) setTimeout(notice.onClose, this.transitionTime)
          return false
        }
        return true
      })
    })
  }

  render() {
    const { notices } = this.state
    const icons = {
      info: 'toast_info',
      success: 'toast_success',
      error: 'toast_error',
      loading: 'toast_loading'
    }
    return notices.map(notice => (
      <ToastContent
        key={notice.key}
        className={'toast_content'}
        duration={notice.duration}
        noticeType={icons[notice.type]}
      >
        <div className={'progress'} />
        <div
          className={'toast_close'}
          onClick={() => {
            this.removeNotice(notice.key)
          }}
        />
        <div className={`toast_icon ${icons[notice.type]}`} />
        <div className="toast_text">{notice.content}</div>
      </ToastContent>
    ))
  }
}

function createNotification() {
  const div = document.createElement('div')
  document.body.appendChild(div)
  const notification = ReactDOM.render(<Toast />, div)
  return {
    addNotice(notice) {
      return (
        notification && notification.addNotice && notification.addNotice(notice)
      )
    },
    destroy() {
      ReactDOM.unmountComponentAtNode(div)
      document.body.removeChild(div)
    }
  }
}

let notification
const notice = (type, content, duration = 5, onClose) => {
  if (!notification) notification = createNotification()
  return (
    notification &&
    notification.addNotice &&
    notification.addNotice({ type, content, duration, onClose })
  )
}

export default {
  info(content, duration, onClose) {
    return notice('info', content, duration, onClose)
  },
  success(content = '操作成功', duration, onClose) {
    return notice('success', content, duration, onClose)
  },
  error(content, duration, onClose) {
    return notice('error', content, duration, onClose)
  },
  fail(content, duration, onClose) {
    return notice('error', content, duration, onClose)
  },
  offline(content, duration, onClose) {
    return notice('error', content, duration, onClose)
  },
  loading(content = '加载中...', duration, onClose) {
    return notice('loading', content, duration, onClose)
  }
}
