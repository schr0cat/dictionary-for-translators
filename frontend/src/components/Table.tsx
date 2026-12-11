import type { TableProps } from '../api/TableProps';
import { Fragment } from 'react';
import classNames from 'classnames';

function Table<T extends object>({ 
  data, 
  config,
  keyFn,
  cellStyles,
  ...rest
}: TableProps<T>) {
  const renderedHeaders = config.map((column) => {
    if (column.header) {
      return <Fragment key={column.label}>
        {column.header()}
      </Fragment>
    }

    return <th key={column.label} className='text-lg text-center text-(--color-text-gray) font-medium'>{column.label}</th>
  });

  // TODO: ещё раз внимательно изучить работу этого кода

  // TODO: завершить настройку внешнего вида таблицы слов

  const renderedRows = data.map((rowData) => {
    const renderedCells = config.map((column) => {
      return <td className={cellStyles ? cellStyles : 'py-3.5 text-center w-50 text-lg text-(--color-text-blue) underline underline-offset-3 cursor-pointer'} key={column.label}>{column.render(rowData)}</td>
    });

    return <tr className='border-b border-(--color-border-gray)' key={keyFn(rowData)}>
      {renderedCells}
    </tr>
  });

  const classes = classNames(
    rest.className
  )

  return <div className='p-5.5 bg-(--color-white) rounded-lg'>
    <table className={classes}>
      <thead>
        <tr className='border-b-2'>
          {renderedHeaders}
        </tr>
      </thead>

      <tbody>
        {renderedRows}
      </tbody>
    </table>
  </div> 
  
};

export default Table;