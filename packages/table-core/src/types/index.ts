import type { Property } from 'csstype';

export interface Column {
    /**
     * 标题
     */
    title: string;

    /**
     * 列数据在数据项中对应的路径，支持通过数组查询嵌套路径
     */
    dataIndex: string;

    /**
     * 唯一标识，如果dataIndex已经是独特的值，此时可以忽略key
     */
    key?: string;

    /**
     * 列对齐的方式
     */
    align?: Property.TextAlign;

    /**
     * 指定宽度
     */
    width?: number | string;

    /**
     * 是否展示为数字样式
     * @default false
     */
    isNumber?: boolean;

    /**
     * 最小宽度
     * @default 40
     */
    minWidth?: number;

    /**
     * 是否隐藏此列
     */
    hide?: boolean;

    /**
     * 表头单元格的类名
     */
    headerCellClassName?: string;

    /**
     * 表格体单元格的类名
     */
    bodyCellClassName?: string;

    /**
     * 渲染函数, 需要返回VNode支持的类型
     */
    render?: (row: any, index: number, column: Column) => any;
    /**
     * 排序操作
     */
    sortable?: boolean;
    /**
     * 排序icon的展示规则，不传默认'always'一直显示
     */
    sortIconMode?: 'always' | 'hover';
    /**
     * 是否固定列右侧
     * @default false
     */
    fixedRight?: boolean;
    /**
     * 是否换行 需要搭配width使用
     * @default false
     */
    nowrap?: boolean;
}
