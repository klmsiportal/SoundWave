import { Injectable, signal } from '@angular/core';
import { initializeApp, FirebaseApp } from "firebase/app";
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class FirebaseService {
  // IMPORTANT: The user-provided Firebase Admin SDK credentials have been OMITTED.
  // Admin SDK keys are for server-side use ONLY. Including them in a frontend
  // application is a MAJOR security risk, as it exposes your private key,
  // giving anyone full administrative access to your Firebase project.
  // All backend operations must be handled by a secure server API.

  private firebaseApp: FirebaseApp;
  currentUser = signal<User | null>(null);

  constructor() {
    // For deployments on platforms like Vercel, use environment variables.
    // Your CI/CD pipeline should populate 'process.env.NG_APP_FIREBASE_API_KEY'.
    const firebaseConfig = {
      apiKey: process.env.NG_APP_FIREBASE_API_KEY ?? "AIzaSyC5hFB3ICxzyMrlvtnQl-n-2Dkr2RFsmqc",
      authDomain: "fir-9b1f8.firebaseapp.com",
      projectId: "fir-9b1f8",
      storageBucket: "fir-9b1f8.firebasestorage.app",
      messagingSenderId: "539772525700",
      appId: "1:539772525700:web:25b5a686877ddbf6d176d1",
      measurementId: "G-7FWY3QB5MY"
    };

    // Initialize Firebase
    this.firebaseApp = initializeApp(firebaseConfig);
    // In a real app, you would use Firebase Auth to get the current user.
    // For this demo, we will simulate the user state.
  }

  // --- MOCK AUTHENTICATION ---
  // In a real application, these methods would interact with Firebase Auth.
  async login(email: string, password?: string): Promise<void> {
    console.log(`Simulating login for ${email}`);
    // Mock user data
    this.currentUser.set({
      uid: 'mock_user_123',
      email: email,
      displayName: email.split('@')[0],
    });
  }

  async signup(email: string, password?: string): Promise<void> {
    console.log(`Simulating signup for ${email}`);
    // Mock user data after signup
    this.currentUser.set({
      uid: 'mock_user_456',
      email: email,
      displayName: email.split('@')[0],
    });
  }

  async logout(): Promise<void> {
    console.log('Simulating logout');
    this.currentUser.set(null);
  }
}