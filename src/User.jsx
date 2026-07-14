import React from 'react'
import useFetch from './hooks/useFetch'

function User() {
    const {data, error, loading} = useFetch("https://jsonplaceholder.typicode.com/posts")
    if(loading) return <h2>Loading.....</h2>
    if(error) return <h2>error accurred.....</h2>

  return (
    <div>
        <ul>
            {data.map((user) => (
                <li key={user.id}>{user.title}</li>
            ))}

        </ul>
    </div>
  )
}

export default User