import React from 'react';
import { RouteMapper } from './RouteMapper/RouteMapper';
import { Roles } from '../constants/Roles';
import { SolarWidgetBoldDuotone } from '../Iconify/SolarWidgetBoldDuotone';


export type SidebarItem = {
  title: string;
  to: string;
  Icon?: React.ReactElement;
  boldIcon?: React.ReactElement;
  hasBullet?: boolean;
  roles?: string[];
};

export type SidebarGroup = {
  title: string;
  to: string;
  icon: React.ReactElement;
  roles?: string[];
  children: SidebarItem[];
  activeRoutes?: string[];
};

export type SidebarEntry = SidebarItem | SidebarGroup;

export const SidebarMapper: SidebarEntry[] = [
  {
    title: 'پیشخوان',
    to: RouteMapper.Home.path,
    Icon: <SolarWidgetBoldDuotone />,
    roles: [Roles.ROLE],
  },

 
];

export const InitialSidebarMapper: SidebarEntry[] = [

  
];


{
}
