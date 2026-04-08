import 'package:flutter/material.dart';
import 'package:fitlife/core/colors/main.dart';
import 'package:fitlife/utils/widgets/custom_input.dart';
import 'package:fitlife/utils/widgets/custom_select.dart';
import 'package:fitlife/utils/widgets/custom_date_picker.dart';
import 'package:fitlife/utils/widgets/custom_bottom_sheet.dart';
import 'package:fitlife/core/common/countries.dart';
import 'package:fitlife/screens/auth/utils/auth_service.dart';
import 'package:fitlife/core/routes/app_routes.dart';
class SettingsPage extends StatefulWidget {
  const SettingsPage({super.key});

  @override
  State<SettingsPage> createState() => _SettingsPageState();
}

class _SettingsPageState extends State<SettingsPage> {
  final _formKey = GlobalKey<FormState>();
  
  // Controllers
  final _nameController = TextEditingController(text: 'Usuario Fit');
  final _heightController = TextEditingController(text: '175');
  final _weightController = TextEditingController(text: '72');
  final _ageController = TextEditingController(text: '28');
  Country? _selectedCountry = countries[0]; // Default to España
  DateTime? _birthDate;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Mi Perfil', style: TextStyle(fontWeight: FontWeight.bold)),
        backgroundColor: Colors.transparent,
        elevation: 0,
        centerTitle: true,
      ),
      body: SingleChildScrollView(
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
            // Logic to save
            Navigator.pop(context);
            ScaffoldMessenger.of(context).showSnackBar(
              const SnackBar(
                content: Text('Perfil actualizado correctamente'),
                backgroundColor: AppColors.success,
              ),
            );
          },
          child: const Text('Confirmar'),
        ),
      ],
    );
  }
}
