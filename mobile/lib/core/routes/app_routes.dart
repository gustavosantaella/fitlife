import 'package:flutter/material.dart';
import 'package:fitlife/screens/auth/login_page.dart';
import 'package:fitlife/screens/auth/register_page.dart';
import 'package:fitlife/screens/home/home_page.dart';
import 'package:fitlife/screens/gym/register_workout_page.dart';
import 'package:fitlife/screens/splash/splash_page.dart';

class AppRoutes {
  static const String splash = '/';
  static const String login = '/login';
  static const String register = '/register';
  static const String home = '/home';
  static const String registerWorkout = '/registerWorkout';

  static Map<String, WidgetBuilder> getRoutes() {
    return {
      splash: (context) => const SplashPage(),
      login: (context) => const LoginPage(),
      register: (context) => const RegisterPage(),
      home: (context) => const HomePage(),
      registerWorkout: (context) => const RegisterWorkoutPage(),
    };
  }
}
