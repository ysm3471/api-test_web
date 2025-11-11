const year:string[] = []
for (let i = 1960; i <= 2025; i++) { 
  year.push(String(i))
}

const month:string[] = []
for (let i = 1; i <= 12; i++) { 
  month.push(String(i))
}

const date:string[] = []
for (let i = 1; i <= 31; i++) { 
  date.push(String(i))
}

const time:string[] = []
for (let i = 0; i < 24; i++) { 
  for(let j = 0; j < 60; j+=30){
    const formatted = `${i.toString().padStart(2, '0')}:${j.toString().padStart(2, '0')}`;
    time.push(formatted)
  }
}

export { year, month, date, time }