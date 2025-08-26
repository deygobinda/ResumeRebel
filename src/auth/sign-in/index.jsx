import Header from '@/components/custom/Header'
import { SignIn } from '@clerk/clerk-react'
import React from 'react'

const SingInPage = () => {
  return (
    <div>
      <Header />
      <div className='flex justify-center items-center my-20'>
        <SignIn
          signUpUrl='/auth/sign-up'
        />
      </div>
    </div>
  )
}

export default SingInPage
