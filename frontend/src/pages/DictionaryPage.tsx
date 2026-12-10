import useAuth from '../hooks/use-auth';
import Dictionary from '../components/Dictionary';

function DictionaryPage() {
  const { status, user } = useAuth();

  return <div className='pt-23'>
    {(status === 'ready' && user) ? (
      <div className='flex justify-center'>
        <Dictionary></Dictionary>
      </div>
    ) : (
      <>
        Содержимое для неавторизованного пользователя
      </> 
    )}
  </div>
};

export default DictionaryPage;