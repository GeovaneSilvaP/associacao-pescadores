import {
  registerDecorator,
  type ValidationArguments,
  type ValidationOptions,
  ValidatorConstraint,
  type ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'isCpf', async: false })
export class IsCpfConstraint implements ValidatorConstraintInterface {
  validate(value: unknown): boolean {
    if (typeof value !== 'string' || !/^\d{11}$/.test(value)) {
      return false;
    }

    if (/^(\d)\1{10}$/.test(value)) {
      return false;
    }

    const calcularDigito = (base: string, pesoInicial: number): number => {
      let soma = 0;

      for (let i = 0; i < base.length; i++) {
        soma += Number(base[i]) * (pesoInicial - i);
      }

      const resto = (soma * 10) % 11;

      return resto === 10 ? 0 : resto;
    };

    const primeiroDigito = calcularDigito(value.slice(0, 9), 10);

    const segundoDigito = calcularDigito(value.slice(0, 10), 11);

    return (
      primeiroDigito === Number(value[9]) && segundoDigito === Number(value[10])
    );
  }

  defaultMessage(args: ValidationArguments): string {
    return `${args.property} deve ser um CPF válido.`;
  }
}

export function IsCpf(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isCpf',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: IsCpfConstraint,
    });
  };
}
