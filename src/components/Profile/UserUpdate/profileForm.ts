import * as Yup from 'yup';

interface PasswordData {
  oldPassword?: string;
  newPassword?: string;
  confirmNewPassword?: string;
}

// A senha atual é exigida para trocar a senha ou o e-mail.
export const profileSchema = (currentEmail: string) =>
  Yup.object().shape({
    email: Yup.string().email('Digite um e-mail válido'),
    oldPassword: Yup.string().when(['email', 'newPassword'], {
      is: (email?: string, newPassword?: string) =>
        !!newPassword || (!!email && email !== currentEmail),
      then: Yup.string().required('Informe a senha atual'),
      otherwise: Yup.string(),
    }),
    newPassword: Yup.string().matches(
      /^(.{6,15})?$/,
      'A senha deve ter entre 6 e 15 caracteres',
    ),
    confirmNewPassword: Yup.string()
      .when('newPassword', {
        is: (newPassword?: string) => !!newPassword,
        then: Yup.string().required('Campo obrigatório'),
        otherwise: Yup.string(),
      })
      .oneOf([Yup.ref('newPassword'), undefined], 'Senhas não conferem'),
  });

// Campos vazios ficam fora do envio: a API recusa texto em branco.
export const passwordFields = ({
  oldPassword,
  newPassword,
  confirmNewPassword,
}: PasswordData) => ({
  ...(oldPassword ? { old_password: oldPassword } : {}),
  ...(newPassword
    ? { password: newPassword, password_confirmation: confirmNewPassword }
    : {}),
});
