import 'package:flutter/material.dart';
import 'package:fitlife/core/colors/main.dart';
import 'package:fitlife/screens/home/widgets/summary_card.dart';
import 'package:fitlife/screens/calories/calories_page.dart';
import 'package:fitlife/screens/gym/gym_page.dart';
import 'package:fitlife/screens/settings/settings_page.dart';
import 'package:fitlife/screens/settings/utils/user_service.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'dart:convert';

class HomePage extends StatefulWidget {
  const HomePage({super.key});

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  int _currentIndex = 0;
  String _userName = 'Cargando...';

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
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString('user', jsonEncode(user));
      _updateNameFromData(user);
    } else {
      // Fallback: leer caché local
      final prefs = await SharedPreferences.getInstance();
      final userData = prefs.getString('user');
      if (userData != null) {
        _updateNameFromData(jsonDecode(userData));
      } else {
        setState(() => _userName = 'Usuario');
      }
    }
  }

  void _updateNameFromData(Map<String, dynamic> user) {
    setState(() {
      _userName = user['info']?['name'] ?? 'Usuario';
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: RefreshIndicator(
          onRefresh: _loadUserData,
          child: IndexedStack(
            index: _currentIndex,
            children: [
              _buildHomeContent(),
              const CaloriesPage(),
              const GymPage(),
              const SettingsPage(),
            ],
          ),
        ),
      ),
      bottomNavigationBar: Container(
        decoration: BoxDecoration(
          color: Theme.of(context).cardColor,
          border: Border(
            top: BorderSide(
              color: Theme.of(context).dividerColor,
              width: 1,
            ),
          ),
        ),
        child: BottomNavigationBar(
          currentIndex: _currentIndex,
          onTap: (index) => setState(() => _currentIndex = index),
          backgroundColor: Theme.of(context).cardColor,
          elevation: 0,
          type: BottomNavigationBarType.fixed,
          selectedItemColor: AppColors.primary,
          unselectedItemColor: AppColors.textMuted,
          showUnselectedLabels: true,
          items: const [
            BottomNavigationBarItem(
              icon: Icon(Icons.home_rounded),
              label: 'Inicio',
            ),
            BottomNavigationBarItem(
              icon: Icon(Icons.local_fire_department_rounded),
              label: 'Calorías',
            ),
            BottomNavigationBarItem(
              icon: Icon(Icons.fitness_center_rounded),
              label: 'Gym',
            ),
            BottomNavigationBarItem(
              icon: Icon(Icons.person_rounded),
              label: 'Perfil',
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildHomeContent() {
    return Padding(
      padding: const EdgeInsets.all(24.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Hola, $_userName!',
                    style: Theme.of(context).textTheme.headlineMedium?.copyWith(
                          fontWeight: FontWeight.bold,
                          color: AppColors.textPrimary,
                        ),
                  ),
                  const Text(
                    'Listo para tu meta de hoy?',
                    style: TextStyle(color: AppColors.textSecondary),
                  ),
                ],
              ),
              CircleAvatar(
                radius: 24,
                backgroundColor: AppColors.primaryLight,
                child: const Icon(Icons.person, color: AppColors.primaryDark),
              ),
            ],
          ),
          const SizedBox(height: 32),
          _buildSummaryCard(),
          const SizedBox(height: 24),
          Text(
            'Actividades Recientes',
            style: Theme.of(context).textTheme.titleLarge?.copyWith(
                  fontWeight: FontWeight.bold,
                  color: AppColors.textPrimary,
                ),
          ),
          const SizedBox(height: 16),
          Expanded(
            child: ListView.separated(
              itemCount: 3,
              physics: const AlwaysScrollableScrollPhysics(),
              separatorBuilder: (context, index) => const SizedBox(height: 12),
              itemBuilder: (context, index) {
                return _buildActivityItem(index);
              },
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSummaryCard() {
    return SummaryCard(
      title: 'Calorías quemadas',
      value: '1,240 kcal',
      metrics: [
        _buildMetric('Pasos', '8,432'),
        _buildMetric('Tiempo', '45m'),
        _buildMetric('Meta', '80%'),
      ],
    );
  }

  Widget _buildMetric(String label, String value) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          label,
          style: const TextStyle(color: Colors.white60, fontSize: 12),
        ),
        Text(
          value,
          style: const TextStyle(
            color: Colors.white,
            fontWeight: FontWeight.bold,
            fontSize: 16,
          ),
        ),
      ],
    );
  }

  Widget _buildActivityItem(int index) {
    final titles = ['Caminata matutina', 'Sesión de Yoga', 'Gimnasio'];
    final durations = ['20 min', '40 min', '1 hr 15 min'];
    final icons = [Icons.directions_walk, Icons.self_improvement, Icons.fitness_center];

    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Theme.of(context).cardColor,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: Theme.of(context).dividerColor.withOpacity(0.1)),
      ),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(
              color: AppColors.primaryLight.withOpacity(0.3),
              borderRadius: BorderRadius.circular(12),
            ),
            child: Icon(icons[index], color: AppColors.primary),
          ),
          const SizedBox(width: 16),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                titles[index],
                style: const TextStyle(
                  fontWeight: FontWeight.bold,
                  color: AppColors.textPrimary,
                ),
              ),
              const SizedBox(height: 2),
              Text(
                durations[index],
                style: const TextStyle(color: AppColors.textMuted, fontSize: 12),
              ),
            ],
          ),
          const Spacer(),
          const Icon(Icons.chevron_right, color: AppColors.border),
        ],
      ),
    );
  }
}
