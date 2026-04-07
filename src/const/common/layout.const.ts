import {
	Building2,
	LayoutDashboard,
	MapPin,
	Shield,
	Users,
} from "lucide-react";
import type { SidebarMenuSection } from "@/types";

export const SIDEBAR_MENU: SidebarMenuSection[] = [
	{
		title: "Main",
		items: [
			{
				id: "dashboard",
				label: "Dashboard",
				icon: LayoutDashboard,
				path: "/dashboard",
			},
		],
	},
	{
		title: "Administration",
		items: [
			{
				id: "corporate-directory",
				label: "Corporation Directory",
				icon: Building2,
				path: "/corporation-directory",
			},
			{
				id: "company-directory",
				label: "Company Directory",
				icon: MapPin,
				path: "/company-directory",
			},
		],
	},
	{
		title: "Users & Access",
		items: [
			{
				id: "user-directory",
				label: "User Directory",
				icon: Users,
				path: "/user-directory",
			},
			{
				id: "roles-permissions",
				label: "Roles & Permissions",
				icon: Shield,
				path: "/roles",
			},
		],
	},
] as const;

export const HEADER_CONTENT = {
	notifications: "Notifications",
	profile: "Profile",
	settings: "Settings",
	signOut: "Sign Out",
	themeLight: "Light",
	themeDark: "Dark",
	themeLabel: "Theme",
} as const;

export const USER_DROPDOWN_LABELS = {
	myAccount: "My Account",
	theme: "Theme",
	lightMode: "Light",
	darkMode: "Dark",
	signOut: "Sign Out",
} as const;
