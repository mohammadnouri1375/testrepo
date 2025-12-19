// import { useMutation, useQuery, useQueryClient } from 'react-query';
// import RequestsName from '../RequestName';
// import FrappeApiService from '../FrappeApiService';
// import { SpecialOrderDataToSendType, SpecialOrderType } from '../../../../types/SpecialOrder/SpecialOrder.type';
// import { OrderProductExel } from '../../../../types/SpecialOrder/ProductExel.type';

// export const useGetSpecialOrderList = (filters: string, fields: string, start: number, pageLength: number) => {
//   return useQuery(
//     [RequestsName.specialOrder.specialOrderList, filters, fields, start, pageLength],
//     async () => {
//       const response = await FrappeApiService.specialOrderServices.getSpecialOrderList(filters, fields, start, pageLength);
//       return response.data.data as SpecialOrderType[];
//     },
//     {
//       onError: (error) => {
//         console.log('Error fetching SpecialOrder list:', error);
//       },
//     }
//   );
// };

// export const useGetSpecialOrderById = (specialOrderId: string) => {
//   return useQuery(
//     [RequestsName.specialOrder.specialOrderByID, specialOrderId],
//     async () => {
//       const response = await FrappeApiService.specialOrderServices.getSpecialOrderById(specialOrderId);
//       return response.data.data as SpecialOrderDataToSendType;
//     },
//     {
//       enabled: !!specialOrderId,
//       onError: (error) => {
//         console.log('Error fetching SpecialOrder details:', error);
//       },
//     }
//   );
// };

// export const useAddSpecialOrder = () => {
//   const queryClient = useQueryClient();
//   return useMutation(
//     async (newSpecialOrder: SpecialOrderDataToSendType) => {
//       const response = await FrappeApiService.specialOrderServices.addSpecialOrder(newSpecialOrder);
//       return response.data.data as SpecialOrderDataToSendType;
//     },
//     {
//       onSuccess: (data) => {
//         queryClient.invalidateQueries(RequestsName.specialOrder.specialOrderList);
//       },
//       onError: (error) => {
//         console.log('Error adding SpecialOrder:', error);
//       },
//     }
//   );
// };

// type EditSpecialOrderPayload = {
//   specialOrderId: string;
//   updatedSpecialOrder: SpecialOrderDataToSendType;
// };

// export const useEditSpecialOrder = () => {
//   const queryClient = useQueryClient();

//   return useMutation(
//     async ({ specialOrderId, updatedSpecialOrder }: EditSpecialOrderPayload) => {
//       const response = await FrappeApiService.specialOrderServices.editSpecialOrder(specialOrderId, updatedSpecialOrder);
//       return response.data.data as SpecialOrderDataToSendType;
//     },
//     {
//       onSuccess: (_data, variables) => {
//         queryClient.invalidateQueries([RequestsName.specialOrder.specialOrderByID, variables.specialOrderId]);
//         queryClient.invalidateQueries(RequestsName.specialOrder.specialOrderList);
//       },
//       onError: (error) => {
//         console.log('Error editing SpecialOrder:', error);
//       },
//     }
//   );
// };

// export const useDeleteSpecialOrder = (specialOrderId: string) => {
//   const queryClient = useQueryClient();

//   return useMutation(() => FrappeApiService.specialOrderServices.deleteSpecialOrder(specialOrderId), {
//     onSuccess: () => {
//       queryClient.invalidateQueries(RequestsName.specialOrder.specialOrderList);
//     },
//     onError: (error) => {
//       console.log('Error deleting SpecialOrder:', error);
//     },
//   });
// };
