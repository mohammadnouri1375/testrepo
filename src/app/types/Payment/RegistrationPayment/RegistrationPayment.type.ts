export type RegistrationPaymentRequestType = {
  front_callback_url: string;
};

export type RegistrationPaymentResponseType = {
  payment_url: string;
  success: boolean;
  message: string;
};
