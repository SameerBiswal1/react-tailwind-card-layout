import React from 'react'
import Section1 from './components/section-1/Section1'
import Section2 from './components/section-2/Section2'

const App = () => {

  const users = [
    {
      img: 'https://plus.unsplash.com/premium_photo-1683121489634-5d3f7892a6fe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fG9mZmljZXxlbnwwfDF8MHx8fDA%3D',
      intro: '',
      tag: 'Satisfied',
      para: "Established clients seeking seamless digital-first experiences, advanced wealth management tools, and premium integration across all devices.",
    },
    {
      img: 'https://images.unsplash.com/photo-1491975474562-1f4e30bc9468?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI1fHx8ZW58MHx8fHx8',
      intro: '',
      tag: 'UnderServed',
      para: "Individuals and small businesses with limited access to tailored financial solutions, needing intuitive credit access and lower transaction fees.",
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661551930337-0f58f4c8d678?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEyfHx8ZW58MHx8fHx8',
      intro: '',
      tag: 'UnderBanked',
      para: "Users relying primarily on cash or basic financial products, who benefit from mobile-first micro-loans, instant transfers, and financial literacy tools.",
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661488688016-b41c53627d39?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fG9mZmljZSUyMGNvZmZlfGVufDB8MXwwfHx8MA%3D%3D',
      intro: '',
      tag: 'UnderLoad',
      para: "Freelancers and independent workers needing flexible income tracking, instant payout options, and simplified automated tax calculations.",
    }
  ]
  return (
    <div>
      <Section1 users={users} />
      {/* <Section2 /> */}
    </div>
  )
}

export default App
