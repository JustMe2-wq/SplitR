"use client"

import React from "react";
import { useStoreUser } from "@/hooks/use-store-user";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarLoader } from "react-spinners";
import { Unauthenticated, Authenticated } from "convex/react";
import { SignInButton, SignUpButton, UserButton } from "@clerk/clerk-react";
import { Button } from "./ui/button";
import { LayoutDashboard } from "lucide-react";
import Image from "next/image";

const Header = () => {

    const { isLoading } = useStoreUser();
    const path = usePathname();
    return (
        <header className="fixed top-0 w-fill border-b bg-white/95 backdrop-blur z-50 supports-[backdrop-filter]:bg-white/60">
            <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href='/' className='flex items-center gap-2'>Home
                    <Image
                        src={"/logos/logo.png"}
                        alt="Vehiql Logo"
                        width={200}
                        height={60}
                        className="h-11 w-auto object-contain"
                    />
                </Link>

                {path === '/' && (
                    <div>
                        <Link href='features' className='text-sm font-medium hover:text-green-600 transition'>
                            Features</Link>
                    </div>
                )}

                <div className="flex items-center gap-4">
                    <Authenticated>
                        <Link href='/dashboard'>
                            <Button variant='outline' className='hidden md:inline-flex items-center gap-2
                            hover:text-green-600 hover:border-green-600 transition'>
                                <LayoutDashboard className="h-4 w-4" />
                                Dashboard
                            </Button>

                            <Button variant='ghost' className='md:hidden w-10 h-10 p-0'>
                                <LayoutDashboard className="h-4 w-4" />
                            </Button>
                        </Link>
                    </Authenticated>

                    <UserButton />

                    <Unauthenticated>
                        <SignInButton>
                            <Button variant={'ghost'}>Sign In</Button>
                        </SignInButton>

                        <SignUpButton>
                            <Button className='bg-green-600 hover:bg-green-700 border-none'>Sign Up</Button>
                        </SignUpButton>
                    </Unauthenticated>
                </div>
            </nav>

            {isLoading && <BarLoader width='100%' color='#36d7b7' />}
        </header>
    );
};

export default Header;