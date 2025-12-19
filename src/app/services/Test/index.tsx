// import { SpecialOrderDataToSendType, SpecialOrderType } from '../../../../types/SpecialOrder/SpecialOrder.type';
// import frappeAxiosInstance from '../../Configs/Axios/FrappeAxiosConfig';
// import { getAddUrl, getDeleteUrl, getEditUrl, getListUrl, getSingleUrl } from '../../Configs/FrappeEndponits/FrappeEndPointsConfig';
// import { formatFrappeFields } from '../../Configs/FrappeEndponits/FrappeFilterConfig';

// const DOCTYPE = 'SpecialOrder';

// export const getSpecialOrderList = async (filters: string, fields: string, start: number = 0, pageLength: number = 10) =>
//   await frappeAxiosInstance.get(
//     getListUrl(DOCTYPE)
//       .replace('{filters}', filters)
//       .replace('{fields}', formatFrappeFields(fields))
//       .replace('{pageLength}', pageLength.toString())
//       .replace('{start}', start.toString())
//   );

// export const getSpecialOrderById = async (specialOrderId: string) => {
//   return await frappeAxiosInstance.get(getSingleUrl(DOCTYPE, 'specialOrderId').replace('{specialOrderId}', specialOrderId));
// };

// export const addSpecialOrder = async (specialOrderData: SpecialOrderDataToSendType) => await frappeAxiosInstance.post(getAddUrl(DOCTYPE), specialOrderData);

// export const editSpecialOrder = async (specialOrderId: string, specialOrderData: SpecialOrderDataToSendType) =>
//   await frappeAxiosInstance.put(getEditUrl(DOCTYPE, 'specialOrderId').replace('{specialOrderId}', specialOrderId), specialOrderData);

// export const deleteSpecialOrder = async (specialOrderId: string) =>
//   await frappeAxiosInstance.delete(getDeleteUrl(DOCTYPE, 'specialOrderId').replace('{specialOrderId}', specialOrderId));

// export const specialOrderServices = {
//   getSpecialOrderList,
//   getSpecialOrderById,
//   addSpecialOrder,
//   editSpecialOrder,
//   deleteSpecialOrder,
// };
