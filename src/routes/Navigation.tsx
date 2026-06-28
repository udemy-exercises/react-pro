import { NavLink, Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import logo from '../logo.svg'
import { routes } from './routes'
import { Suspense } from 'react'

export const Navigation = () => {
	return (
		<Suspense fallback={<h1>Cargando...</h1>}>
			<Router>
				<div className="main-layout">
					<nav>
						<img src={logo} alt="React Logo" />
						<ul>
							{routes.map(({ Path, To, Name }) => <li key={Path}><NavLink to={To} className={({ isActive }) => isActive ? 'nav-active' : ''}>{Name}</NavLink></li>)}
						</ul>
					</nav>

					<Routes>
						{routes.map(({ Path, Component }) => <Route key={Path} path={Path} element={<Component />} />)}

						<Route path="/*" element={<Navigate to={routes[0].To} replace />} />
					</Routes>
				</div>
			</Router>
		</Suspense>
	)
}
