import Swal from 'sweetalert2';

export type AlertType = 'success' | 'error' | 'warning' | 'info' | 'question';

export interface AlertOptions {
  title: string;
  text: string;
  type?: AlertType;
  confirmButtonText?: string;
  timer?: number;
}

class SweetAlertService {
  private static defaultOptions = {
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
  };

  static async showAlert(options: AlertOptions): Promise<void> {
    await Swal.fire({
      ...this.defaultOptions,
      icon: options.type || 'success',
      title: options.title,
      text: options.text,
      confirmButtonText: options.confirmButtonText || 'OK',
      timer: options.timer,
    });
  }

  static async showSuccess(message: string, title: string = 'Success!'): Promise<void> {
    await this.showAlert({
      title,
      text: message,
      type: 'success',
      confirmButtonText: 'Great!',
    });
  }

  static async showError(message: string, title: string = 'Error!'): Promise<void> {
    await this.showAlert({
      title,
      text: message,
      type: 'error',
      confirmButtonText: 'Try Again',
    });
  }

  static async showConfirmation(options: {
    title: string;
    text: string;
    confirmButtonText?: string;
    cancelButtonText?: string;
  }): Promise<boolean> {
    const result = await Swal.fire({
      ...this.defaultOptions,
      title: options.title,
      text: options.text,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: options.confirmButtonText || 'Yes',
      cancelButtonText: options.cancelButtonText || 'Cancel',
    });

    return result.isConfirmed;
  }
}

export default SweetAlertService;