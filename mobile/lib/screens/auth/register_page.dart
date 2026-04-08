import 'package:flutter/material.dart';
import 'package:fitlife/core/colors/main.dart';
import 'package:fitlife/core/common/countries.dart';
import 'package:fitlife/utils/widgets/custom_input.dart';
import 'package:fitlife/utils/widgets/custom_select.dart';
import 'package:fitlife/utils/widgets/custom_date_picker.dart';
import 'package:fitlife/screens/auth/utils/auth_service.dart';
import 'package:fitlife/core/routes/app_routes.dart';

class RegisterPage extends StatefulWidget {
  const RegisterPage({super.key});

  @override
  State<RegisterPage> createState() => _RegisterPageState();
}

class _RegisterPageState extends State<RegisterPage> {
  final _emailCtrl = TextEditingController();
  final _passCtrl = TextEditingController();
  final _repPassCtrl = TextEditingController();
  final _nameCtrl = TextEditingController();
  final _phoneCtrl = TextEditingController();
  Country? _selectedCountry;
  DateTime? _birthDate;
  bool _isLoading = false;

  Future<void> _register() async {
    final email = _emailCtrl.text.trim();
    final pass = _passCtrl.text.trim();
    final repPass = _repPassCtrl.text.trim();

    if (email.isEmpty || pass.isEmpty || repPass.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Por favor llena todos los campos obligatorios')),
      );
      return;
    }

    if (pass != repPass) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Las contraseñas no coinciden')),
      );
      return;
    }

    setState(() => _isLoading = true);
    final response = await AuthService.register(
      email: email,
      password: pass,
      name: _nameCtrl.text.trim(),
      phone: _phoneCtrl.text.trim(),
      country: _selectedCountry?.label,
      birthDate: _birthDate?.toIso8601String(),
    );
    setState(() => _isLoading = false);

    if (response['success'] == true && mounted) {
      Navigator.pushNamedAndRemoveUntil(context, AppRoutes.home, (route) => false);
    } else if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(response['message'] ?? 'Error desconocido')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Scaffold(
      appBar: AppBar(
        backgroundColor: Colors.transparent,
        elevation: 0,
        iconTheme: IconThemeData(
          color: isDark ? AppColors.textPrimaryDark : AppColors.textPrimary,
        ),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(
                'Crea tu cuenta',
                style: TextStyle(
                  fontSize: 28,
                  fontWeight: FontWeight.bold,
                  color: isDark ? AppColors.textPrimaryDark : AppColors.textPrimary,
                ),
              ),
              const SizedBox(height: 8),
              Text(
                'Únete a FitLife y comienza tu transformación',
                style: TextStyle(
                  fontSize: 16,
                  color: isDark ? AppColors.textMutedDark : AppColors.textMuted,
                ),
              ),
              const SizedBox(height: 32),
              
              const Text('Información de Acceso (Obligatorio)', style: TextStyle(fontWeight: FontWeight.bold)),
              const SizedBox(height: 16),
              CustomInput(
                label: 'Correo Electrónico',
                hint: 'ejemplo@correo.com',
                prefixIcon: Icons.email_outlined,
                controller: _emailCtrl,
                keyboardType: TextInputType.emailAddress,
              ),
              const SizedBox(height: 16),
              CustomInput(
                label: 'Contraseña',
                hint: 'Mínimo 6 caracteres',
                prefixIcon: Icons.lock_outline,
                isPassword: true,
                controller: _passCtrl,
              ),
              const SizedBox(height: 16),
              CustomInput(
                label: 'Repetir Contraseña',
                hint: 'Confirma tu contraseña',
                prefixIcon: Icons.lock_outline,
                isPassword: true,
                controller: _repPassCtrl,
              ),
              
              const SizedBox(height: 32),
              const Text('Perfil (Opcional)', style: TextStyle(fontWeight: FontWeight.bold)),
              const SizedBox(height: 16),
              
              CustomInput(
                label: 'Nombre Completo',
                hint: 'Tu nombre',
                prefixIcon: Icons.person_outline,
                controller: _nameCtrl,
              ),
              const SizedBox(height: 16),
              CustomInput(
                label: 'Teléfono',
                hint: 'Tu número de teléfono',
                prefixIcon: Icons.phone_outlined,
                controller: _phoneCtrl,
                keyboardType: TextInputType.phone,
              ),
              const SizedBox(height: 16),
              CustomSelect<Country>(
                label: 'País',
                hint: 'Selecciona tu país',
                value: _selectedCountry,
                items: countries
                    .map((c) => DropdownMenuItem(value: c, child: Text(c.label)))
                    .toList(),
                onChanged: (val) => setState(() => _selectedCountry = val),
                prefixIcon: Icons.public,
              ),
              const SizedBox(height: 16),
              CustomDatePicker(
                label: 'Fecha de Nacimiento',
                initialDate: _birthDate,
                onDateSelected: (date) => setState(() => _birthDate = date),
              ),
              
              const SizedBox(height: 48),
              ElevatedButton(
                onPressed: _isLoading ? null : _register,
                style: ElevatedButton.styleFrom(
                  padding: const EdgeInsets.symmetric(vertical: 16),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                  backgroundColor: AppColors.primary,
                ),
                child: _isLoading
                    ? const SizedBox(
                        height: 24,
                        width: 24,
                        child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2),
                      )
                    : const Text(
                        'Registrarse',
                        style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Colors.white),
                      ),
              ),
              const SizedBox(height: 24),
            ],
          ),
        ),
      ),
    );
  }
}
