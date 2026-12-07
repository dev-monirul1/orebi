import React from 'react'

const DashboardIndex = () => {

    const data = `<h2>This is title</h2><p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the.</p>`


  return (
    <div dangerouslySetInnerHTML={{__html: data}} className='[&>h2]:text-2xl [&>h2]:font-bold [&>h2]:mb-4'>
        
    </div>
  )
}

export default DashboardIndex