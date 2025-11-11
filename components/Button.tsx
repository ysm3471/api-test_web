import React from 'react' 
import styled from './Button.module.css'

interface props {
  handleClick:() => void
}

export default function Button({handleClick}:props) {
  return (
    <button className={styled.button} onClick={handleClick}>  
      {'확인'}
    </button> 
  )
}
