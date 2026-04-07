import { Search, X } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import {
	MORE_FILTERS_COMPANY_OPTIONS,
	MORE_FILTERS_CONTENT,
	MORE_FILTERS_CORPORATION_OPTIONS,
	MORE_FILTERS_TIMEZONE_OPTIONS,
} from "@/const";

export interface MoreFiltersState {
	corporations: string[];
	companies: string[];
	timeZones: string[];
}

interface MoreFiltersDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	filters: MoreFiltersState;
	onApply: (filters: MoreFiltersState) => void;
}

export function MoreFiltersDialog({
	open,
	onOpenChange,
	filters,
	onApply,
}: MoreFiltersDialogProps) {
	const [localFilters, setLocalFilters] = useState<MoreFiltersState>(filters);
	const [corpSearch, setCorpSearch] = useState("");
	const [companySearch, setCompanySearch] = useState("");

	const handleOpen = useCallback(
		(isOpen: boolean) => {
			if (isOpen) {
				setLocalFilters(filters);
				setCorpSearch("");
				setCompanySearch("");
			}
			onOpenChange(isOpen);
		},
		[filters, onOpenChange],
	);

	const appliedCount = useMemo(() => {
		let count = 0;
		if (localFilters.corporations.length > 0) count++;
		if (localFilters.companies.length > 0) count++;
		if (localFilters.timeZones.length > 0) count++;
		return count;
	}, [localFilters]);

	const filteredCorpOptions = useMemo(() => {
		if (!corpSearch.trim()) return MORE_FILTERS_CORPORATION_OPTIONS;
		const term = corpSearch.trim().toLowerCase();
		return MORE_FILTERS_CORPORATION_OPTIONS.filter((c) =>
			c.toLowerCase().includes(term),
		);
	}, [corpSearch]);

	const filteredCompanyOptions = useMemo(() => {
		if (!companySearch.trim()) return MORE_FILTERS_COMPANY_OPTIONS;
		const term = companySearch.trim().toLowerCase();
		return MORE_FILTERS_COMPANY_OPTIONS.filter((c) =>
			c.toLowerCase().includes(term),
		);
	}, [companySearch]);

	const handleToggleCorporation = useCallback((corp: string) => {
		setLocalFilters((prev) => ({
			...prev,
			corporations: prev.corporations.includes(corp)
				? prev.corporations.filter((c) => c !== corp)
				: [...prev.corporations, corp],
		}));
	}, []);

	const handleRemoveCorporation = useCallback((corp: string) => {
		setLocalFilters((prev) => ({
			...prev,
			corporations: prev.corporations.filter((c) => c !== corp),
		}));
	}, []);

	const handleToggleCompany = useCallback((company: string) => {
		setLocalFilters((prev) => ({
			...prev,
			companies: prev.companies.includes(company)
				? prev.companies.filter((c) => c !== company)
				: [...prev.companies, company],
		}));
	}, []);

	const handleToggleTimeZone = useCallback((tz: string) => {
		setLocalFilters((prev) => ({
			...prev,
			timeZones: prev.timeZones.includes(tz)
				? prev.timeZones.filter((t) => t !== tz)
				: [...prev.timeZones, tz],
		}));
	}, []);

	const handleClearAll = useCallback(() => {
		setLocalFilters({ corporations: [], companies: [], timeZones: [] });
	}, []);

	const handleApply = useCallback(() => {
		onApply(localFilters);
		onOpenChange(false);
	}, [localFilters, onApply, onOpenChange]);

	return (
		<Dialog open={open} onOpenChange={handleOpen}>
			<DialogContent
				showCloseButton={false}
				className="max-w-md gap-0 overflow-hidden rounded-lg border border-border p-0"
			>
				<DialogHeader className="flex flex-row items-center justify-between border-b border-border px-3 py-3">
					<DialogTitle className="text-small font-semibold text-text-foreground">
						{MORE_FILTERS_CONTENT.title}
					</DialogTitle>
					{appliedCount > 0 && (
						<span className="text-small text-info">
							{appliedCount} {MORE_FILTERS_CONTENT.appliedSuffix}
						</span>
					)}
				</DialogHeader>

				<div className="flex flex-col gap-4 border-b border-border p-4">
					<div className="flex flex-col gap-3">
						<span className="text-small text-muted-foreground">
							{MORE_FILTERS_CONTENT.corporationLabel}
							{localFilters.corporations.length > 0 &&
								` (${localFilters.corporations.length})`}
						</span>
						<InputGroup className="h-9 w-full rounded-lg">
							<InputGroupInput
								type="text"
								placeholder={MORE_FILTERS_CONTENT.corporationSearchPlaceholder}
								value={corpSearch}
								onChange={(e) => setCorpSearch(e.target.value)}
							/>
							<InputGroupAddon align="inline-end">
								<Search className="size-4 text-muted-foreground" />
							</InputGroupAddon>
						</InputGroup>

						{corpSearch.trim() && filteredCorpOptions.length > 0 && (
							<div className="flex max-h-32 flex-col gap-1 overflow-y-auto rounded-lg border border-border p-1">
								{filteredCorpOptions.map((corp) => (
									<button
										key={corp}
										type="button"
										onClick={() => {
											handleToggleCorporation(corp);
											setCorpSearch("");
										}}
										className={`cursor-pointer rounded px-2 py-1.5 text-left text-small text-text-foreground hover:bg-card-foreground ${localFilters.corporations.includes(corp) ? "bg-card-foreground" : ""}`}
									>
										{corp}
									</button>
								))}
							</div>
						)}

						{localFilters.corporations.length > 0 && (
							<div className="flex flex-wrap gap-2">
								{localFilters.corporations.map((corp) => (
									<span
										key={corp}
										className="inline-flex items-center gap-1.5 rounded-lg bg-brand-gray-bg px-2 py-1.5 text-mini text-brand-gray-text"
									>
										{corp}
										<button
											type="button"
											onClick={() => handleRemoveCorporation(corp)}
											className="cursor-pointer text-muted-foreground hover:text-text-foreground"
											aria-label={`Remove ${corp}`}
										>
											<X className="size-2.5" />
										</button>
									</span>
								))}
							</div>
						)}
					</div>

					<div className="h-px w-full bg-border" />

					<div className="flex flex-col gap-3">
						<span className="text-small text-muted-foreground">
							{MORE_FILTERS_CONTENT.companyLabel}
							{localFilters.companies.length > 0 &&
								` (${localFilters.companies.length})`}
						</span>
						<InputGroup className="h-9 w-full rounded-lg">
							<InputGroupInput
								type="text"
								placeholder={MORE_FILTERS_CONTENT.companySearchPlaceholder}
								value={companySearch}
								onChange={(e) => setCompanySearch(e.target.value)}
							/>
							<InputGroupAddon align="inline-end">
								<Search className="size-4 text-muted-foreground" />
							</InputGroupAddon>
						</InputGroup>

						{companySearch.trim() && filteredCompanyOptions.length > 0 && (
							<div className="flex max-h-32 flex-col gap-1 overflow-y-auto rounded-lg border border-border p-1">
								{filteredCompanyOptions.map((company) => (
									<button
										key={company}
										type="button"
										onClick={() => {
											handleToggleCompany(company);
											setCompanySearch("");
										}}
										className={`cursor-pointer rounded px-2 py-1.5 text-left text-small text-text-foreground hover:bg-card-foreground ${localFilters.companies.includes(company) ? "bg-card-foreground" : ""}`}
									>
										{company}
									</button>
								))}
							</div>
						)}

						{localFilters.companies.length > 0 && (
							<div className="flex flex-wrap gap-2">
								{localFilters.companies.map((company) => (
									<span
										key={company}
										className="inline-flex items-center gap-1.5 rounded-lg bg-brand-gray-bg px-2 py-1.5 text-mini text-brand-gray-text"
									>
										{company}
										<button
											type="button"
											onClick={() => handleToggleCompany(company)}
											className="cursor-pointer text-muted-foreground hover:text-text-foreground"
											aria-label={`Remove ${company}`}
										>
											<X className="size-2.5" />
										</button>
									</span>
								))}
							</div>
						)}
					</div>

					<div className="h-px w-full bg-border" />

					<div className="flex flex-col gap-3">
						<span className="text-small text-muted-foreground">
							{MORE_FILTERS_CONTENT.timeZoneLabel}
							{localFilters.timeZones.length > 0 &&
								` (${localFilters.timeZones.length})`}
						</span>
						<div className="grid grid-cols-2 gap-x-2.5 gap-y-2">
							{MORE_FILTERS_TIMEZONE_OPTIONS.map((tz) => {
								const checkboxId = `tz-${tz.value.replace(/\s|\(/g, "-")}`;
								return (
									<div
										key={tz.value}
										className="flex cursor-pointer items-center gap-2 py-1"
									>
										<Checkbox
											id={checkboxId}
											checked={localFilters.timeZones.includes(tz.value)}
											onCheckedChange={() => handleToggleTimeZone(tz.value)}
										/>
										<label
											htmlFor={checkboxId}
											className="cursor-pointer text-small text-text-foreground"
										>
											{tz.label}
										</label>
									</div>
								);
							})}
						</div>
					</div>
				</div>

				<DialogFooter className="flex flex-row items-center justify-between px-3 py-3">
					<Button variant="outline" size="sm" onClick={handleClearAll}>
						{MORE_FILTERS_CONTENT.clearAllButton}
					</Button>
					<Button size="sm" onClick={handleApply}>
						{MORE_FILTERS_CONTENT.applyFiltersButton}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
