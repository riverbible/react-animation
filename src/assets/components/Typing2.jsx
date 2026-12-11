import React, { useEffect, useState } from 'react'
import './Typing.css'

const TEXT = ["안녕하세요", " 풀스택 개발자", " ***입니다."]

const Typing2 = () => {
  const [count, setCount] = useState(0)
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const text = TEXT[index]

  useEffect(() => {
    let timer

    if (!deleting && count < text.length) {
      timer = setTimeout(() => setCount(count + 1), 100)
    } else if (!deleting) {
      timer = setTimeout(() => setDeleting(true), 1000)
    } else if (count > 0) {
      timer = setTimeout(() => setCount(count - 1), 100)
    } else {
      setDeleting(false)
      setIndex((index + 1) % TEXT.length)
    }

    return () => clearTimeout(timer)
  }, [count,deleting,index,text])

  return (
    <section className='typing'>
      <h2>
        {text.slice(0, count)}
        <span className='cursor'>|</span>
      </h2>
    </section>
  )
}

export default Typing2
