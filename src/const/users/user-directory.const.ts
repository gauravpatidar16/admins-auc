import type { UserDirectoryTabId, UserStatusFilter } from "@/types";

export const USER_DIRECTORY_PAGE_CONTENT = {
	breadcrumbsTitle: "User Directory",
	title: "Users",
	subtitle: "Manage users across all corporations",
	bulkUploadButton: "Bulk Upload",
	inviteUserButton: "Invite User",
	searchPlaceholder: "Search here...",
	searchAriaLabel: "Search users",
	statusFilterAriaLabel: "Filter by status",
	statusFilterAllLabel: "All Status",
	categoriesFilterAriaLabel: "Filter by categories",
	categoriesFilterAllLabel: "All Categories",
	companiesFilterAriaLabel: "Filter by company",
	companiesFilterAllLabel: "All Companies",
	moreFiltersButton: "Filters",
	noData: "No users found.",
} as const;

export const USER_DIRECTORY_TABS: {
	id: UserDirectoryTabId;
	label: string;
}[] = [
	{ id: "users", label: "Users" },
	{ id: "contacts", label: "Contacts" },
];

export const USER_STATUS_FILTER_OPTIONS: ReadonlyArray<{
	value: "all" | UserStatusFilter;
	label: string;
}> = [
	{ value: "all", label: "All Status" },
	{ value: "active", label: "Active" },
	{ value: "inactive", label: "Inactive" },
];

export const USER_CATEGORIES_FILTER_OPTIONS = [
	{ value: "all", label: "All Categories" },
	{ value: "super_admin", label: "Super Admin" },
	{ value: "corporate_admin", label: "Corporate Admin" },
	{ value: "company_admin", label: "Company Admin" },
	{ value: "executive_leadership", label: "Executive/ Leadership" },
	{
		value: "client_success_manager",
		label: "Client Success Manager (Manager/ Dept. head)",
	},
] as const;

export const USER_COMPANIES_FILTER_OPTIONS = [
	{ value: "all", label: "All Companies" },
	{ value: "New York HQ", label: "New York HQ" },
	{ value: "San Francisco Office", label: "San Francisco Office" },
	{ value: "Berlin Office", label: "Berlin Office" },
	{ value: "Tokyo Office", label: "Tokyo Office" },
	{ value: "Sydney Office", label: "Sydney Office" },
] as const;

export const USER_TABLE_HEADERS = {
	userId: "User ID",
	userName: "User Name",
	status: "Status",
	corporation: "Corporation",
	company: "Company",
	roleName: "Role Name",
	category: "Category",
	workPhone: "Work Phone No.",
	timeZone: "Time Zone",
	createdOn: "Created On",
	actions: "Actions",
} as const;

export const USER_CATEGORY_BADGE_TYPE: Record<string, string> = {
	super_admin: "internal",
	corporate_admin: "internal",
	company_admin: "incomplete",
	executive_leadership: "active",
	client_success_manager: "annual",
	finance_accounting_manager: "annual",
	sales_person: "one_time",
	bdr: "one_time",
} as const;

export const CONTACT_TABLE_HEADERS = {
	contactId: "Contact ID",
	contactName: "Contact Name",
	status: "Status",
	corporation: "Corporation",
	company: "Company",
	contactType: "Contact Type",
	jobRole: "Job Role",
	workPhone: "Work Phone No.",
	timeZone: "Time Zone",
	createdOn: "Created On",
	actions: "Actions",
} as const;

export const CONTACT_ACTION_LABELS = {
	edit: "Edit",
	sendInvite: "Send Invite",
	removeContact: "Remove Contact",
} as const;

export const CONTACT_DIRECTORY_PAGE_CONTENT = {
	addContactButton: "Add Contact",
	companiesFilterAriaLabel: "Filter by company",
	companiesFilterAllLabel: "All Companies",
	contactTypesFilterAriaLabel: "Filter by contact type",
	contactTypesFilterAllLabel: "All Contact Types",
	noData: "No contacts found.",
} as const;

export const CONTACT_TYPE_FILTER_OPTIONS = [
	{ value: "all", label: "All Contact Types" },
	{ value: "technical_contact", label: "Technical Contact" },
	{ value: "executive_sponsor", label: "Executive Sponsor" },
	{ value: "implementation_lead", label: "Implementation Lead" },
	{ value: "finance_contact", label: "Finance Contact" },
	{ value: "hr_owner", label: "HR Owner" },
] as const;

export const CONTACT_TYPE_BADGE_MAP: Record<string, string> = {
	technical_contact: "active",
	executive_sponsor: "monthly",
	implementation_lead: "internal",
	finance_contact: "annual",
	hr_owner: "one_time",
} as const;

export const MORE_FILTERS_CONTENT = {
	title: "More Filters",
	appliedSuffix: "applied",
	corporationLabel: "Corporation",
	corporationSearchPlaceholder: "Search for corporation",
	companyLabel: "Company",
	companySearchPlaceholder: "Search for company",
	timeZoneLabel: "Time Zone",
	clearAllButton: "Clear All",
	applyFiltersButton: "Apply Filters",
} as const;

export const MORE_FILTERS_CORPORATION_OPTIONS = [
	"Acme Corporation",
	"Beta Solutions",
	"Gamma Industries",
	"Delta Innovations",
	"Apex Systems",
	"Binori Bytes",
	"Epsilon Tech",
	"Merai Inc.",
] as const;

export const MORE_FILTERS_COMPANY_OPTIONS = [
	"New York HQ",
	"San Francisco Office",
	"Berlin Office",
	"Tokyo Office",
	"Sydney Office",
	"Toronto Office",
	"London Office",
	"Singapore Branch",
] as const;

export const MORE_FILTERS_TIMEZONE_OPTIONS = [
	{ value: "EST (Eastern Time)", label: "EST (Eastern Time)" },
	{ value: "CST (Central Time)", label: "CST (Central Time)" },
	{ value: "MST (Mountain Time)", label: "MST (Mountain Time)" },
	{ value: "PST (Pacific Time)", label: "PST (Pacific Time)" },
	{ value: "AKST (Alaska Time)", label: "AKST (Alaska Time)" },
	{ value: "HST (Hawaii Time)", label: "HST (Hawaii Time)" },
] as const;

export const USER_ACTION_LABELS = {
	edit: "Edit",
	blockUser: "Block User",
	unblockUser: "Unblock User",
	resendInvite: "Resend Invite",
	cancelInvitation: "Cancel Invitation",
	removeUser: "Remove User",
} as const;

export const SEND_INVITE_DIALOG_CONTENT = {
	title: "Send Invite?",
	description: "This action will send an invitation to this contact.",
	sendInviteButton: "Send Invite",
	cancelButton: "Cancel",
} as const;
