"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, CalendarPlus, PhoneCall } from "lucide-react";

export default function MobileNav() {
  const pathname = usePathname();

  const navItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: User, label: "Doctor", href: "/doctor" },
    { icon: CalendarPlus, label: "Book", href: "/appointment" },
    { icon: PhoneCall, label: "Call", href: "tel:+917546876220" },
  ];

  return (
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#f8fafc]/80 backdrop-blur-2xl border-t border-slate-200/50 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] z-50 pb-safe">
        <div className="flex justify-around items-center h-16 px-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex flex-col items-center justify-center w-full h-full space-y-1 relative group"
              >
                <div className={`p-1.5 rounded-xl transition-all duration-300 ${isActive ? 'bg-primary/10 text-primary' : 'text-slate-500 group-hover:text-primary group-hover:bg-slate-50'}`}>
                  <item.icon className={`h-5 w-5 ${isActive ? 'fill-primary/20' : ''}`} />
                </div>
                <span className={`text-[10px] font-medium transition-colors ${isActive ? 'text-primary' : 'text-slate-500'}`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
  );
}
