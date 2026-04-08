import 'package:shared_preferences/shared_preferences.dart';
import 'package:fitlife/core/network/api.dart';
import 'dart:convert';

class AuthService {
  /// POST /auth/login
  static Future<Map<String, dynamic>> login(String email, String password) async {
    final response = await ApiClient.post('/auth/login', body: {
      'email': email,
      'password': password,
    });

    if (response['success'] == true) {
      await _saveToken(response['data']);
    }
    return response;
  }

  /// POST /auth/register
  static Future<Map<String, dynamic>> register({
    required String email,
    required String password,
    String? name,
    String? phone,
    String? country,
    String? birthDate,
  }) async {
    final payload = <String, dynamic>{
      'email': email,
      'password': password,
    };
    if (name != null && name.isNotEmpty) payload['name'] = name;
    if (phone != null && phone.isNotEmpty) payload['phone'] = phone;
    if (country != null && country.isNotEmpty) payload['country'] = country;
    if (birthDate != null) payload['birthDate'] = birthDate;

    final response = await ApiClient.post('/auth/register', body: payload);

    if (response['success'] == true) {
      await _saveToken(response['data']);
    }
    return response;
  }

  /// Logout - Cerrar Sesión
  static Future<void> logout() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('token');
    await prefs.remove('user');
  }

  /// Check if user is logged in
  static Future<bool> isLoggedIn() async {
    final prefs = await SharedPreferences.getInstance();
    final token = prefs.getString('token');
    return token != null && token.isNotEmpty;
  }

  /// Guarda el token y datos del usuario
  static Future<void> _saveToken(dynamic data) async {
    if (data != null && data['accessToken'] != null) {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString('token', data['accessToken']);
      if (data['user'] != null) {
        await prefs.setString('user', jsonEncode(data['user']));
      }
    }
  }
}
