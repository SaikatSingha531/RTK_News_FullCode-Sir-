import React from 'react'
import { Provider } from 'react-redux'
import { store } from '../Redux-Toolkit/Store/store'

const ReduxProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <Provider store={store}>
                {children}
            </Provider>
        </>
    )
}

export default ReduxProvider