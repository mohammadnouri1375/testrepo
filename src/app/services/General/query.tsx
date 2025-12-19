import { useMutation } from "@tanstack/react-query";
import { GeneralServices } from ".";
import { queryKeys } from "../QueryKeys";
import { ContractsPlayerRespondCreateType } from "../../types/ApiRequest/Contracts/Contracts.type";
import { UsersBoardSimpleApprovalCreateType } from "../../types/GeneralTypes/GeneralTypes.type";

  const useApplyContractsWorkflow = () => {
    return useMutation({
      mutationKey: [queryKeys.General.ApplyContractsWorkflow],
      mutationFn: ({request_id, data}: {request_id: number, data: ContractsPlayerRespondCreateType}) => GeneralServices.applyContractsWorkflow(request_id, data),
    })
  }

  const useApplyRegistrationWorkflow = () => {
    return useMutation({
      mutationKey: [queryKeys.General.ApplyRegistrationWorkflow],
      mutationFn: (data: UsersBoardSimpleApprovalCreateType) => GeneralServices.applyRegistrationWorkflow(data),
    })
  }

export { useApplyContractsWorkflow, useApplyRegistrationWorkflow   };