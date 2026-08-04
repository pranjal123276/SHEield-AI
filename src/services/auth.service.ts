import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  UserCredential,
} from "firebase/auth";

import { auth } from "@/lib/firebase";

const googleProvider = new GoogleAuthProvider();

export const AuthService = {
  async signup(
    email: string,
    password: string
  ): Promise<UserCredential> {
    const userCredential =
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

    await sendEmailVerification(userCredential.user);

    return userCredential;
  },

  async login(
    email: string,
    password: string
  ): Promise<UserCredential> {
    return signInWithEmailAndPassword(
      auth,
      email,
      password
    );
  },

  async loginWithGoogle(): Promise<UserCredential> {
    return signInWithPopup(auth, googleProvider);
  },

  async forgotPassword(email: string) {
    return sendPasswordResetEmail(auth, email);
  },

  async logout() {
    return signOut(auth);
  },
};