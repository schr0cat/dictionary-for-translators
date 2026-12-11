import { useState, useRef, useEffect } from 'react';
import classNames from 'classnames';
import { twMerge } from 'tailwind-merge';
import type { SelectOption } from '../../api/SelectOption';
import { useDispatch } from 'react-redux';
import type { ActionCreatorWithPayload } from '@reduxjs/toolkit';
import type { ComponentProps } from 'react';

interface SelectProps extends ComponentProps<'select'> {
  options: SelectOption[],
  setterFunc: ActionCreatorWithPayload<string>
};

function Select({
  options,
  setterFunc,
  ...rest
 }: SelectProps) {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const divEl = useRef<HTMLDivElement | null>(null);

  // Если селект открыт и пользователь нажимает в любом месте сайта вне области селекта, этот селект закроется
  useEffect(() => {
    if (!divEl.current) {
      return;
    };

    const handler = (event: MouseEvent) => {
      if (
        divEl.current &&
        event.target instanceof Node &&
        !divEl.current.contains(event.target)
      ) {
        setIsOpen(false);
      };
    };

    document.addEventListener('click', handler, true);

    return () => document.removeEventListener('click', handler, true);
  }, []);

  const renderedOptions = options.map((option) => {
    return <option 
      key={option.value}
      className='p-2 border border-x-2 border-gray-100 w-fit cursor-pointer'
      value={option.value}
    >
      {option.label}
    </option>
  });

  const classes: string = twMerge(classNames(
    'py-2 pl-2 pr-6',
    'border-2 border-gray-100 rounded-md',
    'w-fit',
    'cursor-pointer',
    'bg-(--color-white)',
    'text-lg font-semibold',
    'appearance-none',
    `bg-[url(img/svg/table-arrow-${!isOpen ? 'down':'up'}.svg)] bg-size-[9px_7px] bg-no-repeat bg-position-[90%_center]`,
    rest.className
    // TODO: выяснить, почему не отображается изображение заднего фона, когда выбрано изображение table-arrow-up
  ));

  return <div ref={divEl}>
    {/* TODO: разобраться с динамической шириной select */}
    {/* TODO: настроить правильное отображение стрелки в Select и FormSelect */}
      <select
        {...rest}
        className={classes} 
        onClick={() => setIsOpen(!isOpen)}
        onChange={(e) => dispatch(setterFunc(e.target.value))}
      >
        <option value=''>Выбрать...</option>

        {renderedOptions}
      </select>
  </div>
 
};

export default Select;