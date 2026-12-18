import Card from './components/Card.jsx'
import { fetchPhotos } from './api/searchApi.js'
import { useSelector, useDispatch } from 'react-redux'
import { setQuery } from './slices/searchSlice.js'

const App = () => {

  const dispatch = useDispatch()

  const queryText = useSelector( state => state.search.query)
  // console.log(queryText)

  const handleClick = (e) =>{
    e.preventDefault()
    fetchPhotos(queryText)
  }
  return (
    <div className='h-screen w-full'>
    <form className="p-2 flex gap-1">
      <input type="text" onChange={(e) => dispatch(setQuery(e.target.value))} className="w-screen px-4 py-2 border rounded-2xl font-semibold text-lg" placeholder="Search anything..." required/>
      <button type="submit" className="w px-4 py-2 rounded-2xl text-white font-semibold text-lg bg-gray-900" onClick={(e) => handleClick(e)}>Search</button>
    </form>
    <div className='w-full flex flex-wrap gap-5 px-4 py-4 h-full'>
      <Card/>
    </div>
    </div>
  )
}

export default App