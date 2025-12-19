import { mainAxiosInstance } from '../../configs/apiRequests/AxiosInstanses';
import { ContractsPlayerRespondCreateType } from '../../types/ApiRequest/Contracts/Contracts.type';
import { UsersBoardSimpleApprovalCreateType } from '../../types/GeneralTypes/GeneralTypes.type';
import { EndPoints } from '../endPoints';

const applyContractsWorkflow = async (request_id: number, data: ContractsPlayerRespondCreateType) => {
  const response = await mainAxiosInstance.post(EndPoints.POST.contracts_action_create.replace('{request_id}', request_id.toString()), data);
  return response.data.data;
};

const applyRegistrationWorkflow = async (data: UsersBoardSimpleApprovalCreateType) => {
  const response = await mainAxiosInstance.post(EndPoints.POST.users_board_simple_approval_create, data);
  return response.data.data;
};

export const GeneralServices = { applyContractsWorkflow, applyRegistrationWorkflow };
