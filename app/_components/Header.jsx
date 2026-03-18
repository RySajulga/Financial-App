import React from 'react'
import Image from "next/image"
import { Button } from '@/components/ui/button'
import Link from "next/link"

function Header() {
  return (
    <div className= 'p-5 flex justify-between border shadow'> 
        <Image src={'./logo.svg'}
        alt='logo'
        width={160}
        height={100}
        />
        <Button asChild>
          <Link href="/sign-in">Get Started</Link>
        </Button>
    </div>
  )
}

export default Header