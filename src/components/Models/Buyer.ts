import { IBuyer, TPayment, BuyerErrors } from "../../types";

export class Buyer {
  private payment: TPayment | null = null;
  private address: string = '';
  private email: string = '';
  private phone: string = '';

  private isValidateEmail(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,4}$/;
    return regex.test(email);
  }

  setPayment(payment: TPayment): void {
    this.payment = payment;
  }

  setAddress(address: string): void {
    this.address = address;
  }

  setEmail(email: string): void {
    this.email = email;
  }

  setPhone(phone: string): void {
    this.phone = phone;
  }

  getDataBuyer(): IBuyer {
    return {
      payment: this.payment as TPayment,
      address: this.address,
      email: this.email,
      phone: this.phone
    };
  }

  clearDataBuyer(): void {
    this.payment = null;
    this.address = '';
    this.email = '';
    this.phone = '';
  }

  checkDataBuyer(): BuyerErrors {
    const errors: BuyerErrors = {};

    if (!this.payment) {
      errors.payment = 'Не выбран вид оплаты';
    }
    if (!this.address) {
      errors.address = 'Необходимо указать адрес';
    }
    if (!this.email) {
      errors.email = 'Необходимо указать Email';
    } else if (!this.isValidateEmail(this.email)) {
      errors.email = 'Введен некорректный Email';
    }
    if (!this.phone) {
      errors.phone = 'Необходимо указать номер телефона';
    }

    return errors;
  }
}