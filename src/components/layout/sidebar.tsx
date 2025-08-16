'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { TradeFlashLogo } from '@/components/icons/logo';
import { LayoutDashboard, Wallet, Settings, LogOut, Shield } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Separator } from '../ui/separator';

export function AppSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/portfolio', label: 'Portfolio', icon: Wallet },
    { href: '/admin', label: 'Admin', icon: Shield },
  ];

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <TradeFlashLogo />
          <span className="text-lg font-semibold text-sidebar-foreground font-headline group-data-[collapsible=icon]:hidden">
            TradeFlash
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Separator className='mb-2' />
        <SidebarMenu>
             <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                    <Settings />
                    <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <Link href="/signup" legacyBehavior passHref>
                    <SidebarMenuButton tooltip="Sign Up">
                        <LogOut />
                        <span>Sign Up</span>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
        </SidebarMenu>
        <div className="flex items-center gap-3 p-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-2 group-data-[collapsible=icon]:size-12">
            <Avatar className="h-8 w-8">
              <AvatarImage src="https://placehold.co/100x100.png" alt="@shadcn" data-ai-hint="person avatar" />
              <AvatarFallback>SR</AvatarFallback>
            </Avatar>
            <div className='group-data-[collapsible=icon]:hidden'>
                <p className='text-sm font-medium text-sidebar-foreground'>Sofia Redwood</p>
                <p className='text-xs text-muted-foreground'>sofia@tradeflash.com</p>
            </div>
        </div>
      </SidebarFooter>
    </>
  );
}
