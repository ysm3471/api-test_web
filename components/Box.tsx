'use client'

import React, { useEffect, useState } from 'react'
import styled from './Box.module.css'
import Button from './Button'
import { year, month, date, time } from './options'
import { useRouter } from 'next/navigation'


export default function Box() {
  const router = useRouter()
  const [value, setValue] = useState({
    year: '1960',
    month: '01',
    date: '01',
    time: '00:00',
  })
  const [gender,setGender] = useState("male")

  function makeOptions(arr: string[], type: string) {
    return arr.map((item, index) => (
      <option key={`${type}${index}`} value={item}>{item}</option>
    ))
  }

  function handleClick() {
    const { year, month, date, time } = value
    const res = `${year}-${month}-${date}T${time}` 
    const stamp = new Date(res).getTime() 
    router.push(`/result?d=${Number(stamp) / 1000}&g=${gender}`)
  }

  function handleValue(type: string, e: React.ChangeEvent<HTMLSelectElement>) {
    let data = e.target.value
    if(type === 'date' || type === 'month') data = data.padStart(2, '0')
    setValue({
      ...value,
      [type]: data,
    })
  }

  function handleGender(e: React.ChangeEvent<HTMLSelectElement>) {
    setGender(e.target.value)
  }

  const selectComp = (options: string[], type: string) => (
    <div className={styled.selectWrap}>
      <select onChange={(e) => handleValue(type, e)}>
        {makeOptions(options, type)}
      </select>
      {type !== 'time' && <span>{type === 'year' ? '년' : type === 'month' ? '월' : '일'}</span>}
    </div>
  )

  return (
    <div className={styled.box}>
      <h2 className={styled.title}>나의 <span>운세</span></h2> 
      <div className={styled.contents}>
        <div className={styled.inputWrap}>
          {selectComp(year, 'year')}
          {selectComp(month, 'month')}
          {selectComp(date, 'date')}
          {selectComp(time, 'time')}
          <div className={styled.selectWrap}>
            <select onChange={(e) => handleGender(e)}>
              <option value="male">남</option>
              <option value="female">여</option>
            </select>
          </div>
        </div>
        <Button handleClick={handleClick} />
      </div>
    </div>
  )
}
