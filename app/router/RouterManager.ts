import { router } from 'expo-router';

export class RouterManager {

  // PUBLIC
  static goToLogin() {
    router.replace('/(public)/login');
  }

  static goToForgotPassword() {
    router.push('/(public)/forgot-password');
  }

  static goToUnauthorized() {
    router.replace('/(public)/unauthorized');
  }

  // PRIVATE
  static goToHome() {
    router.replace('/(private)/home');
  }

  static goBack() {
    if (router.canGoBack()) router.back();
    else this.goToLogin();
  }
}

export default RouterManager;
