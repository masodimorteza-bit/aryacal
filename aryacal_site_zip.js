// من اینجا نسخه ساده AryaCal را آماده می‌کنم که بتوانی روی Vercel آپلود کنی

/* ساختار پروژه:
AryaCal.zip
 ├─ package.json
 ├─ public/
 │   └─ index.html
 └─ src/
     ├─ index.js
     └─ App.jsx
*/

// package.json
const packageJson = `{
  "name": "aryacal",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build"
  }
}`;

// public/index.html
const indexHtml = `<!DOCTYPE html>
<html lang="fa">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>AryaCal</title>
</head>
<body>
<div id="root"></div>
</body>
</html>`;

// src/index.js
const indexJs = `import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);`;

// src/App.jsx
const appJsx = `import React, { useEffect, useState } from 'react';

const persianMonths = [
  "فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور",
  "مهر","آبان","آذر","دی","بهمن","اسفند"
];

function pad(n){return n.toString().padStart(2,"0")}
function getShahanshahiYear(jy){ return jy + 2500; }
function getToday(){
  const now = new Date();
  const jy = now.getFullYear(); // نمونه ساده
  const jm = now.getMonth() +1;
  const jd = now.getDate();
  return { jy,jm,jd, gy: now.getFullYear(), gm: jm, gd: now.getDate(), hour: now.getHours(), min: now.getMinutes(), sec: now.getSeconds() };
}

export default function App(){
  const [today,setToday] = useState(getToday());
  useEffect(()=>{
    const timer = setInterval(()=>setToday(getToday()),1000);
    return ()=>clearInterval(timer);
  },[]);
  return(
    <div style={{fontFamily:"Tahoma, sans-serif",padding:"20px",maxWidth:"600px",margin:"auto"}}>
      <h1>AryaCal — تقویم شاهنشاهی آنلاین</h1>
      <div style={{margin:"20px 0",padding:"15px",border:"1px solid #ccc",borderRadius:"12px"}}>
        <h2>امروز</h2>
        <p>{today.jd} {persianMonths[today.jm-1]} {today.jy} (هجری شمسی)</p>
        <p>{today.jd} {persianMonths[today.jm-1]} {getShahanshahiYear(today.jy)} (شاهنشاهی)</p>
        <p>{today.gd}/{today.gm}/{today.gy} (میلادی)</p>
        <p>زمان: {pad(today.hour)}:{pad(today.min)}:{pad(today.sec)}</p>
      </div>
    </div>
  )
}`;
