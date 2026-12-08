import { type CommandDefinition, useHotkeyRegistrations } from "@ark-ui/react/hotkeys";
import { createColumnHelper, createSortedRowModel, type SortingState, type StockFeatures, stockFeatures, tableFeatures, useTable } from "@tanstack/react-table";
import { HelpCircleIcon } from "lucide-react";
import { useState } from "react";

import { DataTable, Shortcut, Tooltip } from "$/components/ui/compositions";
import { HStack } from "$:styled-system/jsx";

const features = tableFeatures({
	...stockFeatures,
	sortedRowModel: createSortedRowModel(),
});

const helper = createColumnHelper<StockFeatures, CommandDefinition>();

function AppHotkeys() {
	const hotkeys = useHotkeyRegistrations();

	const [sorting, setSorting] = useState<SortingState>([{ id: "scopes", desc: false }]);

	const table = useTable({
		features,
		data: hotkeys,
		state: { sorting, columnVisibility: { scopes: false } },
		onSortingChange: setSorting,
		columns: helper.columns([
			helper.accessor((data) => data.hotkey, {
				id: "hotkey",
				cell: (ctx) => <Shortcut>{ctx.getValue()}</Shortcut>,
			}),
			helper.accessor((data) => data, {
				id: "name",
				cell: (ctx) => {
					const { id, category, label, description } = ctx.getValue();
					return (
						<HStack>
							{category ? `${category}: ${label ?? id}` : (label ?? id)}
							{description && (
								<Tooltip render={() => description}>
									<HelpCircleIcon size={16} />
								</Tooltip>
							)}
						</HStack>
					);
				},
			}),
			helper.accessor((data) => data.scopes?.toString(), {
				id: "scopes",
				sortFn: (rowA, rowB, columnId) => {
					const a = rowA.getValue<string>(columnId);
					const b = rowB.getValue<string>(columnId);
					return a.localeCompare(b);
				},
				cell: (ctx) => ctx.getValue(),
			}),
		]),
	});

	return <DataTable data={table} />;
}

export default AppHotkeys;
