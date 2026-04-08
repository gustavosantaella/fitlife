class Machine {
  final String id;
  final String label;

  const Machine({required this.id, required this.label});
}

const List<Machine> machines = [
  Machine(id: '1', label: 'Cinta de correr'),
  Machine(id: '2', label: 'Bicicleta estática'),
  Machine(id: '3', label: 'Prensa de piernas'),
  Machine(id: '4', label: 'Polea alta'),
  Machine(id: '5', label: 'Máquina de remo'),
  Machine(id: '6', label: 'Elíptica'),
  Machine(id: '7', label: 'Máquina de pecho'),
];
