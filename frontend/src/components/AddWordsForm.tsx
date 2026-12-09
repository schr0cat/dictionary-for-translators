import { useForm } from "react-hook-form";
import { useState } from 'react';
import type { SubmitHandler } from 'react-hook-form'
import FormSelect from './Select/FormSelect';
import { languages } from '../api/languages';
import classNames from 'classnames';
import { twMerge } from 'tailwind-merge';
import ToastNotification from './ToastNotification';

interface AddWordsFormInput {
  word: string,
  translate: string,
  [key: string]: string
};

function AddWordsForm({...rest}) {
  const [wordIdx, setWordIdx] = useState(1); // Хранит в себе индекс текущего слова, если пользователь захочет добавить более 1 нового слова внутри формы
  const [dynamicRenderedInputs, setdynamicRenderedInputs] = useState<React.ReactElement[] | null>(null);

  const classes: string = twMerge(
    classNames(
      'border border-(--color-border-gray) rounded-lg',
      'p-5.5',
      'max-w-[400px]',
      rest.className
    )
  );

  const inputClasses = classNames(
    'bg-(--color-layer-gray)',
    'w-full',
    'px-4.5 py-3',
    'rounded-lg',
    'placeholder:text-(--color-text-lightgray)'
  );

  const { 
    register, 
    handleSubmit,
    formState: { errors } 
  } = useForm<AddWordsFormInput>();
  const onSubmit: SubmitHandler<AddWordsFormInput> = (formData) => {
    console.log(formData);

    fetch('http://localhost:3010/add-words', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(formData)
    })
      .then(result => result.json())
      .then(result => console.log(result))
      .catch(err => console.error(err))
  };

  // TODO: написать код для вывода уведомления пользователю при успешном добавлении слова (слов)

  const handleClick = () => {
    const inputs: React.ReactElement[] = Array.isArray(dynamicRenderedInputs) ? [...dynamicRenderedInputs] : []; // Если в переменной dynamicRenderedInputs хранится массив, то переменная inputs будет массивом со значениями старого массива. Если dynamicRenderedInputs это null, тогда inputs будет пустым массивом.

    const newInputs = <div key={Math.ceil(Math.random() * 1000)}>
      <fieldset className='mb-5'>
        <input {...register(`word${wordIdx}`)} placeholder='Введите слово' className={classNames(inputClasses, 'mb-(--gap-regular)')} required />
        <input {...register(`translate${wordIdx}`)} placeholder='Введите перевод слова' className={inputClasses} required /> 
        {/* Создаём 2 новых инпута, регистрируем их имя как: word | translate + индекс текущего слова */}
      </fieldset>
    </div>

    inputs.push(newInputs);

    setdynamicRenderedInputs(inputs);
    setWordIdx(wordIdx + 1);
  };

  return <form onSubmit={handleSubmit(onSubmit)} className={classes}>
    <fieldset>
      <label
        className='text-lg text-(--color-text-gray) mb-(--gap-medium) block text-center'
      >
        Выберите исходный язык и язык перевода
      </label>

      <div className='flex justify-center gap-x-12.5 bg-[url(img/svg/switch-arrow.svg)] bg-no-repeat bg-center mb-(--gap-big) relative'>
        <FormSelect
          label='originLang'
          register={register}
          options={languages}
          required
          aria-invalid={errors.originLang ? "true" : "false"}
        />

        {/* TODO: сделать так, чтобы нельзя было сделать перевод с одного языка на такой же другой. Например, с русского на русский и так далее */}

        {errors.originLang?.type === 'required' && (
          <ToastNotification role='alert' error>Выбор исходного языка обязателен!</ToastNotification>
        )}

        <FormSelect
          label='translateLang'
          register={register}
          options={languages}
          required
          aria-invalid={errors.translateLang ? "true" : "false"}
        />

        {errors.translateLang?.type === 'required' && (
          <ToastNotification role='alert' error>Выбор языка перевода обязателен!</ToastNotification>
        )}
      </div>
    </fieldset>

    <fieldset className='mb-5'>
      <input 
        {...register('word')}
        placeholder='Введите слово' 
        required 
        className={classNames(inputClasses, 'mb-(--gap-regular)')}
      />

      <input 
        {...register('translate')}
        placeholder='Введите перевод слова' 
        required 
        className={inputClasses}
      />
    </fieldset>
    
    {dynamicRenderedInputs}
    
    <button
      type='button'
      onClick={handleClick}
      className='
        text-(--color-text-blue)
        cursor-pointer
        block
        mb-12.5
      '
    >
      Добавить ещё одно слово
    </button>

    <button
      type='submit'
      className='
        bg-(--color-primary)
        text-(--color-white) text-lg
        w-full
        rounded-lg
        py-2
        cursor-pointer
      '
    >
        Сохранить
      </button>
  </form>
};

export default AddWordsForm;