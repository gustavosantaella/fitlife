import 'package:fitlife/core/network/api.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'dart:convert';

class UserService {
  /// GET /users/:id - Obtener perfil del usuario
  static Future<Map<String, dynamic>> getProfile() async {
    final userId = await _getUserId();
    if (userId == null) return {'success': false, 'message': 'Usuario no autenticado'};
    return await ApiClient.get('/users/$userId');
  }

  /// PATCH /users/:id - Actualizar perfil del usuario
  static Future<Map<String, dynamic>> updateProfile(Map<String, dynamic> body) async {
    final userId = await _getUserId();
    if (userId == null) return {'success': false, 'message': 'Usuario no autenticado'};
    return await ApiClient.patch('/users/$userId', body: body);
  }

  /// Obtener el ID del usuario almacenado en SharedPreferences
  static Future<String?> _getUserId() async {
    final prefs = await SharedPreferences.getInstance();
    final userData = prefs.getString('user');
    if (userData == null) return null;
    final user = jsonDecode(userData);
    return user['id'];
  }
}
