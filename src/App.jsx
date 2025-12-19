import { useState } from 'react'
import './App.css'
import ImageSlider from './components/ImageSlider'
function App() {

  return (
    <>
    <ImageSlider url={'https://picsum.photos/v2/list'} size={5}></ImageSlider>
    </>
  )
}

export default App
