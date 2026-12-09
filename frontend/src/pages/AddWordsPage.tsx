import AddWordsForm from '../components/AddWordsForm';
import useAuth from '../hooks/use-auth';

function AddWordsPage() {
  const { status, user } = useAuth();

  return <div>
    {(status === 'ready' && user) ? (
      <div className='flex justify-center pt-50'>
        <AddWordsForm></AddWordsForm>
      </div>
    ) : (
      <>
        Содержимое для неавторизованного пользователя
      </> 
    )}
  </div>
};

export default AddWordsPage;