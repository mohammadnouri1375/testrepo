import { Roles } from '../constants/Roles';
import { RouteMapper } from '../routing/RouteMapper/RouteMapper';
import { UserType } from '../types/Auth/User.type';
import { addDays } from 'date-fns';
import { utils } from './Formatter';

interface RouteItem {
  path: string;
  title: string;
  roles?: string[];
}

export function flattenRoutes(obj: any): RouteItem[] {
  const result: RouteItem[] = [];

  function recurse(current: any) {
    for (const key in current) {
      if (current[key].path && current[key].title) {
        result.push(current[key]);
      } else {
        recurse(current[key]);
      }
    }
  }

  recurse(obj);
  return result;
}

// _____________________________________________________________________________________________________

export const handleRouteToProfileInfo = (currentUser: UserType) => {
  if (currentUser?.is_registration_complete) {
    return RouteMapper.Home.path;
  } else {
    if (currentUser?.role === Roles.PLAYER) {
      return RouteMapper.PlayerInfo.path;
    } else if (currentUser?.role === Roles.COACH) {
      return RouteMapper.CoachInfo.path;
    } else if (currentUser?.role === Roles.REFEREE) {
      return RouteMapper.RefereeInfo.path;
    } else if (currentUser?.role === Roles.TECHNICAL_SUPERVISOR) {
      return RouteMapper.TechnicalSupervisorInfo.path;
    } else if (currentUser?.role === Roles.CLUB) {
      return RouteMapper.ClubInfo.path;
    }
  }
};

// _____________________________________________________________________________________________________

export const getMinDateSelectable = (startDate: string) => {
  return addDays(new Date(startDate + 'T00:00:00'), 1);
};

// _____________________________________________________________________________________________________

export const getTimeFromDate = (date: string) => {
  return date.split('T')[1].slice(0, 5);
};

// _____________________________________________________________________________________________________

export const getDateFromDate = (date: string) => {
  return utils.formatToShamsiDate(new Date(date).toISOString().split('T')[0]);
};
