import {
	Ban,
	CheckCircle,
	Eye,
	MoreVertical,
	RefreshCw,
	SquarePen,
	Trash2,
	XOctagon,
} from "lucide-react";
import { BSPBadge } from "@/components";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	USER_ACTION_LABELS,
	USER_CATEGORY_BADGE_TYPE,
	USER_TABLE_HEADERS,
} from "@/const";
import type { ColumnDef, UserDirectoryItem } from "@/types";

export type UserDirectoryColumnOptions = {
	onViewClick?: (row: UserDirectoryItem) => void;
	onEditClick?: (row: UserDirectoryItem) => void;
	onBlockClick?: (row: UserDirectoryItem) => void;
	onUnblockClick?: (row: UserDirectoryItem) => void;
	onResendInviteClick?: (row: UserDirectoryItem) => void;
	onCancelInvitationClick?: (row: UserDirectoryItem) => void;
	onRemoveClick?: (row: UserDirectoryItem) => void;
};

export function getUserDirectoryColumns(
	options?: UserDirectoryColumnOptions,
): ColumnDef<UserDirectoryItem>[] {
	const {
		onViewClick,
		onEditClick,
		onBlockClick,
		onUnblockClick,
		onResendInviteClick,
		onCancelInvitationClick,
		onRemoveClick,
	} = options ?? {};
	return [
		{
			id: "userId",
			header: USER_TABLE_HEADERS.userId,
			accessorKey: "userId",
			sortable: true,
			minWidth: "120px",
		},
		{
			id: "userName",
			header: USER_TABLE_HEADERS.userName,
			accessorKey: "userName",
			sortable: true,
			minWidth: "220px",
			cell: (row) => (
				<div className="flex min-w-0 flex-col">
					<span className="truncate text-text-foreground" title={row.userName}>
						{row.userName}
					</span>
					<span className="text-mini text-muted-foreground">{row.email}</span>
				</div>
			),
		},
		{
			id: "status",
			header: USER_TABLE_HEADERS.status,
			accessorKey: "status",
			sortable: true,
			minWidth: "130px",
			cell: (row) => (
				<BSPBadge type={row.status} className="capitalize">
					{row.status}
				</BSPBadge>
			),
		},
		{
			id: "corporation",
			header: USER_TABLE_HEADERS.corporation,
			sortable: true,
			minWidth: "170px",
			cell: (row) =>
				row.corporationCode ? (
					<div className="flex min-w-0 flex-col">
						<span
							className="truncate text-text-foreground"
							title={row.corporationName}
						>
							{row.corporationName}
						</span>
						<span className="text-mini text-muted-foreground">
							{row.corporationCode}
						</span>
					</div>
				) : (
					<span className="text-text-foreground">{row.corporationName}</span>
				),
		},
		{
			id: "company",
			header: USER_TABLE_HEADERS.company,
			sortable: true,
			minWidth: "210px",
			cell: (row) => (
				<div className="flex min-w-0 flex-col">
					<span
						className="truncate text-text-foreground"
						title={row.companyName}
					>
						{row.companyName}
					</span>
					<span className="text-mini text-muted-foreground">
						{row.companyRegion}
					</span>
				</div>
			),
		},
		{
			id: "roleName",
			header: USER_TABLE_HEADERS.roleName,
			accessorKey: "roleName",
			sortable: true,
			minWidth: "210px",
		},
		{
			id: "category",
			header: USER_TABLE_HEADERS.category,
			sortable: true,
			minWidth: "300px",
			cell: (row) => {
				const badgeType = USER_CATEGORY_BADGE_TYPE[row.category] ?? "default";
				return <BSPBadge type={badgeType}>{row.categoryLabel}</BSPBadge>;
			},
		},
		{
			id: "workPhone",
			header: USER_TABLE_HEADERS.workPhone,
			accessorKey: "workPhone",
			sortable: true,
			minWidth: "200px",
		},
		{
			id: "timeZone",
			header: USER_TABLE_HEADERS.timeZone,
			accessorKey: "timeZone",
			sortable: true,
			minWidth: "220px",
		},
		{
			id: "createdOn",
			header: USER_TABLE_HEADERS.createdOn,
			accessorKey: "createdOn",
			sortable: true,
			minWidth: "220px",
		},
		{
			id: "actions",
			header: USER_TABLE_HEADERS.actions,
			minWidth: "100px",
			cell: (row) => {
				const isPending = row.status === "pending";
				const isBlocked = row.status === "blocked";
				const isExpired = row.status === "expired";

				const renderStatusActions = () => {
					if (isPending) {
						return (
							<>
								<DropdownMenuItem onSelect={() => onResendInviteClick?.(row)}>
									<RefreshCw
										className="h-4 w-4 text-icon-primary"
										aria-hidden
									/>
									{USER_ACTION_LABELS.resendInvite}
								</DropdownMenuItem>
								<DropdownMenuItem
									variant="destructive"
									onSelect={() => onCancelInvitationClick?.(row)}
								>
									<XOctagon
										className="h-4 w-4 text-icon-destructive"
										aria-hidden
									/>
									{USER_ACTION_LABELS.cancelInvitation}
								</DropdownMenuItem>
							</>
						);
					}

					if (isExpired) {
						return (
							<DropdownMenuItem onSelect={() => onResendInviteClick?.(row)}>
								<RefreshCw className="h-4 w-4 text-icon-primary" aria-hidden />
								{USER_ACTION_LABELS.resendInvite}
							</DropdownMenuItem>
						);
					}

					if (isBlocked) {
						return (
							<DropdownMenuItem onSelect={() => onUnblockClick?.(row)}>
								<CheckCircle
									className="h-4 w-4 text-interactive-success"
									aria-hidden
								/>
								<span className="text-interactive-success">
									{USER_ACTION_LABELS.unblockUser}
								</span>
							</DropdownMenuItem>
						);
					}

					return (
						<DropdownMenuItem
							variant="destructive"
							onSelect={() => onBlockClick?.(row)}
						>
							<Ban className="h-4 w-4 text-icon-destructive" aria-hidden />
							{USER_ACTION_LABELS.blockUser}
						</DropdownMenuItem>
					);
				};

				return (
					<div className="flex gap-1">
						<Button
							variant="ghost"
							size="icon-sm"
							onClick={() => onViewClick?.(row)}
						>
							<Eye className="h-4 w-4" />
						</Button>
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button
									variant="ghost"
									size="icon-sm"
									aria-label={USER_TABLE_HEADERS.actions}
								>
									<MoreVertical className="h-4 w-4" />
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent align="end">
								<DropdownMenuItem onSelect={() => onEditClick?.(row)}>
									<SquarePen
										className="h-4 w-4 text-icon-primary"
										aria-hidden
									/>
									{USER_ACTION_LABELS.edit}
								</DropdownMenuItem>
								{renderStatusActions()}
								<DropdownMenuItem
									variant="destructive"
									onSelect={() => onRemoveClick?.(row)}
								>
									<Trash2
										className="h-4 w-4 text-icon-destructive"
										aria-hidden
									/>
									{USER_ACTION_LABELS.removeUser}
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					</div>
				);
			},
		},
	];
}
