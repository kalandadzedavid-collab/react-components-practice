import React from 'react'

const Header = ({logo}) => {
  return (
    <div style={{
        backgroundColor: "green"
    }}>
      <h2>This is Header content</h2>
      <h3>{logo}</h3>
    </div>
  )
}

export default Header
