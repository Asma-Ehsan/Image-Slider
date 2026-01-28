import React from 'react'
import Index from './components/Index'

const App = () => {
  return (
    <div>
      <Index
              url={"https://picsum.photos/v2/list"}
              page={"1"}
              limit={"10"}
      />
    </div>
  )
}

export default App
