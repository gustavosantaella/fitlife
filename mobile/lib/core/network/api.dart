import 'package:http/http.dart' as http;
import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';

/// Base URL del backend
/// Android Emulator usa 10.0.2.2 para acceder al localhost del host
const String apiUrl = 'http://10.0.2.2:3000/api';

class ApiClient {
  /// GET request
  static Future<Map<String, dynamic>> get(String path) async {
    try {
      final headers = await _getHeaders();
      final response = await http.get(
        Uri.parse('$apiUrl$path'),
        headers: headers,
      );
      return _handleResponse(response);
    } catch (e) {
      return _errorResponse(e);
    }
  }

  /// POST request
  static Future<Map<String, dynamic>> post(String path, {Map<String, dynamic>? body}) async {
    try {
      final headers = await _getHeaders();
      final response = await http.post(
        Uri.parse('$apiUrl$path'),
        headers: headers,
        body: body != null ? jsonEncode(body) : null,
      );
      return _handleResponse(response);
    } catch (e) {
      return _errorResponse(e);
    }
  }

  /// PUT request
  static Future<Map<String, dynamic>> put(String path, {Map<String, dynamic>? body}) async {
    try {
      final headers = await _getHeaders();
      final response = await http.put(
        Uri.parse('$apiUrl$path'),
        headers: headers,
        body: body != null ? jsonEncode(body) : null,
      );
      return _handleResponse(response);
    } catch (e) {
      return _errorResponse(e);
    }
  }

  /// PATCH request
  static Future<Map<String, dynamic>> patch(String path, {Map<String, dynamic>? body}) async {
    try {
      final headers = await _getHeaders();
      final response = await http.patch(
        Uri.parse('$apiUrl$path'),
        headers: headers,
        body: body != null ? jsonEncode(body) : null,
      );
      return _handleResponse(response);
    } catch (e) {
      return _errorResponse(e);
    }
  }

  /// DELETE request
  static Future<Map<String, dynamic>> delete(String path) async {
    try {
      final headers = await _getHeaders();
      final response = await http.delete(
        Uri.parse('$apiUrl$path'),
        headers: headers,
      );
      return _handleResponse(response);
    } catch (e) {
      return _errorResponse(e);
    }
  }

  /// Headers con Content-Type y Authorization si existe token
  static Future<Map<String, String>> _getHeaders() async {
    final headers = <String, String>{
      'Content-Type': 'application/json',
    };
    final prefs = await SharedPreferences.getInstance();
    final token = prefs.getString('token');
    if (token != null && token.isNotEmpty) {
      headers['Authorization'] = 'Bearer $token';
    }
    return headers;
  }

  /// Procesa la respuesta HTTP y retorna un Map estandarizado
  static Map<String, dynamic> _handleResponse(http.Response response) {
    final data = jsonDecode(response.body);
    if (response.statusCode >= 200 && response.statusCode < 300) {
      return {'success': true, 'message': data['message'], 'data': data['data']};
    } else {
      return {'success': false, 'message': data['message'] ?? 'Error del servidor'};
    }
  }

  /// Respuesta de error de conexión
  static Map<String, dynamic> _errorResponse(Object e) {
    return {'success': false, 'message': 'Error de conexión: $e'};
  }
}
