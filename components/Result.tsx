'use client'

import React, { useEffect, useState } from 'react'
import styled from './Box.module.css'
import { useRouter, useSearchParams } from 'next/navigation' 

export default function Result() {
  const router = useRouter()
  const [data, setData] = useState<string | null>(null)
  const [token, setToken] = useState<string | null>(null)
    const searchParams = useSearchParams()

  const getToken = async () => {
    const JWT = await fetch(`/api/jwt`,{method: 'POST'})
    const { token: res } = await JWT.json()
    setToken(res)
  }


  const fetchData = async () => {
    const date = searchParams.get('d')
    const gender = searchParams.get('g')

    if (token && !data && !isNaN(Number(date)) && gender) {  // data가 없을 때만 fetch 실행
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/ai`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({
            "time": date,
            "isMale": gender,
          })
        })
        const result = await response.json()
        setData(result.text ?? '운세를 불러오는 중 오류가 발생했습니다.')
      } catch (error) {
        console.error('Error fetching fortune:', error)
        setData('운세를 불러오는 중 오류가 발생했습니다.')
      }
    }
  }

  useEffect(() => {
    getToken()
  },[])

  useEffect(() => {
    fetchData()
  }, [token])

  function handleBack() {
    router.back()
  }


  return (
    <div className={styled.box}>
      <h2 className={styled.title}>나의 <span>운세</span></h2>
      <div className={styled.backBtn}>
        <button onClick={handleBack}>뒤로가기</button>
      </div>
      <div className={styled.contents}>
        <div className={styled.textBox}>
          {data ? data : "결과를 기다리는 중"}
        </div>
      </div>
    </div>
  )
}
