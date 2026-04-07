import type { VariantProps } from "class-variance-authority";
import type * as React from "react";

import { Badge, type badgeVariants } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>["variant"]>;

export type BSPBadgeType = string;

/**
 * `type` is a company status (`active` | `suspended` | `incomplete`), `closed`,
 * or a plan `planTypeId` (`annual` | `monthly` | `one_time`). Unknown / empty
 */
function badgeVariantForType(type: string): BadgeVariant {
	switch (type?.toLowerCase()) {
		case "active":
		case "public":
		case "annual":
			return "green";

		case "active_filled":
		case "annual_filled":
			return "greenFilled";

		case "incomplete_filled":
			return "purpleFilled";

		case "suspended":
		case "closed":
		case "blocked":
			return "destructive";

		case "closed_filled":
		case "suspended_filled":
		case "blocked_filled":
			return "redFilled";

		case "pending":
			return "yellow";

		case "pending_filled":
			return "yellowFilled";

		case "expired":
		case "incomplete":
			return "gray";

		case "monthly":
		case "internal":
		case "private":
			return "blue";

		case "one_time":
		case "external":
			return "yellow";

		case "one_time_filled":
			return "yellowFilled";

		default:
			return "default";
	}
}

export type BSPBadgeProps = Omit<
	React.ComponentProps<typeof Badge>,
	"variant"
> & {
	type: BSPBadgeType;
};

export function BSPBadge({ type, className, ...props }: BSPBadgeProps) {
	return (
		<Badge
			variant={badgeVariantForType(type)}
			className={cn(className)}
			{...props}
		/>
	);
}
