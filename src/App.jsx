import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {

  const users = [
    {
      img: 'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      color: 'royalblue',
      intro: '',
      tag: 'Satisfied'
    },
    {
       img: 'https://plus.unsplash.com/premium_photo-1661609200928-22408fbd85ff?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        color: 'lightseagreen',
       intro: '',
      tag: 'Underserved'
    },
    {
       img: 'https://images.unsplash.com/photo-1671636882421-260b710035d5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        color: 'pink',
       intro: '',
      tag: 'Underbanked'
    },
    {
     img: 'https://plus.unsplash.com/premium_photo-1661761694080-552e8d71b78b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
       color: 'black',
     intro: '',
     tag: 'Performer'
    }]

  return (
    <div>
      <Section1  users={users}/>
      <Section2 />
    </div>
  )
}

export default App
