"use client";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Menu, MoveRight, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export const Header1 = () => {
  const [isOpen, setOpen] = useState(false);

  const navigationItems = [
    { title: "Home", href: "/" },
    {
      title: "Product",
      description: "Solutions that help you scale faster.",
      items: [
        { title: "Reports", href: "/reports" },
        { title: "Statistics", href: "/statistics" },
        { title: "Dashboards", href: "/dashboards" },
        { title: "Recordings", href: "/recordings" },
      ],
    },
    {
      title: "Company",
      description: "Learn more about what drives our mission.",
      items: [
        { title: "About us", href: "/about" },
        { title: "Fundraising", href: "/fundraising" },
        { title: "Investors", href: "/investors" },
        { title: "Contact us", href: "/contact" },
      ],
    },
  ];

  const navItemClass =
    "text-white bg-transparent border border-white transition hover:bg-black hover:text-white rounded px-4 py-2";

  return (
    <header className="fixed top-4 left-4 right-4 z-50 rounded-2xl backdrop-blur-xl bg-transparent border border-white/30">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        {/* Left Navigation — Desktop */}
        <div className="hidden lg:flex items-center gap-8">
          <NavigationMenu>
            <NavigationMenuList className="flex gap-6">
              {navigationItems.map((item) => (
                <NavigationMenuItem key={item.title}>
                  {item.href ? (
                    <NavigationMenuLink>
                      <Button className={navItemClass}>{item.title}</Button>
                    </NavigationMenuLink>
                  ) : (
                    <>
                      <NavigationMenuTrigger className="text-white font-medium px-2">
                        {item.title}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent className="!w-[450px] p-4 border border-white/20 bg-transparent backdrop-blur-xl rounded-2xl shadow-lg">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex flex-col justify-between">
                            <div>
                              <p className="text-lg font-semibold text-white">
                                {item.title}
                              </p>
                              <p className="text-white text-sm">{item.description}</p>
                            </div>
                            <Button
                              size="sm"
                              className="mt-6 text-white border border-white bg-transparent hover:bg-black hover:text-white"
                            >
                              Book a call today
                            </Button>
                          </div>
                          <div className="flex flex-col gap-1">
                            {item.items?.map((subItem) => (
                              <NavigationMenuLink
                                key={subItem.title}
                                href={subItem.href}
                                className="flex justify-between items-center p-3 rounded-2xl border border-white/20 text-white hover:bg-black hover:text-white transition"
                              >
                                <span>{subItem.title}</span>
                                <MoveRight className="h-4 w-4 text-white" />
                              </NavigationMenuLink>
                            ))}
                          </div>
                        </div>
                      </NavigationMenuContent>
                    </>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Center Logo */}
        <div className="flex-shrink-0">
          <p className="font-bold text-xl text-white">TWBlocks</p>
        </div>

        {/* Right Controls — Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <Button className={navItemClass}>Book a demo</Button>
          <Button className={navItemClass}>Sign in</Button>
          <Button className={navItemClass}>Get started</Button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden">
          <Button
            onClick={() => setOpen(!isOpen)}
            className={navItemClass + " p-2"}
          >
            {isOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-transparent backdrop-blur-xl border-t border-white/20 px-6 py-6 space-y-6 rounded-2xl">
          {navigationItems.map((item) => (
            <div key={item.title} className="space-y-2">
              {item.href ? (
                <Link
                  href={item.href}
                  className="flex justify-between items-center text-lg text-white border border-white/20 rounded-2xl p-3 hover:bg-black hover:text-white transition"
                >
                  {item.title}
                  <MoveRight className="w-5 h-5 text-white" />
                </Link>
              ) : (
                <p className="text-lg text-white">{item.title}</p>
              )}

              {item.items?.map((subItem) => (
                <Link
                  key={subItem.title}
                  href={subItem.href}
                  className="flex justify-between items-center pl-4 text-sm text-white border border-white/10 rounded-2xl p-2 hover:bg-black hover:text-white transition"
                >
                  {subItem.title}
                  <MoveRight className="w-4 h-4 text-white" />
                </Link>
              ))}
            </div>
          ))}

          <div className="pt-4 flex flex-col gap-3">
            <Button className="text-white border border-white bg-transparent hover:bg-black hover:text-white w-full">
              Sign in
            </Button>
            <Button className="text-white border border-white bg-transparent hover:bg-black hover:text-white w-full">
              Get started
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
