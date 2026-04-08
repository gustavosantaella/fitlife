import 'package:flutter/material.dart';
import 'package:fitlife/core/colors/main.dart';
import 'package:fitlife/core/common/exercises.dart';
import 'package:fitlife/core/common/machines.dart';
import 'package:fitlife/utils/widgets/custom_input.dart';
import 'package:fitlife/utils/widgets/custom_select.dart';
import 'package:fitlife/utils/widgets/custom_switch.dart';

class WorkoutEntry {
  Exercise? exercise;
  bool usesMachine = false;
  Machine? machine;
  int series = 0;
  int repetitions = 0;

  WorkoutEntry();
}

class RegisterWorkoutPage extends StatefulWidget {
  const RegisterWorkoutPage({super.key});

  @override
  State<RegisterWorkoutPage> createState() => _RegisterWorkoutPageState();
}

class _RegisterWorkoutPageState extends State<RegisterWorkoutPage> {
  final List<WorkoutEntry> _entries = [WorkoutEntry()];
  final List<String> _units = ['Segundos', 'Minutos', 'Horas'];
  
  double _totalDuration = 0;
  String _totalDurationUnit = 'Minutos';

  void _addEntry() {
    setState(() {
      _entries.add(WorkoutEntry());
    });
  }

  void _removeEntry(int index) {
    if (_entries.length > 1) {
      setState(() {
        _entries.removeAt(index);
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Registrar Entrenamiento', style: TextStyle(fontWeight: FontWeight.bold)),
        backgroundColor: Colors.transparent,
        elevation: 0,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'Añade los ejercicios realizados hoy para seguir tu progreso.',
              style: TextStyle(color: AppColors.textSecondary),
            ),
            const SizedBox(height: 32),
            _buildTotalDurationSection(),
            const SizedBox(height: 32),
            const Divider(),
            ListView.separated(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              itemCount: _entries.length,
              separatorBuilder: (context, index) => const Padding(
                padding: EdgeInsets.symmetric(vertical: 24),
                child: Divider(),
              ),
              itemBuilder: (context, index) => _buildEntry(index),
            ),
            const SizedBox(height: 32),
            Center(
              child: TextButton.icon(
                onPressed: _addEntry,
                icon: const Icon(Icons.add_circle_outline, color: AppColors.primary),
                label: const Text('Añadir otro ejercicio', style: TextStyle(color: AppColors.primary, fontWeight: FontWeight.bold)),
              ),
            ),
            const SizedBox(height: 48),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () {
                  Navigator.pop(context);
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Entrenamiento registrado con éxito')),
                  );
                },
                child: const Text('Guardar Entrenamiento'),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildEntry(int index) {
    final entry = _entries[index];
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              'Ejercicio #${index + 1}',
              style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
            ),
            if (_entries.length > 1)
              IconButton(
                onPressed: () => _removeEntry(index),
                icon: const Icon(Icons.delete_outline, color: AppColors.error),
                iconSize: 20,
              ),
          ],
        ),
        const SizedBox(height: 16),
        CustomSelect<Exercise>(
          label: '¿Qué ejercicio hiciste?',
          hint: 'Selecciona ejercicio',
          value: entry.exercise,
          items: exercises.map((e) => DropdownMenuItem(value: e, child: Text(e.label))).toList(),
          onChanged: (val) => setState(() => entry.exercise = val),
          prefixIcon: Icons.fitness_center,
        ),
        const SizedBox(height: 20),
        CustomSwitch(
          label: '¿Usaste máquina?',
          subtitle: 'Activa si el ejercicio fue en una máquina del gym',
          value: entry.usesMachine,
          onChanged: (val) => setState(() => entry.usesMachine = val),
        ),
        if (entry.usesMachine) ...[
          const SizedBox(height: 20),
          CustomSelect<Machine>(
            label: '¿Qué máquina usaste?',
            hint: 'Selecciona máquina',
            value: entry.machine,
            items: machines.map((m) => DropdownMenuItem(value: m, child: Text(m.label))).toList(),
            onChanged: (val) => setState(() => entry.machine = val),
            prefixIcon: Icons.settings,
          ),
        ],
        const SizedBox(height: 20),
        Row(
          children: [
            Expanded(
              child: CustomInput(
                label: 'Series',
                hint: '0',
                keyboardType: TextInputType.number,
                onChanged: (val) => entry.series = int.tryParse(val) ?? 0,
              ),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: CustomInput(
                label: 'Repeticiones',
                hint: '0',
                keyboardType: TextInputType.number,
                onChanged: (val) => entry.repetitions = int.tryParse(val) ?? 0,
              ),
            ),
          ],
        ),
      ],
    );
  }

  Widget _buildTotalDurationSection() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          'Duración Total del Entrenamiento',
          style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
        ),
        const SizedBox(height: 16),
        Row(
          crossAxisAlignment: CrossAxisAlignment.end,
          children: [
            Expanded(
              flex: 2,
              child: CustomInput(
                label: 'Tiempo',
                hint: '0',
                keyboardType: TextInputType.number,
                onChanged: (val) {
                  setState(() => _totalDuration = double.tryParse(val) ?? 0);
                },
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              flex: 3,
              child: CustomSelect<String>(
                label: 'Unidad',
                hint: 'Escoger',
                value: _totalDurationUnit,
                items: _units.map((u) => DropdownMenuItem(value: u, child: Text(u))).toList(),
                onChanged: (val) => setState(() => _totalDurationUnit = val!),
              ),
            ),
          ],
        ),
      ],
    );
  }
}
