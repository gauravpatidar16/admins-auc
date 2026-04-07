import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from "@/components/ui/dialog";
import { SEND_INVITE_DIALOG_CONTENT } from "@/const";

interface SendInviteDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onConfirm: () => void;
}

export function SendInviteDialog({
	open,
	onOpenChange,
	onConfirm,
}: SendInviteDialogProps) {
	const handleSend = () => {
		onConfirm();
		onOpenChange(false);
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent
				showCloseButton={false}
				className="max-w-sm gap-0 overflow-hidden rounded-xl border border-border p-0"
			>
				<div className="flex flex-col items-center px-8 pt-8 pb-6">
					<div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-info-bg">
						<Send
							className="h-8 w-8 text-brand-info"
							strokeWidth={2}
							aria-hidden
						/>
					</div>
					<DialogTitle className="mb-2 text-center text-xl font-semibold text-text-foreground">
						{SEND_INVITE_DIALOG_CONTENT.title}
					</DialogTitle>
					<DialogDescription className="text-center text-sm text-text-secondary">
						{SEND_INVITE_DIALOG_CONTENT.description}
					</DialogDescription>
				</div>

				<div className="flex flex-col gap-2 border-t border-border px-6 py-5">
					<Button className="w-full gap-2" onClick={handleSend}>
						<Send className="h-3.5 w-3.5" aria-hidden />
						{SEND_INVITE_DIALOG_CONTENT.sendInviteButton}
					</Button>
					<Button
						variant="outline"
						className="w-full"
						onClick={() => onOpenChange(false)}
					>
						{SEND_INVITE_DIALOG_CONTENT.cancelButton}
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	);
}
