import { useState } from 'react'


import './App.css'

import { AuthProvider } from './context/AuthContext'
import { BrowserRouter } from 'react-router-dom'
import { Routes, Route, useNavigate } from 'react-router-dom'

import Login from './pages/auth/Login'

import { Toaster } from 'react-hot-toast'
import RegisterTenant from './pages/auth/RegisterTenant'
import InvitationRegistration from './pages/auth/InvitationRegistration'
import Dashboard from './pages/dashboard/Dashboard'
import InviteModal from './pages/InviteModal'
import UploadModal from './pages/UploadModal'
import SharedFilesList from './pages/SharedFilesList'
import { useEffect } from 'react'
import toast from 'react-hot-toast'
import TeamManagement from './pages/TeamManagement'
import Home from './pages/Home'
import UpgradePlanPage from './pages/UpgradePlanPage'
import SettingPage from './pages/SettingPage'

function AppRoutes() {
  const navigate = useNavigate()

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register/tenant" element={<RegisterTenant />} />

       <Route
          path="/invite"
          element={
          <InviteModal
           isOpen={true}
           onClose={() => navigate('/dashboard')}
         />
         }
      />

      <Route path="/upload" element={<UploadModal isOpen={true} onClose={() => navigate(-1)}/> }/>
      <Route path={`/register/invite/member/:token`} element={<InvitationRegistration />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/file" element={<SharedFilesList/>} ></Route>
      <Route path="/team" element={<TeamManagement />} />
      <Route path="/upgradeplan" element={<UpgradePlanPage/>} />
      <Route path="/setting" element={<SettingPage/>} />
    </Routes>
  )
}

function App() {
  return (
    <>
    <Toaster/>

    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
    </>
  )
}

export default App
