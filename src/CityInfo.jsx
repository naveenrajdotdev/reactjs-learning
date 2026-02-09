import React from 'react'

function CityInfo({a}) {
  return (
    <>
    <h3>City Information</h3>
    <p>Location: {a.city}</p>
    <p>Temperature: {a.temperature}</p>
    </>
  )
}

export default CityInfo