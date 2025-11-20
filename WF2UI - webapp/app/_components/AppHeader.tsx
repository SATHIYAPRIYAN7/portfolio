import { SidebarTrigger } from '@/components/ui/sidebar'
import React from 'react'
import ProfileAvatar from './ProfileAvatar'
import Image from 'next/image'
import { Code2, SquareArrowLeft } from 'lucide-react'
import Link from 'next/link'

function AppHeader({ hideSidebar = false }) {
    return (
        <div className='p-4 shadow-sm flex items-center justify-between w-full '>
            {!hideSidebar ? <SidebarTrigger /> :
                <div className="flex items-center gap-3">
                    <Link href='/dashboard'>
                        <SquareArrowLeft className='w-8 h-8 text-purple-500 mx-3' />
                    </Link>
                    <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Code2 className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-900 animate-pulse"></div>
                </div>
                <div className="flex flex-col">
                  <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                    WF2UI
                  </h1>
                  <span className="text-xs text-gray-500 dark:text-gray-400 -mt-1">AI Builder</span>
                </div>
              </div>
            }
            <ProfileAvatar />
        </div>
    )
}

export default AppHeader