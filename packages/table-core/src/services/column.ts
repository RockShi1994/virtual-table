import type { Column, DisplayColumn } from '../types';

export class ColumnService {
    constructor(private columns: Column[]) {
        this.setColumns(columns);
    }

    displayColumnLeft: DisplayColumn[] = [];
    displayColumnRight: DisplayColumn[] = [];
    displayColumnViewport: DisplayColumn[] = [];

    public setColumns(columns: Column[]) {
        const { left, right, viewport } = this.columns.reduce<{
            left: Column[];
            right: Column[];
            viewport: Column[];
        }>(
            (acc, cur) => {
                if (cur.fixed === 'left') {
                    acc.left.push(cur);
                } else if (cur.fixed === 'right') {
                    acc.right.push(cur);
                } else {
                    acc.viewport.push(cur);
                }
                return acc;
            },
            {
                left: [],
                right: [],
                viewport: []
            }
        );
    }

    public generateDisplayColumn(column: Column): DisplayColumn {
        return {
            column,
            actualWidth: column.width ? `${column.width}px` : '40px',
            minWidth: column.minWidth || 40,
            maxWidth: column.maxWidth || Number.POSITIVE_INFINITY
        };
    }
}
