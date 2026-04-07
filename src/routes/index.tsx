import { Navigate } from "react-router-dom";
import { ProtectedRoute, PublicRoute } from "@/components/common";
import { ROUTES } from "@/const";
import {
	AddCompanyPage,
	AddCorporationAdvancedSetupPage,
	AddCorporationQuickSetupPage,
	AddRolePage,
	ChatbotPage,
	ChooseSetupPage,
	CompanyDirectoryPage,
	CorporateDirectoryPage,
	DashboardPage,
	EditRolePage,
	ForgotPasswordPage,
	LoginPage,
	RolesPermissionsPage,
	UserDirectoryPage,
	ViewCompanyPage,
	ViewCorporationPage,
} from "@/pages";
import type { RouteConfig } from "@/types";

export const routes: RouteConfig[] = [
	// Default redirect to login
	{
		path: "/",
		element: <Navigate to={ROUTES.auth.login} replace />,
	},
	// Public Auth routes - only accessible when not logged in
	{
		path: ROUTES.auth.login,
		element: (
			<PublicRoute>
				<LoginPage />
			</PublicRoute>
		),
	},
	{
		path: ROUTES.auth.forgotPassword,
		element: (
			<PublicRoute>
				<ForgotPasswordPage />
			</PublicRoute>
		),
	},
	// Protected Dashboard routes
	{
		path: ROUTES.dashboard.root,
		element: (
			<ProtectedRoute>
				<DashboardPage />
			</ProtectedRoute>
		),
	},
	{
		path: ROUTES.corporateDirectory.root,
		element: (
			<ProtectedRoute>
				<CorporateDirectoryPage />
			</ProtectedRoute>
		),
	},
	{
		path: ROUTES.companyDirectory.root,
		element: (
			<ProtectedRoute>
				<CompanyDirectoryPage />
			</ProtectedRoute>
		),
	},
	{
		path: ROUTES.companyDirectory.add,
		element: (
			<ProtectedRoute>
				<AddCompanyPage />
			</ProtectedRoute>
		),
	},
	{
		path: ROUTES.companyDirectory.addWithId,
		element: (
			<ProtectedRoute>
				<AddCompanyPage />
			</ProtectedRoute>
		),
	},
	{
		path: ROUTES.companyDirectory.view,
		element: (
			<ProtectedRoute>
				<ViewCompanyPage />
			</ProtectedRoute>
		),
	},
	{
		path: ROUTES.corporateDirectory.view,
		element: (
			<ProtectedRoute>
				<ViewCorporationPage />
			</ProtectedRoute>
		),
	},
	{
		path: ROUTES.corporateDirectory.chooseSetup,
		element: (
			<ProtectedRoute>
				<ChooseSetupPage />
			</ProtectedRoute>
		),
	},
	{
		path: ROUTES.corporateDirectory.add,
		element: (
			<ProtectedRoute>
				<AddCorporationQuickSetupPage />
			</ProtectedRoute>
		),
	},
	{
		path: ROUTES.corporateDirectory.addWithId,
		element: (
			<ProtectedRoute>
				<AddCorporationQuickSetupPage />
			</ProtectedRoute>
		),
	},
	{
		path: ROUTES.corporateDirectory.addAdvanced,
		element: (
			<ProtectedRoute>
				<AddCorporationAdvancedSetupPage />
			</ProtectedRoute>
		),
	},
	{
		path: ROUTES.corporateDirectory.addAdvancedWithId,
		element: (
			<ProtectedRoute>
				<AddCorporationAdvancedSetupPage />
			</ProtectedRoute>
		),
	},
	//Chatbot Route
	{
		path: ROUTES.chatbot.root,
		element: (
			<ProtectedRoute>
				<ChatbotPage />
			</ProtectedRoute>
		),
	},
	{
		path: ROUTES.userDirectory.root,
		element: (
			<ProtectedRoute>
				<UserDirectoryPage />
			</ProtectedRoute>
		),
	},
	{
		path: ROUTES.roles.root,
		element: (
			<ProtectedRoute>
				<RolesPermissionsPage />
			</ProtectedRoute>
		),
	},
	{
		path: ROUTES.roles.add,
		element: (
			<ProtectedRoute>
				<AddRolePage />
			</ProtectedRoute>
		),
	},
	{
		path: ROUTES.roles.edit,
		element: (
			<ProtectedRoute>
				<EditRolePage />
			</ProtectedRoute>
		),
	},
];
