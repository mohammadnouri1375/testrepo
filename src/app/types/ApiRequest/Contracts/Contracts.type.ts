import { RespondActionType } from '../../GeneralTypes/GeneralTypes.type';

export type ContractsPlayerRespondCreateType = {
  action: RespondActionType;
  request_for: 'player' | 'coach';
  reason?: string;
};
