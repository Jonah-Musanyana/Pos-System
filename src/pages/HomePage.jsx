import React from 'react'
import {Link} from 'react-router-dom'

function HomePage() {
  return (
      <div className='bg-light p-5 mt-4 rounded-3'>
          <Link to='/pos' className='btn btn-primary'>Make sale</Link>
      </div>
  )
}

export default HomePage