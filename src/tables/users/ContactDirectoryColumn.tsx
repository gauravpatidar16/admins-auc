import { Eye, MoreVertical, Send, SquarePen, Trash2 } from "lucide-react";
import { BSPBadge } from "@/components";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	CONTACT_ACTION_LABELS,
	CONTACT_TABLE_HEADERS,
	CONTACT_TYPE_BADGE_MAP,
} from "@/const";
import type { ColumnDef, ContactDirectoryItem } from "@/types";

export type ContactDirectoryColumnOptions = {
	onViewClick?: (row: ContactDirectoryItem) => void;
	onEditClick?: (row: ContactDirectoryItem) => void;
	onSendInviteClick?: (row: ContactDirectoryItem) => void;
	onRemoveClick?: (row: ContactDirectoryItem) => void;
};

export function getContactDirectoryColumns(
	options?: ContactDirectoryColumnOptions,
): ColumnDef<ContactDirectoryItem>[] {
	const { onViewClick, onEditClick, onSendInviteClick, onRemoveClick } =
		options ?? {};
	return [
		{
			id: "contactId",
			header: CONTACT_TABLE_HEADERS.contactId,
			accessorKey: "contactId",
			sortable: true,
			minWidth: "120px",
		},
		{
			id: "contactName",
			header: CONTACT_TABLE_HEADERS.contactName,
			accessorKey: "contactName",
			sortable: true,
			minWidth: "220px",
			cell: (row) => (
				<div className="flex min-w-0 flex-col">
					<span
						className="truncate text-text-foreground"
						title={row.contactName}
					>
						{row.contactName}
					</span>
					<span className="text-mini text-muted-foreground">{row.email}</span>
				</div>
			),
		},
		{
			id: "status",
			header: CONTACT_TABLE_HEADERS.status,
			sortable: true,
			minWidth: "130px",
			cell: (row) => (
				<BSPBadge
					type={row.status === "not_invited" ? "incomplete" : "default"}
				>
					{row.status === "not_invited" ? "Not Invited" : row.status}
				</BSPBadge>
			),
		},
		{
			id: "corporation",
			header: CONTACT_TABLE_HEADERS.corporation,
			sortable: true,
			minWidth: "236px",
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
			header: CONTACT_TABLE_HEADERS.company,
			sortable: true,
			minWidth: "236px",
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
			id: "contactType",
			header: CONTACT_TABLE_HEADERS.contactType,
			sortable: true,
			minWidth: "236px",
			cell: (row) => {
				if (!row.contactType || row.contactType === "NA") {
					return <span className="text-text-foreground">NA</span>;
				}
				const badgeType =
					CONTACT_TYPE_BADGE_MAP[row.contactTypeKey] ?? "default";
				return <BSPBadge type={badgeType}>{row.contactType}</BSPBadge>;
			},
		},
		{
			id: "jobRole",
			header: CONTACT_TABLE_HEADERS.jobRole,
			accessorKey: "jobRole",
			sortable: true,
			minWidth: "210px",
		},
		{
			id: "workPhone",
			header: CONTACT_TABLE_HEADERS.workPhone,
			accessorKey: "workPhone",
			sortable: true,
			minWidth: "236px",
		},
		{
			id: "timeZone",
			header: CONTACT_TABLE_HEADERS.timeZone,
			accessorKey: "timeZone",
			sortable: true,
			minWidth: "236px",
		},
		{
			id: "createdOn",
			header: CONTACT_TABLE_HEADERS.createdOn,
			accessorKey: "createdOn",
			sortable: true,
			minWidth: "236px",
		},
		{
			id: "actions",
			header: CONTACT_TABLE_HEADERS.actions,
			minWidth: "100px",
			cell: (row) => (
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
								aria-label={CONTACT_TABLE_HEADERS.actions}
							>
								<MoreVertical className="h-4 w-4" />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end">
							<DropdownMenuItem onSelect={() => onEditClick?.(row)}>
								<SquarePen className="h-4 w-4 text-icon-primary" aria-hidden />
								{CONTACT_ACTION_LABELS.edit}
							</DropdownMenuItem>
							{row.status === "not_invited" && (
								<DropdownMenuItem onSelect={() => onSendInviteClick?.(row)}>
									<Send className="h-4 w-4 text-icon-primary" aria-hidden />
									{CONTACT_ACTION_LABELS.sendInvite}
								</DropdownMenuItem>
							)}
							<DropdownMenuItem
								variant="destructive"
								onSelect={() => onRemoveClick?.(row)}
							>
								<Trash2 className="h-4 w-4 text-icon-destructive" aria-hidden />
								{CONTACT_ACTION_LABELS.removeContact}
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
			),
		},
	];
}
