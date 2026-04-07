import { Filter, PlusIcon, Search, Send, Upload } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { DataTable, WhiteBox } from "@/components";
import { Button } from "@/components/ui/button";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import type { MoreFiltersState } from "@/components/user-directory/MoreFiltersDialog";
import { MoreFiltersDialog } from "@/components/user-directory/MoreFiltersDialog";
import { SendInviteDialog } from "@/components/user-directory/SendInviteDialog";
import {
	CONTACT_DIRECTORY_PAGE_CONTENT,
	CONTACT_TYPE_FILTER_OPTIONS,
	USER_CATEGORIES_FILTER_OPTIONS,
	USER_COMPANIES_FILTER_OPTIONS,
	USER_DIRECTORY_PAGE_CONTENT,
	USER_DIRECTORY_TABS,
	USER_STATUS_FILTER_OPTIONS,
} from "@/const";
import { cn } from "@/lib/utils";
import { getContactDirectoryColumns, getUserDirectoryColumns } from "@/tables";
import type {
	ContactDirectoryItem,
	UserCategory,
	UserDirectoryItem,
	UserDirectoryTabId,
	UserStatusFilter,
} from "@/types";

const MOCK_USERS: UserDirectoryItem[] = [
	{
		id: "1",
		userId: "USER-001",
		userName: "Jane Smith",
		email: "jane.smith@email.com",
		status: "active",
		category: "corporate_admin",
		categoryLabel: "Corporation Admin",
		corporationName: "Acme Corporation",
		corporationCode: "CORP-001",
		companyName: "New York HQ",
		companyRegion: "North America",
		roleName: "Platform Authority",
		workPhone: "+1 (212) 555-0199",
		timeZone: "EST (Eastern Time)",
		createdOn: "01-15-2025",
	},
	{
		id: "2",
		userId: "USER-002",
		userName: "John Doe",
		email: "john.doe@email.com",
		status: "pending",
		category: "corporate_admin",
		categoryLabel: "Corporation Admin",
		corporationName: "Beta Solutions",
		corporationCode: "CORP-002",
		companyName: "San Francisco Office",
		companyRegion: "North America",
		roleName: "Corporate Controller",
		workPhone: "+1 (415) 555-0123",
		timeZone: "CST (Central Time)",
		createdOn: "02-18-2025",
	},
	{
		id: "3",
		userId: "USER-003",
		userName: "Emily Johnson",
		email: "emily.johnson@email.com",
		status: "active",
		category: "company_admin",
		categoryLabel: "Company Admin",
		corporationName: "Gamma Industries",
		corporationCode: "CORP-003",
		companyName: "Berlin Office",
		companyRegion: "Europe",
		roleName: "Operations Steward",
		workPhone: "+1 (312) 555-0145",
		timeZone: "EST (Eastern Time)",
		createdOn: "03-02-2025",
	},
	{
		id: "4",
		userId: "USER-004",
		userName: "Michael Brown",
		email: "michael.brown@email.com",
		status: "expired",
		category: "executive_leadership",
		categoryLabel: "Executive/ Leadership",
		corporationName: "Delta Innovations",
		corporationCode: "CORP-004",
		companyName: "Tokyo Office",
		companyRegion: "Japan",
		roleName: "Strategic Sponsor",
		workPhone: "+1 (213) 555-0167",
		timeZone: "EST (Eastern Time)",
		createdOn: "05-12-2025",
	},
	{
		id: "5",
		userId: "USER-005",
		userName: "Sarah Davis",
		email: "sarah.davis@email.com",
		status: "active",
		category: "client_success_manager",
		categoryLabel: "Client Success Manager (Manager/ Dept. Head)",
		corporationName: "NA",
		corporationCode: "",
		companyName: "Sydney Office",
		companyRegion: "Australia",
		roleName: "Success Director",
		workPhone: "+1 (408) 555-0189",
		timeZone: "MST (Mountain Time)",
		createdOn: "04-15-2025",
	},
	{
		id: "6",
		userId: "USER-006",
		userName: "David Wilson",
		email: "david.wilson@email.com",
		status: "blocked",
		category: "client_success_manager",
		categoryLabel: "Finance & Accounting Manager (Manager/ Dept. Head)",
		corporationName: "NA",
		corporationCode: "",
		companyName: "Toronto Office",
		companyRegion: "North America",
		roleName: "Financial Controller",
		workPhone: "+1 (416) 555-0112",
		timeZone: "PST (Pacific Time)",
		createdOn: "07-15-2025",
	},
	{
		id: "7",
		userId: "USER-007",
		userName: "Laura Lee",
		email: "laura.lee@email.com",
		status: "expired",
		category: "executive_leadership",
		categoryLabel: "Sales Person (Gen. User/ Emp. Associate)",
		corporationName: "Epsilon Tech",
		corporationCode: "CORP-005",
		companyName: "London Office",
		companyRegion: "United Kingdom",
		roleName: "Account Executive",
		workPhone: "+1 (202) 555-0134",
		timeZone: "AKST (Alaska Time)",
		createdOn: "06-20-2025",
	},
	{
		id: "8",
		userId: "USER-008",
		userName: "Chris Martin",
		email: "chris.martin@email.com",
		status: "blocked",
		category: "executive_leadership",
		categoryLabel: "BDR (Gen. User/ Emp. Associate)",
		corporationName: "NA",
		corporationCode: "",
		companyName: "Singapore Branch",
		companyRegion: "Asia-Pacific",
		roleName: "Growth Representative",
		workPhone: "+1 (646) 555-0156",
		timeZone: "HST (Hawaii Time)",
		createdOn: "08-30-2025",
	},
	{
		id: "9",
		userId: "USER-009",
		userName: "Alice Cooper",
		email: "alice.cooper@email.com",
		status: "active",
		category: "super_admin",
		categoryLabel: "Corporation Admin",
		corporationName: "Acme Corporation",
		corporationCode: "CORP-001",
		companyName: "New York HQ",
		companyRegion: "North America",
		roleName: "Platform Authority",
		workPhone: "+1 (212) 555-0199",
		timeZone: "EST (Eastern Time)",
		createdOn: "01-20-2025",
	},
	{
		id: "10",
		userId: "USER-010",
		userName: "Bob Taylor",
		email: "bob.taylor@email.com",
		status: "pending",
		category: "corporate_admin",
		categoryLabel: "Corporate Admin",
		corporationName: "Beta Solutions",
		corporationCode: "CORP-002",
		companyName: "San Francisco Office",
		companyRegion: "North America",
		roleName: "Corporate Controller",
		workPhone: "+1 (415) 555-0123",
		timeZone: "CST (Central Time)",
		createdOn: "02-25-2025",
	},
	{
		id: "11",
		userId: "USER-011",
		userName: "Cathy Adams",
		email: "cathy.adams@email.com",
		status: "active",
		category: "company_admin",
		categoryLabel: "Company Admin",
		corporationName: "Gamma Industries",
		corporationCode: "CORP-003",
		companyName: "Berlin Office",
		companyRegion: "Europe",
		roleName: "Operations Steward",
		workPhone: "+1 (312) 555-0145",
		timeZone: "EST (Eastern Time)",
		createdOn: "03-10-2025",
	},
	{
		id: "12",
		userId: "USER-012",
		userName: "Dennis Park",
		email: "dennis.park@email.com",
		status: "expired",
		category: "executive_leadership",
		categoryLabel: "Executive/ Leadership",
		corporationName: "Delta Innovations",
		corporationCode: "CORP-004",
		companyName: "Tokyo Office",
		companyRegion: "Japan",
		roleName: "Strategic Sponsor",
		workPhone: "+1 (213) 555-0167",
		timeZone: "EST (Eastern Time)",
		createdOn: "05-20-2025",
	},
	{
		id: "13",
		userId: "USER-013",
		userName: "Eva Green",
		email: "eva.green@email.com",
		status: "active",
		category: "client_success_manager",
		categoryLabel: "Client Success Manager (Manager/ Dept. Head)",
		corporationName: "Apex Systems",
		corporationCode: "CORP-005",
		companyName: "Sydney Office",
		companyRegion: "Australia",
		roleName: "Success Director",
		workPhone: "+1 (408) 555-0189",
		timeZone: "MST (Mountain Time)",
		createdOn: "04-22-2025",
	},
	{
		id: "14",
		userId: "USER-014",
		userName: "Frank White",
		email: "frank.white@email.com",
		status: "blocked",
		category: "corporate_admin",
		categoryLabel: "Corporate Admin",
		corporationName: "Binori Bytes",
		corporationCode: "CORP-006",
		companyName: "Toronto Office",
		companyRegion: "North America",
		roleName: "Financial Controller",
		workPhone: "+1 (416) 555-0112",
		timeZone: "PST (Pacific Time)",
		createdOn: "07-22-2025",
	},
	{
		id: "15",
		userId: "USER-015",
		userName: "Grace Kim",
		email: "grace.kim@email.com",
		status: "active",
		category: "company_admin",
		categoryLabel: "Company Admin",
		corporationName: "Epsilon Tech",
		corporationCode: "CORP-007",
		companyName: "London Office",
		companyRegion: "United Kingdom",
		roleName: "Account Executive",
		workPhone: "+1 (202) 555-0134",
		timeZone: "AKST (Alaska Time)",
		createdOn: "06-28-2025",
	},
	{
		id: "16",
		userId: "USER-016",
		userName: "Henry Ford",
		email: "henry.ford@email.com",
		status: "pending",
		category: "super_admin",
		categoryLabel: "Super Admin",
		corporationName: "Merai Inc.",
		corporationCode: "CORP-008",
		companyName: "Singapore Branch",
		companyRegion: "Asia-Pacific",
		roleName: "Growth Representative",
		workPhone: "+1 (646) 555-0156",
		timeZone: "HST (Hawaii Time)",
		createdOn: "09-05-2025",
	},
];

const MOCK_CONTACTS: ContactDirectoryItem[] = [
	{
		id: "1",
		contactId: "CNT-001",
		contactName: "Jane Smith",
		email: "jane.smith@email.com",
		status: "not_invited",
		corporationName: "Acme Corporation",
		corporationCode: "CORP-001",
		companyName: "New York HQ",
		companyRegion: "North America",
		contactType: "NA",
		contactTypeKey: "",
		jobRole: "NA",
		workPhone: "+1 (212) 555-0199",
		timeZone: "EST (Eastern Time)",
		createdOn: "01-15-2025",
	},
	{
		id: "2",
		contactId: "CNT-002",
		contactName: "John Doe",
		email: "john.doe@email.com",
		status: "not_invited",
		corporationName: "Beta Solutions",
		corporationCode: "CORP-002",
		companyName: "San Francisco Office",
		companyRegion: "North America",
		contactType: "Technical Contact",
		contactTypeKey: "technical_contact",
		jobRole: "IT Support Engineer",
		workPhone: "+1 (415) 555-0123",
		timeZone: "CST (Central Time)",
		createdOn: "02-18-2025",
	},
	{
		id: "3",
		contactId: "CNT-003",
		contactName: "Emily Johnson",
		email: "emily.johnson@email.com",
		status: "not_invited",
		corporationName: "Gamma Industries",
		corporationCode: "CORP-003",
		companyName: "Berlin Office",
		companyRegion: "Europe",
		contactType: "Executive Sponsor",
		contactTypeKey: "executive_sponsor",
		jobRole: "IT Support Engineer",
		workPhone: "+1 (415) 555-0123",
		timeZone: "CST (Central Time)",
		createdOn: "02-18-2025",
	},
	{
		id: "4",
		contactId: "CNT-004",
		contactName: "Michael Brown",
		email: "michael.brown@email.com",
		status: "not_invited",
		corporationName: "Delta Innovations",
		corporationCode: "CORP-004",
		companyName: "Tokyo Office",
		companyRegion: "Japan",
		contactType: "Implementation Lead",
		contactTypeKey: "implementation_lead",
		jobRole: "Executive Assistant",
		workPhone: "+1 (312) 555-0145",
		timeZone: "EST (Eastern Time)",
		createdOn: "03-02-2025",
	},
	{
		id: "5",
		contactId: "CNT-005",
		contactName: "Sarah Davis",
		email: "sarah.davis@email.com",
		status: "not_invited",
		corporationName: "NA",
		corporationCode: "",
		companyName: "Sydney Office",
		companyRegion: "Australia",
		contactType: "Finance Contact",
		contactTypeKey: "finance_contact",
		jobRole: "Implementation Specialist",
		workPhone: "+1 (213) 555-0167",
		timeZone: "EST (Eastern Time)",
		createdOn: "05-12-2025",
	},
	{
		id: "6",
		contactId: "CNT-006",
		contactName: "David Wilson",
		email: "david.wilson@email.com",
		status: "not_invited",
		corporationName: "NA",
		corporationCode: "",
		companyName: "Toronto Office",
		companyRegion: "North America",
		contactType: "HR Owner",
		contactTypeKey: "hr_owner",
		jobRole: "Finance Assistant",
		workPhone: "+1 (408) 555-0189",
		timeZone: "MST (Mountain Time)",
		createdOn: "04-15-2025",
	},
	{
		id: "7",
		contactId: "CNT-007",
		contactName: "Laura Lee",
		email: "laura.lee@email.com",
		status: "not_invited",
		corporationName: "Epsilon Tech",
		corporationCode: "CORP-005",
		companyName: "London Office",
		companyRegion: "United Kingdom",
		contactType: "NA",
		contactTypeKey: "",
		jobRole: "HR Manager",
		workPhone: "+1 (416) 555-0112",
		timeZone: "PST (Pacific Time)",
		createdOn: "07-15-2025",
	},
	{
		id: "8",
		contactId: "CNT-008",
		contactName: "Chris Martin",
		email: "chris.martin@email.com",
		status: "not_invited",
		corporationName: "NA",
		corporationCode: "",
		companyName: "Singapore Branch",
		companyRegion: "Asia-Pacific",
		contactType: "NA",
		contactTypeKey: "",
		jobRole: "NA",
		workPhone: "+1 (202) 555-0134",
		timeZone: "AKST (Alaska Time)",
		createdOn: "06-20-2025",
	},
	{
		id: "9",
		contactId: "CNT-009",
		contactName: "Alice Cooper",
		email: "alice.cooper@email.com",
		status: "not_invited",
		corporationName: "Acme Corporation",
		corporationCode: "CORP-001",
		companyName: "New York HQ",
		companyRegion: "North America",
		contactType: "Technical Contact",
		contactTypeKey: "technical_contact",
		jobRole: "NA",
		workPhone: "+1 (646) 555-0156",
		timeZone: "HST (Hawaii Time)",
		createdOn: "08-30-2025",
	},
	{
		id: "10",
		contactId: "CNT-010",
		contactName: "Bob Taylor",
		email: "bob.taylor@email.com",
		status: "not_invited",
		corporationName: "Beta Solutions",
		corporationCode: "CORP-002",
		companyName: "San Francisco Office",
		companyRegion: "North America",
		contactType: "Executive Sponsor",
		contactTypeKey: "executive_sponsor",
		jobRole: "IT Support Engineer",
		workPhone: "+1 (212) 555-0199",
		timeZone: "EST (Eastern Time)",
		createdOn: "01-20-2025",
	},
	{
		id: "11",
		contactId: "CNT-011",
		contactName: "Cathy Adams",
		email: "cathy.adams@email.com",
		status: "not_invited",
		corporationName: "Gamma Industries",
		corporationCode: "CORP-003",
		companyName: "Berlin Office",
		companyRegion: "Europe",
		contactType: "Implementation Lead",
		contactTypeKey: "implementation_lead",
		jobRole: "Executive Assistant",
		workPhone: "+1 (415) 555-0123",
		timeZone: "CST (Central Time)",
		createdOn: "02-25-2025",
	},
	{
		id: "12",
		contactId: "CNT-012",
		contactName: "Dennis Park",
		email: "dennis.park@email.com",
		status: "not_invited",
		corporationName: "Delta Innovations",
		corporationCode: "CORP-004",
		companyName: "Tokyo Office",
		companyRegion: "Japan",
		contactType: "Finance Contact",
		contactTypeKey: "finance_contact",
		jobRole: "Implementation Specialist",
		workPhone: "+1 (312) 555-0145",
		timeZone: "EST (Eastern Time)",
		createdOn: "03-10-2025",
	},
	{
		id: "13",
		contactId: "CNT-013",
		contactName: "Eva Green",
		email: "eva.green@email.com",
		status: "not_invited",
		corporationName: "Apex Systems",
		corporationCode: "CORP-005",
		companyName: "Sydney Office",
		companyRegion: "Australia",
		contactType: "HR Owner",
		contactTypeKey: "hr_owner",
		jobRole: "Finance Assistant",
		workPhone: "+1 (213) 555-0167",
		timeZone: "EST (Eastern Time)",
		createdOn: "05-20-2025",
	},
	{
		id: "14",
		contactId: "CNT-014",
		contactName: "Frank White",
		email: "frank.white@email.com",
		status: "not_invited",
		corporationName: "Binori Bytes",
		corporationCode: "CORP-006",
		companyName: "Toronto Office",
		companyRegion: "North America",
		contactType: "Technical Contact",
		contactTypeKey: "technical_contact",
		jobRole: "HR Manager",
		workPhone: "+1 (408) 555-0189",
		timeZone: "MST (Mountain Time)",
		createdOn: "04-22-2025",
	},
	{
		id: "15",
		contactId: "CNT-015",
		contactName: "Grace Kim",
		email: "grace.kim@email.com",
		status: "not_invited",
		corporationName: "Epsilon Tech",
		corporationCode: "CORP-007",
		companyName: "London Office",
		companyRegion: "United Kingdom",
		contactType: "Executive Sponsor",
		contactTypeKey: "executive_sponsor",
		jobRole: "NA",
		workPhone: "+1 (416) 555-0112",
		timeZone: "PST (Pacific Time)",
		createdOn: "07-22-2025",
	},
	{
		id: "16",
		contactId: "CNT-016",
		contactName: "Henry Ford",
		email: "henry.ford@email.com",
		status: "not_invited",
		corporationName: "Merai Inc.",
		corporationCode: "CORP-008",
		companyName: "Singapore Branch",
		companyRegion: "Asia-Pacific",
		contactType: "Implementation Lead",
		contactTypeKey: "implementation_lead",
		jobRole: "NA",
		workPhone: "+1 (202) 555-0134",
		timeZone: "AKST (Alaska Time)",
		createdOn: "06-28-2025",
	},
];

const PAGE_SIZE = 8;

export function UserDirectoryContent() {
	const [activeTab, setActiveTab] = useState<UserDirectoryTabId>("users");
	const [search, setSearch] = useState("");
	const [statusFilter, setStatusFilter] = useState<
		UserStatusFilter | undefined
	>(undefined);
	const [categoryFilter, setCategoryFilter] = useState<
		UserCategory | undefined
	>(undefined);
	const [companyFilter, setCompanyFilter] = useState<string | undefined>(
		undefined,
	);
	const [contactTypeFilter, setContactTypeFilter] = useState<
		string | undefined
	>(undefined);
	const [pageIndex, setPageIndex] = useState(0);
	const [moreFiltersOpen, setMoreFiltersOpen] = useState(false);
	const [moreFilters, setMoreFilters] = useState<MoreFiltersState>({
		corporations: [],
		companies: [],
		timeZones: [],
	});
	const [sendInviteOpen, setSendInviteOpen] = useState(false);
	const [_sendInviteContact, setSendInviteContact] =
		useState<ContactDirectoryItem | null>(null);

	const isContactsTab = activeTab === "contacts";

	const moreFiltersAppliedCount = useMemo(() => {
		let count = 0;
		if (moreFilters.corporations.length > 0) count++;
		if (moreFilters.companies.length > 0) count++;
		if (moreFilters.timeZones.length > 0) count++;
		return count;
	}, [moreFilters]);

	const handleViewClick = useCallback((_row: UserDirectoryItem) => {}, []);
	const handleEditClick = useCallback((_row: UserDirectoryItem) => {}, []);
	const handleBlockClick = useCallback((_row: UserDirectoryItem) => {}, []);
	const handleUnblockClick = useCallback((_row: UserDirectoryItem) => {}, []);
	const handleResendInviteClick = useCallback(
		(_row: UserDirectoryItem) => {},
		[],
	);
	const handleCancelInvitationClick = useCallback(
		(_row: UserDirectoryItem) => {},
		[],
	);
	const handleRemoveClick = useCallback((_row: UserDirectoryItem) => {}, []);

	const handleContactViewClick = useCallback(
		(_row: ContactDirectoryItem) => {},
		[],
	);
	const handleContactEditClick = useCallback(
		(_row: ContactDirectoryItem) => {},
		[],
	);
	const handleContactSendInviteClick = useCallback(
		(row: ContactDirectoryItem) => {
			setSendInviteContact(row);
			setSendInviteOpen(true);
		},
		[],
	);
	const handleContactRemoveClick = useCallback(
		(_row: ContactDirectoryItem) => {},
		[],
	);

	const userColumns = useMemo(
		() =>
			getUserDirectoryColumns({
				onViewClick: handleViewClick,
				onEditClick: handleEditClick,
				onBlockClick: handleBlockClick,
				onUnblockClick: handleUnblockClick,
				onResendInviteClick: handleResendInviteClick,
				onCancelInvitationClick: handleCancelInvitationClick,
				onRemoveClick: handleRemoveClick,
			}),
		[
			handleViewClick,
			handleEditClick,
			handleBlockClick,
			handleUnblockClick,
			handleResendInviteClick,
			handleCancelInvitationClick,
			handleRemoveClick,
		],
	);

	const contactColumns = useMemo(
		() =>
			getContactDirectoryColumns({
				onViewClick: handleContactViewClick,
				onEditClick: handleContactEditClick,
				onSendInviteClick: handleContactSendInviteClick,
				onRemoveClick: handleContactRemoveClick,
			}),
		[
			handleContactViewClick,
			handleContactEditClick,
			handleContactSendInviteClick,
			handleContactRemoveClick,
		],
	);

	const filteredUsers = useMemo(() => {
		let data = MOCK_USERS;

		if (search.trim().length >= 3) {
			const term = search.trim().toLowerCase();
			data = data.filter(
				(u) =>
					u.userName.toLowerCase().includes(term) ||
					u.email.toLowerCase().includes(term) ||
					u.userId.toLowerCase().includes(term),
			);
		}

		if (statusFilter === "active") {
			data = data.filter((u) => u.status === "active");
		} else if (statusFilter === "inactive") {
			data = data.filter((u) => u.status !== "active");
		}

		if (categoryFilter) {
			data = data.filter((u) => u.category === categoryFilter);
		}

		if (moreFilters.corporations.length > 0) {
			data = data.filter((u) =>
				moreFilters.corporations.includes(u.corporationName),
			);
		}

		if (moreFilters.companies.length > 0) {
			data = data.filter((u) => moreFilters.companies.includes(u.companyName));
		}

		if (moreFilters.timeZones.length > 0) {
			data = data.filter((u) => moreFilters.timeZones.includes(u.timeZone));
		}

		return data;
	}, [search, statusFilter, categoryFilter, moreFilters]);

	const filteredContacts = useMemo(() => {
		let data = MOCK_CONTACTS;

		if (search.trim().length >= 3) {
			const term = search.trim().toLowerCase();
			data = data.filter(
				(c) =>
					c.contactName.toLowerCase().includes(term) ||
					c.email.toLowerCase().includes(term) ||
					c.contactId.toLowerCase().includes(term),
			);
		}

		if (companyFilter) {
			data = data.filter((c) => c.companyName === companyFilter);
		}

		if (contactTypeFilter) {
			data = data.filter((c) => c.contactTypeKey === contactTypeFilter);
		}

		return data;
	}, [search, companyFilter, contactTypeFilter]);

	const currentData = isContactsTab ? filteredContacts : filteredUsers;

	const pagedData = useMemo(() => {
		const start = pageIndex * PAGE_SIZE;
		return currentData.slice(start, start + PAGE_SIZE);
	}, [currentData, pageIndex]);

	const handleTabChange = useCallback((tabId: UserDirectoryTabId) => {
		setActiveTab(tabId);
		setSearch("");
		setStatusFilter(undefined);
		setCategoryFilter(undefined);
		setCompanyFilter(undefined);
		setContactTypeFilter(undefined);
		setMoreFilters({ corporations: [], companies: [], timeZones: [] });
		setPageIndex(0);
	}, []);

	const handleApplyMoreFilters = useCallback((newFilters: MoreFiltersState) => {
		setMoreFilters(newFilters);
		setPageIndex(0);
	}, []);

	const handleStatusFilterChange = useCallback((value: string) => {
		const status = value === "all" ? undefined : (value as UserStatusFilter);
		setStatusFilter(status);
		setPageIndex(0);
	}, []);

	const handleCategoryFilterChange = useCallback((value: string) => {
		const cat = value === "all" ? undefined : (value as UserCategory);
		setCategoryFilter(cat);
		setPageIndex(0);
	}, []);

	const handleCompanyFilterChange = useCallback((value: string) => {
		setCompanyFilter(value === "all" ? undefined : value);
		setPageIndex(0);
	}, []);

	const handleContactTypeFilterChange = useCallback((value: string) => {
		setContactTypeFilter(value === "all" ? undefined : value);
		setPageIndex(0);
	}, []);

	const handleConfirmSendInvite = useCallback(() => {
		setSendInviteContact(null);
	}, []);

	return (
		<>
			<div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<div className="flex h-11 min-h-11 items-center rounded-xl bg-card-foreground p-1">
					<nav
						className="flex flex-1 flex-wrap items-center gap-4"
						aria-label="User directory tabs"
					>
						{USER_DIRECTORY_TABS.map((tab) => (
							<button
								key={tab.id}
								type="button"
								onClick={() => handleTabChange(tab.id)}
								className={cn(
									"inline-flex h-9 min-h-9 cursor-pointer items-center justify-center gap-2 rounded-lg border-0 px-2.5 py-1.5 text-small font-semibold transition-colors",
									activeTab === tab.id
										? "bg-background text-brand-primary"
										: "bg-transparent text-text-secondary hover:text-text-foreground",
								)}
							>
								{tab.label}
							</button>
						))}
					</nav>
				</div>

				<div className="flex items-center gap-2.5">
					<Button variant="outline" className="h-9 gap-2">
						<Upload className="h-3.5 w-3.5" />
						{USER_DIRECTORY_PAGE_CONTENT.bulkUploadButton}
					</Button>
					{isContactsTab ? (
						<Button className="h-9 gap-2">
							<PlusIcon className="h-3.5 w-3.5" />
							{CONTACT_DIRECTORY_PAGE_CONTENT.addContactButton}
						</Button>
					) : (
						<Button className="h-9 gap-2">
							<Send className="h-3.5 w-3.5" />
							{USER_DIRECTORY_PAGE_CONTENT.inviteUserButton}
						</Button>
					)}
				</div>
			</div>

			<WhiteBox padding="md">
				<div className="flex flex-col gap-6">
					<div className="flex w-full flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
						<InputGroup className="h-9 w-full min-w-0 rounded-lg lg:max-w-80 lg:flex-1">
							<InputGroupAddon align="inline-start">
								<Search className="size-3.5 text-muted-foreground" />
							</InputGroupAddon>
							<InputGroupInput
								type="search"
								placeholder={USER_DIRECTORY_PAGE_CONTENT.searchPlaceholder}
								value={search}
								onChange={(e) => {
									setSearch(e.target.value);
									setPageIndex(0);
								}}
								aria-label={USER_DIRECTORY_PAGE_CONTENT.searchAriaLabel}
							/>
						</InputGroup>

						<div className="flex w-full flex-col gap-2.5 sm:flex-row sm:gap-2.5 lg:w-auto lg:shrink-0">
							{isContactsTab ? (
								<>
									<Select
										value={companyFilter ?? "all"}
										onValueChange={handleCompanyFilterChange}
									>
										<SelectTrigger
											className="h-9 w-full min-w-0 sm:w-44"
											aria-label={
												CONTACT_DIRECTORY_PAGE_CONTENT.companiesFilterAriaLabel
											}
										>
											<SelectValue
												placeholder={
													CONTACT_DIRECTORY_PAGE_CONTENT.companiesFilterAllLabel
												}
											/>
										</SelectTrigger>
										<SelectContent>
											{USER_COMPANIES_FILTER_OPTIONS.map((opt) => (
												<SelectItem key={opt.value} value={opt.value}>
													{opt.label}
												</SelectItem>
											))}
										</SelectContent>
									</Select>

									<Select
										value={contactTypeFilter ?? "all"}
										onValueChange={handleContactTypeFilterChange}
									>
										<SelectTrigger
											className="h-9 w-full min-w-0 sm:w-44"
											aria-label={
												CONTACT_DIRECTORY_PAGE_CONTENT.contactTypesFilterAriaLabel
											}
										>
											<SelectValue
												placeholder={
													CONTACT_DIRECTORY_PAGE_CONTENT.contactTypesFilterAllLabel
												}
											/>
										</SelectTrigger>
										<SelectContent>
											{CONTACT_TYPE_FILTER_OPTIONS.map((opt) => (
												<SelectItem key={opt.value} value={opt.value}>
													{opt.label}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
								</>
							) : (
								<>
									<Select
										value={statusFilter ?? "all"}
										onValueChange={handleStatusFilterChange}
									>
										<SelectTrigger
											className="h-9 w-full min-w-0 sm:w-44"
											aria-label={
												USER_DIRECTORY_PAGE_CONTENT.statusFilterAriaLabel
											}
										>
											<SelectValue
												placeholder={
													USER_DIRECTORY_PAGE_CONTENT.statusFilterAllLabel
												}
											/>
										</SelectTrigger>
										<SelectContent>
											{USER_STATUS_FILTER_OPTIONS.map((opt) => (
												<SelectItem key={opt.value} value={opt.value}>
													{opt.label}
												</SelectItem>
											))}
										</SelectContent>
									</Select>

									<Select
										value={categoryFilter ?? "all"}
										onValueChange={handleCategoryFilterChange}
									>
										<SelectTrigger
											className="h-9 w-full min-w-0 sm:w-44"
											aria-label={
												USER_DIRECTORY_PAGE_CONTENT.categoriesFilterAriaLabel
											}
										>
											<SelectValue
												placeholder={
													USER_DIRECTORY_PAGE_CONTENT.categoriesFilterAllLabel
												}
											/>
										</SelectTrigger>
										<SelectContent>
											{USER_CATEGORIES_FILTER_OPTIONS.map((opt) => (
												<SelectItem key={opt.value} value={opt.value}>
													{opt.label}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
								</>
							)}

							<Button
								variant="outline"
								className="h-9 gap-2 border-border text-text-foreground"
								onClick={() => setMoreFiltersOpen(true)}
							>
								<Filter className="h-3.5 w-3.5" />
								{USER_DIRECTORY_PAGE_CONTENT.moreFiltersButton}
								{moreFiltersAppliedCount > 0 && ` (${moreFiltersAppliedCount})`}
							</Button>
						</div>
					</div>

					<div className="min-w-0">
						{isContactsTab ? (
							<DataTable
								data={pagedData as ContactDirectoryItem[]}
								columns={contactColumns}
								pageSize={PAGE_SIZE}
								emptyMessage={CONTACT_DIRECTORY_PAGE_CONTENT.noData}
								serverPagination={{
									totalCount: currentData.length,
									pageIndex,
									onPageChange: setPageIndex,
								}}
								fixedHeight
							/>
						) : (
							<DataTable
								data={pagedData as UserDirectoryItem[]}
								columns={userColumns}
								pageSize={PAGE_SIZE}
								emptyMessage={USER_DIRECTORY_PAGE_CONTENT.noData}
								serverPagination={{
									totalCount: currentData.length,
									pageIndex,
									onPageChange: setPageIndex,
								}}
								fixedHeight
							/>
						)}
					</div>
				</div>
			</WhiteBox>

			<MoreFiltersDialog
				open={moreFiltersOpen}
				onOpenChange={setMoreFiltersOpen}
				filters={moreFilters}
				onApply={handleApplyMoreFilters}
			/>

			<SendInviteDialog
				open={sendInviteOpen}
				onOpenChange={setSendInviteOpen}
				onConfirm={handleConfirmSendInvite}
			/>
		</>
	);
}
