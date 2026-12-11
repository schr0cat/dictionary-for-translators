import type { TableConfigItem } from './TableConfigItem';
import type { ComponentProps } from 'react'

export interface TableProps<T extends object> extends ComponentProps<'table'> {
  data: T[],
  config: TableConfigItem<T>[],
  keyFn: (obj: T) => string | number,
  cellStyles?: string
};