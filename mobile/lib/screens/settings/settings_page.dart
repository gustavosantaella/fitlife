import 'package:flutter/material.dart';
import 'package:fitlife/core/colors/main.dart';
import 'package:fitlife/utils/widgets/custom_input.dart';
import 'package:fitlife/utils/widgets/custom_select.dart';
import 'package:fitlife/utils/widgets/custom_date_picker.dart';
import 'package:fitlife/utils/widgets/custom_bottom_sheet.dart';
import 'package:fitlife/core/common/countries.dart';
import 'package:fitlife/screens/auth/utils/auth_service.dart';
import 'package:fitlife/screens/settings/utils/user_service.dart';
import 'package:fitlife/core/routes/app_routes.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'dart:convert';

class SettingsPage extends StatefulWidget {
  const SettingsPage({super.key});

  @override
  State<SettingsPage> createState() => _SettingsPageState();
}

class _SettingsPageState extends State<SettingsPage> {
  final _formKey = GlobalKey<FormState>();

  // Controllers
  final _nameController = TextEditingController();
  final _heightController = TextEditingController();
  final _weightController = TextEditingController();
  final _ageController = TextEditingController();
  Country? _selectedCountry;
  DateTime? _birthDate;
  bool _isLoading = true;

  @override
  void initState() {
    super.initState();
    _loadUserData();
  }

  Future<void> _loadUserData() async {
    // Intentar traer data fresca del backend
    final response = await UserService.getProfile();
    
    if (response['success'] == true && response['data'] != null) {
      final user = response['data'];
      // Actualizar caché local
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString('user', jsonEncode(user));
      _populateFields(user);
    } else {
      // Fallback: leer caché local
      final prefs = await SharedPreferences.getInstance();
      final userData = prefs.getString('user');
      if (userData != null) {
        _populateFields(jsonDecode(userData));
      } else {
        setState(() => _isLoading = false);
      }
    }
  }

  void _populateFields(Map<String, dynamic> user) {
    final info = user['info'] ?? {};
    final physique = user['physique'] ?? {};

    setState(() {
      _nameController.text = info['name'] ?? '';
      _heightController.text = physique['height']?.toString() ?? '';
      _weightController.text = physique['weight']?.toString() ?? '';
      _ageController.text = physique['age']?.toString() ?? '';

      if (info['birthDate'] != null) {
        _birthDate = DateTime.tryParse(info['birthDate']);
      }

      final countryName = info['country'];
      if (countryName != null) {
        _selectedCountry = countries.cast<Country?>().firstWhere(
              (c) => c?.label == countryName,
              orElse: () => null,
            );
      }

      _isLoading = false;
    });
  }

  Future<void> _saveProfile() async {
    final body = {
      'info': {
        'name': _nameController.text.trim(),
        'phone': '', // preservar existente
        'country': _selectedCountry?.label ?? '',
        'birthDate': _birthDate?.toIso8601String(),
      },
      'physique': {
        'height': double.tryParse(_heightController.text.trim()),
        'weight': double.tryParse(_weightController.text.trim()),
        'age': int.tryParse(_ageController.text.trim()),
      },
    };

    final response = await UserService.updateProfile(body);

    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(response['success'] == true
              ? 'Perfil actualizado correctamente'
              : response['message'] ?? 'Error al actualizar'),
          backgroundColor: response['success'] == true ? AppColors.success : AppColors.error,
        ),
      );

      // Actualizar datos locales si fue exitoso
      if (response['success'] == true && response['data'] != null) {
        final prefs = await SharedPreferences.getInstance();
        await prefs.setString('user', jsonEncode(response['data']));
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_isLoading) {
      return const Scaffold(
        body: Center(child: CircularProgressIndicator()),
      );
    }

    return Scaffold(
      appBar: AppBar(
        title: const Text('Mi Perfil', style: TextStyle(fontWeight: FontWeight.bold)),
        backgroundColor: Colors.transparent,
        elevation: 0,
        centerTitle: true,
        automaticallyImplyLeading: false,
      ),
      body: RefreshIndicator(
        onRefresh: _loadUserData,
        child: SingleChildScrollView(
          physics: const AlwaysScrollableScrollPhysics(),
          padding: const EdgeInsets.all(24.0),
          child: Form(
            key: _formKey,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.center,
              children: [
                _buildProfileImage(),
                const SizedBox(height: 32),
                CustomInput(
                  label: 'Nombre completo',
                  hint: 'Tu nombre',
                  controller: _nameController,
                  prefixIcon: Icons.person_outline,
                ),
                const SizedBox(height: 20),
                Row(
                  children: [
                    Expanded(
                      child: CustomInput(
                        label: 'Altura (cm)',
                        hint: '175',
                        controller: _heightController,
                        keyboardType: TextInputType.number,
                        prefixIcon: Icons.height,
                      ),
                    ),
                    const SizedBox(width: 16),
                    Expanded(
                      child: CustomInput(
                        label: 'Peso (kg)',
                        hint: '70',
                        controller: _weightController,
                        keyboardType: TextInputType.number,
                        prefixIcon: Icons.monitor_weight_outlined,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 20),
                CustomInput(
                  label: 'Edad',
                  hint: 'Tu edad',
                  controller: _ageController,
                  keyboardType: TextInputType.number,
                  prefixIcon: Icons.calendar_month_outlined,
                ),
                const SizedBox(height: 20),
                CustomDatePicker(
                  label: 'Fecha de nacimiento',
                  initialDate: _birthDate,
                  onDateSelected: (date) => setState(() => _birthDate = date),
                ),
                const SizedBox(height: 20),
                CustomSelect<Country>(
                  label: 'País/Ubicación',
                  hint: 'Selecciona tu país',
                  value: _selectedCountry,
                  prefixIcon: Icons.public,
                  items: countries.map((country) {
                    return DropdownMenuItem(
                      value: country,
                      child: Text(country.label),
                    );
                  }).toList(),
                  onChanged: (val) => setState(() => _selectedCountry = val),
                ),
                const SizedBox(height: 48),
                SizedBox(
                  width: double.infinity,
                  child: ElevatedButton(
                    onPressed: _showSaveConfirmation,
                    child: const Text('Guardar cambios'),
                  ),
                ),
                const SizedBox(height: 12),
                TextButton(
                  onPressed: () async {
                    await AuthService.logout();
                    if (mounted) {
                      Navigator.pushNamedAndRemoveUntil(
                        context,
                        AppRoutes.login,
                        (route) => false,
                      );
                    }
                  },
                  child: const Text(
                    'Cerrar Sesión',
                    style: TextStyle(color: AppColors.error),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildProfileImage() {
    return Stack(
      children: [
        Container(
          width: 120,
          height: 120,
          decoration: BoxDecoration(
            shape: BoxShape.circle,
            color: AppColors.primaryLight.withOpacity(0.3),
            border: Border.all(color: AppColors.primary, width: 3),
          ),
          child: const Icon(Icons.person, size: 60, color: AppColors.primary),
        ),
        Positioned(
          bottom: 0,
          right: 0,
          child: Container(
            padding: const EdgeInsets.all(8),
            decoration: const BoxDecoration(
              color: AppColors.primary,
              shape: BoxShape.circle,
            ),
            child: const Icon(Icons.camera_alt, color: Colors.white, size: 20),
          ),
        ),
      ],
    );
  }

  void _showSaveConfirmation() {
    CustomBottomSheet.show(
      context: context,
      title: '¿Confirmar cambios?',
      content: const Text(
        'Los datos de tu perfil serán actualizados para ajustar tus metas diarias.',
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.pop(context),
          child: const Text('Cancelar'),
        ),
        ElevatedButton(
          onPressed: () {
            Navigator.pop(context);
            _saveProfile();
          },
          child: const Text('Confirmar'),
        ),
      ],
    );
  }
}
