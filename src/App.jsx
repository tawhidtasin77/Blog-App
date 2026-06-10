import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
// import AuthService from './appwrite/auth'
import './App.css'
import { login, logout } from './store/authSlice'
import { Footer, Header } from './Components'
import { Outlet } from 'react-router-dom'
import authService from './appwrite/auth'

function App() {

  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    // authService.getCurrentUser()
    //   .then((userData) => {
    //     if (userData) {
    //       // dispatch(login({userData}))

    //       dispatch(
    //         login({
    //           userData: {
    //             $id: userData.$id,
    //             name: userData.name,
    //             email: userData.email,
    //           },
    //         })
    //       )

    //     } else {
    //       dispatch(logout())
    //     }
    //   })
    //   .finally(() => setLoading(false))

    authService.getCurrentUser()
      .then((userData) => {
        console.log("Current User:", userData);

        // if (userData) {
        //   dispatch(login({ userData }))
        // } else {
        //   dispatch(logout())
        // }

        if (userData) {
          dispatch(
            login({
              userData: {
                $id: userData.$id,
                name: userData.name,
                email: userData.email,
              },
            })
          );
        } else {
          dispatch(logout());
        }


      })
      .catch((err) => {
        console.log("getCurrentUser Error:", err);
      })
      .finally(() => setLoading(false))

  }, [])

  // return (
  //   <>
  //    <h1>blog app with appwrite</h1>
  //   </>
  // )

  return !loading ? (
    <>
      <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
        <div className='w-full block'>
          <Header />
          <main>
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>
    </>
  ) : null

}

export default App
