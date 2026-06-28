import { JSX, lazy, LazyExoticComponent } from 'react'
import NoLazy from '../01-lazyload/pages/NoLazy'

type JSXComponent = () => JSX.Element

interface Route {
	Path: string
	To: string
	Name: string
	Component: LazyExoticComponent<JSXComponent> | JSXComponent
}

export const routes: Route[] = [
	{
		Path: '/lazylayout/*',
		To: '/lazylayout/',
		Name: 'Lazy Page Layout',
		Component: lazy(() => import('../01-lazyload/layout/LazyLayout')),
	},
	// {
	// 	Path: 'lazy1',
	// 	To: '/lazy1',
	// 	Name: 'Lazy Page 1',
	// 	Component: lazy(() => import(/* webpackChunkName: "ChunkLazyPage1" */ '../01-lazyload/pages/LazyPage1')),
	// },
	// {
	// 	Path: 'lazy2',
	// 	To: '/lazy2',
	// 	Name: 'Lazy Page 2',
	// 	Component: lazy(() => import(/* webpackChunkName: "ChunkLazyPage2" */ '../01-lazyload/pages/LazyPage2')),
	// },
	// {
	// 	Path: 'lazy3',
	// 	To: '/lazy3',
	// 	Name: 'Lazy Page 3',
	// 	Component: lazy(() => import(/* webpackChunkName: "ChunkLazyPage3" */ '../01-lazyload/pages/LazyPage3')),
	// },
	{
		Path: 'no-lazy',
		To: '/no-lazy',
		Name: 'No Lazy Page',
		Component: NoLazy,
	},
]