export type UserStatus = "active" | "pending" | "expired" | "blocked";

export type UserStatusFilter = "active" | "inactive";

export type UserCategory =
	| "super_admin"
	| "corporate_admin"
	| "company_admin"
	| "executive_leadership"
	| "client_success_manager";

export type UserSortBy =
	| "userId"
	| "userName"
	| "status"
	| "corporation"
	| "company"
	| "roleName";

export interface UserDirectoryItem {
	id: string;
	userId: string;
	userName: string;
	email: string;
	status: UserStatus;
	category: UserCategory;
	categoryLabel: string;
	corporationName: string;
	corporationCode: string;
	companyName: string;
	companyRegion: string;
	roleName: string;
	workPhone: string;
	timeZone: string;
	createdOn: string;
}

export type ContactStatus = "not_invited";

export type ContactType =
	| "technical_contact"
	| "executive_sponsor"
	| "implementation_lead"
	| "finance_contact"
	| "hr_owner";

export interface ContactDirectoryItem {
	id: string;
	contactId: string;
	contactName: string;
	email: string;
	status: ContactStatus;
	corporationName: string;
	corporationCode: string;
	companyName: string;
	companyRegion: string;
	contactType: string;
	contactTypeKey: ContactType | "";
	jobRole: string;
	workPhone: string;
	timeZone: string;
	createdOn: string;
}

export type UserDirectoryTabId = "users" | "contacts";
