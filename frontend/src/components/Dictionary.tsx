import { useEffect, useState } from 'react';
import Select from './Select/Select';
import SortableTable from './SortableTable';
import { languagePares } from '../api/languagePares';
import type { Word } from '../api/translateTableConfig';
import { translateTableConfig } from '../api/translateTableConfig';
import { setPare } from '../store';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';

function Dictionary() {
  const [words, setWords] = useState<Word[] | null>(null);
  const { currentPare } = useSelector((state: RootState) => state.languagePare)

  const getWords = async () => {
    try {
      const res = await fetch(`http://localhost:3010/get-words?recently=false&current_pare=${currentPare}`, {
        credentials: 'include'
      });

      const words = await res.json();
      // TODO: преобразовать массив слов из такого вида: {id: '10', user_id: '4', source_text: 'Птица', translation: 'bird', source_language: 'ru', …} в {id: '10', source_text: 'Птица', translation: 'bird'}, то есть оставляем только эти 3 свойства, чтобы соответствовать типу Word[]
      setWords(words);
    } catch (err) {
      console.error(err);
    };
  };

  console.log(currentPare);

  useEffect(() => {
    // eslint-disable-next-line
    getWords();
  }, [currentPare]);

  const keyFn = (word: Word) => {
    return word.id;
  };

  return <div className='
    bg-(--color-layer-gray)
    max-w-[490px]
    rounded-lg
    p-5.5
  '>
    <h2 className='text-lg text-(--color-text-gray) mb-(--gap-medium)'>Выберите языковую пару</h2>

    <Select options={languagePares} setterFunc={setPare} className='mb-(--gap-medium)' />

    {
      words &&
      <div>
        <SortableTable
          data={words}
          config={translateTableConfig}
          keyFn={keyFn}
          className='bg-(--color-white)'
        />
      </div>
     
    }
    
  </div>
};

export default Dictionary;