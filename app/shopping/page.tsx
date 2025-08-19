import React from 'react'
import ServerComponent from '../server-component/page'
import ClientComponent from '../client-component/page'
import Header from '../props/page'
import UserProfile from '../multi-props/page'
import Checkbox from '../ui/checkbox'
import RadioBox from '../ui/radiobox'

export default function Page() {
  return (
   <>

        <RadioBox/>
        <Checkbox/>
        <UserProfile name="Am" age={12} email="am@am.com" isAdmin/>
        <div>Header and Props</div>
        <Header  title="Am"/>
        <div>My Products from Server</div>
        <ServerComponent/>

        <div>My Product from Client</div>
        <ClientComponent/>
    
   </>
  )
}
