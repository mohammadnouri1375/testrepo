import { useMutation } from "@tanstack/react-query";
import { LoginType } from "../../types/Auth/Login.type";
import ApiService from "../ApiService";
import { RegisterType } from "../../types/Auth/Register.type";
import { ConfirmSmsType } from "../../types/Auth/ConfirmSms.type";

const useLogin = () => {
    return useMutation({
        mutationFn: (data: LoginType) => ApiService.AuthServices.login(data),
    });
};

const useRegister = () => {
    return useMutation({
        mutationFn: (data: RegisterType) => ApiService.AuthServices.register(data),
    });
};

const useConfirmSms = () => {
    return useMutation({
        mutationFn: (data: ConfirmSmsType) => ApiService.AuthServices.confirmSms(data),
    });
};


export { useLogin, useRegister, useConfirmSms };