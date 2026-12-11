import React, { useEffect, useState } from 'react'
import './Typing.css'

const TEXT = ["안녕하세요", " 풀스택 개발자", " ***입니다."]

const Typing2 = () => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (count >= TEXT.length) return

    const timer = setTimeout(() => setCount(count + 1), 500)

    return () => clearInterval(timer)
  }, [count])

  return (
    <section className='typing'>
      <h2>
        {TEXT.slice(0, count)}
        <span className='cursor'>|</span>
      </h2>
    </section>
  )
}

export default Typing2
