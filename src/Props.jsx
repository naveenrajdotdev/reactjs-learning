import React from 'react'

function Props({a, b, c, d}) {
    const boolean =1;
  return (
    <>
    <p>Props Learning</p>
    <p>Formula: {a*a+b*b+2*a*b}</p>
    <p>---</p>

    <h2>Passing Array</h2>
    <ul>{c.map(n=><li>{n}</li>)}</ul>
    <p>---</p>

    <h2>Passing Object</h2>
    <p>Name: {d.Name}</p>
    <p>Mobile: {d.Mobile}</p>
    
    <p>---</p>
    <h2>Conditional</h2>
    <p>{boolean? a + b : a - b }</p>
    </>
  )
}

export default Props