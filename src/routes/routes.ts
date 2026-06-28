import { JSX, lazy, LazyExoticComponent } from 'react'

type JSXComponent = () => JSX.Element

interface Route {
	To: string
	Path: string
	Name: string
	Component: LazyExoticComponent<JSXComponent> | JSXComponent
}


export const routes: Route[] = [
	{
		To: '/lazy1',
		Path: 'lazy1',
		Name: 'Lazy Page 1',
		Component: lazy(() => import(/* webpackChunkName: "ChunkLazyPage1" */ '../01-lazyload/pages/LazyPage1')),
	},
	{
		To: '/lazy2',
		Path: 'lazy2',
		Name: 'Lazy Page 2',
		Component: lazy(() => import(/* webpackChunkName: "ChunkLazyPage2" */ '../01-lazyload/pages/LazyPage2')),
	},
	{
		To: '/lazy3',
		Path: 'lazy3',
		Name: 'Lazy Page 3',
		Component: lazy(() => import(/* webpackChunkName: "ChunkLazyPage3" */ '../01-lazyload/pages/LazyPage3')),
	},
]