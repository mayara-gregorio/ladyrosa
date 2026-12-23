"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Handshake,
  HandTruck,
  Package,
  Tag,
} from "lucide-react";
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          isActive={pathname === "/admin/produtos"}
          render={<Link href="/admin/produtos" />}
        >
          <Package />
          <span>Produtos</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
          <SidebarMenuButton
            isActive={pathname === "/admin/categorias"}
            render={<Link href="/admin/categorias" />}
          >
            <Tag />
            <span>Categorias</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton
            isActive={pathname === "/admin/pedidos"}
            render={<Link href="/admin/pedidos" />}
          >
            <HandTruck />
            <span>Pedidos</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton
            isActive={pathname === "/admin/clientes"}
            render={<Link href="/admin/clientes" />}
          >
            <Handshake />
            <span>Clientes</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
    </SidebarMenu>
  );
}