import type { Property } from 'csstype';

export interface Column {
    /**
     * 标题
     */
    title: string;

    /**
     * 唯一标识，如果dataIndex已经是独特的值，此时可以忽略key
     */
    key: string;

    /**
     * 列对齐的方式
     */
    align?: Property.TextAlign;

    /**
     * 指定宽度
     */
    width?: number;

    /**
     * 最小宽度
     * @default 40
     */
    minWidth?: number;
    /**
     * 最大宽度
     * @default Infinity
     */
    maxWidth?: number;

    /**
     * 渲染函数, 需要返回VNode支持的类型
     */
    render?: (row: any, index: number, column: Column) => any;

    /**
     * 固定列
     */
    fixed?: 'left' | 'right';
}

export interface DisplayColumn {
    /**
     * 列配置
     */
    column: Column;

    /**
     * 真实宽度
     */
    actualWidth: string;
    /**
     * 最小宽度
     */
    minWidth: number;
     /**
      * 最大宽度
      */
    maxWidth: number;
}
