import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { SignInPage, PrivateRoute } from './auth/index.js';
import { NavBar } from './navigation/index.js';
import { BrowsePhotosPage, UploadPhotoPage, PhotoDetailPage } from './photos/index.js';

const routes = [{
    path:  '/sign-in',
    Component: SignInPage
},
{
    path: '/',
    Component: BrowsePhotosPage,
    exact: true,
    private: true
},
{
    path:'/upload-photo',
    Component : UploadPhotoPage,
    exact: true,
    private: true
},
{
    path:'/photos/:id',
    Component: PhotoDetailPage,
    exact: true,
    private: true
}
];

export const RouteMap = ({user, isLoading}) => (
    <Router>
        <NavBar user={user} />
        <Routes>
            {routes.map(({path, Component, private: isPrivate}) => (
                isPrivate ? (
                    <Route key={path} path={path} element={<PrivateRoute isAuthed={!!user} isLoading={isLoading}><Component /></PrivateRoute>} />
                ) : (
                    <Route key={path} path={path} element={<Component />} />
                )
            ))}
        </Routes>
    </Router>
)