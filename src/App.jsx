import React from 'react'
import Section1 from './components/section1/Section1'
import Section2 from './components/section2/Section2'


const App = () => {
  const users=[
    {img:'https://plus.unsplash.com/premium_photo-1661589915345-51d6f69f4b1c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fHdvcmtpbmclMjBwcm9mZXNpb25hbHxlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      tag:'overpaid'

    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661594430156-6d5973b67131?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHdvcmtpbmclMjBwcm9mZXNpb25hbHxlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      tag:'exceeded'

    },
    {img:'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d29ya2luZyUyMHByb2ZmZXNpb25hbHxlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      tag:'satisfied'
    },
    {img:'https://plus.unsplash.com/premium_photo-1683133457579-baf5689d4d73?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTd8fHdvcmtpbmclMjBwcm9mZXNpb25hbHxlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      tag:'expensive'

    },
    {img:'https://images.unsplash.com/photo-1546979859-b7d45d499dd6?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d29ya2luZyUyMHByb2ZmZXNpb25hbHxlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      tag:'underserverd'
    },
    {img:'https://images.unsplash.com/photo-1675270597478-0b21922d0c92?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTV8fHdvcmtpbmclMjBwcm9mZmVzaW9uYWx8ZW58MHx8MHx8fDA%3D',
      intro:'',
      tag:'underbanked'
    }
  ]
  return (
    <div> 
      <Section1 users={users} />
      <Section2 />
    
    </div>
  )
}

export default App
