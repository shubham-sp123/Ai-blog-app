import React from 'react'
import { useDispatch } from 'react-redux'
import authService from '../../services/auth'
import { logout } from '../../store/authSlice'

function LogoutBtn() {
    const dispatch = useDispatch()

    const logooutHandler = () => {
        authService.logout().then(() => {
            dispatch(logout())
        })
    }

    return (
        <button
            onClick={logooutHandler}
            className="
                rounded-full px-3 py-2 text-sm font-bold
                text-rose-600
                transition-colors
                hover:bg-rose-50 hover:text-rose-700
            "
        >
            Logout
        </button>
    )
}

export default LogoutBtn
