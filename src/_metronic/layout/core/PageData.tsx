/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-refresh/only-export-components */
/* eslint-disable @typescript-eslint/no-unused-vars */

import {FC, createContext, useContext, useEffect, useState} from 'react'
import { Box, Typography, Breadcrumbs, Link } from '@mui/material'
import {WithChildren} from '../../helpers'

export interface PageLink {
  title: string
  path: string
  isActive: boolean
  isSeparator?: boolean
}

export interface PageDataContextModel {
  pageTitle?: string
  setPageTitle: (_title: string) => void
  pageDescription?: string
  setPageDescription: (_description: string) => void
  pageBreadcrumbs?: Array<PageLink>
  setPageBreadcrumbs: (_breadcrumbs: Array<PageLink>) => void
  // Material-UI specific properties
  showBreadcrumbs?: boolean
  setShowBreadcrumbs: (_show: boolean) => void
  breadcrumbStyle?: 'default' | 'minimal' | 'elevated'
  setBreadcrumbStyle: (_style: 'default' | 'minimal' | 'elevated') => void
}

const PageDataContext = createContext<PageDataContextModel>({
  setPageTitle: (_title: string) => {},
  setPageBreadcrumbs: (_breadcrumbs: Array<PageLink>) => {},
  setPageDescription: (_description: string) => {},
  setShowBreadcrumbs: (_show: boolean) => {},
  setBreadcrumbStyle: (_style: 'default' | 'minimal' | 'elevated') => {},
})

const PageDataProvider: FC<WithChildren> = ({children}) => {
  const [pageTitle, setPageTitle] = useState<string>('')
  const [pageDescription, setPageDescription] = useState<string>('')
  const [pageBreadcrumbs, setPageBreadcrumbs] = useState<Array<PageLink>>([])
  const [showBreadcrumbs, setShowBreadcrumbs] = useState<boolean>(true)
  const [breadcrumbStyle, setBreadcrumbStyle] = useState<'default' | 'minimal' | 'elevated'>('default')
  
  const value: PageDataContextModel = {
    pageTitle,
    setPageTitle,
    pageDescription,
    setPageDescription,
    pageBreadcrumbs,
    setPageBreadcrumbs,
    showBreadcrumbs,
    setShowBreadcrumbs,
    breadcrumbStyle,
    setBreadcrumbStyle,
  }
  return <PageDataContext.Provider value={value}>{children}</PageDataContext.Provider>
}

function usePageData() {
  return useContext(PageDataContext)
}

type Props = {
  description?: string
  breadcrumbs?: Array<PageLink>
}

const PageTitle: FC<Props & WithChildren> = ({children, description, breadcrumbs}) => {
  const {setPageTitle, setPageDescription, setPageBreadcrumbs} = usePageData()
  useEffect(() => {
    if (children) {
      setPageTitle(children.toString())
    }
    return () => {
      setPageTitle('')
    }
  }, [children])

  useEffect(() => {
    if (description) {
      setPageDescription(description)
    }
    return () => {
      setPageDescription('')
    }
  }, [description])

  useEffect(() => {
    if (breadcrumbs) {
      setPageBreadcrumbs(breadcrumbs)
    }
    return () => {
      setPageBreadcrumbs([])
    }
  }, [breadcrumbs])

  return <></>
}

const PageDescription: FC<WithChildren> = ({children}) => {
  const {setPageDescription} = usePageData()
  useEffect(() => {
    if (children) {
      setPageDescription(children.toString())
    }
    return () => {
      setPageDescription('')
    }
  }, [children])
  return <></>
}

// Material-UI Breadcrumb Component
const MuiBreadcrumbs: FC = () => {
  const { pageBreadcrumbs, showBreadcrumbs, breadcrumbStyle } = usePageData()
  
  if (!showBreadcrumbs || !pageBreadcrumbs || pageBreadcrumbs.length === 0) {
    return null
  }

  const getBreadcrumbStyles = () => {
    switch (breadcrumbStyle) {
      case 'minimal':
        return {
          py: 1,
          px: 0,
        }
      case 'elevated':
        return {
          py: 2,
          px: 2,
          backgroundColor: 'background.paper',
          borderRadius: 1,
          boxShadow: 1,
        }
      default:
        return {
          py: 1,
          px: 2,
        }
    }
  }

  return (
    <Box sx={getBreadcrumbStyles()}>
      <Breadcrumbs aria-label="breadcrumb">
        {pageBreadcrumbs.map((breadcrumb, index) => (
          breadcrumb.isSeparator ? (
            <Typography key={index} color="text.secondary">
              {breadcrumb.title}
            </Typography>
          ) : (
            <Link
              key={index}
              underline="hover"
              color={breadcrumb.isActive ? "primary" : "inherit"}
              href={breadcrumb.path}
              sx={{ cursor: 'pointer' }}
            >
              {breadcrumb.title}
            </Link>
          )
        ))}
      </Breadcrumbs>
    </Box>
  )
}

export {PageDescription, PageTitle, PageDataProvider, usePageData, MuiBreadcrumbs}
